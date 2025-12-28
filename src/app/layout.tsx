import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ryani Antonio - Nutricionista",
  description: "Nutricionista especializada em emagrecimento saudável, nutrição esportiva e reeducação alimentar. Agende sua consulta!",
  keywords: ["nutricionista", "nutrição", "dieta", "emagrecimento", "saúde", "alimentação saudável", "Belo Horizonte"],
  authors: [{ name: "Ryani Antonio" }],
  openGraph: {
    title: "Ryani Antonio - Nutricionista",
    description: "Transforme sua saúde com acompanhamento nutricional personalizado",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="grow">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
