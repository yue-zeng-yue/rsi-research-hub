# Literature Update: December 12, 2026

The catalog grows from 60 to 61 primary-full-text reviews relative to baseline `3970785bc7f529035b855a86489763c13f827fd2`. One existing record has a code-link correction; no reviewed version was replaced and no scientific result was independently reproduced.

## Admitted source

[Mini-Frontier-Lab v1](../../papers/2026/mini-frontier-lab.md) tests research agents on individual model-development tasks and chains their checkpoints across development stages. The headline 3.4% denotes Fable 5.2's expert-threshold hit fraction (2 of 58 single-task trials; Table 2), not the full-loop completion rate. The separate full loop evaluates delivered models, not their ability to become the next improver. The meta-task's untouched-student baseline does not isolate framework benefit from work in the downstream sessions.

The December 6 author launch preceded the December 10 arXiv submission and December 11 listing. The review uses the versioned arXiv PDF because HTML rendering is incomplete. The official repository includes benchmark code, but the exact original run artifacts were not verified.

## Existing record correction

The arXiv v1 comments for [ASSAY](../../papers/2026/assay.md) point to an author-linked repository whose checked tree contains only a README announcing an upcoming release. This verifies the code association, not implementation availability. The paper version, publication date, and result interpretations are unchanged.

## Screening scope

On December 12 (Asia/Shanghai), selectively screened December 11 arXiv listings and cross-lists in cs.AI, cs.LG, cs.CL, cs.SE and cs.MA, with focused OpenReview, venue, and author-release searches. Covered model-update methods and negative results, harness benefit and compatibility, improver tests, evaluated research pipelines, and model–harness co-evolution. The scan is not exhaustive.

- [HarnessWeaver](https://arxiv.org/abs/2612.16328): fixed model routing and task-conditioned harness composition.
- [On-Policy Self Distillation As Automatisation](https://arxiv.org/abs/2612.17319): negative outcomes with self-generated reasoning trajectories.
- [Improving the Improver](https://arxiv.org/abs/2612.14010): fixed-start web-search editor comparisons.
- [Programmable latent context](https://arxiv.org/abs/2612.15697): architectural model–harness co-design.

The leads did not complete admission review and do not count toward the catalog. See the [incremental ledger](../../data/incremental-review-2026-12-12.json) for search and validation scope.
