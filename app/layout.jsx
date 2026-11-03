import "./globals.css";

export const metadata = {
  title: "Nexora IA | Gestão empresarial inteligente",
  description:
    "Nexora IA: plataforma inteligente de gestão empresarial com agentes de IA, automação e análise de dados.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
