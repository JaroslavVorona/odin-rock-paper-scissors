// Finished:
// Отримати вибір комп'ютера випадковим чином
// Запитати в користувача, який вибір він робить
// Отримати вибір користувача

// TODO:
// Порівняти вибір користувача і комп'ютера
// Якщо користувач перемагає, то збільшити очки користувача
// Якщо комп'ютер перемагає, то збільшити очки комп'ютера
// Якщо нічия, нікому не давати очки
// Повторити це 5 разів

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);
  return computerChoice === 0 ? "rock" : computerChoice === 1 ? "paper" : "scissors";
}

function getHumanChoice() {
  return prompt("Please choose rock, paper, or scissors:");
}
