# Substitutely

A browser word puzzle: Redactle crossed with a cryptogram.

Play it at https://joshgagnon.github.io/Substitutely/

A poem and its title are written in one substitution cipher. Articles, conjunctions and prepositions stay in plain text. Line up letters on the two cipher wheels, or type, and name the poem in as few guesses as possible.

- A letter guess, a wrong title and a clue each add one to the score. So does the winning title guess.
- There are three clues per puzzle.
- The daily poem changes at midnight local time and is the same for everyone on that date.
- Progress is saved in the browser with `localStorage`. There is no server.

## Run it

Everything is in `index.html`. Open it in a browser; there is no build step.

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
