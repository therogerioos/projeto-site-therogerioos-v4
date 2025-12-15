"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AOSWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,   // permite reanimar cada vez que aparece
    });

    AOS.refresh(); // força recalcular animações
  }, [pathname]); // reinicia ao trocar de rota

  return <>{children}</>;
}
