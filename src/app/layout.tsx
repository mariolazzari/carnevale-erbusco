import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Carnevale di Erbusco | Dal 1954",
  description:
    "Il Carnevale di Erbusco: una tradizione di colori, carri allegorici e comunità nel cuore della Franciacorta.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
