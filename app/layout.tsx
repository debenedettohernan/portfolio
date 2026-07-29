import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hernan Debenedetto | Backend Developer",
  description:
    "Sitio profesional de Hernan Debenedetto, desarrollador Java/Spring Boot y analista de sistemas con foco en ciberseguridad y aplicaciones web.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
