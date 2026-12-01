import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Sistema Acadêmico</h1>

      <div className="home-cards">
        <div className="home-card">
          <h2>Alunos</h2>
          <Link href="/alunos" className="botao">Visualizar</Link>
        </div>

        <div className="home-card">
          <h2>Cursos</h2>
          <Link href="/cursos" className="botao">Visualizar</Link>
        </div>

        <div className="home-card">
          <h2>Professores</h2>
          <Link href="/professores" className="botao">Visualizar</Link>
        </div>
      </div>
    </div>
  );
}
