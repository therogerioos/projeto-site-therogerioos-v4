import Link from "next/link";
import { RedesSociais } from "../linkRedesSociais/redesSociais";


export default function Footer() {

    return (
        <footer className="bg-(--cor-header) z-20 shadow-sm">
            <div className="container mx-auto px-10 py-10 xl:pl-30 2xl:pl-45">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4" data-aos="fade-up" data-aos-duration="500" data-aos-delay="300">Sobre mim</h3>
                        <p className="text-gray-400 lg:pr-12" data-aos="fade-up" data-aos-duration="500" data-aos-delay="400">
                            Este espaço foi criado para promover minhas criações no universo da programação e, ao mesmo tempo, ajudar no desenvolvimento de novos Jedi da programação.
                        </p>
                        <p className="mt-5" data-aos="fade-up" data-aos-duration="500" data-aos-delay="500">
                            <em>Seja o escritor de sua própria história!</em>
                        </p>
                    </div>
                    <div className="lg:ml-6">
                        <h3 className="text-lg font-semibold mb-4" data-aos="fade-up" data-aos-duration="500" data-aos-delay="600">Acesso Rápido</h3>
                        <ul className="space-y-2 text-gray-400" data-aos="fade-up" data-aos-duration="500" data-aos-delay="700">
                            <li><Link href="/" className="hover:text-white">Início</Link></li>
                            <li><Link href="/portfolio" className="hover:text-white">Portfólio</Link></li>
                            <li><Link href="/tutoriais" className="hover:text-white">Tutoriais</Link></li>
                            <li><Link href="/curriculo" className="hover:text-white">Currículo</Link></li>
                            <li><Link href="/sobre" className="hover:text-white">Sobre</Link></li>
                        </ul>
                    </div>
                    <div className="lg:ml-6">
                        <h3 className="text-lg font-semibold mb-4" data-aos="fade-up" data-aos-duration="500" data-aos-delay="800">Redes Sociais</h3>
                        <div className="flex" data-aos="fade-up" data-aos-duration="500" data-aos-delay="900">
                            <RedesSociais/>
                        </div>
                        <div className="mt-10" data-aos="fade-up" data-aos-duration="500" data-aos-delay="1000">
                            <h6 className="mb-3">Desenvolvido por:</h6>
                            <h1 className="text-3xl font-extrabold">THEROGERIOOS</h1>
                        </div>
                    </div>
                    
                </div>
                <div className="mt-8 pt-8 2xl:-ml-25 border-t border-gray-800 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} THEROGERIOOS. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    )

}