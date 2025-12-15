import { House, SquarePen, Info, Settings } from "lucide-react";
import type { Aba } from "@/types/abas";

export const abas: Aba[] = [
  {
    title: "Painel",
    subtitle: "Visualize e gerencie os posts do site",
    path: "/",
    icon: House,
  },
  {
    title: "Editor",
    subtitle: "Crie e edite os posts do site",
    path: "/editor",
    icon: SquarePen,
  },
  {
    title: "Sobre",
    subtitle: "Conheça mais sobre nossa plataforma de gerenciamento de blog",
    path: "/sobre",
    icon: Info,
  },
  {
    title: "Configurações",
    subtitle: "Gerencie as preferências do seu sistema",
    path: "/settings",
    icon: Settings,
  },
];
