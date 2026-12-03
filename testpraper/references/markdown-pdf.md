# Export Markdown to PDF

Use any available export workflow that preserves Chinese text, math, tables, and rendered Mermaid. The editable Markdown remains the source of truth. Keep export copies and figure images in a task-specific temporary directory.

## Table of contents

For the Markdown table of contents, use links to distinct heading anchors. Mark the linked list and its heading with `<!-- toc:start -->` and `<!-- toc:end -->` on their own lines. The preparation script removes that block only in the export copy. Use Pandoc with `--toc` for a single linked, page-numbered PDF contents. Use up to depth 3 for a lecture and depth 2 for an exercise set.

## Tested Windows fallback

When the PDF backend does not render Mermaid fences, the [preparation script](../scripts/prepare-markdown-pdf.cjs) renders each diagram locally and creates a temporary export copy. The editable manuscript retains its Mermaid fences and linked contents. The script can also keep short practice sets with their answers on the same page.

Stage a copy such as `lesson.md` in the task's temporary directory. Set `$testpraperSkillDir` to the installed Testpraper skill directory and `$mermaidBrowserBundle` to a local Mermaid browser bundle. If required, set `MARKDOWN_PDF_PLAYWRIGHT` to an existing Playwright module path and `MARKDOWN_PDF_BROWSER` to a local Chrome or Chromium executable. A standalone Mermaid browser build is described in the [Mermaid usage guide](https://mermaid.js.org/config/usage.html).

```powershell
$env:MARKDOWN_PDF_DIAGRAM_FONT = 'Times New Roman, FangSong, serif'
node "$testpraperSkillDir/scripts/prepare-markdown-pdf.cjs" lesson.md "$mermaidBrowserBundle"
pandoc lesson-export.md --from 'markdown-implicit_figures+tex_math_dollars+tex_math_single_backslash' --pdf-engine=xelatex --toc --toc-depth=3 --metadata-file "$testpraperSkillDir/references/lecture-style.yaml" -o lesson.pdf
```

For an exercise manual, use `--toc-depth=2`. Run the commands in the temporary directory. The shared style uses 12 pt FangSong for Chinese body text and bold SimHei at 15 pt, 14 pt, and 12 pt for heading levels 1 through 3. Latin text uses Times New Roman. Check the rendered fonts, sizes, equations, diagrams, practice pages, tables, and contents links and page numbers. Deliver the original Markdown manuscript and the PDF.
