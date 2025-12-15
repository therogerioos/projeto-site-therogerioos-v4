import { EditorItem } from "@/types/buttonEditor";
import { AlignCenter, AlignLeft, AlignRight, Bold, Code, Code2, FileBox, Heading1, Heading2, Heading3, Heading4, ImageIcon, Italic, LinkIcon, List, ListOrdered, Quote, SquarePlay, Strikethrough, Table2, Underline } from "lucide-react";


export const editorItems: EditorItem[] = [
    { type: "button", icon: Heading1, label: "Texto H1", action: "h1" },
    { type: "button", icon: Heading2, label: "Texto H2", action: "h2" },
    { type: "button", icon: Heading3, label: "Texto H3", action: "h3" },
    { type: "button", icon: Heading4, label: "Texto H4", action: "h4" },
    { type: "separator" },
    { type: "button", icon: Bold, label: "Negrito", action: "bold" },
    { type: "button", icon: Italic, label: "Itálico", action: "italic" },
    { type: "button", icon: Underline, label: "Sublinhado", action: "underline" },
    { type: "button", icon: Strikethrough, label: "Riscado", action: "strike" },
    { type: "separator" },
    { type: "button", icon: Code, label: "Código Inline", action: "code" },
    { type: "button", icon: Code2, label: "Bloco de código", action: "pre" },
    { type: "separator" },
    { type: "button", icon: ListOrdered, label: "Lista ordenada", action: "ordered-list" },
    { type: "button", icon: List, label: "Lista não ordenada", action: "unordered-list" },
    { type: "separator" },
    { type: "button", icon: AlignLeft, label: "Alinhar à esquerda", action: "align-left" },
    { type: "button", icon: AlignCenter, label: "Centralizar", action: "align-center" },
    { type: "button", icon: AlignRight, label: "Alinhar à direita", action: "align-right" },
    { type: "separator" },
    { type: "button", icon: ImageIcon, label: "Imagem", action: "img" },
    { type: "button", icon: LinkIcon, label: "Link", action: "link" },
    { type: "button", icon: SquarePlay, label: "Iframe / Vídeo", action: "iframe" },
    { type: "separator" },
    { type: "button", icon: Quote, label: "Blockquote", action: "blockquote" },
    { type: "button", icon: Table2, label: "Tabela", action: "table" },
    { type: "button", icon: FileBox, label: "Details / Spoiler", action: "details" },
];