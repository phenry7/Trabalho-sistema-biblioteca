import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import type { NextApiRequest, NextApiResponse } from "next";

const filePath = path.join(process.cwd(), "src/pages/api/bd.json");

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  // LISTAR USUÁRIOS
  if (req.method === "GET") {
    return res.status(200).json(data.usuarios);
  }

  // CRIAR USUÁRIO
  if (req.method === "POST") {
    const { nome, email, telefone } = req.body;

    if (!nome || !email || !telefone) {
      return res.status(400).json({ error: "Campos obrigatórios" });
    }

    const emailExiste = data.usuarios.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExiste) {
      return res.status(400).json({ error: "Email já cadastrado" });
    }

    const novoUsuario = {
      id: uuidv4(),
      nome,
      email,
      telefone,
    };

    data.usuarios.push(novoUsuario);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    return res.status(201).json(novoUsuario);
  }

  return res.status(405).json({ error: "Método não permitido" });
}