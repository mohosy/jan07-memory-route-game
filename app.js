const grid = document.getElementById("grid");
const startButton = document.getElementById("start");
const levelEl = document.getElementById("level");
const livesEl = document.getElementById("lives");
const statusEl = document.getElementById("status");

const cells = [];
let sequence = [];
let playerIndex = 0;
let level = 1;
let lives = 3;
let acceptingInput = false;

for (let i = 0; i < 16; i += 1) {
  const cell = document.createElement("button");
  cell.type = "button";
  cell.className = "cell";
  cell.dataset.i = String(i);
  cell.addEventListener("click", () => handleCellClick(i));
  cells.push(cell);
  grid.append(cell);
}

function flash(i, delay = 0) {
  setTimeout(() => {
    cells[i].classList.add("flash");
    setTimeout(() => cells[i].classList.remove("flash"), 280);
  }, delay);
}

function updateHud(text) {
  levelEl.textContent = `Level: ${level}`;
  livesEl.textContent = `Lives: ${lives}`;
  statusEl.textContent = `Status: ${text}`;
}

function nextRound() {
  acceptingInput = false;
  playerIndex = 0;
  sequence.push(Math.floor(Math.random() * 16));
  updateHud("Watch route");

  sequence.forEach((value, idx) => flash(value, idx * 430));

  setTimeout(() => {
    acceptingInput = true;
    updateHud("Your turn");
  }, sequence.length * 430 + 180);
}

function failTurn() {
  lives -= 1;
  if (lives <= 0) {
    updateHud("Game over - reset to restart");
    acceptingInput = false;
    return;
  }
  updateHud("Wrong tile");
  playerIndex = 0;
  setTimeout(() => {
    sequence.forEach((value, idx) => flash(value, idx * 380));
    setTimeout(() => {
      acceptingInput = true;
      updateHud("Try again");
    }, sequence.length * 380 + 160);
  }, 450);
}

function handleCellClick(i) {
  if (!acceptingInput) return;
  flash(i);

  if (sequence[playerIndex] !== i) {
    acceptingInput = false;
    failTurn();
    return;
  }

  playerIndex += 1;
  if (playerIndex === sequence.length) {
    acceptingInput = false;
    level += 1;
    updateHud("Correct");
    setTimeout(nextRound, 700);
  }
}

startButton.addEventListener("click", () => {
  level = 1;
  lives = 3;
  sequence = [];
  nextRound();
});

updateHud("Ready");
