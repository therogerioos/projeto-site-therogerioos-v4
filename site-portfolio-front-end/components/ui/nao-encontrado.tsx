import { DotLottieReact } from '@lottiefiles/dotlottie-react';


export default function NotFoundScreen() {
  return (
    <section className="py-30 lg:py-10 px-4 bg-(--tema) mb-40">
        <div className='container mx-auto max-w-6xl'>
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-(--texto)" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">Conteúdo não localizado</h1>
            <div className='-mt-15' data-aos="zoom-in" data-aos-duration="800" data-aos-delay="300">
                <DotLottieReact
                src="https://lottie.host/a60c72b9-9a8d-4981-8306-993f1cb8e486/OmMkSx8lN6.lottie"
                loop
                autoplay
                />
            </div>
        </div>
    </section>

  );
};