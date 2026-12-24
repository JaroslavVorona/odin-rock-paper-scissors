# odin-rock-paper-scissors

My first JS project from scratch. The goal was pretty simple: stop copy-pasting, get comfortable writing actual JavaScript, and start thinking like a programmer. On paper it looked trivial, and to be fair, it mostly was. Turning `Math.random()` into three clean choices was the first hurdle, and moving everything off the console onto real buttons was the second.

Is it peak engineering or absolute best practices? No. Does it work? Yes.

## How it's put together

What started as a 5-round console game now runs on button clicks in the DOM:
- `getComputerChoice()` picks rock, paper, or scissors at random.
- `showComputerChoice()` adds the computer move to `.history`.
- `playRound()` checks the winner, updates the log, and rewrites the score in `h1`.
- Click handlers on `.rock-btn`, `.paper-btn`, and `.scissors-btn` set the player move, remove the intro paragraph, and run a round. Old `getHumanChoice()` and `playGame()` helpers are gone.
- `styles.css` holds the basic layout and page styles.

Play it here: https://jaroslavvorona.github.io/odin-rock-paper-scissors/
