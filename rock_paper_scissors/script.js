let userScore = document.querySelector("#user-score");
let compScore = document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice");
const msg= document.querySelector("#msg");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissor"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  console.log("Game was a draw");
  msg.innerText = "Game Draw";
  msg.style.backgroundColor= "#081b31";
  userScore.innerText="0";
  compScore.innerText="0";
};

const showWinner = (userWin) => {
  if (userWin) {
    console.log("You won");
    msg.innerText= "You Won!";
    msg.style.backgroundColor= "green";
    userScore.innerText="1";
    compScore.innerText="0";
  } else {
    console.log("You lost");
    msg.innerText = "You lose";
    msg.style.backgroundColor= "red";
    userScore.innerText="0";
    compScore.innerText="1";
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});




