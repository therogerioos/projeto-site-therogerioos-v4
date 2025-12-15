"use client"
import { BookOpen, FileText, FolderKanban, Home, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";


export default function MobileMenu() {
    const pathname = usePathname();

    const listLinks = [

        {
            href: "/portfolio",
            name: "Portfólio",
            icon: FolderKanban,
        },
        {
            href: "/tutoriais",
            name: "Tutoriais",
            icon: BookOpen,
        },
        {
            href: "/",
            name: "Início",
            icon: Home,
        },
        {
            href: "/curriculo",
            name: "Currículo",
            icon: FileText,
        },
        {
            href: "/sobre",
            name: "Sobre",
            icon: User,
        }
    ]
  return (
    <>
    <header className="lg:hidden fixed top-0 left-0  w-full h-16 bg-(--cor-header) shadow-inner flex items-center justify-around z-50">
        <span className="text-3xl font-bold select-none " data-aos="fade-down" data-aos-duration="500">THEROGERIOOS</span>
    </header>
    <nav className="lg:hidden fixed bottom-0 left-0 w-full h-16 bg-(--cor-header) shadow-inner flex items-center justify-around z-50">
        {listLinks.map((item, index) => (
            <div key={index} className="flex flex-col items-center" >
                <Link
                    href={item.href}
                    className={`
                    flex items-center justify-center 
                    w-12 h-12
                    rounded-full 
                    transition-all duration-300
                    ${pathname === item.href
                        ? "bg-(--tema) text-white z-20 border-2 border-(--cor-header) -translate-y-3 scale-110"
                        : "text-gray-400 hover:text-gray-200"
                    }
                    `}
                >
                    <item.icon className="h-6 w-6" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={`${index * 200}ms`}/>
                </Link>
                {pathname === item.href && (
                    <span className="text-xs mt-1 text-white font-medium -translate-y-2">
                    {item.name}
                    </span>
                )}
            </div>
        ))}
    </nav>
    </>
  );
}
