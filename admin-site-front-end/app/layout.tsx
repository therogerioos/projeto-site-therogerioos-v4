import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import { ThemeProvider } from "@/components/theme-provider";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scriba by THEROGERIOOS",
  description: "Gerenciador de postagens do site therogerioos.com",
  icons: {
    icon: "/icon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${cairo.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <SidebarProvider>
            <div className="flex h-screen w-full bg-(--sidebar-custom)">
              <AppSidebar/>
              <div className="flex flex-col flex-1 bg-(--bg) text-(--text-color) mx-4 my-4 rounded-2xl overflow-hidden shadow-md">
                <AppHeader/>
                <main className="flex-1 p-4 overflow-y-auto">
                  {children}
                </main>
              </div>
            </div>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
