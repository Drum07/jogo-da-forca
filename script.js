const palavras = [
  { palavra: "javascript", tipo: "Linguagem" },
  { palavra: "banana", tipo: "Fruta" },
  { palavra: "cachorro", tipo: "Animal" },
  { palavra: "brasil", tipo: "País" },
  { palavra: "computador", tipo: "Tecnologia" }
];

let palavraSecreta = "";
let tipoPalavra = "";
let palavraOculta = [];
let tentativas = 6;
let jogoAtivo = false;
let usadas = [];
let pontos = 0;

function escolherPalavra() {
  const sorteada = palavras[Math.floor(Math.random() * palavras.length)];
  palavraSecreta = sorteada.palavra;
  tipoPalavra = sorteada.tipo;
}

function atualizarTela() {
  document.getElementById("palavra").innerText = palavraOculta.join(" ");
  document.getElementById("tentativas").innerText = "Tentativas: " + tentativas;
  document.getElementById("tipo").innerText = "Dica: " + tipoPalavra;
  document.getElementById("usadas").innerText = usadas.join(", ");
  document.getElementById("pontos").innerText = pontos;
}

function comecar() {
  escolherPalavra();
  palavraOculta = "_".repeat(palavraSecreta.length).split("");
  tentativas = 6;
  usadas = [];
  jogoAtivo = true;
  document.getElementById("mensagem").innerText = "";
  atualizarTela();
}

function chutar() {
  if (!jogoAtivo) return;

  const input = document.getElementById("letra");
  const chute = input.value.toLowerCase().trim();
  input.value = "";

  if (!chute) return;

  
  // chute de palavra inteira
if (chute.length > 1) {
  if (chute === palavraSecreta) {
    palavraOculta = palavraSecreta.split("");
    pontos++;
    jogoAtivo = false;
    document.getElementById("mensagem").innerText =
      " Você acertou a palavra inteira! +1 ponto";
  } else {
    tentativas--;
    document.getElementById("mensagem").innerText =
      " Palavra incorreta!";
  }

  atualizarTela();
  return;
}
  const letra = chute;

  if (usadas.includes(letra)) return;

  usadas.push(letra);

  let acertou = false;

  for (let i = 0; i < palavraSecreta.length; i++) {
    if (palavraSecreta[i] === letra) {
      palavraOculta[i] = letra;
      acertou = true;
    }
  }

  const palavraEl = document.getElementById("palavra");

  if (acertou) {
    palavraEl.classList.add("acerto");
    setTimeout(() => palavraEl.classList.remove("acerto"), 300);
  } else {
    tentativas--;
    palavraEl.classList.add("erro");
    setTimeout(() => palavraEl.classList.remove("erro"), 300);
  }

  atualizarTela();

  if (tentativas === 0) {
    jogoAtivo = false;
    document.getElementById("mensagem").innerText =
      " Você perdeu! Palavra: " + palavraSecreta;
  }

  if (!palavraOculta.includes("_")) {
    jogoAtivo = false;
    pontos++;
    document.getElementById("mensagem").innerText =
      " Você acertou! +1 ponto";
    atualizarTela();
  }
}

document.getElementById("letra").addEventListener("keydown", function(e) {
  if (e.key === "Enter") chutar();
});
