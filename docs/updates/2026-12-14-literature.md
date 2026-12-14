# Literature Update: December 14, 2026

The catalog grows from 62 to 63 primary-full-text reviews relative to baseline `0bb14337c163986328648821d98382b486bbf5a2`. No existing paper version was replaced, and no result was independently reproduced.

## Admitted source

[OPSD Automatisation v1](../../papers/2026/opsd-automatisation.md) compares teacher-only context in on-policy self-distillation while holding the base teacher and optimization recipe fixed within each model family. With Qwen3-8B, the authors report large accuracy losses for own-rollout contexts on AIME 2024 and on difficult ZebraLogic puzzles, alongside shorter reasoning. A length-controlled comparison argues against length alone, and a padded worked-solution condition shortens reasoning without a comparable loss on the reserved math panel. The primary AIME results use shared completed-rollout support; the paper also reports an all-failures sensitivity analysis.

The result changes the evaluation recommendation: context-driven post-training should be checked for loss of accuracy on difficult and out-of-domain tasks, not screened only by average length or easy-task scores. The study uses a frozen teacher, one training round, and no improved-improver evaluation. Exact realized training cost, dedicated experiment code, and an independent reproduction were not verified.

## Screening scope

On December 14 (Asia/Shanghai), selectively screened December 14 arXiv titles and cross-lists in cs.AI, cs.CL, cs.LG, cs.RO, and cs.SE and rechecked a December 11 listing lead. Used taxonomy-focused title filters and targeted exact-title OpenReview, venue, and author-artifact searches. This is not exhaustive retrieval.

- [RSI-Compass](https://arxiv.org/abs/2612.18769): autonomous research and RSI evaluation framework.
- [VEL](https://arxiv.org/abs/2612.18128): verifiable experiential learning for self-improving agents.
- [ColorGUI](https://arxiv.org/abs/2612.18323): mobile GUI model–harness co-evolution.
- [CoGrow](https://arxiv.org/abs/2612.18192): agentic co-evolution on long-horizon tasks.
- [RedRSI-RL](https://arxiv.org/abs/2612.18215): post-training infrastructure and runtime co-design.

These leads are discovery-only and do not count toward the catalog. See the [incremental ledger](../../data/incremental-review-2026-12-14.json) for source and validation boundaries.
