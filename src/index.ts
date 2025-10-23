import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type MarkdownIt from "markdown-it";
import type { RenderRule } from "markdown-it/lib/renderer.mjs";

export const inlineSVGPlugin = (md: MarkdownIt): void => {
  const imageRule = md.renderer.rules.image;
  if (!imageRule) return;

  const tokenizer: RenderRule = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const src = token.attrGet(`src`);
    if (
      // src missing
      !src ||
      // is external URL
      /^(?:[a-z]+:|\/\/)/i.test(src) ||
      // src isn't an SVG
      !src.endsWith(`.svg`) ||
      // VSCode isn't providing the required environment vars
      typeof env.currentDocument === `undefined`
    ) {
      return imageRule(tokens, idx, options, env, self);
    }

    let svgPath = decodeURIComponent(src);

    // If there is a leading slash, means it is an absolute path from the root of the site
    if (svgPath.startsWith(`/`)) {
      svgPath = svgPath.slice(1);
      // Otherwise, it is a relative path from the current file
    } else {
      // Get the directory of the current file first
      const currentFile = env.currentDocument.toString();
      const relativePathDir = fileURLToPath(dirname(currentFile));
      // Resolve the relative path
      svgPath = join(relativePathDir, svgPath);
      // Remove the leading slash if any
      if (svgPath.startsWith(`/`)) svgPath = svgPath.slice(1);
    }

    try {
      // Needs refactoring to work in the browser, but we are limited
      // to sync file reads because of markdown-it
      const svgContent = readFileSync(svgPath, `utf-8`);
      return svgContent;
    } catch (err) {
      console.error(`Could not read SVG file: ${src}`, { cause: err });
      return imageRule(tokens, idx, options, env, self);
    }
  };

  md.renderer.rules.image = tokenizer;
};

// eslint-disable-next-line import-x/no-default-export
export default inlineSVGPlugin;
