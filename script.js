const envelope = document.getElementById("envelope");
const letterWrapper = document.getElementById("letterWrapper");
const letterCard = document.getElementById("letterCard");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const hint = document.getElementById("hint");

// Floating hearts background
const heartsBg = document.getElementById("heartsBg");
const heartSymbols = ["❤", "💕", "💖", "💗", "💓", "♥"];

function spawnHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

  const left = Math.random() * 100;
  const size = 12 + Math.random() * 20;
  const duration = 6 + Math.random() * 6;
  const drift = (Math.random() - 0.5) * 90;

  heart.style.left = `${left}vw`;
  heart.style.fontSize = `${size}px`;
  heart.style.animationDuration = `${duration}s`;
  heart.style.setProperty("--drift", `${drift}px`);

  heartsBg.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

// Start with a few hearts immediately, then keep floating smoothly
for (let i = 0; i < 10; i++) {
  setTimeout(spawnHeart, i * 350);
}
setInterval(spawnHeart, 650);

// Envelope & Letter interactions
let stage = 0; // 0 = closed, 1 = flap open, 2 = reading/unfolded

envelope.addEventListener("click", () => {
  if (stage === 0) {
    stage = 1;
    envelope.classList.add("is-open");
    hint.textContent = "Tap the letter to read it";
  } else if (stage === 1) {
    openLetter();
  }
});

letterWrapper.addEventListener("click", (e) => {
  if (stage !== 1) return;
  e.stopPropagation();
  openLetter();
});

function openLetter() {
  stage = 2;
  hint.classList.add("hidden");
  envelope.classList.add("env-away");
  envelope.classList.add("is-reading");

  setTimeout(() => {
    envelope.classList.add("is-unfolded");
  }, 650);
}

function flipLetter(button, toBack) {
  button.classList.add("is-clicked");
  setTimeout(() => button.classList.remove("is-clicked"), 150);

  if (toBack) {
    letterCard.classList.add("is-flipped");
  } else {
    letterCard.classList.remove("is-flipped");
  }
}

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  flipLetter(nextBtn, true);
});

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  flipLetter(prevBtn, false);
});

// Gift Box -> Colorful Rose Bouquet Modal
const giftBtn = document.getElementById("giftBtn");
const bouquetModal = document.getElementById("bouquetModal");
const closeBouquet = document.getElementById("closeBouquet");

giftBtn.addEventListener("click", () => {
  bouquetModal.classList.add("is-visible");
  bouquetModal.setAttribute("aria-hidden", "false");
});

function hideBouquet() {
  bouquetModal.classList.remove("is-visible");
  bouquetModal.setAttribute("aria-hidden", "true");
}

closeBouquet.addEventListener("click", hideBouquet);
bouquetModal.addEventListener("click", (e) => {
  if (e.target === bouquetModal) hideBouquet();
});