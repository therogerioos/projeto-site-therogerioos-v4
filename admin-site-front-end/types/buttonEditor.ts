import type { LucideIcon } from "lucide-react";

export type EditorAction =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "bold"
  | "italic"
  | "underline"
  | "strike"
  | "code"
  | "pre"
  | "ordered-list"
  | "unordered-list"
  | "align-left"
  | "align-center"
  | "align-right"
  | "img"
  | "link"
  | "iframe"
  | "blockquote"
  | "table"
  | "details";


export interface ButtonEditor {
  type: "button";
  icon: LucideIcon;
  label: string;
  action: EditorAction;
}

export interface Separator {
  type: "separator";
}

export type EditorItem = ButtonEditor | Separator;