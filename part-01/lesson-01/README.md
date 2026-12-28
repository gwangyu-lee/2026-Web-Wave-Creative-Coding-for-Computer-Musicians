# Lesson 1 · JavaScript Basics

Start with tokens to see how JavaScript reads a line of code. Then declare variables, work with operators, and check your results in the console.

## 1. Tokens

A token is a unit of source code that JavaScript recognizes. Some tokens are a single character. Others combine several characters into one unit.

```js
const total = 12 + 3;
```

This line contains seven tokens.

| Position | Token | Role |
| ---: | --- | --- |
| 1 | `const` | Keyword that starts the declaration |
| 2 | `total` | Identifier that names the result |
| 3 | `=` | Marks the start of the initializer |
| 4 | `12` | Numeric literal |
| 5 | `+` | Addition operator |
| 6 | `3` | Numeric literal |
| 7 | `;` | Punctuation that ends the declaration |

The JavaScript engine reads these tokens together to determine the structure of the code. Here, `12 + 3` is an addition expression. The full line declares `total` and gives it the result, `15`.

### What changes when you add or remove spaces?

The first two lines contain the same tokens. In the last two, adding or removing a space changes how JavaScript separates the tokens.

| Code | How JavaScript reads it |
| --- | --- |
| `const total = 12 + 3;` | `const` `total` `=` `12` `+` `3` `;` |
| `const total=12+3;` | `const` `total` `=` `12` `+` `3` `;` |
| `consttotal = 12 + 3;` | `consttotal` is one identifier. There is no declaration keyword at the start. |
| `const total = 1 2 + 3;` | `1` and `2` are separate numeric tokens. Two numbers in a row with no operator between them cause a syntax error. |

Spaces can separate tokens. Inside quotes, a space is part of the string value, so `"hello world"` is one string literal. Line breaks can affect how JavaScript parses code. The examples in this lesson use semicolons to end declarations and console statements.

### Tokens with more than one character

- `===` is a single comparison operator made up of three characters. With spaces, `= = =` becomes three separate `=` tokens.
- `3.5` is a single numeric literal. JavaScript reads `-3.5` as unary minus `-` followed by the numeric literal `3.5`.
- `console.log("hello");` breaks into `console`, `.`, `log`, `(`, `"hello"`, `)`, and `;`. The dot accesses the `log` property of `console`. The parentheses call the function.

### Comments

`//` starts a comment that runs to the end of the line. Use `/*` and `*/` to enclose a comment that can span multiple lines. In `"a // b"`, the slashes are part of the string.

```js
// This code prints 15.
console.log(12 + 3);
console.log("a // b");
```

## 2. Literals

A literal is a value written directly in source code. `120` and `"120"` may look alike, but the first is a number and the second is a string.

| Examples | Type | What it represents |
| --- | --- | --- |
| `120`, `0.5` | Number | Whole numbers and numbers with fractional parts |
| `"120"`, `'hello'` | String | Text enclosed in single or double quotes |
| `true`, `false` | Boolean | A true or false value |

In JavaScript, whole numbers such as `120` and fractional numbers such as `0.5` both have the `number` type. The `typeof` operator returns the type name as a string.

```js
console.log(typeof 120);   // "number"
console.log(typeof 0.5);   // "number"
console.log(typeof "120"); // "string"
console.log(typeof false); // "boolean"
```

To check whether a number is an integer, use `Number.isInteger()`. It returns `true` or `false`.

```js
console.log(Number.isInteger(120));   // true
console.log(Number.isInteger(0.5));   // false
console.log(Number.isInteger("120")); // false
```

The string `"120"` gives `false`.

### Can adding two fractions give an integer?

JavaScript stores `number` values in binary floating-point format. It can represent `0.5` exactly, so `0.5 + 0.5` gives exactly `1`. It stores approximations of `0.3` and `0.7`. The exact sum of those stored values is slightly below `1`, and rounding it to a representable `number` gives `1`.

```js
console.log(0.5 + 0.5);                   // 1
console.log(0.3 + 0.7);                   // 1
console.log((0.3 + 0.7) === 1);           // true
console.log(Number.isInteger(0.3 + 0.7)); // true
console.log(0.1 + 0.2);                   // 0.30000000000000004
```

`Number.isInteger(0.3 + 0.7)` checks the already-rounded result, `1`, so it returns `true`. With `0.1 + 0.2`, rounding gives a value that differs from the stored value of `0.3`, and that difference shows up in the output.

#### The values JavaScript actually stores

Here are the exact decimal values of the binary floating-point numbers involved.

| Step | Exact decimal value |
| --- | --- |
| Stored value of `0.3` | `0.299999999999999988897769753748434595763683319091796875` |
| Stored value of `0.7` | `0.6999999999999999555910790149937383830547332763671875` |
| Exact sum of the stored values before rounding | `0.999999999999999944488848768742172978818416595458984375` |
| Result JavaScript stores for `0.3 + 0.7` | `1` |

#### How does JavaScript round the result?

When adding two `number` values, JavaScript rounds the exact sum to the nearest representable value. If the candidates are equally close, it picks the one whose binary significand ends in `0`. This is called **round to nearest, ties to even**.

The unrounded sum above is exactly halfway between `1` and the next representable value below it, `0.99999999999999988897769753748434595763683319091796875`. JavaScript selects `1` because its binary significand ends in `0`.

Use `toFixed()` with enough decimal places to display the exact stored values of both inputs as strings.

```js
console.log((0.3).toFixed(54));
console.log((0.7).toFixed(52));
```

#### Entering the same digits as a number and as a string

Writing the unrounded sum directly as a numeric literal also rounds it to `1`. Put the same digits in quotes to store them as text with every digit intact. Converting that string with `Number()` gives `1` again.

```js
{
  const decimalNumber = 0.999999999999999944488848768742172978818416595458984375;
  const decimalText = "0.999999999999999944488848768742172978818416595458984375";

  console.log(decimalNumber);        // 1
  console.log(decimalText);          // 0.999999999999999944488848768742172978818416595458984375
  console.log(Number(decimalText));  // 1
}
```

#### Why does `0.1 + 0.2` give `0.30000000000000004`?

JavaScript stores values slightly above the exact decimals `0.1` and `0.2`. Adding those stored values exactly gives a sum halfway between two adjacent `number` values.

| Step | Exact decimal value | Last bit of the binary significand |
| --- | --- | --- |
| Lower candidate (stored value of `0.3`) | `0.299999999999999988897769753748434595763683319091796875` | `1` |
| Sum before rounding | `0.3000000000000000166533453693773481063544750213623046875` | |
| Upper candidate | `0.3000000000000000444089209850062616169452667236328125` | `0` |

Both candidates are equally close, so JavaScript picks the upper one, whose last bit is `0`. The short decimal spelling `0.30000000000000004` converts back to that same upper value.

```js
{
  const sum = 0.1 + 0.2;
  console.log(sum === 0.3);                 // false
  console.log(sum === 0.30000000000000004); // true
}
```

## 3. Keywords and Identifiers

Words such as `const`, `let`, and `if` have special roles in JavaScript grammar. An identifier is a name you give to something such as a variable or function. In `const trackName = "Intro";`, `trackName` is the identifier. Use that name later to read the stored value.

- Identifiers can contain letters, digits, underscores (`_`), and dollar signs (`$`), among other characters. `track2` and `_track` are valid. `2track` starts with a digit and causes a syntax error.
- A space splits `first track` into two tokens. Writing the words together and capitalizing the second word, as in `firstTrack`, is called **camelCase**.
- JavaScript is case-sensitive, so `trackName` and `trackname` are different names. Reserved words such as `if` are unavailable as variable names.

## 4. Declaring Variables (`const`, `let`, `var`)

A `const` declaration requires an initial value. Assigning a new value to that name later causes an error. A `let` declaration allows reassignment. When a declaration such as `let count;` runs, it initializes `count` to `undefined`.

| Declaration | Can reassign? | Can redeclare in the same scope? | Scope |
| --- | --- | --- | --- |
| `const` | No | No | Block scope |
| `let` | Yes | No | Block scope |
| `var` | Yes | Yes, with another `var` declaration | Function scope when declared inside a function |

**Reassignment** gives an existing variable a new value. **Redeclaration** uses a declaration keyword to declare the same name again in the same scope.

```js
{
  const title = "Practice";
  let count = 1;
  console.log(title, count); // Practice 1

  count = 2;
  console.log(count); // 2
}
```

`let count = 1;` declares a variable and gives it an initial value. The later `count = 2;` assigns a new value to the existing variable.

### Block scope and function scope

**Scope** determines where you can use a declared name. This example has a block inside the function body. The `const` and `let` declarations belong to the inner block. The `var` declaration belongs to the whole function, so its name is still available after the inner block ends.

```js
function showScope() {
  {
    const blockTitle = "Intro";
    let blockCount = 1;
    var functionCount = 2;

    console.log(blockTitle, blockCount, functionCount); // Intro 1 2
  }

  console.log(functionCount); // 2
  // console.log(blockTitle); // ReferenceError
  // console.log(blockCount); // ReferenceError
}

showScope();
// console.log(functionCount); // ReferenceError
```

Uncomment each of the commented-out log statements separately to see a `ReferenceError` when you read a name outside its scope. If a `const` variable refers to an array or object, you can still change its elements or properties where the object allows it. Reassigning the variable itself causes an error.

### Nested scope

Putting one block inside another creates nested scopes. JavaScript looks for a name in the innermost scope at the point where you use it, then works outward. An inner block can read a name from an enclosing scope. Reading a name from outside the inner block where it was declared raises a `ReferenceError`.

```js
{
  const courseName = "JavaScript";

  {
    const topicName = "Scope";
    console.log(courseName, topicName); // JavaScript Scope
  }

  console.log(courseName);  // JavaScript
  // console.log(topicName); // ReferenceError
}
```

### Shadowing

When an inner block declares a name that also exists in an outer scope, JavaScript uses the closer declaration inside the block. This is called **shadowing**. After the inner block ends, the same name resolves to the outer declaration again.

```js
{
  const title = "Outer title";

  {
    const title = "Inner title";
    // const title = "Duplicate declaration"; // SyntaxError
    console.log(title); // Inner title
  }

  console.log(title); // Outer title
}
```

The two declarations of `title` belong to different scopes. Uncomment the extra declaration to see what happens when you declare `title` twice in the same block. JavaScript raises a `SyntaxError`.

### Function parameter scope

The names inside the parentheses of a function declaration are **parameters**. Calling `showTrackName("Intro")` gives the `trackName` parameter the value `"Intro"`. You can use that name in the function body and in any blocks nested inside it.

```js
{
  function showTrackName(trackName) {
    {
      console.log(trackName); // Intro or Verse
    }
  }

  showTrackName("Intro");
  showTrackName("Verse");
  // console.log(trackName); // ReferenceError
}
```

Each call gets its own parameter value. Reading the parameter name outside the function raises a `ReferenceError`.

### Reading a variable before its declaration

Scope tells you **where** JavaScript looks for a name. The declaration determines **when** you can read its value. In this example, JavaScript initializes the local `var` variable to `undefined` when the function starts. It assigns the value `2` when the declaration line runs.

```js
{
  function showVarBeforeDeclaration() {
    console.log(trackCount); // undefined
    var trackCount = 2;
    console.log(trackCount); // 2
  }

  showVarBeforeDeclaration();
}
```

JavaScript prevents access to a `let` or `const` variable from the start of its scope until the declaration initializes it. This interval is called the **temporal dead zone (TDZ)**. Uncomment the log statements one at a time to see the `ReferenceError` raised when you try to read either variable before initialization.

```js
{
  // console.log(trackTitle); // ReferenceError
  // console.log(trackCount); // ReferenceError
  const trackTitle = "Intro";
  let trackCount = 2;

  console.log(trackTitle, trackCount); // Intro 2
}
```

## 5. Operators

An operator specifies an operation, such as a calculation or a comparison. In `12 + 3`, `+` is the operator, and `12` and `3` are its operands.

### Operators at a glance

| Category | Operator | What it does |
| --- | --- | --- |
| Arithmetic | `+` | Adds numbers or joins strings |
| Arithmetic | `-` | Subtracts or changes the sign |
| Arithmetic | `*` | Multiplies |
| Arithmetic | `/` | Divides |
| Arithmetic | `%` | Finds the remainder |
| Arithmetic | `**` | Raises a number to a power |
| Assignment | `=` | Stores the value on the right |
| Assignment | `+=` | Adds and stores the result |
| Assignment | `-=` | Subtracts and stores the result |
| Assignment | `*=` | Multiplies and stores the result |
| Assignment | `/=` | Divides and stores the result |
| Assignment | `%=` | Stores the remainder |
| Increment and decrement | `++` | Increases the value by `1` |
| Increment and decrement | `--` | Decreases the value by `1` |
| Comparison | `===` | Checks equality without converting types |
| Comparison | `!==` | Reverses the result of `===` |
| Comparison | `==` | Checks equality, converting types when required by its rules |
| Comparison | `!=` | Reverses the result of `==` |
| Comparison | `<` | Checks whether the left value is smaller |
| Comparison | `<=` | Checks whether the left value is smaller or equal |
| Comparison | `>` | Checks whether the left value is larger |
| Comparison | `>=` | Checks whether the left value is larger or equal |
| Logical | `!` | Reverses the truth value |
| Logical | `&&` | Returns the right operand if the left is truthy, otherwise the left operand |
| Logical | `\|\|` | Returns the right operand if the left is falsy, otherwise the left operand |
| Conditional | `? :` | Chooses one of two values based on a condition |

### Arithmetic operators

Arithmetic operators perform calculations. Use `-` to subtract two numbers, as in `7 - 3`, or to negate one, as in `-3`. Dividing two integers can give a fractional result.

```js
console.log(7 + 3);  // 10
console.log(7 - 3);  // 4
console.log(7 * 3);  // 21
console.log(7 / 2);  // 3.5
console.log(7 % 3);  // 1
console.log(2 ** 3); // 8
console.log(-7 % 3); // -1
```

`%` gives the remainder after division. An even number has a remainder of `0` when divided by `2`. In JavaScript, the remainder can be negative when the left operand is negative.

```js
console.log(8 % 2 === 0); // true
console.log(9 % 2 === 0); // false
```

### Operator precedence and parentheses

Operator precedence determines how expressions group. Exponentiation (`**`) takes precedence over multiplication, and `*`, `/`, and `%` take precedence over addition and subtraction. In `24 / 3 * 2`, division and multiplication have equal precedence, so they group from left to right. Use parentheses to choose a different grouping.

```js
console.log(2 + 3 * 4);     // 14
console.log((2 + 3) * 4);   // 20
console.log(2 * 3 ** 2);    // 18
console.log(24 / 3 * 2);    // 16
console.log(24 / (3 * 2));  // 4
```

### Adding numbers and joining strings

With two numbers, `+` adds them. With a string and a number, it converts the number to text and joins the two. A chain of `+` operators groups from left to right, so doing the addition first can change the result.

```js
console.log(2 + 3);           // 5
console.log(2 + "3");         // "23"
console.log(2 + Number("3")); // 5
console.log(2 + 3 + " tracks"); // "5 tracks"
console.log("Total: " + 2 + 3); // "Total: 23"
console.log("Total: " + (2 + 3)); // "Total: 5"
```

### Assignment operators (`=`, `+=`, `-=`, and others)

`count = 2` stores the value on the right in `count`. `count += 3` adds `3` to the current value and stores the result. For a simple variable name, it works like `count = count + 3`. The operators `-=`, `*=`, `/=`, and `%=` follow the same pattern.

```js
{
  let count = 2;

  count += 3;
  console.log(count); // 5

  count *= 2;
  console.log(count); // 10

  count -= 4;
  console.log(count); // 6

  count /= 2;
  console.log(count); // 3

  count %= 2;
  console.log(count); // 1
}
```

`++` increases the variable by `1`, and `--` decreases it by `1`. Both `count++` and `++count` increase the stored value. In a call to `console.log()`, `count++` supplies the old value and `++count` supplies the updated value.

```js
{
  let count = 1;

  console.log(count++); // 1
  console.log(count);   // 2
  console.log(++count); // 3
  console.log(--count); // 2
}
```

### Comparison operators (`===`, `!==`, `<`, `<=`, `>`, `>=`)

A comparison produces `true` or `false`. Use `=` to assign a value and `===` to check whether two values are equal **without converting their types**. This is called **strict equality**. The `!==` operator reverses the result of `===`, so the number `3` and the string `"3"` compare as different.

Use `!=` to check whether **two values are different**. It reverses the result of `==`, so JavaScript can convert types during the comparison. In `3 != "3"`, JavaScript converts the string `"3"` to the number `3`. The values compare as equal, so `!=` returns `false`. In this course, use `===` and `!==` by default so type differences stay visible.

```js
console.log(3 === 3);   // true: both values are the number 3
console.log(3 === "3"); // false: a number and a string have different types
console.log(3 !== "3"); // true: the types differ
console.log(3 == "3");  // true: JavaScript converts "3" to the number 3
console.log(3 != "3");  // false: the values are equal after conversion
console.log(3 != 4);    // true: 3 and 4 are different numbers
```

`<` and `>` compare order. The operators `<=` and `>=` also include equality. When both operands are strings, JavaScript compares them from left to right by character, even if the strings look like numbers. To compare their numeric values, convert both with `Number()`.

```js
console.log(3 < 5);                     // true
console.log(3 <= 3);                    // true
console.log(3 > 3);                     // false
console.log(3 >= 3);                    // true
console.log("10" < "2");                // true
console.log(Number("10") < Number("2")); // false
```

#### Comparing a number with a string

When you use `<` to compare a number with a string, JavaScript converts the string to a number. For example, `3 < "1"` compares `3` with `1` and returns `false`.

To compare only numbers, check the Type with `typeof` first. Here, the left value is already the number `3`. The Type check on the right returns `false`, so `&&` skips the comparison. The next section explains this behavior in more detail.

```js
{
  const right = "1";

  console.log(3 < right); // false after converting "1" to the number 1
  console.log(typeof right === "number" && 3 < right); // false from the Type check
}
```

### Logical operators (`!`, `&&`, `||`)

`!` converts a value to a boolean and reverses it. Use `&&` and `||` to combine comparisons. With boolean operands, `&&` gives `true` when both are true, and `||` gives `true` when at least one is true.

```js
{
  const count = 2;

  console.log(!(count === 0));            // true
  console.log(count > 0 && count <= 4);   // true
  console.log(count === 0 || count > 4);  // false
  console.log(count === 2 || count > 4);  // true
}
```

`&&` skips the right operand when the left operand is falsy. `||` skips it when the left operand is truthy. This is called **short-circuit evaluation**. Both operators return the selected operand value. For example, the empty string is falsy, so `"" || "Untitled"` returns `"Untitled"`.

```js
false && console.log("This line is skipped.");
true || console.log("This line is skipped too.");
console.log("" || "Untitled"); // "Untitled"
```

### Conditional operator (`condition ? valueIfTrue : valueIfFalse`)

The conditional operator checks a condition and selects one of two values. It is also called the **ternary operator** because it takes three operands. If the condition is truthy, the result comes from the expression after `?`. Otherwise, it comes from the expression after `:`.

```js
{
  const emptyCount = 0;
  const trackCount = 2;

  const emptyLabel = emptyCount === 0 ? "No tracks" : "Tracks available";
  const trackLabel = trackCount === 0 ? "No tracks" : "Tracks available";

  console.log(emptyLabel); // "No tracks"
  console.log(trackLabel); // "Tracks available"
}
```

## 6. Expressions, Declarations, and Statements

An expression is code that evaluates to a value. `2 + 3` evaluates to `5`, and `score > 3` evaluates to `true` or `false` depending on `score`. A declaration such as `const score = 2 + 3;` introduces a name for the program to use. The line `console.log(score);` is an expression statement because it uses a function call as a statement.

```js
{
  const score = 2 + 3;
  console.log(score);
  console.log(score > 3);
}
```

### Console output and return values

A function can print a value to the console and also return a value to the caller. `console.log(15)` prints `15` and returns `undefined`. When you initialize a variable with a function call, the variable receives the function's **return value**.

```js
{
  const result = console.log(15); // Prints 15
  console.log(result);            // Prints undefined
}
```

### Reading error messages

When code fails, first look at the error name and the message that follows it. Each example below raises an error. Run them separately in the console.

| Example | Error | What to check |
| --- | --- | --- |
| `const level = ;` | `SyntaxError` | The initializer expression after `=` is missing. |
| `console.log(missingTrackName);` | `ReferenceError` | Check whether the name is declared in a scope this code can access. |
| `{ const level = 1; level = 2; }` | `TypeError` | The code tries to reassign a `const` variable. |
