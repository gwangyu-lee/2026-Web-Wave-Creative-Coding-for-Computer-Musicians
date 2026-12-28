# Lesson 2 · Type Conversion, Booleans, and Collections

In Lesson 1, you worked with literals and named their values. In this lesson, you will convert values between types and choose collections based on order, uniqueness, or named access.

## 1. Type Conversion

In Lesson 1, `120` was a `number` and `"120"` was a `string`. Digits inside quotes are still text. Use `Number()` to turn a numeric string into a number before adding it. Use `String()` to turn a number into text.

```js
console.log("12" + 3);         // "123"
console.log(Number("12") + 3); // 15
console.log(Number("3.5"));    // 3.5
console.log(typeof String(12)); // "string"
```

### Empty strings and failed conversions

`Number()` interprets the entire string as a number. Text such as `"12px"` contains extra characters, so conversion returns `NaN`. An empty string or a string that contains only whitespace becomes `0`. To distinguish an empty input from an actual zero, check the string before converting it.

```js
console.log(Number("12px"));                // NaN
console.log(Number(""));                    // 0
console.log(Number("   "));                 // 0
console.log(typeof Number("12px"));         // "number"
console.log(Number.isNaN(Number("12px")));  // true
```

`NaN` is a special `number` value that signals an invalid numeric result. Use `typeof` to check the type and `Number.isNaN()` to check whether the value is `NaN`.

### Truncating and rounding

| Function | Rule | With `3.2` | With `-3.2` |
| --- | --- | --- | --- |
| `Math.ceil()` | Rounds up to the smallest integer greater than or equal to the input | `4` | `-3` |
| `Math.floor()` | Rounds down to the largest integer less than or equal to the input | `3` | `-4` |
| `Math.trunc()` | Drops the fractional part | `3` | `-3` |
| `Math.round()` | Rounds to the nearest integer | `3` | `-3` |

`ceil` is short for **ceiling**. On a number line, rounding up moves toward larger numbers, so `Math.ceil(-3.2)` gives `-3`. All four functions leave integer inputs unchanged, and the result is still a `number`. If a value is exactly halfway between two integers, `Math.round()` picks the larger one.

```js
console.log(Math.ceil(3.2));   // 4
console.log(Math.ceil(-3.2));  // -3
console.log(Math.ceil(3));     // 3
console.log(Math.floor(3.2));  // 3
console.log(Math.floor(-3.2)); // -4
console.log(Math.trunc(3.9));  // 3
console.log(Math.trunc(-3.9)); // -3
console.log(Math.round(3.9));  // 4
console.log(Math.round(-3.5)); // -3
```

### String interpolation

String interpolation inserts the value of a variable or expression into a string. In JavaScript, write `${expression}` inside a **template literal**, which is enclosed in backticks (`` ` ``). JavaScript evaluates the expression and inserts its value as text. With ordinary single or double quotes, `${...}` appears literally.

```js
{
  const trackName = "Intro";
  const trackCount = 2;

  console.log(`${trackName}: ${trackCount} tracks`); // "Intro: 2 tracks"
  console.log(`After adding one: ${trackCount + 1} tracks`); // "After adding one: 3 tracks"
  console.log("${trackName}: ${trackCount} tracks"); // "${trackName}: ${trackCount} tracks"
}
```

## 2. Booleans

A boolean has one of two values, `true` or `false`. Comparisons return booleans, and `!` reverses the truth value. With two boolean operands, `&&` is true when both are true, and `||` is true when at least one is true.

```js
{
  const hasName = "Intro".length > 0;
  const hasTracks = 2 > 0;

  console.log(hasName);             // true
  console.log(!hasTracks);          // false
  console.log(hasName && hasTracks); // true
  console.log(false || hasTracks);  // true
}
```

### What happens when you convert `"false"` to a boolean?

`Boolean()` shows how JavaScript interprets a value as true or false. Examples of falsy values include `0`, the empty string, `NaN`, `null`, and `undefined`. The strings `"false"` and `"0"` both contain characters, so both are truthy. To check whether a string contains exactly the text `"false"`, compare it with that string using `===`.

```js
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean("0"));      // true
console.log(Boolean("false"));  // true
console.log("false" === false); // false
```

## 3. Arrays

An array holds values in order. Use square brackets to create one. Each value is an **element**, and its position is its **index**. Indexing starts at `0`, and an array can contain the same value more than once.

```js
{
  const tracks = ["Intro", "Verse", "Intro"];

  console.log(tracks[0]);                 // "Intro"
  console.log(tracks[1]);                 // "Verse"
  console.log(tracks.length);             // 3
  console.log(tracks[tracks.length - 1]);  // "Intro"
  console.log(tracks[3]);                 // undefined
}
```

With three elements, the indexes are `0`, `1`, and `2`. In this example, `length` is `3`, so the last element is `tracks[2]`.

### Changing array elements

`push()` adds an element at the end. `pop()` removes the last element and returns it. Assigning to an index replaces the value at that position. A `const` variable keeps referring to the same array, and you can still change its elements.

```js
{
  const tracks = ["Intro", "Verse"];
  tracks[1] = "Chorus";
  tracks.push("Outro");

  console.log(tracks.join(", ")); // "Intro, Chorus, Outro"
  console.log(tracks.pop());      // "Outro"
  console.log(tracks.length);     // 2
}
```

### Sharing an array reference and making a copy

After `const alias = tracks;`, both names refer to the same array. Adding an element through `alias` also makes it visible through `tracks`. The spread syntax in `[...tracks]` creates a **new array** containing the same elements. This is a shallow copy. If an element is an object or an array, both arrays still refer to that same element.

```js
{
  const tracks = ["Intro"];
  const alias = tracks;
  alias.push("Verse");

  const copy = [...tracks];
  copy.push("Outro");

  console.log(tracks.join(", ")); // "Intro, Verse"
  console.log(copy.join(", "));   // "Intro, Verse, Outro"
  console.log(alias === tracks);  // true
  console.log(copy === tracks);   // false
}
```

## 4. Ordered Values and Array Destructuring

An array can carry related values in a fixed order. Here, the first position holds the track name and the second holds whether it is active. A JavaScript array leaves the meaning and type of each position up to your code, so both ends need to agree on the order.

```js
{
  const track = ["Intro", true];
  const [name, isActive] = track;

  console.log(name);     // "Intro"
  console.log(isActive); // true
}
```

`const [name, isActive] = track;` is an **array destructuring declaration**. It assigns the value at index `0` to `name` and the value at index `1` to `isActive`.

## 5. Sets (`Set`)

A `Set` stores each value once. Creating one from an array removes duplicates and keeps the values in the order in which they first appeared. Use `size` to get the number of values.

```js
{
  const names = new Set(["Intro", "Verse", "Intro"]);

  console.log(names.size);         // 2
  console.log(names.has("Intro")); // true

  names.add("Outro");
  names.add("Intro");
  console.log(names.size);         // 3

  names.delete("Verse");
  console.log(names.has("Verse")); // false
}
```

`has()` checks whether a value is present. Calling `add()` with `"Intro"` again leaves the size the same. Use an array when repeated values belong in the sequence, and a `Set` when you want each value to appear once.

### Insertion order and indexed access

A `Set` yields values in the order they were added. It has no indexed access to its elements, so `names[0]` returns `undefined` in this example. Spread the `Set` into an array with `[...names]` to preserve that order and access an element by index.

```js
{
  const names = new Set(["Verse", "Intro", "Verse"]);
  const namesArray = [...names];

  console.log(names[0]);     // undefined
  console.log(namesArray);   // ["Verse", "Intro"]
  console.log(namesArray[0]); // "Verse"
}
```

## 6. Looking Up Values by Key (Object, Map)

An object literal groups named **properties** using the syntax `{ name: value }`. For example, an object can hold a track's name and whether it is active. Use dot notation when you write the property name directly. Use bracket notation when the name comes from a variable.

```js
{
  const track = { name: "Intro", isActive: true };
  const field = "name";

  console.log(track.name);      // "Intro"
  console.log(track[field]);    // "Intro"
  console.log(track["isActive"]); // true
}
```

### Storing key-value pairs with `Map`

JavaScript's `Map` acts as a **dictionary**, a collection that lets you look up a **value** by its **key**. Use `set(key, value)` to store an entry and `get(key)` to read it. A map can use both strings and numbers as keys, and the number `1` is distinct from the string `"1"`.

```js
{
  const trackNames = new Map();
  trackNames.set(1, "Intro");
  trackNames.set(2, "Verse");
  trackNames.set(2, "Chorus");

  console.log(trackNames.get(2));   // "Chorus"
  console.log(trackNames.get("2")); // undefined
  console.log(trackNames.has(2));   // true
  console.log(trackNames.size);     // 2
}
```

Calling `set()` again with the same key replaces its value. Calling `get()` with a missing key returns `undefined`. You can also store `undefined` as a value, so use `has()` when you need to know whether the key exists.

### `undefined` and `null`

Reading a missing array element or map key gives `undefined`. Use `null` to explicitly mark a value as absent. For example, if you haven't chosen a track name yet, you can store `null` under its key.

```js
{
  const trackNames = new Map();
  trackNames.set(1, null);
  trackNames.set(2, undefined);

  console.log(trackNames.get(1), trackNames.has(1)); // null true
  console.log(trackNames.get(2), trackNames.has(2)); // undefined true
  console.log(trackNames.get(3), trackNames.has(3)); // undefined false
}
```

`get()` returns `undefined` for both keys `2` and `3`. `has()` shows that key `2` is present.
