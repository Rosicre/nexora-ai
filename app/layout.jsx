import "./globals.css";

export const metadata = {
  title: "Nexora IA | Auditoria inteligente de compras",
  description:
    "Encontre variações de preço, divergências entre pedidos e notas fiscais e oportunidades de negociação. Inteligência de compras com evidências e decisão sempre sua.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
