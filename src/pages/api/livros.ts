import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import type { NextApiRequest, NextApiResponse } from "next";

const filePath = path.join(process.cwd(), "src/pages/api/bd.json");

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  //  LISTAR LIVROS
  if (req.method === "GET") {
    return res.status(200).json(data.livros);
  }

  //  CRIAR LIVRO
  if (req.method === "POST") {
    const { titulo, genero, autor, quantidade } = req.body;

    if (!titulo || !genero || !autor || quantidade == null) {
      return res.status(400).json({ error: "Campos obrigatórios" });
    }

    const qtd = Number(quantidade);

    if (isNaN(qtd) || qtd <= 0) {
      return res.status(400).json({ error: "Quantidade inválida" });
    }

    const existe = data.livros.find(
      (l) =>
        l.titulo.toLowerCase() === titulo.toLowerCase() &&
        l.autor.toLowerCase() === autor.toLowerCase()
    );

    if (existe) {
      return res.status(400).json({ error: "Livro já cadastrado" });
    }

    const novoLivro = {
      id: uuidv4(),
      titulo,
      genero,
      autor,
      quantidade: qtd,
      qtdEmprestados: 0,
    };

    data.livros.push(novoLivro);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    return res.status(201).json(novoLivro);
  }

  return res.status(405).json({ error: "Método não permitido" });
}