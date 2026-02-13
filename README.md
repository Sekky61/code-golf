# Code Golf

Code Golf is a two-player coding game designed to improve your testing and problem-solving skills.

Players alternate between:

1. Writing exactly one new failing test
2. Writing the smallest possible code change to make all tests pass

This creates short, focused rounds and keeps both players thinking in tiny, deliberate steps.

## How to play

1. Agree on a challenge (a function, parser, game rule engine, etc.).
2. Player 1 writes the first failing test.
3. Player 2 writes minimal code until all tests pass.
4. As soon as tests pass, Player 2 adds one new failing test.
5. Switch keyboard. Repeat.

## Example

Player 1 picks Fibonacci and writes:

"returns 0 for n = 0"

Player 2 writes the minimum code to make tests pass. For example, `function fibonacci(n) {return 0;}`.
Then Player 2 adds:

"returns 1 for n = 1"

Now it's Player 1's turn again. Over time, tests evolve from trivial to tricky edge cases.

### Mix it up

Try one or more of these variants:

- **Timer mode**: 3 minutes per turn, hard stop when timer ends.
- **Byte mode**: score by total characters added per passing turn.
- **Refactor token**: each player gets one "cleanup-only" turn every 5 rounds.
- **Constraint mode**: ban `if`, loops, mutation, or specific helpers.
- **Chaos mode**: do not code a specific function. Make the tests up as you go (inspired by https://neal.fun/password-game/).
- **Edge-case duel**: only boundary and weird-input tests allowed.

### Challenge ideas

Need a prompt? Pick one:

- Roman numerals converter
- Mini markdown parser (`**bold**`, `_italic_`, links)
- Bowling score calculator
- Tic-tac-toe winner detector
- URL query string parser/stringifier
- Wordle-style feedback function
- Password strength scorer
- CSV line parser with quotes
- Date range overlap checker

## Setup

Install dependencies:

```bash
bun install
```

## Commands

Start dev server:

```bash
bun run dev
```

Run tests once:

```bash
bun run test --run
```

Run tests in watch mode:

```bash
bun run test:watch
```

Create a new round file from the template:

```bash
bun run new-round
```

The script asks for a file name (inside `src/`) and a function name, then copies `src/round_1.ts` to the new file and updates the function name.
