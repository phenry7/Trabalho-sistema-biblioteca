import { useEffect, useState } from "react";

export default function Home() {
  const [livros, setLivros] = useState<any[]>([]);

  async function carregarLivros() {
    const res = await fetch("/api/livros");
    const data = await res.json();
    setLivros(data);
  }

  useEffect(() => {
    carregarLivros();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>📚 Biblioteca</h1>

      <button onClick={carregarLivros}>Atualizar</button>

      <ul>
        {livros.map((livro) => (
          <li key={livro.id}>
            <strong>{livro.titulo}</strong> - {livro.autor}  
            ({livro.qtdEmprestados}/{livro.quantidade})
          </li>
        ))}
      </ul>
    </div>
  );
}