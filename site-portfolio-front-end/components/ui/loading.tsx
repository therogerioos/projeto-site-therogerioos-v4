"use client";

import { useRandomPhrase } from "@/lib/useRandomPhrase";
import { frasesLoading } from "@/lib/frasesLoading";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


export default function LoadingScreen() {
    const frase = useRandomPhrase(frasesLoading, 3000);
  return (
    <section className="py-30 lg:py-10 px-4 bg-(--tema) mb-30">
        <div className='container mx-auto max-w-6xl'>
            <div className='mt-5' data-aos="zoom-in" data-aos-duration="800" data-aos-delay="300">
                <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-(--texto)" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">{frase}</h1>
                <DotLottieReact
                    src="https://lottie.host/8c4d16d3-c200-424f-b806-cbc3918b1c27/pNh2p7NuJC.lottie"
                    loop
                    autoplay
                />
            </div>

        </div>
    </section>
  );
};