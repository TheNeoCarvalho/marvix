import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "./components/smooth-scroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marvix — Solution Tech | Acelere processos. Multiplique resultados.",
  description:
    "Soluções tecnológicas precisas para empresas B2B que buscam eficiência operacional e progressão de capital.",
  keywords: ["Marvix", "Solution Tech", "tecnologia B2B", "automação", "produtos digitais"],
  openGraph: {
    title: "Marvix — Solution Tech",
    description: "Acelere processos. Multiplique resultados.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full scroll-smooth antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,300..800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2308255e'/%3E%3Cpath d='M8 23V11l5 6 3-4 3 4 5-6v12' fill='none' stroke='%2352b575' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
