import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";



export function Section1Saudacao() {

    return (
      <section className="relative py-20 md:py-32 px-4 overflow-hidden">
        <div className={`container mx-auto max-w-4xl relative z-10 transition-all duration-1000`}>
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex-1 text-center md:text-left -mt-2 md:mt-10 lg:mt-0">
              <div className="flex flex-col justify-center items-start flex-nowrap">
                <h1 className="text-[50px] md:text-[70px] lg:text-[6rem] font-bold -mb-5 lg:-mb-10" data-aos="fade-up" data-aos-duration="500">Olá,</h1>
                <h3 className="text-[30px] md:text-[45px] lg:text-[3rem] font-bold" data-aos="fade-up" data-aos-duration="500" data-aos-delay="200">sou Rogerio Oliveira!</h3>
                <h5 className="text-[20px] md:text-[30px] lg:text-[2rem]" data-aos="zoom-in" data-aos-duration="500" data-aos-delay="300">Desenvolvedor de Sistemas</h5>
              </div>
              <Button 
                size="lg" 
                className="text-lg my-4 bg-(--cor-texto) hover:bg-gray-400/90 hover:text-white text-(--tema) cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="600"
              >
                <Link href="/portfolio">
                <div className="flex justify-center items-center gap-2">
                  Ver Portfólio
                  <ArrowRight className="h-4 w-4" />
                </div>
                </Link>
              </Button>
            </div>
            <div className="shrink-0">
              <div className="w-full h-full flex justify-center items-center lg:mt-0 mt-5" data-aos="zoom-in-up" data-aos-delay="400">
                <div className="relative w-70 h-70 lg:w-80 lg:h-80 rounded-full overflow-hidden bg-gray-400">
                  <Image
                    src="/avatar-1.svg"
                    alt="Imagem recortada"
                    width={100}
                    height={100}
                    loading="eager"
                    className="absolute top-2 bottom-0 w-90 h-90 lg:w-100 lg:h-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>     
    )
}