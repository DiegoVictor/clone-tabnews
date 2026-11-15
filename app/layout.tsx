import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clone TabNews IA",
  description: "Implementação do TabNews para o curso.dev",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
