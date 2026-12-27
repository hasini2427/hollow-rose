# Hollow Rose

A gothic detective story that teaches Python, JavaScript and HTML/CSS in the browser.

**[Play the game](https://hasini2427.github.io/hollow-rose/)**

On 13 October 1987, Odette Vale vanished from an old mansion called Hollow Rose. She had wired every lock in the house to obey code. You are the detective, and you have just received a letter in her handwriting, dated yesterday.

![Title screen with a porcelain doll in candlelight](docs/screenshots/title.png)

## Features

- **12 coding puzzles in 6 rooms.** Python, JavaScript and HTML/CSS each have their own wing of the dollhouse.
- **Real code, really run.** Answers are tested by what the code does, so any correct solution works.
- **Beginner-friendly errors.** Every message gives the line number and a plain explanation. Errors never cost a life.
- **Candle and doll.** You have three flames per puzzle. Each wrong answer costs one, and the doll comes closer. When the candle goes out, she asks a riddle.
- **She moves when you aren't looking.** The doll creeps closer whenever your candle is not on her. There are jump scares, which can be turned off on the title screen. The screen never flashes.
- **Always a next step.** Clues glow in the dark, and after each one something happens in the house and the doll shows you where to go.
- **Case Book.** It keeps your clues, the suspects' statements and the lessons to revise.
- **An ending you have to prove.** Name a suspect and choose the clue that proves it.
- **Original SVG art and generated music.** The music box is made with the Web Audio API and drifts out of tune as the doll gets closer.
- **Works for more people.** Playable by mouse, touch or keyboard, on phones, and with reduced motion.
- **Saves as you go**, including unfinished code.

| | |
|---|---|
| ![The dollhouse map](docs/screenshots/map.png) | ![Searching the dark nursery by candle](docs/screenshots/nursery.png) |
| ![A puzzle after two wrong answers](docs/screenshots/puzzle.png) | ![The doll asks a riddle](docs/screenshots/riddle.png) |
| ![A CSS puzzle with a live preview](docs/screenshots/css-preview.png) | ![The accusation](docs/screenshots/accusation.png) |

![Three screens on a phone](docs/screenshots/phone.png)

## Run it on your computer

The game has no build step and nothing to install. It uses JavaScript modules, so it needs a small local server instead of a double-click on `index.html`:

```
python -m http.server 8000
```

Then open <http://localhost:8000>. An internet connection is needed for the fonts and the first Python puzzle.

## How the code runner works

Every puzzle follows the same path:

1. `js/screens/puzzle.js` takes the text from the editor.
2. `js/runners/run.js` sends it to the runner for that language.
3. The runner answers with an object: a `status` (`ok`, `syntax`, `error`, `timeout` or `offline`), the printed output, and the line number if there was an error.
4. If the status is `ok`, the puzzle's own `check()` function tests the result. It returns an empty string for a correct answer, or a sentence about what is wrong.

| Language | How it runs | How it stays safe |
|---|---|---|
| Python | [Pyodide](https://pyodide.org), which is real Python compiled to WebAssembly, inside a Web Worker | The worker is stopped after 5 seconds |
| JavaScript | The code becomes the script of a new Web Worker | The worker is stopped after 3 seconds |
| HTML and CSS | A live preview in a sandboxed `<iframe>` | Scripts are blocked inside the preview |

**Why a Web Worker?** It is a separate thread. An infinite loop only blocks the worker, so the page stays responsive and can shut the worker down.

**How are functions tested?** A puzzle can list `probes`, such as `inherit(17)` or `reverseText("rose")`. The runner evaluates them after the player's code, and `check()` compares the values.

**How is layout tested?** The CSS puzzles read the finished page. For the attic planks, the test sorts the letters by their position on screen and reads the word they spell.

**Why a custom HTML/CSS checker?** Browsers silently skip broken HTML and CSS. `js/runners/check-html.js` looks for common slips, such as an unclosed tag or a missing semicolon, and reports the line.

## Project structure

```
index.html
css/              one file per screen, plus base.css for shared styles
js/
  main.js         connects the screens and starts the game
  progress.js     which rooms are open, and where to go next
  state.js        progress, saved in localStorage
  audio.js        the music box
  data/           story, rooms, puzzles and riddles
  screens/        title, map, room, puzzle, riddle, interlude, Case Book, accusation, ending
  parts/          code editor, pop-ups, jump scare and the moving doll
  runners/        runs and checks the player's code, and explains errors
  art/            SVG drawings
docs/screenshots/
```

To add a puzzle, write an entry in one of the `js/data/puzzles-*.js` files, then place its object in `js/data/rooms.js`. If the number of puzzles changes, update `TOTAL_CLUES` there too.

## Built with

HTML, CSS and JavaScript with no framework. Pyodide runs the Python. The fonts are Pinyon Script, EB Garamond and Courier Prime from Google Fonts.
