const emojis = [
  "🍪",
  "🍪",
  "🍔",
  "🍔",
  "🍰",
  "🍰",
  "🧁",
  "🧁",
  "🍩",
  "🍩",
  "🧋",
  "🧋",
  "🥨",
  "🥨",
  "🍧",
  "🍧"
];
let openCards = [];

// Som que toca ao abrir (virar) uma carta
const flipSound = new Audio("./src/assets/sounds/flip-fiu.mp4");

function playFlipSound() {
  // Reinicia o som para tocar de novo mesmo em cliques rápidos
  flipSound.currentTime = 0;
  flipSound.play().catch(() => {
    // Se o navegador bloquear o áudio, o jogo continua funcionando
  });
}

let shuffleEmojis = emojis.sort(() => (Math.random() > 0.5 ? 2 : -1));

for (let i = 0; i < emojis.length; i++) {
  let box = document.createElement("div");
  box.className = "item";
  box.innerHTML = shuffleEmojis[i];
  box.onclick = handleClick;
  document.querySelector(".game").appendChild(box);
}

function handleClick() {
  // Só abre se ainda houver menos de 2 cartas abertas e se a carta não estiver aberta
  if (openCards.length < 2 && !this.classList.contains("boxOpen")) {
    playFlipSound();
    this.classList.add("boxOpen");
    openCards.push(this);
  }

  if (openCards.length === 2) {
    setTimeout(checkMatch, 500);
  }
}

function checkMatch() {
  if (openCards[0].innerHTML === openCards[1].innerHTML) {
    openCards[0].classList.add("boxMatch");
    openCards[1].classList.add("boxMatch");
  } else {
    openCards[0].classList.remove("boxOpen");
    openCards[1].classList.remove("boxOpen");
  }

  openCards = [];

  if (document.querySelectorAll(".boxMatch").length === emojis.length) {
    alert("Você venceu!");
  }
}
 