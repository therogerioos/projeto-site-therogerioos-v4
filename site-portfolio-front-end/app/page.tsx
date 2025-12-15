import { Section1Saudacao } from "@/components/sections/home/section1Saudacao";
import { Section2Habilidades } from "@/components/sections/home/section2Habilidades";
import { Section3ProjetosResumo } from "@/components/sections/home/section3ProjetosResumo";
import { Section4Mais } from "@/components/sections/home/section4Mais";


export default function Home() {
  return (
    <div className="min-h-screen container mx-auto">
      <Section1Saudacao/>
      <Section2Habilidades/>
      <Section3ProjetosResumo/>
      <Section4Mais/>
    </div>
  );
}
