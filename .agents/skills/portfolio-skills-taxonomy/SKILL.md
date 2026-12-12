---
name: portfolio-skills-taxonomy
description: Guidelines for authoring and reviewing portfolio Capabilities/Skills sections. Enforces separation between broad foundational competencies (in Skills) and specific application domains or isolated algorithms (which belong in Projects).
---

# Portfolio Skills Taxonomy

When creating or updating `skills` / `Capabilities` sections in a technical portfolio, follow these rules to keep skills credible, broad, and aligned with industry hiring standards.

## Core Rule: Broad in Skills, Specific in Projects

1. **Never list an application domain or project type as a skill**:
   - **Bad**: `Recommendation Systems`, `Fraud Detection`, `Chart Generator`
   - **Good**: Keep application domains in the Projects section; list the underlying competencies in Skills (`Supervised & Ensemble Learning`, `Representation Learning & Embeddings`, `Model Evaluation & Validation`).

2. **Never list a single isolated model or algorithm as a skill**:
   - **Bad**: `Gradient Boosting (LightGBM)`, `EASE`, `PureSVD`, `MS-VNS`
   - **Good**: Group by the broader paradigm or family (`Supervised & Ensemble Learning`, `Metaheuristics & Local Search`, `Evolutionary Computation`). Specific algorithms belong in project architecture cards.

3. **Separate low-level performance engineering from theoretical optimization**:
   - Data structures and C++ matrix kernels are `Algorithms & Data Structures` or `High-Performance Computing`, not `Combinatorial Optimization`.

## Pre-Save Checklist

- [ ] Does every skill item represent a **discipline, paradigm, language, or core ecosystem**?
- [ ] Are isolated models, project names, and use-case domains moved out of `skills` and into `projects`?
- [ ] Are all skill titles, subtitles, descriptions, and items written in clear, standard industry English?
