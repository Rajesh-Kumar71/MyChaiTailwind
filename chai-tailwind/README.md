# ChaiEngine

A lightweight utility-first CSS engine built with plain JavaScript.

Instead of writing traditional CSS rules for every element, this project lets you add `chai-*` utility classes in HTML. The script scans those classes, converts them into inline styles, applies them dynamically, and can restore the original classes with a reset button.

## What this project does

- scans the DOM for classes starting with `chai-`
- parses shorthand utility classes into CSS properties and values
- applies styles using JavaScript through the `style` property
- removes processed `chai-*` classes after applying them
- stores the original class list so the UI can be reset to its default state

## Demo included in `index.html`

The sample page includes:

- an **Apply My Chai Styles** button
- a **Reset to Defaults** button
- examples for border, spacing, colors, flexbox, font size, line-height, text alignment, width, height, and auto margin

## Project structure

```text
index.html   -> demo page
chai.js      -> ChaiEngine library
README.md    -> project explanation