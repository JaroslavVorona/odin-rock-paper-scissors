function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);
  computerChoice = computerChoice === 0 ? "rock" : computerChoice === 1 ? "paper" : "scissors";
  console.log("Computer chose", computerChoice);
  return computerChoice;
}



function getHumanChoice() {
  let userChoice = prompt("Please choose rock, paper, or scissors:");
  console.log("You choose", userChoice);
  return userChoice;
}



function playGame() {

  let computerScore = 0;
  let humanScore = 0;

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


  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log(`Score: You: ${humanScore}-${computerScore} Computer`);
  }

  if (humanScore == computerScore) {
    console.log(`It's a tie game! Final score: ${humanScore}-${computerScore}`);
  } else if (humanScore > computerScore) {
    console.log(`You win the game! Final score: ${humanScore}-${computerScore}`);
  } else if (humanScore < computerScore) {
    console.log(`Computer wins the game! Final score: ${humanScore}-${computerScore}`);
  }
}



playGame();
