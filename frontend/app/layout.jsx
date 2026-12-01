import "./globals.css";

export const metadata = {
  title: "Sistema Acadêmico",
  description: "Projeto integrado - backend + frontend"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <header className="topo">
          <a href="/">Sistema Acadêmico</a>
          <nav>
            <a href="/alunos">Alunos</a>
            <a href="/cursos">Cursos</a>
            <a href="/professores">Professores</a>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
