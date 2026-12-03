---
name: testpraper
description: Create Chinese study manuals from course materials with clear explanations, chapter practice, and an exam quick reference. Deliver a Markdown manuscript and a PDF generated from it. Use for testpraper or testpaper requests.
---

# Testpraper

## Explain the material

Read the source materials and learning objectives. Use the outline or objectives as chapters and give each knowledge point a subsection. When there is no outline, group ideas by their relationships. Check ambiguous formulas, figures, and conditions against the source.

Read the [shared explanation rules](../knowledge-explainer/references/explanation-style.md) for the detailed explanations. Take each knowledge point from its prerequisites to its conclusion. If the user supplies a walkthrough or conversation, use it as a draft and preserve its depth, reasoning, helpful examples, and figures.

Use Mermaid when a flowchart, branching diagram, or relationship diagram helps the reader understand the material. Place each diagram near its explanation.

## Summarize and practice

End each teaching chapter with a separate review of the applicable concepts, principles, theorems, formulas, and conclusions. Give three to five multiple-select questions per teaching chapter. Ask the reader to select all correct choices, then give the answers and brief explanations together after the question set.

End the manual with a consolidated review using the same applicable categories. Merge duplicate knowledge points and give an exam quick reference pairing the question cue with a suitable method or formula and the first step to write.

## Verify and deliver

Review each subsection for completeness. Check that essential terms are explained before use and that formulas, figures, practice answers, and summaries are accurate.

Number chapters and knowledge headings hierarchically in Markdown, such as 1, 1.1, and 1.1.1. Add a linked table of contents near the front with the same numbers and titles, covering chapters, knowledge subsections, and the final review. Generate a single PDF table of contents with page numbers from the same headings. Check the links and page numbers after export.

Write the editable manuscript in Markdown and export the PDF from that same manuscript. Use black text on white. Set Chinese body text in FangSong (仿宋), 12 pt (小四). Set Chinese headings in SimHei (黑体) at 15 pt (小三), 14 pt (四号), and 12 pt (小四) for levels 1, 2, and 3 respectively. Use Times New Roman for Latin text. Verify the fonts and sizes after export. Keep Mermaid source in the Markdown and render the diagrams in the PDF. Verify that the exported diagrams, formulas, and tables are legible and that nothing is clipped. Deliver the `.md` and `.pdf`. Clean up the task's intermediate files after verification.

For PDF contents and Mermaid rendering, see the [Markdown export reference](references/markdown-pdf.md).
