# Literature Update: 2026-12-04

**Search date:** 2026-12-04, Asia/Shanghai. **Remote baseline:** `7eb812d789c77e32eb7778f52f32e4e2fd8020b9`. Two new reviews bring the catalog to **53**. No previously admitted version was changed.

## Admitted evidence

- [SpatialDarwin v1](../../papers/2026/spatialdarwin.md) separates training feedback, source validation selection, and source-grouped test questions. With GPT-5.6 Sol frozen, three ten-iteration searches averaged 69.29% accuracy and 27,379 inference tokens per question on 700 held-out MMSI-Bench questions. The same-policy SpatialClaw comparison produced 70.57% and 337,506 tokens under its full 30-step cap (Tables 2 and 5). This comparison excludes the approximately 92 million one-time evolution tokens per run and does not establish equal accuracy. Separately, a validation-selected harness transfers without further edits across five spatial benchmarks and across five alternative policies.
- [Waiting for Gödel v1](../../papers/2026/waiting-for-godel.md) holds target repositories and supplied histories fixed while comparing initial and evolved editors. Task scores improve, but better editing is not consistently detected, and lower generated tokens per edit do not count full lifecycle cost. Making evaluation history explicit narrows the reported Hyperagents ablation gap. The editor-swap target panel comes from the discovery archive, not from independent lineages.

Together the studies motivate separate tests for a better deployable harness, a better editor, and a cheaper editing process. In an editor test, pre-register an evidence-aware fixed comparator and keep outer lineages and task families outside the search. The two studies do not verify sustained recursive gain. Standalone implementations, raw runs and independent reproduction remain unverified.

## Discovery-only and search limits

This selective pass covered new and recently visible work on RSI evaluation and foundations, harness evolution, model improvement, meta-improvement and co-evolution. Sources included arXiv's recent cs.AI, cs.CV, cs.CL and cs.LG listings, targeted publication and repository searches, submission histories, full texts and author sources. Submission dates and listing dates can differ; search indexing and incomplete listing coverage limit recall.

- [Self-Modification Without Self-Improvement?](https://arxiv.org/abs/2612.04773) is the next meta-RSI audit: check the equivalence boundaries, completion deviations and archived materials.
- [Coding-agent HarnessTax](https://arxiv.org/abs/2612.05657), [Seg-RSI](https://arxiv.org/abs/2612.05647) and [Zero-Data On-Policy Self-Evolution](https://arxiv.org/abs/2612.00577) remain discovery-only. The ledger also records formal and historical comparator leads.

The [incremental ledger](../../data/incremental-review-2026-12-04.json) records the source and validation scope. Discovery-only results are excluded from the reviewed count.
