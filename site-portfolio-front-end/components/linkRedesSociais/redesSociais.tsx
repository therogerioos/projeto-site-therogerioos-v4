"use client"
import {
  GithubLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  TiktokLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";

export function RedesSociais() {

    const listRedesSociais = [
        {
            href: "https://github.com/therogerioos", 
            icon: GithubLogoIcon, 
            personalizacao: "text-gray-400 hover:text-white hover:scale-120 transition-transform duration-300"
        },
        {
            href: "https://www.linkedin.com/in/rogeriooliveiradossantos/", 
            icon: LinkedinLogoIcon, 
            personalizacao: "text-gray-400 hover:text-white hover:scale-120 transition-transform duration-300"
        },
        {
            href: "https://www.instagram.com/therogerioos_dev/", 
            icon: InstagramLogoIcon, 
            personalizacao: "text-gray-400 hover:text-white hover:scale-120 transition-transform duration-300"
        },
        {
            href: "https://www.tiktok.com/@therogerioos", 
            icon: TiktokLogoIcon, 
            personalizacao: "text-gray-400 hover:text-white hover:scale-120 transition-transform duration-300"
        },
        {
            href: "https://www.youtube.com/@therogerioos", 
            icon: YoutubeLogoIcon, 
            personalizacao: "text-gray-400 hover:text-white hover:scale-120 transition-transform duration-300"
        }
    ]

    return(
        <div>
            <p className="text-white flex items-center justify-center gap-3">
                {listRedesSociais.map((item, index) => (
                    <a 
                    href={item.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={item.personalizacao}
                    key={index}
                    data-aos-duration="1000" data-aos-delay={`${index * 200}ms`}>
                        <item.icon size={30}/>
                    </a>
                ))}
              </p>
        </div>

    )
}