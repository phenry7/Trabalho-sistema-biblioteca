import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import type { NextApiRequest, NextApiResponse } from "next";

const filePath = path.join(process.cwd(), "src/pages/api/bd.json");

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const { usuarioId, livrosIds } = req.body;

  const jsonData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  const usuario = data.usuarios.find((u) => u.id === usuarioId);

  if (!usuario) {
    return res.status(400).json({ error: "Usuário não encontrado" });
  }

  const livros = livrosIds.map((id: string) =>
    data.livros.find((l) => l.id === id)
  );

  if (livros.includes(undefined)) {
    return res.status(400).json({ error: "Livro inválido" });
  }

  for (let livro of livros) {
    if (livro.quantidade <= livro.qtdEmprestados) {
      return res.status(400).json({
        error: `Sem estoque: ${livro.titulo}`,
      });
    }
  }

  livros.forEach((livro) => {
    livro.qtdEmprestados += 1;
  });

  const emprestimo = {
    id: uuidv4(),
    usuarioId,
    livrosIds,
    status: "ativo",
    data: new Date(),
  };

  data.emprestimos.push(emprestimo);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  return res.status(201).json(emprestimo);
}