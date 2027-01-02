# Lesson 4 · Closures, Classes, and Error Handling

In Lesson 3, you declared and called functions. In this lesson, you will pass functions around as values and see how they retain access to variables from the scope where they were created. Then you will group data and behavior in objects, control when loops stop, and handle errors.

## 1. Functions as Values and Closures

JavaScript lets you store a function in a variable, pass it to another function, or return it from a function. Both `function (name) { ... }` and `(name) => ...` below are expressions that produce function values. An arrow function with an expression body returns the value of that expression.

```js
{
  const formatName = function (name) {
    return `Track: ${name}`;
  };
  const normalizeName = (name) => name.trim();

  console.log(formatName("Intro"));           // "Track: Intro"
  console.log(normalizeName("  Verse  "));    // "Verse"
  console.log(["Intro", "Verse"].map(formatName).join(", ")); // "Track: Intro, Track: Verse"
}
```

`trim()` returns a string with whitespace removed from both ends. `map()` calls the function you give it for each array element and collects the return values in a new array. A function passed to other code for that code to call is a **callback**.

### Variables that outlive a function call

A **closure** is a function together with access to the variables in the scope where it was created. The inner function below uses `makeCounter()`'s local variable `count`. After `makeCounter()` returns, its returned function can still read and update `count`.

```js
{
  function makeCounter() {
    let count = 0;

    return function () {
      count += 1;
      return count;
    };
  }

  const countIntro = makeCounter();
  const countVerse = makeCounter();

  console.log(countIntro()); // 1
  console.log(countIntro()); // 2
  console.log(countVerse()); // 1
}
```

Each call to `makeCounter()` creates a separate `count` variable, so the two returned functions keep independent counts.

## 2. Classes, Instances, and Inheritance (`class`)

A class defines the data and behavior shared by a kind of object. An expression such as `new Track("Intro")` creates an **instance**, and `constructor()` sets its initial values. When you call a method through an object, as in `track.rename(...)`, `this` inside the method refers to that object.

```js
{
  class Track {
    constructor(name) {
      this.name = name;
    }

    rename(name) {
      this.name = name;
    }

    describe() {
      return `Track: ${this.name}`;
    }
  }

  class TaggedTrack extends Track {
    constructor(name, tag) {
      super(name);
      this.tag = tag;
    }
  }

  const track = new TaggedTrack("Intro", "demo");
  track.rename("Verse");
  console.log(track.describe()); // "Track: Verse"
  console.log(track.tag);        // "demo"
}
```

`extends` inherits from an existing class. Here, `TaggedTrack` inherits `rename()` and `describe()` and adds a `tag` property. Its constructor calls the parent constructor with `super(name)` before setting `this.tag`.

### Default constructor parameters

A constructor accepts default parameters just like a regular function. In `constructor(name = "Untitled", level = 50)`, an omitted argument or an explicit `undefined` uses the default for that parameter. Values such as `0` and `null` are assigned as given.

```js
{
  class Track {
    constructor(name = "Untitled", level = 50) {
      this.name = name;
      this.level = level;
    }
  }

  const defaultTrack = new Track();
  const intro = new Track("Intro");
  const silentTrack = new Track("Intro", 0);
  const unnamedTrack = new Track(undefined, 25);
  const unsetTrack = new Track("Intro", null);

  console.log(defaultTrack.name, defaultTrack.level); // Untitled 50
  console.log(intro.name, intro.level);                // Intro 50
  console.log(silentTrack.level);                      // 0
  console.log(unnamedTrack.name, unnamedTrack.level);  // Untitled 25
  console.log(unsetTrack.level);                       // null
}
```

### Initializing class fields

Use a class field when each new instance should start with the same value. Put an initializer such as `level = 50` directly inside the class body. Each instance gets its own property, so changing the level of one track leaves the other track's level at `50`.

```js
{
  class Track {
    level = 50;
    isMuted = false;
  }

  const intro = new Track();
  const verse = new Track();

  intro.level = 75;

  console.log(intro.level); // 75
  console.log(verse.level); // 50
  console.log(verse.isMuted); // false
}
```

### Field initialization and constructor assignment

In a class that does not extend another class, instance fields are initialized before the constructor body runs. Here, `level = 50` sets the starting value, so `this.level` is already `50` when the constructor begins. The constructor then assigns its argument to the same property, so `new Track(75)` ends up with `level` set to `75`.

```js
{
  class Track {
    level = 50;

    constructor(level) {
      console.log(this.level); // 50
      this.level = level;
    }
  }

  const intro = new Track(75);
  console.log(intro.level); // 75
}
```

### How the call determines `this`

For a regular function or method, the way you call it determines `this`. In `intro.describe()`, `this` is `intro`, the object before the dot. If you store the method in a variable and call `describe()` directly, the call supplies no receiver. Class methods always run in strict mode, so `this` is `undefined` in that call, and reading `this.name` raises a `TypeError`.

```js
{
  class Track {
    constructor(name) {
      this.name = name;
    }

    describe() {
      return `Track: ${this.name}`;
    }
  }

  const intro = new Track("Intro");
  const verse = new Track("Verse");
  const describe = intro.describe;

  console.log(intro.describe());       // "Track: Intro"
  // console.log(describe());          // TypeError
  console.log(describe.call(verse));   // "Track: Verse"

  const describeIntro = describe.bind(intro);
  console.log(describeIntro());        // "Track: Intro"
}
```

`call(verse)` runs the function immediately with `verse` as `this` for that call. `bind(intro)` returns a new function with `this` fixed to `intro` for later calls. Uncomment the direct `describe()` call to see the error from calling the detached class method.

### Arrow functions and the surrounding `this`

An arrow function takes its `this` from the code where it is created. When you call `intro.makeNameReader()` below, `this` inside the method is `intro`. The returned arrow function still uses that `this` when you call it later through a variable.

```js
{
  const intro = {
    name: "Intro",
    makeNameReader() {
      return () => this.name;
    }
  };
  const verse = { name: "Verse" };

  const readName = intro.makeNameReader();
  console.log(readName());           // "Intro"
  console.log(readName.call(verse)); // "Intro"
}
```

Even with `call(verse)`, the arrow function keeps the `this` it captured. The same rule applies when you put an arrow function directly in an object literal. It gets `this` from the surrounding code.

## 3. Object Shapes and Shared Methods

An object literal can group a name and a position into one value. To create several objects with the same shape, write a function that returns a new one. Each call to `makeMarker()` creates a fresh object. A function that creates objects this way is called a **factory function**.

```js
{
  function makeMarker(name, position) {
    return { name: name, position: position };
  }

  const intro = makeMarker("Intro", 0);
  const verse = makeMarker("Verse", 8);
  verse.position = 12;

  console.log(intro.position); // 0
  console.log(verse.position); // 12
}
```

Different objects can provide the same behavior by exposing a method with the same name. For example, a function that calls `describe()` can work with any object that provides a callable `describe()` method.

```js
{
  function printDescription(item) {
    console.log(item.describe());
  }

  const track = { describe: () => "Track: Intro" };
  const marker = { describe: () => "Marker: Start" };

  printDescription(track);  // "Track: Intro"
  printDescription(marker); // "Marker: Start"
}
```

JavaScript resolves the method at runtime. Passing an object that lacks `describe()` raises a `TypeError` when the code tries to call it.

## 4. Naming a Fixed Set of States (`Object.freeze()`)

Group a fixed set of state names in an object. `Object.freeze()` prevents changes to the object's own properties and prevents new properties from being added. Access a state value by name, such as `PlayState.Playing`.

```js
{
  const PlayState = Object.freeze({
    Idle: "idle",
    Playing: "playing",
    Paused: "paused"
  });

  let state = PlayState.Idle;
  state = PlayState.Playing;
  console.log(state === PlayState.Playing); // true
  console.log(state === PlayState.Paused);  // false
}
```

`state` is still an ordinary variable, so assigning a value outside the list is possible. Grouping the names in one place helps you use the same state values throughout your code.

## 5. Skipping or Ending a Loop (`continue` and `break`)

`continue` skips the rest of the current iteration and moves to the next one. `break` exits the nearest enclosing loop or `switch`. `return` ends the entire function and returns control to the caller.

```js
{
  const names = ["Intro", "", "Verse", "STOP", "Outro"];

  for (const name of names) {
    if (name === "") {
      continue;
    }
    if (name === "STOP") {
      break;
    }
    console.log(name); // "Intro", "Verse"
  }
}
```

An empty name skips that iteration's output. Reaching `"STOP"` ends the loop before it reaches `"Outro"`.

## 6. Checking Input with an Early Return

Check the input at the start of a function using `if`. When the input is invalid, handle it in that branch and use `return` to end the call. This is called an **early return**.

```js
{
  function formatName(value) {
    if (typeof value !== "string") {
      return "Untitled";
    }

    const name = value.trim();
    if (name === "") {
      return "Untitled";
    }

    return `Track: ${name}`;
  }

  console.log(formatName(undefined));  // "Untitled"
  console.log(formatName("   "));      // "Untitled"
  console.log(formatName("  Intro ")); // "Track: Intro"
}
```

Checking the type first ensures that the function calls `trim()` only on strings. The function returns a predefined fallback for missing or blank input.

## 7. Throwing and Handling Errors (`throw` and `try...catch`)

Use `throw` when the caller needs to know that an input is invalid. If code in `try` throws, JavaScript skips the rest of the `try` block and moves to `catch`. The `error` parameter in `catch (error)` gives you access to the error's name and message.

```js
{
  function requireTrackName(value) {
    if (typeof value !== "string") {
      throw new TypeError("The track name must be a string.");
    }
    return value;
  }

  console.log(requireTrackName("Intro")); // "Intro"

  try {
    console.log(requireTrackName(null));
    console.log("This line is skipped.");
  } catch (error) {
    console.log(error.name);    // "TypeError"
    console.log(error.message); // "The track name must be a string."
  }

  console.log("Next task"); // "Next task"
}
```

The preceding function handles missing input by returning a fallback. This function throws an error so the caller can decide how to handle invalid input.
