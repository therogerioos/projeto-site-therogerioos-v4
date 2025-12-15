"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { PencilLine } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/components/ui/sidebar";
import { League_Spartan } from "next/font/google";
import { Separator } from "../ui/separator";
import { abas } from "@/list/abas";

const leagueSpartan = League_Spartan({
    variable: "--font-league-spartan",
    subsets: ["latin"],
});

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const pathname = usePathname();
    const { open } = useSidebar();

  return (
    <Sidebar collapsible="icon" {...props} className="bg-(--sidebar-custom) text-(--text-color) border-r-(--sidebar-custom)">
      <SidebarHeader className="bg-(--sidebar-custom) text-white">
        {open &&
            <div className="flex w-full h-15 justify-center items-center gap-2 px-10 py-5 my-3">
                <PencilLine size={25} />
                <h1 className="text-[30px] font-bold">Scriba</h1>
            </div>
        }
        {!open &&
            <div className="flex w-full h-15 justify-center items-center my-3">
                <PencilLine size={25} />
            </div>
        }
      </SidebarHeader>
        <Separator
          orientation="horizontal"
          className="data-[orientation=horizontal]:h-[0.5] border-b-(--sidebar-custom)"
        />
      <SidebarContent>
        {open && 
            <nav className="flex-1 pt-3 bg-(--sidebar-custom) text-(--text-color)">
                {abas.map((aba, index) => (
                    <Link key={index} href={aba.path} className={`${pathname === aba.path ? "text-white bg-(--sidebar-active)" : "text-gray-100 hover:text-black"} font-bold`}>
                        <div className={`${pathname === aba.path ? "bg-(--sidebar-active)" : ""} flex justify-start items-center gap-2 px-5 py-2 mx-3 my-3 rounded-lg hover:bg-(--sidebar-hover) `}>
                            <aba.icon size={20}/>
                            <h2 className="text-base">{aba.title}</h2>
                        </div>
                    </Link>
                ))}
            </nav>
        }
        {!open && 
            <nav className="flex-1 pt-3 bg-(--sidebar-custom) text-(--text-color)">
                {abas.map((aba, index) => (
                    <Link key={index} href={aba.path} className={`${pathname === aba.path ? "text-white bg-(--sidebar-active)" : "text-gray-100 hover:text-black"} font-bold`}>
                        <div className={`${pathname === aba.path ? "bg-(--sidebar-active)" : ""} flex justify-start items-center px-2 py-2 mx-3 my-3 rounded-lg hover:bg-(--sidebar-hover) `}>
                            <aba.icon size={25}/>
                        </div>
                    </Link>
                ))}
            </nav>
        }
      </SidebarContent>
      <SidebarFooter className={`${leagueSpartan.className} bg-(--sidebar-custom) text-white overflow-x-hidden`}>
        <div className="flex justify-center items-center my-2">
        {open && (
            <div className="transition-opacity">
                <h4 className="transition-delay duration-500 delay-300">
                by  
                </h4>

                <h1 className="transition-delay duration-500 delay-700 font-bold">
                THEROGERIOOS
                </h1>
            </div>
        )}
            {!open && 
                <div className="transition-delay duration-500 delay-500">
                    <h4>v2.0</h4>
                </div>
            }
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}