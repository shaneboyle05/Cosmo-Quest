// Select all required elements
const selectBox = document.querySelector(".select-box"),
  selectBtnX = document.querySelector(".playerX"),
  selectBtnO = document.querySelector(".playerO"),
  playBoard = document.querySelector(".play-board"),
  players = document.querySelector(".players"),
  allBox = document.querySelectorAll("section span"),
  resultBox = document.querySelector(".result-box"),
  wonText = resultBox.querySelector(".won-text"),
  replayBtn = resultBox.querySelector("button");

// Variables for game state
let playerXIcon = "fas fa-times"; // FontAwesome icon class for 'X'
let playerOIcon = "far fa-circle"; // FontAwesome icon class for 'O'
let playerSign = "X";
let runBot = true;

// Initialize the game
window.onload = () => {
  allBox.forEach(box => {
    box.addEventListener("click", () => clickedBox(box));
  });
};

// Player X selection
selectBtnX.onclick = () => {
  selectBox.classList.add("hide");
  playBoard.classList.add("show");
};

// Player O selection
selectBtnO.onclick = () => {
  selectBox.classList.add("hide");
  playBoard.classList.add("show");
  players.classList.add("active");
};

// Handle user click
function clickedBox(element) {
  if (players.classList.contains("active")) {
    playerSign = "O";
    element.innerHTML = `<i class="${playerOIcon}"></i>`;
    players.classList.remove("active");
  } else {
    playerSign = "X";
    element.innerHTML = `<i class="${playerXIcon}"></i>`;
    players.classList.add("active");
  }
  element.setAttribute("id", playerSign);
  element.style.pointerEvents = "none";

  selectWinner();
  setTimeout(() => {
    bot();
  }, Math.random() * 800 + 200);
}

// Bot's move
function bot() {
  if (runBot) {
    const availableBoxes = [...allBox].filter(box => !box.childElementCount);
    const randomBox = availableBoxes[Math.floor(Math.random() * availableBoxes.length)];
    if (!randomBox) return;

    if (players.classList.contains("active")) {
      playerSign = "X";
      randomBox.innerHTML = `<i class="${playerXIcon}"></i>`;
      players.classList.add("active");
    } else {
      playerSign = "O";
      randomBox.innerHTML = `<i class="${playerOIcon}"></i>`;
      players.classList.remove("active");
    }
    randomBox.setAttribute("id", playerSign);
    randomBox.style.pointerEvents = "none";

    selectWinner();
  }
}

// Get box ID value
function getIdVal(classname) {
  const element = document.querySelector(`.box${classname}`);
  return element ? element.id : "";
}

// Check for win condition
function checkIdSign(a, b, c, sign) {
  return getIdVal(a) === sign && getIdVal(b) === sign && getIdVal(c) === sign;
}

// Select winner
function selectWinner() {
    const winningCombos = [
      [1, 2, 3], [4, 5, 6], [7, 8, 9],
      [1, 4, 7], [2, 5, 8], [3, 6, 9],
      [1, 5, 9], [3, 5, 7]
    ];
  
    const isWinner = winningCombos.some(combo => checkIdSign(...combo, playerSign));
    
    if (isWinner) {
      runBot = false;
      setTimeout(() => {
        resultBox.classList.add("show");
        playBoard.classList.remove("show");
        wonText.innerHTML = `Player <p>${playerSign}</p> won the game!`;
  
        // Add a button to go to 4.html
        const goToPageBtn = document.createElement("button");
        goToPageBtn.textContent = "Go To The Temple";
        goToPageBtn.classList.add("go-to-page-btn");
        goToPageBtn.onclick = () => window.location.href = "4.html";
        resultBox.appendChild(goToPageBtn);
      }, 700);
    }
  }