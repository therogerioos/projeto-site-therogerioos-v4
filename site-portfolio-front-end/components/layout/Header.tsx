"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RedesSociais } from "../linkRedesSociais/redesSociais";

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="bg-(--cor-header) hidden lg:flex sticky top-0 z-20 shadow-sm">
            <div className="container mx-auto max-w-4xl relative z-10">
                <div className="flex justify-center items-center md:gap-10 lg:gap-15 xl:gap-30 2xl:gap-50">
                    <span className="text-3xl font-bold mt-8 ml-10 mb-8 sm:mb-0 sm:ml-0 sm:mt-2 select-none " data-aos="fade-right" data-aos-duration="500">
                        THEROGERIOOS
                    </span>
                    <nav className="flex text-xl gap-6 p-4 bg-(--cor-header) text-white">
                        <Link href="/" className={pathname === "/" ? "text-white font-bold" : "text-gray-400 font-bold hover:text-gray-300"} data-aos="fade-down" data-aos-duration="500" data-aos-delay="100">Início</Link>
                        <Link href="/portfolio" className={pathname === "/portfolio" ? "text-white font-bold" : "text-gray-400 font-bold hover:text-gray-300"} data-aos="fade-down" data-aos-duration="500" data-aos-delay="200">Portfólio</Link>
                        <Link href="/tutoriais" className={pathname === "/tutoriais" ? "text-white font-bold" : "text-gray-400 font-bold hover:text-gray-300"} data-aos="fade-down" data-aos-duration="500" data-aos-delay="300">Tutoriais</Link>
                        <Link href="/curriculo" className={pathname === "/curriculo" ? "text-white font-bold" : "text-gray-400 font-bold hover:text-gray-300"} data-aos="fade-down" data-aos-duration="500" data-aos-delay="400">Currículo</Link>
                        <Link href="/sobre" className={pathname === "/sobre" ? "text-white font-bold" : "text-gray-400 font-bold hover:text-gray-300"} data-aos="fade-down" data-aos-duration="500" data-aos-delay="500">Sobre</Link>
                    </nav>
                    <div data-aos="fade-left" data-aos-duration="1000">
                        <RedesSociais/>
                    </div>
                </div>
            </div>
        </header>
    )
    
}