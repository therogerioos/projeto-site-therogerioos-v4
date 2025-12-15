import React from "react";
import type { Fragment, EditorLine, TableFragment, Project } from "../types/project";
import { PreReact } from "./PreReact";
import toEmbedUrl from "../../lib/function";
import SafeImage from "./SafeImage";
import { Lightbulb } from "lucide-react";

/* ------------------------------------------------------
   Função principal
-------------------------------------------------------*/
export function renderBlocks(post: Project): React.ReactNode[] {
  return post.content.map((line, index) => (
    <React.Fragment key={index}>{renderBlock(line)}</React.Fragment>
  ));
}

/* ------------------------------------------------------
   Renderiza um bloco (linha do editor)
-------------------------------------------------------*/
function renderBlock(line: EditorLine): React.ReactNode {
    // LISTAS (<ul> / <ol>)
    if (line.length === 1 && (line[0].type === "ul" || line[0].type === "ol")) {
        return renderList(line[0]);
    }

    // DETAILS
    if (line.length === 1 && line[0].type === "details") {
        return renderDetails(line[0]);
    }

    // SUMMARY standalone (raro, mas suportado)
    if (line.length === 1 && line[0].type === "summary") {
        return <summary className={line[0].class}>{line[0].content}</summary>;
    }


  if (line.length === 1 && line[0].type === "iframe") {
    return renderIframe(line[0]);
  }

    if (line.length === 1 && /^h[1-6]$/.test(line[0].type)) {
    return renderHeading(line[0]);
    }

  // TABELA
  if (line.length === 1 && line[0].type === "table") {
    return renderTable(line[0] as TableFragment);
  }

  // BLOCO DE CÓDIGO
  if (line.length === 1 && line[0].type === "pre") {
    return <PreReact fragment={line[0]} />;
  }

  // BLOCOS STANDALONE (img, blockquote etc)
  if (line.length === 1 && isStandaloneBlock(line[0].type)) {
    return renderStandalone(line[0]);
  }

  // PARÁGRAFO NORMAL
  return renderParagraph(line);
}

/* ------------------------------------------------------
   <ul> / <ol>
-------------------------------------------------------*/
function renderList(fragment: Fragment): React.ReactNode {
  const Tag = fragment.type as keyof HTMLElementTagNameMap;

  return (
    <Tag className={fragment.class}>
      {fragment.items?.map((item, idx) => (
        <li key={idx} className={item.class}>
          {item.content}
        </li>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------
   TABELA
-------------------------------------------------------*/
function renderTable(fragment: TableFragment): React.ReactNode {
  return (
    <table className={fragment.class}>
      {/* HEAD */}
      {fragment.thead && (
        <thead>
          {fragment.thead.map((row, rIndex) => (
            <tr key={rIndex} className={row.class}>
              {row.cells.map((cell, cIndex) => (
                <th key={cIndex} className={cell.class}>
                  {Array.isArray(cell.content)
                    ? cell.content.map((frag, i) => (
                        <React.Fragment key={i}>
                          {renderInline(frag)}
                        </React.Fragment>
                      ))
                    : renderInline(cell.content)}
                </th>
              ))}
            </tr>
          ))}
        </thead>
      )}

      {/* BODY */}
      {fragment.tbody && (
        <tbody>
          {fragment.tbody.map((row, rIndex) => (
            <tr key={rIndex} className={row.class}>
              {row.cells.map((cell, cIndex) => {
                const Tag = cell.header ? "th" : "td";

                return (
                  <Tag key={cIndex} className={cell.class}>
                    {Array.isArray(cell.content)
                      ? cell.content.map((frag, i) => (
                          <React.Fragment key={i}>
                            {renderInline(frag)}
                          </React.Fragment>
                        ))
                      : renderInline(cell.content)}
                  </Tag>
                );
              })}
            </tr>
          ))}
        </tbody>
      )}
    </table>
  );
}


/* ------------------------------------------------------
   Parágrafos normais
-------------------------------------------------------*/
function renderParagraph(line: EditorLine): React.ReactNode {
  return (
    <p className={line[0]?.class || ""}>
      {line.map((fragment, idx) => (
        <React.Fragment key={idx}>{renderInline(fragment)}</React.Fragment>
      ))}
    </p>
  );
}

function renderHeading(fragment: Fragment | string): React.ReactNode {

    if (!fragment) return "";

    if (typeof fragment === "string") return fragment;

    const type = fragment.type;

    if (/^h[1-6]$/.test(type)) {
        const Tag = type as keyof HTMLElementTagNameMap;
        return <Tag className={fragment.class}>{fragment.content}</Tag>;
    }

    return fragment.content;

}

/* ------------------------------------------------------
   Inline elements
-------------------------------------------------------*/
function renderInline(fragment: Fragment | string): React.ReactNode {
  if (!fragment) return "";

  if (typeof fragment === "string") return fragment;

  const type = fragment.type;

  // Texto puro
  if (!type || type === "text") return fragment.content;

  // Tags inline
  const inlineTags = [
    "strong", "em", "span", "b", "i", "u", "s",
    "mark", "small", "sub", "sup", "code", "a", "summary"
  ];

  if (inlineTags.includes(type)) {
    const Tag = type as keyof HTMLElementTagNameMap;
    return <Tag className={fragment.class}>{fragment.content}</Tag>;
  }

  return fragment.content;
}

/* ------------------------------------------------------
   Standalone blocks
-------------------------------------------------------*/
function renderStandalone(fragment: Fragment): React.ReactNode {
  const Tag = fragment.type as keyof HTMLElementTagNameMap;

  switch (fragment.type) {
    case "img":
        return (
            <div className="w-full">
                <SafeImage src={fragment.content} alt="imagem" width={1200} height={800} className={`rounded-xl ${fragment.class || ""}`} quality={75} sizes="(max-width: 768px) 100vw, 50vw"/>
            </div>
        );

    case "blockquote":
      return (
        <blockquote className={`blockquote-site ${fragment.class || ""}`}>
            <div className="blockquote-icon">
                <Lightbulb size={40}/>
                <h5>Dica:</h5>
            </div>
            <div>
                {fragment.content}
            </div>
        </blockquote>
      );

    case "hr":
      return <hr className={fragment.class} />;

    default:
      return (
        <Tag className={fragment.class}>{fragment.content || ""}</Tag>
      );
  }
}

/* ------------------------------------------------------
   iframe
-------------------------------------------------------*/
function renderIframe(fragment: Fragment): React.ReactNode {
  const rawSrc = fragment.src || fragment.content;
  const src = toEmbedUrl(rawSrc);

  return (
    <iframe
      src={src}
      className={fragment.class}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      style={{
        width: "100%",
        border: "none",
        aspectRatio: "16 / 9",
        borderRadius: "12px",
      }}
    />
  );
}

function renderDetails(fragment: Fragment): React.ReactNode {
  return (
    <details className={fragment.class}>
      {fragment.children?.map((child, idx) => (
        <React.Fragment key={idx}>{renderBlock([child])}</React.Fragment>
      ))}
    </details>
  );
}

/* ------------------------------------------------------
   Identifica standalone blocks
-------------------------------------------------------*/
function isStandaloneBlock(type: string): boolean {
  return [
    "img", "figure", "blockquote", "hr",
    "details",
    "div", "section", "article", "aside",
    "nav", "header", "footer"
  ].includes(type);
}
