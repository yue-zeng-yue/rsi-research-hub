# Literature Update: December 16, 2026

The catalog increases from 64 to 65 primary-full-text reviews relative to baseline `cd84a527b2c2bfc92f33b5049bb7361392fc2f39`. No previously reviewed paper changed version and no result was independently reproduced.

## Admitted source

[RSI-Audit v1](../../papers/2026/rsi-audit.md) evaluates whether a frozen model and its CLI harness can identify every unfair check in a coding training environment. The authors' best observed exact-set result is from a single-trial, relatively expensive configuration; neither that result nor the three-trial comparisons establish reliable or cost-matched auditing.

A verifier that accepts the reference solution may still reject valid alternatives. For synthetic curriculum studies, audit such false rejections before interpreting changes in optimizer reward. Keep this audit separate from downstream evaluation of the resulting policy or improver. The author repository provides executable evaluation packages; higher-cost model reruns, per-author affiliation mapping, and an official publication venue were not verified.

## Screening scope

On December 16 (Asia/Shanghai), selectively screened December 15–16 arXiv listings and cross-lists in cs.AI, cs.CL, cs.LG, and cs.DC and revisited prior leads covering foundations, harness, model, meta-improvement, and model–harness co-evolution. Checked the exact title, the version history, and linked artifacts for the admitted source. The following are discovery or comparator leads, not new reviews:

- [Evaluating Recursive Self-Improvement for Agent Token Efficiency](https://arxiv.org/abs/2612.22689).
- [Co-Harness v2 (July first submission, December revision)](https://arxiv.org/abs/2607.22688).
- [Observation-Calibrated Self-Distillation v2 (August first submission, December revision)](https://arxiv.org/abs/2608.04788).
- [PACE (partial-rollout curriculum; adjacent post-training comparator, not a demonstrated RSI loop)](https://arxiv.org/abs/2612.23090).
- [SkillRefiner (December listing; arXiv history records September first submission)](https://arxiv.org/abs/2612.22969).
- [Mitigating Overfitting in Recursive Self-Improvement](https://arxiv.org/abs/2612.19209).

See the [incremental ledger](../../data/incremental-review-2026-12-16.json) for the baseline and validation scope.
