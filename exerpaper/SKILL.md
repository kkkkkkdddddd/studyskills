---
name: exerpaper
description: Explain exercise sets in Chinese with original questions and translations, practice, and exam review. Deliver a Markdown manuscript and its PDF. Add a standalone full-credit solution only on explicit request.
---

# Exerpaper

## Questions

Keep the original numbering, data, conditions, and required figures or tables. Place the translation immediately after the source question. Translate English questions into Chinese and Chinese questions into English. Check ambiguous formulas, figures, or conditions against the source.

By default, include the question, detailed explanation and practice, and a knowledge summary for each main question. The main agent handles this directly. **Read the [full-credit solution reference](references/standard-solution.md) only when the user explicitly requests a full-credit solution (满分解答).** Insert that module between the question and detailed explanation when both are requested. For an all-Chinese document, retain each question and its translation, then use Chinese throughout the remaining content.

## Detailed explanation and practice

Read the [shared explanation rules](../knowledge-explainer/references/explanation-style.md). Start with the conditions and goal of the original question, explain every subquestion in full, and derive intermediate results before discussing them. A reader given only the question and the walkthrough should be able to follow the reasoning to the answer, including any prerequisites needed for this problem.

When an example of explanatory style would help, consult the [sample walkthrough](references/sample-walkthrough.md). Check answers and course conventions against the current question and source materials.

Use Mermaid for flowcharts, branching diagrams, and relationships when they make the walkthrough clearer. Include diagrams required by the question. Put each figure next to the relevant reasoning and guide the reader through it.

For a complete exercise manual, give three to five single-answer practice questions per main question. Cover basic understanding and application to changed conditions. Put the answer key and brief explanations after each full set.

## Knowledge summaries and exam quick reference

End each question with separate entries for the concepts, formulas, theorems, and conclusions it uses. Give relevant symbols and conditions for formulas, and hypotheses and conclusions for theorems.

At the end, consolidate the concepts, formulas, theorems, and conclusions from the full set, merging duplicates and citing the question numbers. Give an exam quick reference that links the information supplied by a question to a suitable formula or method and the first step to write.

## Verify and deliver

Review each question with its walkthrough. Identify the essential terms in the original question and verify that they are explained in the walkthrough before they are used in the reasoning. Check coverage of every subquestion, the derivations, and all diagrams. Each practice question must have exactly one correct option. If a full-credit solution was explicitly requested and included, check that it can be graded independently.

Keep the original number in each main question heading, including gaps when only selected questions are covered. Number sections and subheadings under each question hierarchically, such as 5.1 and 5.3.1. Keep original subquestion labels such as (a) alongside those numbers. Add a linked table of contents that lists the main questions, their sections, and the final review with the same titles and numbers. Generate a single PDF table of contents with page numbers and verify its entries after export.

Write the manuscript in Markdown and export the PDF from that same manuscript. Use A4 and black text on white. Set Chinese body text in FangSong (仿宋), 12 pt (小四). Set Chinese headings in SimHei (黑体) at 15 pt (小三), 14 pt (四号), and 12 pt (小四) for levels 1, 2, and 3 respectively. Use Times New Roman for Latin text. Verify the fonts and sizes after export. Keep Mermaid source in the Markdown and render the diagrams in the PDF. Check rendered formulas, figures, tables, and page breaks. Deliver the `.md` and `.pdf` and remove only this task's intermediate files after verification.

For PDF contents and Mermaid rendering, see the [Markdown export reference](../testpraper/references/markdown-pdf.md).
