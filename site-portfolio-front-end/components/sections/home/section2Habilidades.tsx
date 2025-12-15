"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCogs, faDatabase } from "@fortawesome/free-solid-svg-icons";
import {
  faPython,
  faWindows,
  faHtml5,
  faCss3Alt,
  faReact,
  faRust,
  faGitAlt,
  faGithub,
  faDocker,
  faJs,
  faNode,
  faJava,
} from "@fortawesome/free-brands-svg-icons";
import { useState } from "react";
import { IconAWS, IconNextjs, IconPandaspy, IconSpringBoot, IconTailwind, IconTaurijs, IconTypescript } from "@/lib/icons";


export function Section2Habilidades() {

    const [collection] = useState([
        { termo: "React", figura: faReact, figuraSVG: "", tipo: "fontAwesome" },
        { termo: "Typescript", figura: faJs, figuraSVG: IconTypescript,  tipo: "devicon" },
        { termo: "Java", figura: faJava, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "Spring Boot", figura: faJava, figuraSVG: IconSpringBoot,  tipo: "devicon" },
        { termo: "Tailwind", figura: faCss3Alt, figuraSVG: IconTailwind,  tipo: "devicon" },
        { termo: "Docker", figura: faDocker, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "API", figura: faCogs, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "Tauri.js", figura: faJs, figuraSVG: IconTaurijs,  tipo: "devicon" },
        { termo: "Rust", figura: faRust, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "Next.js", figura: faJs , figuraSVG: IconNextjs,  tipo: "devicon"},
        { termo: "Node", figura: faNode, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "HTML5", figura: faHtml5, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "CSS3", figura: faCss3Alt, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "Javascript", figura: faJs, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "Python", figura: faPython, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "Pandas", figura: faPython, figuraSVG: IconPandaspy,  tipo: "devicon" },
        { termo: "SQL", figura: faDatabase, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "Git", figura: faGitAlt, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "GitHub", figura: faGithub, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "Power BI", figura: faWindows, figuraSVG: "",  tipo: "fontAwesome" },
        { termo: "AWS", figura: faWindows, figuraSVG: IconAWS,  tipo: "devicon" }
        
        
        // Adicione mais objetos à coleção conforme necessário
    ]);

    return (
    <section className="py-20 px-4 bg-(--tema)">
        <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-(--texto)" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">Tenho habilidade em:</h2>
            <div className="flex flex-wrap justify-center gap-5">
                {collection.map((item, index) => (
                    <div key={index} className="flex flex-col items-center hover:-translate-y-2 hover:scale-110 transition-transform duration-1000" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={`${index * 100}ms`}>
                        {item.tipo === "fontAwesome" &&
                            <FontAwesomeIcon className="text-8xl px-4 py-4" icon={item.figura}/>}
                        {item.tipo === "devicon" &&
                            <div className="px-4 py-4 w-32 h-32 text-white" dangerouslySetInnerHTML={{ __html: item.figuraSVG ?? "" }}/>}
                        <a className="icon-skill-text">{item.termo}</a>
                    </div>
                ))}
            </div>
        </div>
    </section>        
    )
}