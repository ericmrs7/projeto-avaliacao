import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// dados (ficam so na memoria, se reiniciar o servidor volta ao inicio)
const alunos = [
  { id: 1, nome: "Ana", curso: "Sistemas de Informação" },
  { id: 2, nome: "Carlos", curso: "ADS" },
  { id: 3, nome: "Marina", curso: "Engenharia de Software" }
];

const cursos = [
  { id: 1, nome: "Sistemas de Informação", duracao: "4 anos" },
  { id: 2, nome: "ADS", duracao: "2,5 anos" }
];

const professores = [
  { id: 1, nome: "Marcos", area: "Desenvolvimento Web" },
  { id: 2, nome: "Juliana", area: "Banco de Dados" }
];

app.get("/", (req, res) => {
  res.json({ mensagem: "API do Sistema Acadêmico funcionando" });
});

// ---------- ALUNOS ----------

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((a) => a.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  res.json(aluno);
});

app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res.status(400).json({ erro: "Informe nome e curso" });
  }

  // pega o maior id e soma 1, assim nao repete mesmo depois de excluir
  const novoId = alunos.length > 0 ? Math.max(...alunos.map((a) => a.id)) + 1 : 1;

  const novoAluno = {
    id: novoId,
    nome,
    curso
  };

  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((a) => a.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const { nome, curso } = req.body;

  if (nome) aluno.nome = nome;
  if (curso) aluno.curso = curso;

  res.json(aluno);
});

app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = alunos.findIndex((a) => a.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const removido = alunos.splice(indice, 1);
  res.json({ mensagem: "Aluno excluído com sucesso", aluno: removido[0] });
});

// ---------- CURSOS ----------

app.get("/cursos", (req, res) => {
  res.json(cursos);
});

app.get("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((c) => c.id === id);

  if (!curso) {
    return res.status(404).json({ erro: "Curso não encontrado" });
  }

  res.json(curso);
});

app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body;

  if (!nome || !duracao) {
    return res.status(400).json({ erro: "Informe nome e duracao" });
  }

  const novoId = cursos.length > 0 ? Math.max(...cursos.map((c) => c.id)) + 1 : 1;

  const novoCurso = {
    id: novoId,
    nome,
    duracao
  };

  cursos.push(novoCurso);
  res.status(201).json(novoCurso);
});

// ---------- PROFESSORES ----------

app.get("/professores", (req, res) => {
  res.json(professores);
});

app.get("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  const professor = professores.find((p) => p.id === id);

  if (!professor) {
    return res.status(404).json({ erro: "Professor não encontrado" });
  }

  res.json(professor);
});

app.post("/professores", (req, res) => {
  const { nome, area } = req.body;

  if (!nome || !area) {
    return res.status(400).json({ erro: "Informe nome e area" });
  }

  const novoId = professores.length > 0 ? Math.max(...professores.map((p) => p.id)) + 1 : 1;

  const novoProfessor = {
    id: novoId,
    nome,
    area
  };

  professores.push(novoProfessor);
  res.status(201).json(novoProfessor);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
