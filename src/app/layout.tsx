import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/web/Navbar";
import { Footer } from "@/components/web/Footer";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nexus - Soluciones de Software",
  description: "Creamos soluciones de software a empresas pequeñas y medianas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen bg-black text-white">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
