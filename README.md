# odin-rock-paper-scissors

My first JS project from scratch. The goal was pretty simple: stop copy-pasting, get comfortable writing actual JavaScript, and start thinking like a programmer. On paper it looked trivial, and to be fair, it mostly was. The trickiest part was figuring out how to turn `Math.random()` into one of three clean choices.

Is it peak engineering or absolute best practices? No. Does it work? Yes.

## How it's put together

Four functions doing the work:
- `getComputerChoice()` picks the computer's move at random.
- `getHumanChoice()` asks the user for their move.
- `playRound()` compares them and calls the winner.
- `playGame()` wires it all together for a 5-round match.

Try it out.
