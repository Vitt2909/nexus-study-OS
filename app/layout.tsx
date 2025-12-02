import "./globals.css";
import { StudyProvider } from "../context/StudyProvider";

export const metadata = {
  title: "Painel de Estudos - Trilha Startup & Gestao",
  description: "Dashboard de estudos com 8 semanas, progresso, XP e monitor",
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html lang="pt-BR">
      <body>
        <StudyProvider>{children}</StudyProvider>
      </body>
    </html>
  );
}

