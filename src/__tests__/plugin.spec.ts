import { it, describe, expect } from "vitest";
import markdownit from "markdown-it";
import { inlineSVGPlugin } from "../index.js";

describe(`markdown-it-inline-svg`, () => {
  const md = markdownit().use(inlineSVGPlugin);

  it(`correctly inlines svg source files`, () => {
    const actual = md.render(`![](./test.svg)`, {
      currentDocument: import.meta.url
    });
    const expected = `<p><svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg"></svg></p>\n`;
    expect(actual).toStrictEqual(expected);
  });
});
