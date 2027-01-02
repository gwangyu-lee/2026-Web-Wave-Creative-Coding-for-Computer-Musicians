# Lesson 3 · Missing Values, Control Flow, and Functions

In Lesson 2, you stored values in arrays and objects. In this lesson, you will handle missing values, loop through collections, and choose which code to run based on a condition. Then you will turn reusable code into functions.

## 1. Handling Missing Values (`?.` and `??`)

In JavaScript, a missing value is often represented by `null` or `undefined`. As you saw in Lesson 2, `Map.get()` returns `undefined` when a key is missing. Use **optional chaining** (`?.`) to read a property from a value that might be absent.

```js
{
  const tracks = new Map([[1, { name: "Intro" }]]);

  console.log(tracks.get(1)?.name); // "Intro"
  console.log(tracks.get(2)?.name); // undefined
  console.log(tracks.get(2)?.name ?? "Untitled"); // "Untitled"
}
```

`tracks.get(2)` returns `undefined`. The `?.name` checks whether the value is `null` or `undefined` before reading the property. If so, the expression returns `undefined`. The `??` operator uses the right-hand value when the left-hand value is `null` or `undefined`.

### When do `??` and `||` behave differently?

`0` and an empty string are falsy, but they are still values. `??` keeps them. `||` uses the right operand whenever the left operand is falsy.

```js
console.log(0 ?? 10);     // 0
console.log(0 || 10);     // 10
console.log("" ?? "Default"); // ""
console.log(null ?? 10);  // 10
```

## 2. Looping Through Arrays (`for...of` and `for`)

Use `for...of` to read each array element in order. On each iteration, `const name` receives the next element. To get the index as well, use `entries()` and destructure each index-value pair using the syntax from Lesson 2.

```js
{
  const tracks = ["Intro", "Verse", "Outro"];

  for (const name of tracks) {
    console.log(name);
  }

  for (const [index, name] of tracks.entries()) {
    console.log(`${index + 1}. ${name}`); // "1. Intro", "2. Verse", "3. Outro"
  }
}
```

Use `for...in` to loop over property names and `for...of` to loop over array elements.

Use `for (initialization; condition; update)` when you want explicit control over the index or number of iterations. This example starts `index` at `0`, checks the condition before each pass, and uses `index += 1` after the body to move to the next element.

```js
{
  const tracks = ["Intro", "Verse", "Outro"];

  for (let index = 0; index < tracks.length; index += 1) {
    console.log(tracks[index]); // "Intro", "Verse", "Outro"
  }
}
```

For a fixed number of iterations, use a number in the condition. This loop runs when `i` is `0`, `1`, `2`, and `3`. After each pass, `i++` adds `1`. When `i` reaches `4`, the condition is false and the loop stops.

```js
for (let i = 0; i < 4; i++) {
  console.log(i); // 0, 1, 2, 3
}
```

## 3. Repeating While a Condition Holds (`while` and `do...while`)

A `while` loop checks its condition first. If the condition is already false, the body runs zero times. For the loop to finish, something must make the condition false, such as updating a value used in the condition.

```js
{
  let remaining = 3;
  while (remaining > 0) {
    console.log(remaining); // 3, 2, 1
    remaining -= 1;
  }
  console.log(remaining); // 0
}
```

A `do...while` loop runs the body first and checks the condition afterward. The starting value below is already `0`, so you can see the body run exactly once.

```js
{
  let remaining = 0;
  do {
    console.log(remaining); // Prints 0 once
    remaining -= 1;
  } while (remaining > 0);
}
```

## 4. Branching on Conditions (`if`, `else if`, and `else`)

`if` runs its body when the condition in parentheses is truthy. In an `else if` chain, JavaScript tests conditions from top to bottom and runs the first matching branch. If none match, it runs the `else` branch.

```js
{
  const trackCount = 2;

  if (trackCount === 0) {
    console.log("No tracks");
  } else if (trackCount === 1) {
    console.log("1 track");
  } else {
    console.log(`${trackCount} tracks`); // "2 tracks"
  }
}
```

Use separate `if` statements to check conditions independently. For example, with separate checks for `trackCount > 0` and `trackCount > 1`, both bodies run when `trackCount` is `2`.

### Nested loops and conditions

#### Draw a diagonal

```text
* - - - -
- * - - -
- - * - -
- - - * -
- - - - *
```

#### Turn the grid into a checkerboard

```text
# . # . #
. # . # .
# . # . #
. # . # .
# . # . #
```

## 5. Branching on a Value (`switch`)

`switch` uses strict equality to compare the value in parentheses with each `case`. Put two `case` labels together to share a block of code. When no case matches, execution starts at `default` if one is present.

```js
{
  const command = "pause";

  switch (command) {
    case "play":
      console.log("Playing");
      break;
    case "pause":
    case "stop":
      console.log("Playback halted"); // "pause" and "stop" share this branch
      break;
    default:
      console.log("Unknown command");
  }
}
```

`break` exits the `switch`. Without a `break` after a matched case's body, execution can continue into the next case. This is called **fall-through**.

## 6. Declaring and Calling Functions (`function` and `return`)

A function lets you give a piece of code a name and run it more than once. `return` ends the function and sends a value back to the caller. A function that finishes without returning a value produces `undefined`.

| Term | Where it appears | What it does | In the example |
| --- | --- | --- | --- |
| Parameter | In the parentheses of the function declaration | Gives a name to an input the function can use | `index`, `title` |
| Argument | In the parentheses of the function call | Supplies a value to the function | `0`, `"Intro"` |

```js
{
  function formatTrack(index, title) { // index and title are parameters.
    return `${index + 1}. ${title}`;
  }

  const label = formatTrack(0, "Intro"); // 0 and "Intro" are arguments.
  console.log(label); // "1. Intro"
}
```

Calling `formatTrack(0, "Intro")` gives `index` the value `0` and `title` the value `"Intro"`. The function **returns** the formatted string, and `console.log(label)` outside the function **prints** it.

### Default and rest parameters

A parameter such as `title = "Untitled"` uses its default when the argument is omitted or explicitly set to `undefined`. A rest parameter such as `...titles` gathers the remaining arguments into an array. It goes last in the parameter list.

```js
{
  function makeLabel(title = "Untitled") {
    return `Track: ${title}`;
  }

  function countTracks(...titles) {
    return titles.length;
  }

  console.log(makeLabel());                   // "Track: Untitled"
  console.log(makeLabel("Outro"));            // "Track: Outro"
  console.log(countTracks("Intro", "Verse")); // 2
}
```

### Passing an object as an argument

With positional arguments such as `formatTrack(0, "Intro")`, you need to remember the parameter order. To make the role of each value visible at the call site, pass one object and destructure its properties in the parameter list.

```js
{
  function formatTrack({ title, index = 0 }) {
    return `${index + 1}. ${title}`;
  }

  console.log(formatTrack({ title: "Intro", index: 0 })); // "1. Intro"
  console.log(formatTrack({ index: 1, title: "Verse" })); // "2. Verse"
  console.log(formatTrack({ title: "Outro" }));          // "1. Outro"
}
```

`{ title, index = 0 }` reads the object's `title` and `index` properties **by name**. The caller can write the keys in either order. If the object leaves out `index`, as in the last call, the function uses the default `0`.
