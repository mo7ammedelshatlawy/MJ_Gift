// ===== Easy customization =====
const SECRET_CODE = "ganat";
const WRONG_CODE_MESSAGE = "Wrong code... try again, Jojy ✨";

const gateScene = document.getElementById("gateScene");
const gateWrap = document.getElementById("gateWrap");
const lock = document.getElementById("lock");
const secretForm = document.getElementById("secretForm");
const secretCode = document.getElementById("secretCode");
const feedback = document.getElementById("feedback");
const giftScene = document.getElementById("giftScene");
const giftButton = document.getElementById("giftButton");
const giftHint = document.getElementById("giftHint");
const memoryScene = document.getElementById("memoryScene");

const particlesContainer = document.getElementById("particles");
const symbols = ["♡", "✦", "✧"];
for (let i = 0; i < 12; i++) {
  const particle = document.createElement("span");
  particle.className = "particle";
  particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.animationDuration = `${16 + Math.random() * 14}s`;
  particle.style.animationDelay = `${Math.random() * 15}s`;
  particle.style.fontSize = `${10 + Math.random() * 12}px`;
  particlesContainer.appendChild(particle);
}

secretForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredCode = secretCode.value.trim().toLowerCase();

  if (enteredCode !== SECRET_CODE) {
    lock.classList.remove("shake");
    void lock.offsetWidth;
    lock.classList.add("shake");
    feedback.textContent = WRONG_CODE_MESSAGE;
    secretCode.select();
    return;
  }

  feedback.textContent = "Opening...";
  secretForm.querySelector("button").disabled = true;
  gateWrap.classList.add("open");

  setTimeout(() => {
    gateScene.classList.add("hidden");
    giftScene.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1900);
});

let giftOpened = false;
giftButton.addEventListener("click", () => {
  if (giftOpened) return;
  giftOpened = true;
  giftButton.classList.add("opened");
  giftHint.textContent = "A little message is waiting for you... 💌";
  createConfetti(38);

  setTimeout(() => {
    memoryScene.classList.remove("hidden");
    giftHint.textContent = "Your little gift is open ♡";
    memoryScene.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1050);
});

function createConfetti(amount) {
  const colors = ["#dba9b9", "#d9bd8b", "#f3dce4", "#ffffff"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = Math.random() > 0.5 ? "♡" : "✦";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.fontSize = `${9 + Math.random() * 12}px`;
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 160}px`);
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3800);
  }
}
