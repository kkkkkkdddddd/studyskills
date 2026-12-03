const fs = require("node:fs/promises");
const path = require("node:path");


const themeVariables = {
  fontFamily: process.env.MARKDOWN_PDF_DIAGRAM_FONT || "SimSun, Times New Roman, serif",
  fontSize: "16px",
  primaryColor: "#ffffff",
  primaryTextColor: "#000000",
  primaryBorderColor: "#000000",
  secondaryColor: "#ffffff",
  secondaryTextColor: "#000000",
  secondaryBorderColor: "#000000",
  tertiaryColor: "#ffffff",
  tertiaryTextColor: "#000000",
  tertiaryBorderColor: "#000000",
  background: "#ffffff",
  lineColor: "#000000",
  textColor: "#000000",
  edgeLabelBackground: "#ffffff",
  mainBkg: "#ffffff"
};

function keepPracticeTogether(markdown) {
  const practice = /^#{1,6}[ \t]+(?:\d+(?:\.\d+)*[ \t]+)?(?:自测|Practice)[^\r\n]*\r?\n[\s\S]*?(?=^#{1,6}[ \t]+|(?![\s\S]))/gmi;
  return markdown.replace(practice, block => {
    if (block.length > 2400 || !/^\*\*(?:答案|Answer)/mi.test(block)) return block;
    const fence = String.fromCharCode(96).repeat(3);
    const raw = tex => fence + "{=latex}\n" + tex + "\n" + fence + "\n\n";
    return raw("\\begin{minipage}{\\linewidth}") + block.trimEnd() + "\n\n"
      + raw("\\end{minipage}\\par");
  });
}

async function main() {
  if (!process.argv[2]) throw new Error("Usage: node prepare-markdown-pdf.cjs <scratch.md> [mermaid.min.js]");
  const input = path.resolve(process.argv[2]);
  const directory = path.dirname(input);
  const base = path.basename(input, ".md");
  const manuscript = await fs.readFile(input, "utf8");
  // Pandoc will generate the PDF contents with page numbers.
  const source = manuscript.replace(/^<!-- toc:start -->\r?\n[\s\S]*?^<!-- toc:end -->[ \t]*\r?\n/gm, "");
  const pattern = new RegExp("^" + "\x60".repeat(3) + "mermaid[ \\t]*\\r?\\n([\\s\\S]*?)^" + "\x60".repeat(3) + "[ \\t]*\\r?$", "gm");
  const figures = Array.from(source.matchAll(pattern));
  if (figures.length === 0) {
    await fs.writeFile(path.join(directory, base + "-export.md"), keepPracticeTogether(source), "utf8");
    return;
  }
  if (!process.argv[3]) throw new Error("Provide a local Mermaid browser bundle to render the diagram blocks.");
  const mermaidBundle = path.resolve(process.argv[3]);
  await fs.access(mermaidBundle);
  const { chromium } = require(process.env.MARKDOWN_PDF_PLAYWRIGHT || "playwright");
  const browser = await chromium.launch({
    executablePath: process.env.MARKDOWN_PDF_BROWSER || undefined,
    headless: true,
    args: ["--disable-background-networking", "--disable-sync"],
    timeout: 25000
  });
  try {
    const page = await browser.newPage({viewport: {width: 1400, height: 1100}, deviceScaleFactor: 2.5});
    await page.route(/^https?:/i, route => route.abort());
    await page.setContent('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>body {margin:0;background:white} #mount {display:inline-block;padding:4px;filter:grayscale(100%)} #mount svg {display:block;} </style><div id="mount"></div></html>');
    await page.addScriptTag({path: mermaidBundle});
    await page.evaluate(themeVariables => {
      window.mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        themeVariables,
        securityLevel: "strict",
        flowchart: {htmlLabels: false, useMaxWidth: false, nodeSpacing: 32, rankSpacing: 35}
      });
    }, themeVariables);
    let draft = "";
    let cursor = 0;
    for (let index = 0; index < figures.length; index++) {
      const figure = figures[index];
      const name = base + "-fig-" + (index + 1) + ".png";
      const bounds = await page.evaluate(async ({ code, id }) => {
        const { svg } = await window.mermaid.render(id, code);
        const mount = document.getElementById("mount");
        mount.innerHTML = svg;
        const diagram = mount.querySelector("svg");
        const { width, height } = diagram.viewBox.baseVal;
        if (width < 1 || height < 1) throw new Error("Empty figure");
        diagram.setAttribute("width", String(width));
        diagram.setAttribute("height", String(height));
        diagram.style.maxWidth = "none";
        for (const group of diagram.querySelectorAll("g.edgeLabel")) {
          const text = group.querySelector("text");
          if (!text) continue;
          const { x, y, width, height } = text.getBBox();
          const rectangle = document.createElementNS("http://www.w3.org/2000/svg", "rect");
          rectangle.setAttribute("x", x - 2);
          rectangle.setAttribute("y", y - 1);
          rectangle.setAttribute("width", width + 4);
          rectangle.setAttribute("height", height + 2);
          rectangle.style.fill = "white";
          rectangle.style.stroke = "none";
          text.parentElement.insertBefore(rectangle, text);
        }
        return { width, height };
      }, {code: figure[1], id: "mdfigure" + index});
      await page.locator("#mount").screenshot({path: path.join(directory, name), timeout: 18000});
      const width = Math.max(22, Math.min(94, Math.round(bounds.width / 6.35), Math.round(bounds.width / bounds.height * 55)));
      draft += source.slice(cursor, figure.index) + "![ ](" + name + "){width=" + width + "%}";
      cursor = figure.index + figure[0].length;
      process.stdout.write("Rendered " + name + " (" + Math.round(bounds.width) + " x " + Math.round(bounds.height) + " CSS px)\n");
    }
    draft += source.slice(cursor);
    await fs.writeFile(path.join(directory, base + "-export.md"), keepPracticeTogether(draft), "utf8");
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
