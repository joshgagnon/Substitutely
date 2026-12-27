# Substitutely

A browser word puzzle: Redactle crossed with a cryptogram.

Play it at https://fiddlestickery.com/Substitutely/

A poem and its title are written in one substitution cipher. Articles, conjunctions and prepositions stay in plain text. Line up letters on the two cipher wheels, or type, and name the poem in as few guesses as possible.

- A letter guess, a wrong title and a clue each add one to the score. So does the winning title guess.
- There are three clues per puzzle.
- The daily poem changes at midnight local time and is the same for everyone on that date.
- Progress is saved in the browser with `localStorage`. Players who pick a name also get a daily leaderboard and an online copy of their progress.

## Run it

The game is in `index.html`. Open it in a browser; there is no build step.

## Online scores

`fabulous.js` talks to [Playing Fabulous](https://github.com/joshgagnon/Playing-fabulous). It is not tied to this game, so other games can copy it. It turns on only at the site addresses listed at its top, and each of those must also be in the backend's `WEB_ORIGINS`. Everywhere else the game plays the same without the leaderboard.

To try it locally, run the backend on port 8787 with `WEB_ORIGINS=http://localhost:5173`, load its `scripts/substitutely.sql`, then run `python3 -m http.server 5173` here and open http://localhost:5173.

Scores come from the browser, so the leaderboard is not cheat-proof.

## Add poems

Append to the `POEMS` array in `index.html`:

```js
{t: "Title", a: "Poet, 1900", also: ["Other accepted title"], x: `The text`}
```

- Add new poems at the end, because the position is the poem's number.
- Keep the `Poet, year` format, because the clues are read from it.
- Adding poems changes the order of upcoming daily poems.
- Use texts that are in the public domain.

The words left in plain text are in the `PLAIN` set.
