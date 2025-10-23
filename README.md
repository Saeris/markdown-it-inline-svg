# 💠 markdown-it-inline-svg [![Build Status][ci-badge]][ci] [![npm][npm-badge]][npm]

A [markdown-it][markdown-it] plugin which inlines svg files when referenced as an image source.

## 📦 Installation

> [!Note]
>
> This library is distributed only as an ESM module.

```bash
npm install @saeris/markdown-it-inline-svg
```

or

```bash
yarn add @saeris/markdown-it-inline-svg
```

## 🔧 Usage

```ts
import markdownIt from "markdown-it";
import inlineSVGPlugin from "@saeris/markdown-it-inline-svg";

const result = markdownIt()
    .use(inlineSVGPlugin)
    .render('![](./path/to/image.svg)', {
        // this environment variable is required to determine
        // relative import paths
        currentDocument: import.meta.url
    });

console.log(result)
// => "<p><svg width="..." height="..." viewBox="..."><!-- ... --></svg></p>"
```

## 🥂 License

Released under the [MIT][license] © [Drake Costa][personal-website]

<!-- Definitions -->

[ci]: https://github.com/Saeris/remark-del/actions/workflows/ci.yml
[ci-badge]: https://github.com/Saeris/remark-del/actions/workflows/ci.yml/badge.svg
[npm]: https://www.npmjs.org/package/@saeris/remark-del
[npm-badge]: https://img.shields.io/npm/v/@saeris/remark-del.svg?style=flat
[markdown-it]: https://github.com/markdown-it/markdown-it
[license]: ./LICENSE.md
[personal-website]: https://saeris.gg
