# Projeto Integrado - Sistema Acadêmico

Backend em Node.js + Express (porta 3001) e frontend em React + Next.js (porta 3000).

## Como rodar

Abrir dois terminais.

Terminal 1 - backend:

```
cd backend
npm install
npm run dev
```

Terminal 2 - frontend:

```
cd frontend
npm install
npm run dev
```

Depois é só abrir http://localhost:3000 no navegador. O backend precisa estar rodando antes, senão as páginas não carregam os dados.

## Rotas da API

Alunos (CRUD completo):

- GET /alunos
- GET /alunos/:id
- POST /alunos  -> body: { "nome": "...", "curso": "..." }
- PUT /alunos/:id  -> body: { "nome": "...", "curso": "..." }
- DELETE /alunos/:id

Cursos:

- GET /cursos
- GET /cursos/:id
- POST /cursos  -> body: { "nome": "...", "duracao": "..." }

Professores:

- GET /professores
- GET /professores/:id
- POST /professores  -> body: { "nome": "...", "area": "..." }

As rotas foram testadas no Thunder Client. Os dados ficam em arrays na memória, então quando o servidor reinicia tudo volta para os dados iniciais.
