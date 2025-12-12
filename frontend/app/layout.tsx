import type { Metadata } from "next";
import { EB_Garamond, Source_Serif_4, Lora } from "next/font/google";
import { ThemeProvider } from "./contexts/ThemeContext";

const ebGaramond = EB_Garamond({
  variable: "--EbGaramond",
  subsets: ["latin"],
});

const sourceS4 = Source_Serif_4({
  variable: "--SourceS4",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--Lora",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "SolutionsCompany - Consulta de Estoque",
  description: "Sistema de consulta de estoque de produtos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={`${ebGaramond.variable} ${sourceS4.variable} ${lora.variable}`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
