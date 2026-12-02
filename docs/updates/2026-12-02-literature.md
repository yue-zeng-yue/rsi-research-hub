# Literature Update: 2026-12-02

**Search date:** 2026-12-02, Asia/Shanghai. **Remote baseline:** `051155dd2bb9ef1a1aec3cf7bbdbb5d6bc7b5a4c`. The paired-input weight-edit ablation in that baseline is a separate repository experiment. This increment admits one paper (**49** total) and does not change previously reviewed versions.

## Admitted evidence

[Harness Tax for GUI Agents](../../papers/2026/harness-tax-gui.md) (arXiv v3, first submitted November 26) uses fixed OSWorld tasks and matched harness swaps. On 55 tasks at the common decision and retry limits, the unified-to-primitive action-interface change reduces Qwen3.8 Flash Next's mean task score from 81.64 to 28.90 (Section 3, Figure 2). The separate Qwen3.8 27B fine-tune improves the average over the evaluated grid, but it neither isolates the value of mixed-harness training nor establishes generalization to an unseen interface.

The new evidence motivates reporting matched executor–harness swaps and not attributing a better paired score to a better model or improver. The task suite, runner, and metric code were inspected at a pinned author commit. No model, desktop benchmark, or training job was executed. Exact paper-run service snapshots and full mitigation artifacts remain unverified.

## Discovery-only and search limits

Date-qualified discovery after the December 1 review covered fundamentals and evaluation, harness evolution and compatibility, model-weight improvement, meta-improvement, and co-evolution, using arXiv searches and listings plus OpenReview and venue discovery. The pass also followed deferred leads from the latest audit. Public indexing is incomplete; this does not establish exhaustive coverage or absence of other work.

- [What Improves, Who Drives It](https://arxiv.org/abs/2611.37168): taxonomy and evidence audit remains deferred.
- [Harness-Zero](https://arxiv.org/abs/2609.24974): revision and reproduction audit remains deferred.
- [Recursive Self-Editing](https://arxiv.org/abs/2611.29513) resurfaced and was excluded as an existing catalog entry.

See the [incremental review ledger](../../data/incremental-review-2026-12-02.json) for provenance and validation scope.
