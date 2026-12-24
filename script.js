function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);

  computerChoice = computerChoice === 0 ? "rock" : computerChoice === 1 ? "paper" : "scissors";

  return computerChoice;
}



function showComputerChoice(computerChoice) {
  let computerChoiceText = document.createElement("p");

  computerChoiceText.textContent = "Computer chooses " + computerChoice;

  historyText.appendChild(computerChoiceText);
}



function playRound(userChoice, computerChoice) {
  let resultText = document.createElement("p");

  if (userChoice == computerChoice) {
    resultText.textContent = "It's a tie!";
  } else if (userChoice == "rock" && computerChoice == "scissors") {
    resultText.textContent = "You win! Rock smashes scissors.";
    userScore++;
  } else if (userChoice == "rock" && computerChoice == "paper") {
    resultText.textContent = "You lose! Paper covers rock.";
    computerScore++;
  } else if (userChoice == "paper" && computerChoice == "rock") {
    resultText.textContent = "You win! Paper covers rock.";
    userScore++;
  } else if (userChoice == "paper" && computerChoice == "scissors") {
    resultText.textContent = "You lose! Scissors cut paper";
    computerScore++;
  } else if (userChoice == "scissors" && computerChoice == "paper") {
    resultText.textContent = "You win! Scissors cut paper";
    userScore++;
  } else if (userChoice == "scissors" && computerChoice == "rock") {
    resultText.textContent = "You lose! Rock smashes scissors.";
    computerScore++;
  } else {
    resultText.textContent = "Something went wrong with that input.";
  }

  historyText.appendChild(resultText);
  scoreText.textContent = `Score: You ${userScore}-${computerScore} Computer`;
}



let computerScore = 0;
let userScore = 0;

let gameNumber = 1;

let scoreText = document.querySelector("h1");
let introText = document.querySelector("p");

let rockBtn = document.querySelector(".rock-btn");
let paperBtn = document.querySelector(".paper-btn");
let scissorsBtn = document.querySelector(".scissors-btn");

let historyText = document.querySelector(".history");




rockBtn.addEventListener("click", () => {
  introText.remove();

  let gameStartText = document.createElement("p");
  gameStartText.textContent = `======== GAME ${gameNumber} ========`;
  historyText.appendChild(gameStartText);

  let userChoice = "rock";

  let userChoiceText = document.createElement("p");
  userChoiceText.textContent = "You choose rock";
  historyText.appendChild(userChoiceText);

  let computerChoice = getComputerChoice();
  showComputerChoice(computerChoice);

  playRound(userChoice, computerChoice);
  gameNumber++;
})



paperBtn.addEventListener("click", () => {
  introText.remove();

  let gameStartText = document.createElement("p");
  gameStartText.textContent = `======== GAME ${gameNumber} ========`;
  historyText.appendChild(gameStartText);

  let userChoice = "paper";

  let userChoiceText = document.createElement("p");
  userChoiceText.textContent = "You choose paper";
  historyText.appendChild(userChoiceText);

  let computerChoice = getComputerChoice();
  showComputerChoice(computerChoice);

  playRound(userChoice, computerChoice);
  gameNumber++;
})



scissorsBtn.addEventListener("click", () => {
  introText.remove();

  let gameStartText = document.createElement("p");
  gameStartText.textContent = `======== GAME ${gameNumber} ========`;
  historyText.appendChild(gameStartText);

  let userChoice = "scissors";

  let userChoiceText = document.createElement("p");
  userChoiceText.textContent = "You choose scissors";
  historyText.appendChild(userChoiceText);

  let computerChoice = getComputerChoice();
  showComputerChoice(computerChoice);

  playRound(userChoice, computerChoice);
  gameNumber++;
})
