export interface Project {
    _id: string;
    title: string;
    subtitle: string;
    fixed: boolean;
    aba: string;
    createdAt: string;
    updatedAt: string;
    autor: string;
    userAutor: string;
    isUsedTecnology: boolean;
    tecnology: [];
    slug: string;
    imageCapa: string;
    content: EditorContent;
}

export interface Fragment {
  type: string;
  content: string;
  class?: string;
  items?: Fragment[];
  language?: string;
  legend?: string;
  src?: string; 
  direction?: "esquerda" | "direita";
  thead?: TableRow[];
  tbody?: TableRow[];
  children?: Fragment[];
}

export interface TableCell {
  content: string | Fragment[]; // pode ser string ou inline fragments
  header: boolean;
  class?: string;
}

export interface TableRow {
  cells: TableCell[];
  class?: string;
}

export interface TableFragment extends Fragment {
  type: "table";
  thead?: TableRow[];
  tbody?: TableRow[];
}

export type EditorContent = EditorLine[];
export type EditorLine = Fragment[];

export interface PaginationStore {
    total: number;
    totalPages: number;
    currentPage: number;
    limit: number;
}


export interface ProjetosPagination {
    posts: Project[];
    pagination: PaginationStore;
}
