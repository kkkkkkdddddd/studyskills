---
name: paper-replication
description: Reproduce a published paper's computational experiments, tables, figures, and main findings from its manuscript, appendices, data, and code. Use when asked to replicate a paper or investigate discrepancies in an existing replication, not when asked only to summarize or extend a paper.
---

# Paper Replication

Replicate the selected paper using its original model, definitions, and experimental procedures. Do not add new methods or modify the model to make the results match. Keep diagnostic variants separate from the replication.

1. **Read the source before implementing.** Read the paper and its appendices. Map each reported experiment, table, and figure to its input data, model, objective, units, and evaluation convention.
2. **Prefer original inputs.** If an input is missing, look for it in the cited sources, supplements, or released code. Use the closest defensible substitute when necessary; record its provenance, which outputs it affects, and why it was chosen. Continue unaffected work. Never tune a substitute merely to match the published values or label a reconstruction as original data.
3. **Recreate every experimental figure.** Use reproduced data, retain the original figure numbers, and match the visual format as closely as practicable. Recreate the experimental tables as well. Add separately labeled figures where they help explain a mechanism that the source does not illustrate.
4. **Compare and investigate.** Check outputs item by item using matched units, definitions, and evaluation settings. For substantial discrepancies, check transcription, inputs, implementation, and solution status. Separate verified agreements, feasible but unproven results, and unresolved differences. If the mechanism was misunderstood, correct it, rerun all affected experiments, and regenerate their outputs.
5. **Deliver one ZIP.** Include code, permitted data or acquisition instructions, results, figures, and documentation. Give a runnable entry point, list dependencies, and include the itemized comparison and remaining gaps. Extract the ZIP in a clean directory and check that its documented entry point works. Do not include data you cannot redistribute.
6. **Review, revise, and repeat.** After the first full pass, review as a thesis supervisor: identify the highest-impact shortcomings, how to test or resolve them, and which claims are still unsupported. Fix substantive issues and repeat the review. Stop when the main findings and mechanisms are supported and remaining discrepancies are documented, or when progress on a specific item requires an unavailable input or permission. State exactly what was verified and keep those blockers explicit.
