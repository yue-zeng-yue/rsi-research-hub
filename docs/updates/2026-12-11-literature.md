# Literature Review Update: 2026-12-11

The collection now contains 60 primary-full-text-reviewed papers, up from 59 at baseline commit `08da8d44da9cf4cfa35531d82d1c04a3ddf6634e`. No prior reviewed version was replaced, and no independent scientific reproduction was added.

## Admitted evidence

[ASSAY](../../papers/2026/assay.md), arXiv `2612.17171v1`, was first submitted December 10. It compares an edit with its parent harness after restoring the state where the edit activates. Discovery-state screening, validation-state admission, and the final task panel support separate claims. Section 4 and Table 1 report better endpoints than the strongest evolution baseline within every tested executor–benchmark cell under a common rollout cap. The paper reports a 5.6-point average; the displayed cells give about 5.7 under an unweighted per-cell calculation. The average combines different benchmark metrics. The paper does not match total cost or establish whole-search seed stability.

For harness maintenance, test whether an edit helped at the point it actually fired, then check that the accepted bundle improves a separate endpoint. The conditional comparison is useful even when the whole-task score is noisy; it does not remove the need for controls on coverage, interactions, and cost. This strengthens the evidence for paired diagnostics in restorable settings, not the claim that an improver itself improves. Existing trend conclusions are unchanged.

## Discovery scope and follow-up

The December 11 arXiv new-list pages for cs.AI, cs.LG, cs.CL, cs.SE and cs.MA were screened for foundations, harness revision, model updates, meta-improvement and coupled adaptation. The admitted paper's version history, title block, methods, results, limitations, and appendices were inspected. Exact-title searches for a venue or author implementation did not verify either. The [ledger](../../data/incremental-review-2026-12-11.json) lists selected outstanding leads separately. The search was selective and public indexing is incomplete. No experiments were executed.
