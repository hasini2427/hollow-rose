// check-html.js
// Browsers never complain about broken HTML or CSS: they guess, or skip it.
// So these two small checkers look for common slips and give a line number.
// Each returns null when all is well, or { line, help }.

const VOID_TAGS = ["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"];

// Replaces text with spaces but keeps line breaks, so line numbers stay right.
const blank = (text) => text.replace(/[^\n]/g, " ");
const lineAt = (text, index) => text.slice(0, index).split("\n").length;

export function checkHTML(code) {
  let html = code.replace(/<!--[\s\S]*?-->/g, blank);
  if (html.includes("<!--")) return { line: lineAt(html, html.indexOf("<!--")), help: "This comment never ends. Close it with -->" };

  // CSS inside <style> is checked separately, then hidden from the tag check.
  const style = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  if (style) {
    const start = style.index + style[0].indexOf(">") + 1;
    const problem = checkCSS(style[1], lineAt(html, start) - 1);
    if (problem) return problem;
    html = html.slice(0, start) + blank(style[1]) + html.slice(start + style[1].length);
  }

  const open = [];   // tags that were opened and are waiting to be closed
  for (const match of html.matchAll(/<(\/?)([a-z][\w-]*)([^<>]*)(>?)/gi)) {
    const [, slash, rawName, attributes, end] = match;
    const name = rawName.toLowerCase();
    const line = lineAt(html, match.index);

    if (!end) return { line, help: `The <${slash}${name} tag is not finished. Add a > at its end.` };
    if (document.createElement(name) instanceof HTMLUnknownElement) return { line, help: `There is no HTML tag called <${name}>. Check the spelling.` };
    if ((attributes.match(/"/g) ?? []).length % 2) return { line, help: `A quote is missing inside the <${name}> tag.` };

    if (slash) {
      const last = open.pop();
      if (!last) return { line, help: `</${name}> closes a tag that was never opened.` };
      if (last.name !== name) return { line: last.line, help: `<${last.name}> is still open when </${name}> arrives. Close it first with </${last.name}>.` };
    } else if (!VOID_TAGS.includes(name) && !attributes.endsWith("/")) {
      open.push({ name, line });
    }
  }
  const left = open.pop();
  return left ? { line: left.line, help: `<${left.name}> is never closed. Add </${left.name}> after its content.` } : null;
}

export function checkCSS(code, linesBefore = 0) {
  const css = code.replace(/\/\*[\s\S]*?\*\//g, blank);
  const problem = (index, help) => ({ line: linesBefore + lineAt(css, index), help });
  if (css.includes("/*")) return problem(css.indexOf("/*"), "This comment never ends. Close it with */");
  if (css.includes("@")) return null;   // @media and friends nest, so leave them alone

  let position = 0;
  while (css.slice(position).trim()) {
    const ruleStart = position + css.slice(position).search(/\S/);
    const open = css.indexOf("{", position);
    const close = css.indexOf("}", position);

    if (close !== -1 && (open === -1 || close < open)) return problem(close, "There is a } here that nothing opened.");
    if (open === -1) return problem(ruleStart, "This is outside any rule. CSS needs a selector and curly brackets, like .rose { color: red; }");
    if (!css.slice(position, open).trim()) return problem(open, "There is no selector before this {. Say what to style, like .rose");

    const nextOpen = css.indexOf("{", open + 1);
    if (close === -1 || (nextOpen !== -1 && nextOpen < close)) return problem(open, "This rule is never closed. Add a } at its end.");

    // Look at each "property: value;" between the brackets.
    let index = open + 1;
    for (const part of css.slice(open + 1, close).split(";")) {
      const start = index + Math.max(0, part.search(/\S/));
      index += part.length + 1;
      if (!part.trim()) continue;

      const colon = part.indexOf(":");
      if (colon === -1) return problem(start, `"${part.trim()}" needs a colon between the property and its value, like opacity: 1;`);
      const property = part.slice(0, colon).trim();
      const value = part.slice(colon + 1).replace("!important", "").trim();
      if (value.includes("\n") && value.includes(":")) return problem(start, "This line needs a semicolon ; at the end.");
      if (!CSS.supports(property, value)) return problem(start, `The browser doesn't understand "${property}: ${value}". Check the spelling of both sides.`);
    }
    position = close + 1;
  }
  return null;
}
