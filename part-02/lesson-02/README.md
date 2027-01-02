# Lesson 2 · Updating the Page with a Button

`index.html` displays a `Play` button and a status message.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Playback Controls</title>
    <script src="script.js" defer></script>
  </head>
  <body>
    <h1>Playback Controls</h1>
    <button id="play-button" type="button">Play</button>
    <p id="play-status">Stopped</p>
  </body>
</html>
```

- **`id="play-button"`** identifies the button. Each `id` must be unique within the page. JavaScript finds this button with `document.querySelector('#play-button')`, where `#` selects by ID.
- **`type="button"`** sets the button’s default behavior. A button with this type has no default action, so the click handler below defines what happens. `type="submit"` submits a form. Inside a `<form>`, a button acts as a submit button by default if you omit `type`.

## Where to Link the Script

The location of the `<script>` tag and the `defer` attribute determine how much HTML the browser has read when it runs `script.js`.

| Script placement | When it runs |
| --- | --- |
| In `<head>` with `<script src="script.js"></script>` | The browser pauses reading the HTML to load and run the script. The button is still below this point in the HTML, so `querySelector()` returns `null` when it looks for the button. |
| Just before `</body>` with `<script src="script.js"></script>` | The browser has already read the button and status message above the script, so `querySelector()` can find them. |
| In `<head>` with `<script src="script.js" defer></script>` | The browser loads the script while reading the HTML and runs it after it finishes reading the document. |

This lesson uses `defer` in `<head>` so the button and status message are ready when the script looks for them.

`script.js` lives in the same folder as `index.html` and defines what happens when the button is clicked.

```js
const playButton = document.querySelector('#play-button');
const playStatus = document.querySelector('#play-status');

playButton.addEventListener('click', () => {
  console.log("Event: Play Button");
  playStatus.textContent = 'Playing';
});
```

`querySelector()` finds the elements by their IDs. `addEventListener()` runs the function each time the button is clicked. `console.log()` prints `Event: Play Button` in the browser's developer console.

`textContent` is a property that lets you read or replace the text inside an HTML element. Reading `playStatus.textContent` gives you the current text of `<p id="play-status">`. Assigning `'Playing'` to it replaces the paragraph's text.

Clicking `Play` changes the status from `Stopped` to `Playing` and prints `Event: Play Button` in the developer console. Part 3 connects a button to audio playback with the Web Audio API.
