"use client"
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SwitchFeat } from "../features/switch-feat";
import { usePathname } from "next/navigation";
import { abas } from "@/list/abas";

export function AppHeader() {
  const pathname = usePathname();
  const abaAtual = abas.find(aba => aba.path === pathname);

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) bg-(--header) text-(--text-color) rounded-t-xl">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="my-7 cursor-pointer" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-12 border-b-(--sidebar-custom)"
        />
        <div>
          <h1 className="text-xl font-bold">{abaAtual?.title ?? ""}</h1>
          <h3 className="text-base font-medium">{abaAtual?.subtitle ?? ""}</h3>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <SwitchFeat/>
        </div>
      </div>
    </header>
  )
}
