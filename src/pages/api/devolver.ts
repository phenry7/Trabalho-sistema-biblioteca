import fs from "fs";
import path from "path";
import type { NextApiRequest, NextApiResponse } from "next";

const filePath = path.join(process.cwd(), "src/pages/api/bd.json");

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PATCH") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const { emprestimoId } = req.body;

  const jsonData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  const emprestimo = data.emprestimos.find(
    (e) => e.id === emprestimoId && e.status === "ativo"
  );

  if (!emprestimo) {
    return res.status(400).json({ error: "Empréstimo não encontrado" });
  }

  emprestimo.livrosIds.forEach((id: string) => {
    const livro = data.livros.find((l) => l.id === id);
    livro.qtdEmprestados -= 1;
  });

  emprestimo.status = "concluido";

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  return res.status(200).json(emprestimo);
}