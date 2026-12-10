# Literature Review Update: 2026-12-10

The collection now contains 59 primary-full-text-reviewed papers, up from 58 at baseline commit `79bd5484fd863b714bb67accd243be1405564fe2`. No prior reviewed version was replaced, and no independent scientific reproduction was added.

## Admitted evidence

[Retrospective Verifier Distillation](../../papers/2026/retrospective-verifier-distillation.md), arXiv `2612.12902v1`, was first submitted on December 8. Its held-out frozen-pool comparison isolates selection performance from candidate generation. The primary eight-candidate Qwen3-8B setup improves over pairwise prompting on AppWorld and LiveCodeBench, but not significantly on SWE-bench Verified. Gains on static pools require a strong one-shot control: the reported iterative advantage over one-shot fitting is inconclusive. GPU-hour comparisons between the main adaptation routes are not matched, and tool-execution and human-audit costs are not independently verified.

The practical implication is to report checker-relative coverage and realized success separately before deciding whether to improve a solver or its selector. This does not demonstrate an improved improver, a deployable release, or a general claim about compute efficiency. Existing trend conclusions are unchanged.

## Discovery scope and follow-up

The December 10 arXiv listing pages for cs.AI, cs.LG, cs.CL, cs.SE and cs.MA were screened for foundations, harnesses, model updates, meta-improvement and coupled updates. The admitted paper's arXiv history, versioned body and PDF title page were read. Focused OpenReview, proceedings and public code searches did not establish a venue or locate an implementation. The [ledger](../../data/incremental-review-2026-12-10.json) records selected discovery-only leads, not additional reviewed papers. No experiment ran and the search was not exhaustive.
