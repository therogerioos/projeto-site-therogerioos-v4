"use client"
import { useRef, useState } from "react";
import { TitleSubtitle } from "@/components/features/title-subtitle";
import { Button } from "@/components/ui/button";
import { Fragment, Project } from "@/types/interfaces";
import { Save, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { EditorAction } from "@/types/buttonEditor";
import { editorItems } from "@/list/buttonEditor";
import { ImageUploadDialog } from "../features/alert-image";
import { LinkDialog } from "../features/alert-link";


interface BaseFragment {
  type: string;
  class?: string;
}


interface TextFragment extends BaseFragment {
  type: string;
  content: string;
  src?: string;
  class?: string;
  items?: Fragment[];
};


type Paragraph = TextFragment[];

interface EditorProps {
  mode: "create" | "edit";
  slug?: string;
  initialData?: Project;
  onSave: (data: Partial<Project>) => void;
}

export function Editor({ mode, slug, initialData, onSave }: EditorProps) {
  const [words, setWords] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [activeTab, setActiveTab] = useState("editor");
  const [content, setContent] = useState<string>(
    initialData?.content ? renderContentToPlainText(initialData.content) : ""
  );
  const [jsonOutput, setJsonOutput] = useState<Paragraph[]>(
    initialData?.content ?? []
  );
  const [open, setOpen] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [pendingLink, setPendingLink] = useState<ReturnType<typeof prepareSelectionForLink> | null>(null);


  const handleOpenImageDialog = () => {
    setOpen(true); // abre o diálogo
  };

    // Callback que será passada para o filho
  const handleImageSelected = (path: string) => {
    addImageToJSON(path); // chama a função que insere no JSON
    setOpen(false); // fecha o diálogo
  };

  const addImageToJSON = (path: string) => {
    
    const imgFragment: TextFragment = {
      type: "img",
      content: path,
      class: "w-full h-full object-cover",
    };

  const textarea = textareaRef.current;
  if (textarea) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;

    // Garante que imagem fique em bloco próprio
    const newValue =
      value.slice(0, start) +
      `\n[IMAGEM: "${path}"]\n` +
      value.slice(end);

    textarea.value = newValue;
    setContent(newValue); // Atualiza o estado content
  }

    // Insere no JSON como novo bloco
    const newJson = [...jsonOutput];
    newJson.push([imgFragment]);
    setJsonOutput(newJson);
  };

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  function capitalize(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  const abasNames = ["portfolio", "tutoriais", "curriculo", "sobre"];
  const statusNames = ["publicado", "rascunhos", "reservador"];

  function renderContentToPlainText(contentJson: Paragraph[]): string {
    return contentJson
      .map((para) => para.map((f) => f.content).join(""))
      .join("\n\n");
  }

  // --- Função para sincronizar JSON em tempo real
const syncJsonFromTextarea = (text: string) => {
  const paragraphs = text.split(/\n\s*\n/);
  const newJson: Paragraph[] = [];

  paragraphs.forEach((p, pi) => {
    const existing = jsonOutput[pi];

    // Se não havia bloco anterior, cria parágrafo simples
    if (!existing || existing.length === 0) {
      const imgMatch = p.match(/^\[IMAGEM:\s*"(.+?)"\]$/);
      const iframeMatch = p.match(/^\[IFRAME:\s*"(.+?)"\]$/);

      // NOVO BLOCO É UM PLACEHOLDER DE IMAGEM
      if (imgMatch) {
        newJson.push([
          {
            type: "img",
            content: imgMatch[1],
            class: "w-full h-full object-cover",
          }
        ]);
        return;
      }

      // NOVO BLOCO É UM PLACEHOLDER DE IFRAME
      if (iframeMatch) {
        newJson.push([
          {
            type: "iframe",
            content: iframeMatch[1],
            class: "w-full h-[400px]"
          }
        ]);
        return;
      }

      // Texto normal
      if (p.trim() !== "") newJson.push([{ type: "p", content: p }]);
      return;
    }


    const updatedParagraph: TextFragment[] = [];
    let cursor = 0;

    const existingLen = existing.length;

    for (let i = 0; i < existingLen; i++) {
      const frag = existing[i];

      // Helper: restante do texto a partir do cursor
      const remaining = p.slice(cursor);

      // INLINE / TEXT-LIKE FRAGMENTS
      if (["p", "strong", "em", "u", "s", "code", "pre", "blockquote", "table", "details", "a"].includes(frag.type)) {
        // Próximo fragmento que tenha conteúdo textual (não vazio)
        const nextTextFrag = existing.slice(i + 1).find(f => typeof f.content === "string" && f.content.length > 0);

        let fragText = "";

        if (nextTextFrag && nextTextFrag.content) {
          // tenta encontrar o conteúdo do próximo fragmento no restante do texto
          const boundaryIndex = remaining.indexOf(nextTextFrag.content);

          if (boundaryIndex !== -1) {
            // pega até a ocorrência do nextFrag (não inclui nextFrag)
            fragText = remaining.slice(0, boundaryIndex);
          } else {
            // não encontrou: pega o que sobrar até um limite razoável
            fragText = remaining.slice(0, Math.min(remaining.length, frag.content.length || remaining.length));
          }
        } else {
          // não há next textual fragment: consome o resto
          fragText = remaining;
        }

        // evita adicionar fragmentos vazios (se usuário apagou)
        if (fragText.length > 0) {
          updatedParagraph.push({ ...frag, content: fragText });
          cursor += fragText.length;
        }

        continue;
      }

      // IFRAME - exige placeholder exato no cursor
      if (frag.type === "iframe") {
        const placeholder = `[IFRAME: "${frag.content}"]`;
        if (p.slice(cursor, cursor + placeholder.length) === placeholder) {
          updatedParagraph.push(frag);
          cursor += placeholder.length;
        } else {
          // se não está no lugar exato, tenta procurar (caso usuário tenha movido)
          const idx = p.indexOf(placeholder, cursor);
          if (idx !== -1) {
            // pulo até a posição encontrada e preservo
            // adiciono vazio textual entre se houver
            if (idx > cursor) {
              const between = p.slice(cursor, idx);
              if (between.trim() !== "") updatedParagraph.push({ type: "p", content: between });
            }
            updatedParagraph.push(frag);
            cursor = idx + placeholder.length;
          } else {
            // placeholder removido -> considera iframe removido
          }
        }
        continue;
      }

      // IMG - exige placeholder exato no cursor
      if (frag.type === "img") {
        const placeholder = `[IMAGEM: "${frag.content}"]`;
        if (p.slice(cursor, cursor + placeholder.length) === placeholder) {
          updatedParagraph.push(frag);
          cursor += placeholder.length;
        } else {
          const idx = p.indexOf(placeholder, cursor);
          if (idx !== -1) {
            if (idx > cursor) {
              const between = p.slice(cursor, idx);
              if (between.trim() !== "") updatedParagraph.push({ type: "p", content: between });
            }
            updatedParagraph.push(frag);
            cursor = idx + placeholder.length;
          } else {
            // placeholder removido -> imagem removida do JSON
          }
        }
        continue;
      }

      // LISTS - preserva items existentes e tenta mapear por linha
      if (frag.type === "ol" || frag.type === "ul") {
        // procura no restante se há linhas que correspondam à lista (assumimos que lista está isolada em sua área)
        // vamos tentar localizar a primeira ocorrência de algum item existente no remaining
        const remainingLines = remaining.split("\n").map(l => l.trim()).filter(Boolean);

        if (remainingLines.length === 0) {
          // lista removida completamente pelo usuário
          continue;
        }

        // Reconstruir itens: mapear por índice preservando classes se possível
        const newItems = remainingLines.map((line, li) => {
          const existingItem = (frag as TextFragment).items?.[li];
          return {
            type: "li",
            content: line,
            class: existingItem?.class ?? (frag.type === "ol" ? "ml-4 list-decimal" : "ml-4 list-disc"),
          } as TextFragment;
        });

        updatedParagraph.push({
          type: frag.type,
          class: frag.class,
          items: newItems,
          content: frag.content ?? "",
        } as TextFragment);

        // consumimos todas as linhas que tratamos (movemos cursor até o fim do restante,
        // pois assumimos que lista ocupa o resto do bloco ou até a próxima parte do texto)
        cursor = p.length;
        continue;
      }

      // Default: se tipo desconhecido, tenta preservar somente se o content aparecer no remaining
      {
        const contentStr = frag.content ?? "";
        const idx = p.indexOf(contentStr, cursor);
        if (idx !== -1) {
          // se houver gap entre cursor e idx, adiciona como p
          if (idx > cursor) {
            const between = p.slice(cursor, idx);
            if (between.trim() !== "") updatedParagraph.push({ type: "p", content: between });
          }
          updatedParagraph.push(frag);
          cursor = idx + contentStr.length;
        } else {
          // não existe mais no texto -> removido
        }
      }
    } // end for existing

    // se sobrou texto não consumido, mantê-lo como parágrafo final no bloco
    if (cursor < p.length) {
      const tail = p.slice(cursor);
      if (tail.trim() !== "") {
        // se o último fragmento do updatedParagraph for "p", concatena
        const last = updatedParagraph[updatedParagraph.length - 1];
        if (last && last.type === "p") {
          last.content = (last.content || "") + tail;
        } else {
          updatedParagraph.push({ type: "p", content: tail });
        }
      }
    }

    if (updatedParagraph.length > 0) newJson.push(updatedParagraph);
  });

  setJsonOutput(newJson);
};




  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      setWords((prevWords) => [...prevWords, inputValue.trim()]);
      setInputValue("");
    }
  };

  const removeTag = (index: number) => {
    setWords((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    // Gera o download do JSON
    const blob = new Blob([JSON.stringify(jsonOutput, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug ?? "post"}-content.json`;
    a.click();
    URL.revokeObjectURL(url);
// Aqui monta o JSON final com as demais chaves
    onSave({
      slug,
      content: jsonOutput,
    });
  };

const applyList = (type: "ol" | "ul") => {
  const textarea = textareaRef.current;
  if (!textarea) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  let running = 0;
  const selectedIndexes: number[] = [];

  // Descobre quais blocos estão dentro da seleção
  jsonOutput.forEach((para, idx) => {
    let paraTextLength = 0;

    if (para[0]?.type === "ol" || para[0]?.type === "ul") {
    // garante que items existe
    paraTextLength = (para[0].items ?? []).reduce((sum, i) => sum + (i.content?.length || 0), 0);
    } else {
    paraTextLength = para.reduce((sum, f) => sum + (f.content?.length || 0), 0);
    }

    const paraStart = running;
    const paraEnd = running + paraTextLength;

    if (paraEnd > start && paraStart < end) {
      selectedIndexes.push(idx);
    }

    running += paraTextLength + 2; // +2 para separar blocos
  });

  if (selectedIndexes.length === 0) return;

  // Gera os itens da lista
  const items: TextFragment[] = selectedIndexes.flatMap(idx => {
    const para = jsonOutput[idx];

    if (!para || para.length === 0) return [];

    // Se já for lista, usamos seus itens
    if (para[0].type === "ol" || para[0].type === "ul") {
      return para[0].items ?? [];
    }

    // Se for parágrafo, transformamos cada fragmento em li
    return para.map(f => ({
      type: "li",
      content: f.content,
      class: type === "ol" ? "ml-4 list-decimal" : "ml-4 list-disc",
    }));
  });

  if (items.length === 0) return;

  const listFragment: TextFragment = {
    type,
    items,
    class: "list-inside",
    content: "",
  };

  const newJson = [...jsonOutput];
  const firstIdx = selectedIndexes[0];
  newJson[firstIdx] = [listFragment];

  // Remove os demais blocos selecionados
  for (let i = 1; i < selectedIndexes.length; i++) {
    newJson[selectedIndexes[i]] = [];
  }

  setJsonOutput(newJson.filter(p => p.length > 0));
};




  const handleEditorKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const textarea = e.currentTarget;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (e.key === "Enter" && e.shiftKey) return; // Shift+Enter mantém \n

    if (e.key === "Enter") {
      e.preventDefault();
      const before = content.slice(0, start);
      const after = content.slice(end);

      const newText = before + "\n\n" + after;
      setContent(newText);

      requestAnimationFrame(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      });

      syncJsonFromTextarea(newText);
    }
  };

const prepareSelectionForLink = (): { paraIndex: number, before: TextFragment[], middle: TextFragment[], after: TextFragment[] } | null => {
  const textarea = textareaRef.current;
  if (!textarea) return null;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  if (start === end) return null;

  const paragraphs = content.split(/\n\s*\n/);
  let running = 0;
  let paraIndex = 0;

  for (let i = 0; i < paragraphs.length; i++) {
    const paraLen = paragraphs[i].length + 2;
    if (start < running + paraLen) {
      paraIndex = i;
      break;
    }
    running += paraLen;
  }

  const paraStart = running;
  const relativeStart = start - paraStart;
  const relativeEnd = end - paraStart;

  const currentPara = jsonOutput[paraIndex] ?? [{ type: "p", content: paragraphs[paraIndex] }];

  const before: TextFragment[] = [];
  const middle: TextFragment[] = [];
  const after: TextFragment[] = [];
  let acc = 0;

  for (const frag of currentPara) {
    const fragText = frag.content;
    const fragLen = fragText.length;
    const fragStart = acc;
    const fragEnd = acc + fragLen;
    acc += fragLen;

    if (fragEnd <= relativeStart) {
      before.push(frag);
    } else if (fragStart >= relativeEnd) {
      after.push(frag);
    } else {
      const localStart = Math.max(0, relativeStart - fragStart);
      const localEnd = Math.min(fragLen, relativeEnd - fragStart);

      const beforePart = fragText.slice(0, localStart);
      const middlePart = fragText.slice(localStart, localEnd);
      const afterPart = fragText.slice(localEnd);

      if (beforePart) before.push({ ...frag, content: beforePart });
      if (middlePart) middle.push({ ...frag, content: middlePart });
      if (afterPart) after.push({ ...frag, content: afterPart });
    }
  }

  return { paraIndex, before, middle, after };
};

// Função separada para preparar o link
const handlePrepareLink = () => {
  const prepared = prepareSelectionForLink();
  if (!prepared) return;

  setPendingLink(prepared);   // guarda trecho selecionado
  setLinkOpen(true);          // abre modal
};

const handleLinkSelected = (url: string) => {
  if (!pendingLink) return;

  const { paraIndex, before, middle, after } = pendingLink;

  const linkFragment: TextFragment = {
    type: "a",
    content: middle.map(f => f.content).join(""),
    class: "",
    items: undefined,
  };
  (linkFragment as TextFragment).src = url;

  const newParagraph = [...before, linkFragment, ...after];
  const newJson = [...jsonOutput];
  newJson[paraIndex] = newParagraph;

  setJsonOutput(newJson);
  setPendingLink(null);
  setLinkOpen(false);
};


  // --- Formatação inline e de parágrafo
  const applyFormat = (format: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    if (start === end && !["h1", "h2", "left", "center", "right"].includes(format)) return;

    const beforeText = content.slice(0, start);
    const paragraphSeparatorRegex = /\n\s*\n/;
    const allParagraphs = content.split(paragraphSeparatorRegex);

    const paragraphIndex = beforeText.split(paragraphSeparatorRegex).length - 1;
    const safeIndex = Math.max(0, Math.min(paragraphIndex, allParagraphs.length - 1));
    const paragraphText = allParagraphs[safeIndex];

    let running = 0;
    for (let i = 0; i < safeIndex; i++) running += (allParagraphs[i]?.length ?? 0) + 2;
    const paragraphStart = running;

    const relativeStart = start - paragraphStart;
    const relativeEnd = end - paragraphStart;

    const currentParagraph = jsonOutput[safeIndex] ?? [{ type: "p", content: paragraphText }];

    // --- PARÁGRAFO
    if (["h1", "h2"].includes(format)) {
      const classForHeading = format === "h1" ? "text-4xl font-bold" : "text-2xl font-semibold";
      const newFrag: TextFragment = { type: format, content: paragraphText, class: classForHeading };
      const newJson = [...jsonOutput];
      newJson[safeIndex] = [newFrag];
      setJsonOutput(newJson);
      return;
    }

    if (["left", "center", "right"].includes(format)) {
      const className = format === "left" ? "text-left" : format === "center" ? "text-center" : "text-right";
      const newJson = [...jsonOutput];
      newJson[safeIndex] = currentParagraph.map((f) => ({ ...f, class: className }));
      setJsonOutput(newJson);
      return;
    }

    // --- INLINE
    const updated: TextFragment[] = [];
    let accIndex = 0;
    for (const frag of currentParagraph) {
      const fragText = frag.content;
      const fragLen = fragText.length;
      const fragStart = accIndex;
      const fragEnd = accIndex + fragLen;
      accIndex += fragLen;

      if (fragEnd <= relativeStart || fragStart >= relativeEnd) {
        updated.push(frag);
        continue;
      }

      const localStart = Math.max(0, relativeStart - fragStart);
      const localEnd = Math.min(fragLen, relativeEnd - fragStart);

      const beforePart = fragText.slice(0, localStart);
      const middlePart = fragText.slice(localStart, localEnd);
      const afterPart = fragText.slice(localEnd);

      if (beforePart) updated.push({ ...frag, content: beforePart });

      if (middlePart) {
        updated.push({
          type: format,
          content: middlePart,
          class: frag.class,
        });
      }

      if (afterPart) updated.push({ ...frag, content: afterPart });
    }

    const newJson = [...jsonOutput];
    newJson[safeIndex] = updated;
    setJsonOutput(newJson);
  };

  const handleAction = (action: EditorAction) => {
    switch (action) {
      case "bold": applyFormat("strong"); break;
      case "italic": applyFormat("em"); break;
      case "underline": applyFormat("u"); break;
      case "strike": applyFormat("s"); break;
      case "h1": applyFormat("h1"); break;
      case "h2": applyFormat("h2"); break;
      case "h3": applyFormat("h3"); break;
      case "h4": applyFormat("h4"); break;
      case "align-left": applyFormat("left"); break;
      case "align-center": applyFormat("center"); break;
      case "align-right": applyFormat("right"); break;
      case "code": applyFormat("code"); break;
      case "pre": applyFormat("pre"); break;
      case "ordered-list": applyList("ol"); break;
      case "unordered-list": applyList("ul"); break;
      case "img": handleOpenImageDialog(); break;
      case "link": handlePrepareLink(); break;
      default: alert("Action not implemented:" + action);
    }
  };

    const renderPreview = () => {
    if (!jsonOutput || jsonOutput.length === 0)
        return <div className="text-center py-10 text-muted-foreground"><p>Comece a escrever para ver a visualização.</p></div>;

    return (
        <div>
        {jsonOutput.map((para, pi) => {
            // cabeçalhos
            if (para.length === 1 && /^h[1-6]$/.test(para[0].type)) {
            const frag = para[0] as TextFragment;
            const className = frag.class ?? "";
            switch (frag.type) {
                case "h1": return <h1 key={pi} className={className}>{frag.content}</h1>;
                case "h2": return <h2 key={pi} className={className}>{frag.content}</h2>;
                case "h3": return <h3 key={pi} className={className}>{frag.content}</h3>;
                case "h4": return <h4 key={pi} className={className}>{frag.content}</h4>;
                default: return <p key={pi} className={className}>{frag.content}</p>;
            }
            }

            return para.map((f, fi) => {
            const key = `${pi}-${fi}`;
            if (f.type === "ol" || f.type === "ul") {
                const listFrag = f as TextFragment;
                const ListTag = f.type; // 'ol' ou 'ul'
                return (
                <ListTag key={key} className={listFrag.class}>
                    {listFrag?.items?.map((li, liIndex) => (
                    <li key={liIndex} className={li.class}>{li.content}</li>
                    ))}
                </ListTag>
                );
            }

            switch (f.type) {
                case "strong": return <strong key={key}>{f.content}</strong>;
                case "em": return <em key={key}>{f.content}</em>;
                case "u": return <u key={key}>{f.content}</u>;
                case "s": return <s key={key}>{f.content}</s>;
                default: return <span key={key}>{f.content}</span>;
            }
            });
        })}
        </div>
    );
    };


  return (
    <article className="container mx-auto max-w-5xl">
      <div className="flex justify-between items-center mr-4">
        <TitleSubtitle
          title={mode === "edit" ? "Editar postagem" : "Adicionar postagem"}
          subtitle={mode === "edit" ? `Editando: ${slug}` : "Crie e edite seus posts do site"}
        />
        <Button variant="outline" size="lg" onClick={handleSave}>
          <Save className="h-5 w-5" />
          Salvar
        </Button>
      </div>

      <ImageUploadDialog open={open} setOpen={setOpen} onSelect={handleImageSelected} />
      <LinkDialog open={linkOpen} setOpen={setLinkOpen} onSelect={handleLinkSelected}/>

      <div className="my-4">
        <div className="flex flex-row gap-4">
          <Select>
            <SelectTrigger className="w-full"><SelectValue placeholder="Selecione a aba" /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Abas do site</SelectLabel>
                {abasNames.map((aba, idx) => <SelectItem key={idx} value={aba}>{capitalize(aba)}</SelectItem>)}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-full"><SelectValue placeholder="Selecione o status" /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Status das postagens</SelectLabel>
                {statusNames.map((s, idx) => <SelectItem key={idx} value={s}>{capitalize(s)}</SelectItem>)}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="my-4 flex flex-row gap-4">
          <Input type="text" placeholder="Título da postagem" />
          <Input type="text" placeholder="Nome do autor" />
        </div>

        <div className="my-4 flex flex-row gap-4">
          <Input type="text" placeholder="Descrição da postagem" />
        </div>

        <div>
          <Input
            type="text"
            placeholder="Tecnologias utilizadas"
            className="text-xl py-6 font-medium"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {words.map((word, index) => (
            <span key={index} className="inline-flex items-center px-2 py-1 m-1 rounded-full bg-blue-600 text-white">
              {word}
              <X size={15} className="ml-1 cursor-pointer" onClick={() => removeTag(index)} />
            </span>
          ))}
        </div>

        <Card className="my-4">
          <CardContent className="p-0">
            <Tabs defaultValue="editor" className="w-full -mt-6" onValueChange={setActiveTab}>
              <div className="flex items-center justify-between border-b px-4">
                <TabsList className="h-auto p-0 bg-transparent">
                  <TabsTrigger value="editor" className={`px-4 py-3 rounded-none ${activeTab==="editor"?"border-b-(--tab-active) border-b-4":"border-transparent"}`}>Editor</TabsTrigger>
                  <TabsTrigger value="preview" className={`px-4 py-3 rounded-none ${activeTab==="preview"?"border-b-(--tab-active) border-b-4":"border-transparent"}`}>Visualização</TabsTrigger>
                  <TabsTrigger value="image" className={`px-4 py-3 rounded-none ${activeTab==="image"?"border-b-(--tab-active) border-b-4":"border-transparent"}`}>Imagem de capa</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="editor" className="p-0 m-0">
                <div className="border-b p-2 flex flex-wrap gap-1 bg-muted/40">
                  {editorItems.map((item, i) =>
                    item.type === "separator" ? <Separator key={i} orientation="vertical" className="mx-1 h-6 self-center" /> :
                    <Tooltip key={i}><TooltipTrigger asChild><Button onClick={() => handleAction(item.action)}><item.icon /></Button></TooltipTrigger><TooltipContent>{item.label}</TooltipContent></Tooltip>
                  )}
                </div>

                <Textarea
                  ref={textareaRef}
                  className="min-h-[60vh] p-4 rounded-none border-0 resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Comece a escrever aqui..."
                  value={content}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContent(val);
                    syncJsonFromTextarea(val);
                  }}
                  onKeyDown={handleEditorKey}
                />
              </TabsContent>

              <TabsContent value="preview" className="m-0 p-6 text-wrap">
                <div className="prose max-w-none whitespace-pre-wrap overflow-hidden">{renderPreview()}</div>
              </TabsContent>

              <TabsContent value="image" className="m-0 p-6">
                <div style={{ width: "400px", marginTop: "10px" }}>
                  <h1>Aqui ficará a imagem de capa</h1>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </article>
  );
}
