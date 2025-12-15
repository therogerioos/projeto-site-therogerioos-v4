"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // Scroll para o topo ao mudar de rota
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}
