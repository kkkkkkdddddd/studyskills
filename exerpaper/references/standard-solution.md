## Standard Solution (on request)

For each subquestion, give the complete English solution under **English。**, followed by the complete Chinese solution in a separate paragraph under **中文。**. Finish both versions before moving to the next subquestion. In all-Chinese mode, give one complete Chinese solution per subquestion.

Each language version must stand on its own for grading against the question. Include the derivations, proofs, figures, and tables needed for full credit. For calculations, state the applicable conditions, show the key substitutions, and give the result. For proofs, show the steps that establish the claim. For equivalences, justify both directions. For complexity questions, define the input size and the resource or operations being counted, then derive the total upper bound. Match the level of detail to the question.

## Workflow

- **Both modules on explicit request.** If the user explicitly asks for a full-credit solution, insert it between the Question and the ELI5 Walkthrough. Start two independent subagents with separate, fresh contexts. Give both the original questions, the same relevant course materials, and any shared assumptions. Assign the Standard Solution and this reference to one agent. Assign the ELI5 Walkthrough and Practice, the walkthrough guidance, and its style example to the other. Keep the drafts independent. The walkthrough agent's context excludes this reference and the standard-solution draft. The main agent verifies the results, assumptions, and terminology against the sources and reconciles differences before merging. If delegation is unavailable or the user requests a single agent, draft the two modules in separate passes.
- **Standard solution only.** When the user explicitly asks for only the full-credit solution, the main agent writes the Question and Standard Solution directly.

When a Standard Solution is included, include any figure needed to grade it within that module as well.

## Markdown insertion

Insert the full-credit solution after the question and before the detailed walkthrough when both are requested. Use a numbered Markdown heading at the same level as the walkthrough and follow the section numbering of the question. Label each subquestion and give the complete answer in each requested language.

```markdown
## 1.3 满分解答

**(a) English。** [Complete English answer to (a).]

**中文。** [Complete Chinese answer to (a).]
```

In all-Chinese mode, use the original subquestion number and one complete Chinese answer. Use Markdown math, tables, and Mermaid diagrams where needed for grading. Render the diagrams when exporting the PDF.

## Verify

**Standard Solution — standalone grading, when requested.** Read the original question with one language version of the Standard Solution at a time. Check that the grader can award full credit for every subquestion using only that version, including the required reasoning, derivations, figures, and tables.
