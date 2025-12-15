import { useEffect, useRef } from "react";
import hljs from "highlight.js";
import "highlight.js/styles/atom-one-dark.css";
import { Fragment } from "../types/project";

interface PreReactProps {
  fragment: Fragment;
}

export function PreReact({ fragment }: PreReactProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ref.current) {
      hljs.highlightElement(ref.current);
    }
  }, [fragment.content]);

  return (
    <div className={`code-${fragment.direction}`}>
      <pre
        style={{
          overflowX: "auto",
          borderRadius: "8px",
          marginTop: "1rem",
          marginBottom: "2rem",
          padding: "1rem",
          background: "#181c23",
          position: "relative",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {fragment.legend && (
          <p
            style={{
              color: "#fff",
              fontSize: "13px",
              position: "absolute",
              top: "-7px",
              left: "20px",
            }}
          >
            {fragment.legend}
          </p>
        )}

        <code ref={ref} className={fragment.language}>
          {fragment.content}
        </code>
      </pre>
    </div>
  );
}
