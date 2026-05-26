import Block from "./Block.js";

const images = [
  "./images/disappointed.png",
  "./images/disappointed.png",
  "./images/grinning.png",
  "./images/grinning.png",
  "./images/kiss.png",
  "./images/kiss.png",
  "./images/smiling-eyes.png",
  "./images/smiling-eyes.png",
  "./images/sunglasses.png",
  "./images/sunglasses.png",
  "./images/tears-of-joy.png",
  "./images/tears-of-joy.png",
  "./images/tongue.png",
  "./images/tongue.png",
  "./images/unamused.png",
  "./images/unamused.png",
  "./images/upside-down.png",
  "./images/upside-down.png",
  "./images/winking-face.png",
  "./images/winking-face.png",
];

let matchedPairs = 0;
const totalPairs = images.length / 2;
const field = [];

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function showAllBlocks() {
  document.body.style.display = "flex";
  document.body.style.justifyContent = "center";
  document.body.style.alignItems = "center";
  document.body.style.height = "100vh";
  document.body.style.margin = "0";
  const mainBlock = document.getElementById("main-block");

  const rows = [7, 6, 7];
  const newArr = shuffle(images);
  let imgCounter = 0;
  for (let i = 0; i < 3; i++) {
    field[i] = [];
    const row = document.createElement("div");
    row.classList.add("row");
    for (let j = 0; j < rows[i]; j++) {
      const randomItem = newArr[imgCounter];
      imgCounter++;

      const block = new Block(randomItem, document.createElement("div"));

      block.block.addEventListener("click", (e) => {
        flipCard(block);
      });

      field[i].push(block);
      row.appendChild(block.block);
    }

    mainBlock.appendChild(row);
  }
}
showAllBlocks();
let clickCount = 0;
let firstCard;
let secondCard;

const top = document.getElementById("top");
top.style.display = "flex";
top.style.marginBottom = "75px";

const timer = document.getElementById("timer");
timer.style.height = "50px";
timer.style.width = "100px";
timer.style.backgroundColor = "orange";
timer.style.borderRadius = "15px";
timer.style.display = "flex";
timer.style.justifyContent = "center";
timer.style.alignItems = "center";
timer.style.margin = "10px";

const point = document.getElementById("point");
point.style.height = "50px";
point.style.width = "220px";
point.style.backgroundColor = "orange";
point.style.borderRadius = "15px";
point.style.display = "flex";
point.style.justifyContent = "center";
point.style.alignItems = "center";
point.style.margin = "10px";
point.innerText = `Кількість вгаданих карток: 0`;

let seconds = 0;

const timerInterval = setInterval(() => {
  seconds++;
  timer.innerText = `Час: ${seconds} сек`;
}, 1000);

let lock = false;
function flipCard(block) {
  if (lock) return;
  if (block === firstCard) return;
  block.block.classList.toggle("flip");
  setTimeout(() => {
    block.openCard();
  }, 200);
  if (block.clicked && block.clicked === true) {
    return;
  }
  clickCount++;
  if (clickCount === 1) {
    firstCard = block;
  } else if (clickCount === 2) {
    secondCard = block;
    lock = true;
  }
  if (!secondCard) return;
  if (firstCard.image === secondCard.image) {
    setTimeout(() => {
      matchedPairs++;
      if (matchedPairs === totalPairs) {
        clearInterval(timerInterval);
        point.style.width = "450px";
        point.innerText = `Ви виграли! Час: ${seconds} секунд. Кількість вгаданих карток: ${matchedPairs}`;
        return;
      }
      point.innerText = `Кількість вгаданих карток: ${matchedPairs}`;
      firstCard.unvisibleBlock();
      secondCard.unvisibleBlock();
      firstCard = null;
      secondCard = null;
      clickCount = 0;
      lock = false;
    }, 1000);
  } else {
    setTimeout(() => {
      firstCard.closeCard();
      secondCard.closeCard();
      firstCard = null;
      secondCard = null;
      clickCount = 0;
      lock = false;
    }, 1000);
  }
}
