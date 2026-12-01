"use client";

import { useState, useEffect } from "react";
import CursoCard from "../../components/CursoCard";

export default function Cursos() {
  const [cursos, setCursos] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/cursos")
      .then((resposta) => resposta.json())
      .then((dados) => setCursos(dados))
      .catch(() => setErro("Não foi possível carregar os cursos. O backend está rodando?"));
  }, []);

  return (
    <div>
      <h1>Cursos</h1>

      {erro && <p className="erro">{erro}</p>}

      <div className="lista">
        {cursos.map((curso) => (
          <CursoCard key={curso.id} nome={curso.nome} duracao={curso.duracao} />
        ))}
      </div>
    </div>
  );
}
