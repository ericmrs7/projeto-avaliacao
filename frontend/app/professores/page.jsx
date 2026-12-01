"use client";

import { useState, useEffect } from "react";
import ProfessorCard from "../../components/ProfessorCard";

export default function Professores() {
  const [professores, setProfessores] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/professores")
      .then((resposta) => resposta.json())
      .then((dados) => setProfessores(dados))
      .catch(() => setErro("Não foi possível carregar os professores. O backend está rodando?"));
  }, []);

  return (
    <div>
      <h1>Professores</h1>

      {erro && <p className="erro">{erro}</p>}

      <div className="lista">
        {professores.map((professor) => (
          <ProfessorCard key={professor.id} nome={professor.nome} area={professor.area} />
        ))}
      </div>
    </div>
  );
}
