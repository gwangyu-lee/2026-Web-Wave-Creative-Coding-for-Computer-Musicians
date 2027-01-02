# Lesson 1 · HTML Structure and CSS Basics

Studio Notes is an HTML page with a heading and a paragraph. CSS sets the text color and spacing.

## 1. Basic HTML Document Structure

In this `index.html` example, the browser tab shows `Studio Notes`, and the page displays a heading and a paragraph.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Studio Notes</title>
  </head>
  <body>
    <h1>Studio Notes</h1>
    <p>Today I’m keeping a record of the sounds I made.</p>
  </body>
</html>
```

| Code | Role |
| --- | --- |
| `<!doctype html>` | Tells the browser to render the document in standards mode. |
| `<html lang="en">` | The root element of the document. The `lang` attribute sets the document language. |
| `<head>` | Holds information such as the character encoding and document title. |
| `<meta charset="utf-8">` | Tells the browser to read the document as UTF-8. |
| `<title>` | Sets the title displayed in the browser tab. |
| `<body>` | Holds the contents of the page. |
| `<h1>` and `<p>` | Mark a top-level heading and a paragraph, respectively. |

HTML has six heading levels, from `<h1>` (the highest level) to `<h6>` (the lowest). Tags such as `<h7>` and `<h10>` are not HTML heading tags. Choose the heading level based on the document structure, and use the CSS `font-size` property to adjust the text size.

The `p` in `<p>` stands for *paragraph*. In `<p>Today I’m keeping a record of the sounds I made.</p>`, `<p>` is the opening tag and `</p>` is the closing tag. The browser displays the text between them as a paragraph. To add another paragraph, put a new `<p>…</p>` below the first one.

Some elements, such as `<meta>`, have no closing tag. The example indents `<head>` and `<body>` inside `<html>` to show how the elements are nested.

### Adding a Line Break with `<br>`

By default, the browser treats a newline in the HTML source as whitespace in a paragraph. Use `<br>` to start a new line within the same paragraph. The `<br>` element has no closing tag.

```html
<p>Kick drum recorded.<br>
Hi-hat recorded.</p>
```

The browser displays the two sentences on separate lines in the same paragraph. Use a separate `<p>` for each paragraph and CSS `margin` to adjust the space between them.

### Grouping Elements with `<div>`

A `<div>` is a general-purpose container for grouping related elements. In this version of `<body>`, one `<div>` wraps the heading and paragraph.

```html
<body>
  <div class="note">
    <h1>Studio Notes</h1>
    <p>Today I’m keeping a record of the sounds I made.</p>
  </div>
</body>
```

The elements are **nested**. The `<div>` is a child of `<body>` and the parent of `<h1>` and `<p>`. The heading and paragraph are **siblings** because they share the same parent. Indenting each child one level inside its parent makes these relationships easier to see.

The `class="note"` attribute gives the `<div>` a class named `note`. In the next section, the CSS selector `.note` uses that class to style the group.

## 2. Linking a CSS File

The `<link>` below `<title>` in the document’s `<head>` connects `index.html` to `style.css` in the same folder.

```html
<link rel="stylesheet" href="style.css">
```

The `rel="stylesheet"` attribute identifies the linked file as a stylesheet. The `href="style.css"` attribute points to `style.css` in the same folder as the HTML file.

`style.css` contains rules for the page background, the note group, and the heading.

```css
body {
  background-color: #f4f6fb;
  padding: 24px;
}

.note {
  background-color: #ffffff;
  padding: 16px;
}

h1 {
  color: #244a78;
}
```

`body`, `.note`, and `h1` are **selectors**. They identify the elements the styles apply to. The dot in `.note` makes it a class selector. Here it gives the `<div>` a white background and `16px` of space between its contents and its edges. Inside the braces, each declaration sets a property to a value. In `color: #244a78;`, `color` is the property that controls text color and `#244a78` is the color value.
