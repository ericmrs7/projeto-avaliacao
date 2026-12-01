"use client";

import { useState, useEffect } from "react";
import AlunoCard from "../../components/AlunoCard";

export default function Alunos() {
  const [alunos, setAlunos] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/alunos")
      .then((resposta) => resposta.json())
      .then((dados) => setAlunos(dados))
      .catch(() => setErro("Não foi possível carregar os alunos. O backend está rodando?"));
  }, []);

  return (
    <div>
      <h1>Alunos</h1>

      {erro && <p className="erro">{erro}</p>}

      <div className="lista">
        {alunos.map((aluno) => (
          <AlunoCard key={aluno.id} nome={aluno.nome} curso={aluno.curso} />
        ))}
      </div>
    </div>
  );
}
