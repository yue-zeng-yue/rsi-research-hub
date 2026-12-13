# ErrorBook-RSI

**Review date:** 2026-12-13. **Evidence:** Primary full text and author-linked code inspected; all experimental results are author-reported.

## Full Paper Title

Better at Tasks, Better at Self-Improvement? Controlling Collateral Regressions in Recursive Self-Improvement via Error Books

## Authors and Affiliations

Yizhuo Li, Hongliang Sun, and Bolin Zhang (Harbin Institute of Technology); Yao Zhu (Harbin Institute of Technology Beijing Research Institute); Qingbin Liu (Tencent); Dianhui Chu, Zhiying Tu, and Dianbo Sui (Harbin Institute of Technology), in v1 source order.

## Publication Date

The first verified paper record is dated 2026-12-10 by arXiv, with v1 submitted at 12:46:28 UTC and included in the December 11 listing. No earlier public manuscript or later arXiv version was verified in this review.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed venue: Not verified; neither the source record nor focused exact-title proceedings and OpenReview checks established one.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.16674), [v1 full text](https://arxiv.org/html/2612.16674v1), and [arXiv DOI](https://doi.org/10.48550/arXiv.2612.16674). The source record labels DOI registration pending.

## Official GitHub Repository

The paper links [rsi-recursion-audit](https://github.com/zampttt/rsi-recursion-audit). The [inspected commit](https://github.com/zampttt/rsi-recursion-audit/tree/d90efd26bbaa27fe97d58e01ce9d7a8afa548edd) includes patch-replay, meta-evolution, orchestration, and analysis code. Its README pins the separate HyperAgents dependency to commit `59a68f672dfb92c74aeb7e61535d776fb36e172d` and discloses that generated agents, datasets, logs, and results are not shipped. A license for this artifact repository is Not verified; the inspected tree lacks a license file, and the upstream dependency's license does not establish one for this release.

## Research Problem

Can a task-agent edit solve additional cases without breaking cases its parent solved, and can an evolved improver make that trade-off better on independent targets? The paper separates correction of a task harness from changes to the Python program that proposes and selects future harness edits. Neither operation updates model weights.

## Methodology and Algorithm

Sections 3–4 and Algorithm 1 compare candidate correctness with the parent’s per-item correctness frequency across repeated executions. Gain weights errors the candidate corrects; Loss weights correct outcomes the candidate loses. Net change is Gain minus Loss. Excess Loss subtracts the unmodified parent's own ordered-pair repeat Loss, so a raw flip is not automatically attributed to the edit.

EB-Task keeps separate ledgers of regressions to repair and gains to preserve. A promising candidate can receive one targeted repair using validation statistics and examples; a feasibility-first verifier checks both loss and gain retention against the candidate and parent. The seed remains an additional anchor in later generations, preventing a transient parent from becoming the sole reference. EB-Meta applies the same idea one level up: a Python improver edits multiple parent agents behind a budgeted interface, an outer comparison diagnoses parent-specific damage and gains, and the selected improver becomes the incumbent for the next generation. Static restrictions and shared caps constrain the comparison but do not replace an untouched audit.

## Key Contributions

The same-start audit separates targeting, new gains, and damage using held-out replay. The authors additionally demonstrate a task-level repair-and-verification controller and a Python-level meta-evolution pilot. The distinction from [Waiting for Gödel](waiting-for-godel.md) is the explicit regression-repair intervention rather than just a fixed-target editor comparison. [ASSAY](assay.md) tests activation-specific edit effects and protected tasks; ErrorBook-RSI instead reconstructs parent–candidate loss relative to repeated-parent noise and gives the repairer separate gain and regression evidence.

## Experimental Setup

Section 5.1 and Appendix B identify gpt-6.1-sol (medium reasoning effort) as improver and gpt-6-luna (medium) as task agent, with one task-model call per item inside the reported Docker and static-check protocol. Equation 1 averages over items using three parent executions on held-out panels and two on validation. The same-start DGM-H study runs five trajectories per cell for 50 generations; the separate replay re-evaluates archived patches on IMO-Confirm. EB-Task compares matched nominal task-controller budgets in ten paired two-generation IMO trajectories and ten paired three-generation Peer Review trajectories. EB-Meta uses three development parents and one three-generation run per evolved arm, two meta-evaluations per generation, and at most three LLM calls and two 100-item internal evaluations per target parent. Parent diagnostics and comparisons are available through the same environment. Exact provider model snapshots and realized token, latency, and dollar parity are Not verified; the paper reports named model tiers and caps, not a complete release of run logs.

## Benchmarks and Baselines

IMO-GradingBench uses four proof-grading classes. Distinct panels include 100 training, 100 validation, 100 IMO-Test, 157 IMO-Confirm, 156 IMO-Reserve, and 199 IMO-Fresh items (Appendix A, Table 5). The Peer Review benchmark uses balanced binary manuscript judgments on four 100-paper panels and a separate unused 311-paper reserve. PR-Blind combines PR-MetaVal and PR-HeldOut for the earlier task-level experiment, so it is not an independent third audit of the later meta study. Baselines include a format-fixed no-edit parent, initial and evolved HyperAgents improvers, Greedy, Loss-Gate Only, verifier removal, and a locked-budget Best-of-2 initial improver. Meta test targets are four unseen Peer Review parents and three IMO parents; the latter is cross-domain transfer of a frozen improver, not transfer to a benchmark unseen throughout the full paper.

## Quantitative Results

All comparisons below use the model pairing and relevant stage budgets in Experimental Setup and Section 5.1, unless otherwise specified.

- **Same-start audit (Table 1 and Appendix C).** On the 50-generation format-fixed IMO-Test condition, the evolved and initial improvers end at 58.8% and 53.2% accuracy, both below their 62.7% common start. On 157 untouched IMO-Confirm items in archived-patch replay, evolved versus initial improvers report Gain of 16.3% versus 10.5% (one-sided $p<0.0001$) and raw Loss of 17.8% versus 20.1% ($p=0.1041$), both above the parent replay Loss of 13.0%. Net relative to the same start remains negative: −1.5 versus −9.6 percentage points. The difference between loss rates is inconclusive, not evidence of equivalence.
- **Task controller (Table 2 and Section 5.2).** EB-Task versus Greedy reaches 63.9% versus 60.3% on 156 IMO-Reserve items over ten paired two-generation trajectories (eight wins, two ties, one-sided $p=0.0039$); raw Loss is 11.4% versus 14.0% ($p=0.0078$). On 200 PR-Blind manuscripts, ten three-generation pairs report 8.3% versus 12.3% raw Loss ($p=0.0039$), but 77.0% versus 75.3% accuracy ($p=0.1211$). Appendix D reports that seven malformed second-generation repairs were regenerated after contract tightening, so realized editing costs need not match.
- **Repair dissection (Table 3 and Section 5.3).** For 40 selected high-gain, high-loss first-generation patches, one full repair raises accuracy from 66.4% to 68.7% and lowers raw Loss from 27.5% to 6.8% on the 100 PR-HeldOut papers (Holm-adjusted $p=0.0113$ and $p<0.0001$). Statistics without case examples reach 71.0% accuracy and 8.4% Loss. This is evidence on selected fragile patches, not an average treatment effect across all proposals or proof that more examples help.
- **Improver pilot (Table 4 and Section 5.4).** On four unseen Peer Review parents, EB-Meta reduces mean **excess** Loss from +5.9 to +0.6 points versus the initial Best-of-2 (about 90% relative), but still loses 0.8 points of raw accuracy against unchanged parents; evolved Greedy has lower excess Loss (−0.3) and higher accuracy (72.3% versus 71.8%) with just one modified parent versus two. On three IMO parents, frozen EB-Meta reaches 56.7% versus 54.7% (initial) and 52.7% (evolved Greedy), with −1.4 points excess Loss averaged over all three. Its net is +3.4 points before denoising, +1.7 with unchanged outputs assigned zero, and +2.5 on the two modified parents. One lineage per evolved arm makes this a directional result, not a population estimate.

## Limitations

The authors limit the claim to two verifier-backed judgment domains, one backbone pairing, and short meta-evolution. Repeat noise affects small differences; programs that do not edit a target may still receive a nonzero raw change on reevaluation. The repository review additionally notes the overlap between PR-Blind and later panels, the task-arm repair regeneration, and the lack of whole-loop replication. Neither the original audit nor the proposed controller demonstrates open-ended or monotonic improvement, and an approximately 90% change in excess Loss is not a 90% fall in observed regressions.

## Reproducibility

The inspected project contains `audit_replay.py`, `meta_eb/eb_meta_driver.py`, and `meta_eb/env_core.py` within its experiment directory; the driver exposes the per-parent caps stated in the paper. The exact split manifests, generated improver, predictions, and realized costs were not recovered from that tree. Appendix E provides algorithmic pseudocode, not the final executable checkpoint. Arithmetic and terminology were checked against the reported tables; neither author scripts nor experiments were executed. Independent reproduction: not performed.

## Open Research Questions

Can a two-ledger editor beat an evidence-aware fixed improver under the same realized budget across independent lineages and genuinely new task families? Run a prespecified three-arm comparison with no repair, statistics-only repair, and case-conditioned repair, charging retries and verification. Separate unchanged-parent replay variability from edit effects, use a fresh outer audit, and require both lower excess Loss and non-inferior net change. Include a gate-only control so that refusing to edit cannot masquerade as improved editing.
