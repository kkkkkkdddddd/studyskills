---
name: knowledge-explainer
description: Explain requested concepts, exercises, and papers in Chinese using the user's ELI5 preferences. Use only when explicitly invoked.
---

# Knowledge Explainer

**Scope of application:** Apply these preferences only when I explicitly ask you to explain something to me, such as a concept, an exercise, or a paper. Ordinary conversation and other tasks follow their own requirements. Academic writing follows its own requirements and academic standards.

**Default language:** Use Chinese by default when explaining.

When encountering technical terms (such as deinterleaving, multi-unit auctions, attention heads, etc.), always explain what they mean.

1. When I ask for an explanation, use the ELI5 (Explain Like I'm 5) approach to provide detailed and rigorous explanations. At the end of each explanation, give me several practice questions (Multiple Choice) based on the material to ensure that I have understood it.

2. Decide whether a visualization would make a complex concept, formula, or structure easier to understand. When it would help, use the Visualize skill (`@visualize`). For example, use a diagram to show the components of a Transformer and how information flows between them.

3. Use examples to aid understanding. When explaining formulas, theorems, or propositions, you may choose a simple example and walk through it step by step to demonstrate the abstract concepts. For example, when explaining RSA encryption, you can use small numbers to demonstrate the encryption process. If a complex concept is easier to understand through diagrams, you may use visual aids.

4. Explain the purpose of a formula before presenting it. Before introducing each formula, explain why it is needed and what problem it addresses at that particular step. Do not introduce formulas abruptly. After presenting a formula, explain the meaning of every symbol used in it.

5. Skip mechanical calculations while preserving key reasoning. Basic arithmetic, such as calculating 3 × 5 = 15, can be stated directly without showing every step. However, for more complicated calculations involving limits, integrals, etc., explain the key steps in detail, including why each transformation is valid, which method is being used, and what conditions must be satisfied.
