# Lesson 5 · Drawing Patterns with Loops and Conditionals

[한국어](README-KR.md)

For exercises 1–4, use the nested loops and conditionals from [Lesson 3](../lesson-03/README.md). Set `const size = 5;` and use `row` and `col` for the row and column indices. Separate the symbols with spaces and print each row to the console.

## 1. Draw an X

Draw an X with `*` and fill the remaining cells with `.`.

```text
* . . . *
. * . * .
. . * . .
. * . * .
* . . . *
```

## 2. Draw a lower-left triangle

Fill the triangle in the lower-left corner with `*` and the remaining cells with `.`.

```text
* . . . .
* * . . .
* * * . .
* * * * .
* * * * *
```

## 3. Draw a hollow square

Draw the border with `#` and fill the inside with `.`.

```text
# # # # #
# . . . #
# . . . #
# . . . #
# # # # #
```

## 4. Draw diagonal stripes that repeat every three cells

Draw diagonal stripes with `#`, leaving two `.` cells between stripes along each row and column.

```text
# . . # .
. . # . .
. # . . #
# . . # .
. . # . .
```

## 5. Print coordinates with a Grid class

Create a `Grid` class with four constructor parameters. The positive integers `xSize` and `ySize` give the number of columns and rows. The integers `xPosition` and `yPosition` give the coordinates of the top-left cell.

Use **exactly one loop** in `printCoordinates()` to visit every cell. Use the remainder operator (`%`) to find the column index. Print coordinates in `(x, y)` format, moving from left to right and top to bottom. Separate coordinates with spaces and print each row on its own line.

Expected output for `new Grid(3, 2, 0, 0).printCoordinates()`

```text
(0, 0) (1, 0) (2, 0)
(0, 1) (1, 1) (2, 1)
```

Expected output for `new Grid(1, 1, 0, 0).printCoordinates()`

```text
(0, 0)
```
