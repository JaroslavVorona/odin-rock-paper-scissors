// Finished:
// Отримати вибір комп'ютера випадковим чином
// Запитати в користувача, який вибір він робить
// Отримати вибір користувача
// Порівняти вибір користувача і комп'ютера
// Якщо користувач перемагає, то збільшити очки користувача
// Якщо комп'ютер перемагає, то збільшити очки комп'ютера
// Якщо нічия, нікому не давати очки

// TODO:
// Повторити гру 5 разів

let computerScore = 0;
let humanScore = 0;
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);
  return computerChoice === 0 ? "rock" : computerChoice === 1 ? "paper" : "scissors";
}

function getHumanChoice() {
  return prompt("Please choose rock, paper, or scissors:");
}

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice == computerChoice) {
    console.log("It's a tie!");
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    console.log("You win! Rock smashes scissors.");
    humanScore++;
  } else if (humanChoice == "rock" && computerChoice == "paper") {
    console.log("You lose! Paper covers rock.");
    computerScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    console.log("You win! Paper covers rock.");
    humanScore++;
  } else if (humanChoice == "paper" && computerChoice == "scissors") {
    console.log("You lose! Scissors cut paper");
    computerScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    console.log("You win! Scissors cut paper");
    humanScore++;
  } else if (humanChoice == "scissors" && computerChoice == "rock") {
    console.log("You lose! Rock smashes scissors.");
    computerScore++;
  } else {
    console.log("Something went wrong with that input.");
  }
}
