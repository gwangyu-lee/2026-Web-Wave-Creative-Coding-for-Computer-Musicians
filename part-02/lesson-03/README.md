# Lesson 3 · HTML Input and Form Controls

HTML provides controls for entering text, choosing options, picking files, and adjusting values. The `index.html` example includes a session name field and a volume slider whose current value appears as a number on the page.

## 1. Basic Input Controls

`<form>` groups controls that belong to the same form. The `Reset` button restores the initial values, including the volume of 50. A `type="submit"` button can submit the form’s values, using each control’s `name` as its key.

```html
<form>
  <label for="session-name">Session name</label>
  <input id="session-name" name="sessionName" type="text" placeholder="Studio Notes">

  <label for="volume">Volume</label>
  <input id="volume" name="volume" type="range" min="0" max="100" step="1" value="50">

  <label for="tempo">Tempo (BPM)</label>
  <input id="tempo" name="tempo" type="number" min="30" max="300" step="1" value="120">

  <label for="reverb">Reverb</label>
  <input id="reverb" name="effects" type="checkbox" value="reverb">
  <label for="delay">Delay</label>
  <input id="delay" name="effects" type="checkbox" value="delay">

  <label for="mono">Mono</label>
  <input id="mono" name="channels" type="radio" value="mono">
  <label for="stereo">Stereo</label>
  <input id="stereo" name="channels" type="radio" value="stereo" checked>

  <label for="track-color">Track color</label>
  <input id="track-color" name="trackColor" type="color" value="#244a78">

  <input id="play-button" type="button" value="Play">
  <input type="reset" value="Reset">
</form>
```

- `type` chooses the kind of input. `text` creates a single-line text field, and `range` creates a slider.
- A label’s `for` must match the control’s `id`. This connects the visible label to the control, including for screen readers. Each `id` must be unique on the page.
- `name` is the key used for the value when the form is submitted. `value` sets the starting value in this example. `placeholder` is a hint shown in an empty field. Keep a visible `<label>` for the field’s name.
- `min` and `max` set the slider’s bounds. `step="1"` makes the value move in increments of one, and `value="50"` starts the slider at 50.
- Use one checkbox per option. `Reverb` and `Delay` share `name="effects"`, and each has a different `value`. You can check both at the same time.
- `checked` selects `Stereo` when the page opens. Both radio buttons share `name="channels"`, so you can select one at a time.
- For `button` and `reset` inputs, `value` sets the button label. `Play` is ready for a JavaScript click handler.

## 2. All `<input>` Types

| Use | `type` | What it does |
| --- | --- | --- |
| Text | `text` | Accepts one line of text. This is the default when `type` is omitted. |
| Text | `search` | Accepts a search query. The browser may add a clear button. |
| Text | `email` | Accepts an email address and checks its format during form validation. |
| Text | `url` | Accepts a web address and checks the URL format during form validation. |
| Text | `tel` | Accepts a phone number and can show a phone keypad. Use `pattern` if you need to require a format. |
| Text | `password` | Masks the text as it is entered. |
| Numbers | `number` | Accepts a number, such as a tempo in BPM. Supports `min`, `max`, and `step`. |
| Numbers | `range` | Sets a value by moving a slider, such as a volume control. |
| Choices | `checkbox` | Turns an option on or off. Multiple checkboxes can be checked independently. |
| Choices | `radio` | Selects one option from a group. Give the options the same `name` and different `value` attributes. |
| Pickers | `color` | Opens a color picker. |
| Pickers | `file` | Lets the user choose a local file. `accept="audio/*"` hints which files to show, and `multiple` allows several files. |
| Date and time | `date` | Selects a calendar date. |
| Date and time | `time` | Selects a time of day. |
| Date and time | `datetime-local` | Selects a date and time without a time zone. |
| Date and time | `month` | Selects a year and month. |
| Date and time | `week` | Selects a year and week number. |
| Buttons | `button` | Creates a button whose click behavior can be defined in JavaScript. |
| Buttons | `submit` | Submits the form, subject to form validation. |
| Buttons | `reset` | Restores the form controls to their initial values. |
| Buttons | `image` | Submits the form using an image. Set `src` and a descriptive `alt` for the button. |
| Form data | `hidden` | Includes a value in the submitted data without displaying a control. Its value can still be inspected in the page source or developer tools. |

Picker appearance varies by browser and device. Some browsers show a plain text field for unsupported types.

## 3. Other Form Elements

| Element | When to use it |
| --- | --- |
| `<form>` | Groups controls whose values can be submitted together. |
| `<label>` | Gives a control a visible, associated name. |
| `<fieldset>` and `<legend>` | Group related controls and give the group a title, such as a set of radio buttons. |
| `<textarea>` | Accepts multiple lines of text, such as session notes. |
| `<select>` and `<option>` | Provide a fixed set of choices. Add `multiple` to `<select>` when users can choose several. |
| `<optgroup>` | Groups related choices inside a `<select>`. |
| `<datalist>` | Suggests values for an `<input>` whose `list` matches the datalist’s `id`. Users can also enter their own value. |
| `<button>` | Creates a button with content between the tags. Set `type` to `button`, `submit`, or `reset`. |
| `<output>` | Displays the result of a calculation or input, such as the slider’s current value. |
| `<progress>` | Displays how much of a task is complete. Omit `value` if progress is unknown. |
| `<meter>` | Displays a measurement within a known range, such as a level from 0 to 100. |

## 4. Reading Values with JavaScript

This code belongs in a `<script>` just before `</body>` in the same HTML file as the form from section 1. Clicking `Play` prints the current input values to the browser’s developer console.

```js
const playButton = document.querySelector('#play-button');

playButton.addEventListener('click', () => {
  const sessionName = document.querySelector('#session-name').value;
  const volume = document.querySelector('#volume').valueAsNumber;
  const tempo = document.querySelector('#tempo').valueAsNumber;
  const reverb = document.querySelector('#reverb').checked;
  const delay = document.querySelector('#delay').checked;
  const channels = document.querySelector('input[name="channels"]:checked').value;
  const trackColor = document.querySelector('#track-color').value;

  console.log({ sessionName, volume, tempo, reverb, delay, channels, trackColor });
});
```

The script finds `playButton` first so it can call `addEventListener()` on the button and register the click handler once. The code inside the handler runs on every click, so it reads the values the user has chosen at that moment.

You can find the slider element outside the handler, too. Keep the `.valueAsNumber` read inside the handler. If you read and store that number before registering the handler, it stays at the value from when the script ran, even after the slider moves.

- `.value` reads the current value as text. For example, `trackColor` might be `'#244a78'`.
- `.valueAsNumber` reads the slider or number field as a number. If you clear the tempo field, it returns `NaN`.
- `.checked` returns `true` or `false` for each checkbox. In the radio selector, `:checked` finds the selected input in the `channels` group, and `.value` reads `'mono'` or `'stereo'` from it. The HTML selects `Stereo` initially.

### Reading the Slider While It Moves

The same `<script>` can also listen for the slider’s `input` event. When the value changes by dragging the slider or using the arrow keys, the handler reads `.valueAsNumber` and prints it to the console.

```js
const volumeSlider = document.querySelector('#volume');

volumeSlider.addEventListener('input', () => {
  console.log(volumeSlider.valueAsNumber);
});
```

The browser example in `index.html` uses the same `input` event to show the current value in an `<output>` element on the page.
