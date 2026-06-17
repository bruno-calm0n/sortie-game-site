const gameResult = document.querySelector("#gameResult");
const drawButton = document.querySelector("#drawButton");
const statusText = document.querySelector("#statusText");

let jogos = [];
let ultimoIdSorteado = null;

async function carregarJogos() {
  try {
    const response = await fetch("jogos.json");

    if (!response.ok) {
      throw new Error("Nao foi possivel carregar a lista de jogos.");
    }

    jogos = await response.json();
    drawButton.disabled = false;
  } catch (error) {
    gameResult.textContent = "Nao foi possivel carregar os jogos";
    statusText.textContent = "Verifique os arquivos do app e tente novamente.";
    drawButton.disabled = true;
    console.error(error);
  }
}

function sortearJogo() {
  if (jogos.length === 0) {
    return null;
  }

  if (jogos.length === 1) {
    return jogos[0];
  }

  let jogoSorteado;

  do {
    const idAleatorio = Math.floor(Math.random() * jogos.length) + 1;
    jogoSorteado = jogos.find((jogo) => jogo.id === idAleatorio);
  } while (!jogoSorteado || jogoSorteado.id === ultimoIdSorteado);

  ultimoIdSorteado = jogoSorteado.id;
  return jogoSorteado;
}

drawButton.addEventListener("click", () => {
  const jogoSorteado = sortearJogo();

  if (jogoSorteado) {
    gameResult.textContent = jogoSorteado.nome;
    statusText.textContent = "";
  }
});

drawButton.disabled = true;
carregarJogos();
