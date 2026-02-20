async function buscarLivros() {
  const termo = document.getElementById("searchInput").value.trim();
  const resultado = document.getElementById("resultado");

  if (!termo) {
    resultado.innerHTML = "<p>Digite algo para pesquisar.</p>";
    return;
  }

  resultado.innerHTML = "<p>Carregando...</p>";

  try {
    const resposta = await fetch(`https://gutendex.com/books/?search=${termo}`);
    const dados = await resposta.json();

    resultado.innerHTML = "";

    if (dados.results.length === 0) {
      resultado.innerHTML = "<p>Nenhum livro encontrado.</p>";
      return;
    }

    dados.results.forEach((livro) => {
      const autor =
        livro.authors.length > 0 ? livro.authors[0].name : "Autor desconhecido";

      const capa =
        livro.formats["image/jpeg"] ||
        "https://via.placeholder.com/300x450?text=Sem+Capa";

      const link =
        Object.values(livro.formats).find((f) => f.includes("http")) || "#";

      resultado.innerHTML += `
                <div class="livro">
                    <img src="${capa}" alt="Capa do livro">
                    <div class="livro-info">
                        <h3>${livro.title}</h3>
                        <p>${autor}</p>
                        <a href="${link}" target="_blank">Ler</a>
                    </div>
                </div>
            `;
    });
  } catch (erro) {
    resultado.innerHTML = "<p>Erro ao buscar livros.</p>";
    console.error("Erro:", erro);
  }
}
