import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import "./globals.css";
import "highlight.js/styles/atom-one-dark.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileMenu from "@/components/layout/MobileMenu";
import AOSWrapper from "@/components/ui/aos-animate";
import { Providers } from "./providers";
import ScrollToTop from "@/components/tools/ScrollTop";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});


export const metadata: Metadata = {
  title: "THEROGERIOOS",
  description: "Site pessoal do Rogerio Oliveira",
  icons: {
    icon: "/avatar-1.svg"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${leagueSpartan.className} antialiased`}
      >
        <AOSWrapper>
          <Header/>
          <Providers>
          <ScrollToTop />
          <main>{children}</main>
          </Providers>
          <Footer/>
          <MobileMenu/>
        </AOSWrapper>
      </body>
    </html>
  );
}
