# When Solver Progress Outruns Selection in Self-Evolving Agents

Evidence status: primary full-text reviewed on 2026-12-10; empirical results are author-reported.

## Full Paper Title

When Solver Progress Outruns Selection in Self-Evolving Agents

## Authors and Affiliations

- ZhenDong Zhang: Phancy Group; State Key Laboratory of Multimodal Artificial Intelligence Systems, Institute of Automation, Chinese Academy of Sciences.
- Ziqian Wang: Beijing Institute of Technology, Zhuhai.
- Zhaorong Wang: Zhejiang University.
- Yu Jing: Tianjin University.
- Zhen Shen and Gang Xiong: State Key Laboratory of Multimodal Artificial Intelligence Systems, Institute of Automation, Chinese Academy of Sciences.

The author order and institutional mapping follow the v1 PDF title page.

## Publication Date

First public submission: 2026-12-08 at 10:40:34 UTC, according to the arXiv submission history. The only listed version at the 2026-12-10 review cutoff was v1.

## Venue or Preprint Status

arXiv preprint (cs.AI, cross-listed in cs.NE). Peer-reviewed venue: Not verified; no official acceptance record was located in the focused title search.

## Paper URL / DOI

- [Canonical arXiv record](https://arxiv.org/abs/2612.12902).
- [Reviewed v1 full text](https://arxiv.org/html/2612.12902v1) and [PDF title page](https://arxiv.org/pdf/2612.12902v1).
- arXiv-issued DOI: [10.48550/arXiv.2612.12902](https://doi.org/10.48550/arXiv.2612.12902); the arXiv record labels registration pending.

## Official GitHub Repository

Not verified. No implementation link was located in v1 or the focused exact-title search. The versioned paper provides pseudocode and a configuration table, not a verified public implementation.

## Research Problem

An evolved solver may generate more pools containing a valid trajectory without giving a fixed verifier the ability to select it. Define coverage as the share of pools with any checker-valid trajectory and realized accuracy as the share in which the pre-commit selection is checker-valid. Their difference measures recoverable error on those pools, not an unconstrained measure of the solver's potential. Frozen-pool replay distinguishes this error from failures to generate a valid trajectory.

## Methodology and Algorithm

Retrospective Verifier Distillation (RVD) fixes the solver during verifier adaptation. The current verifier ranks ordered trajectories using the task and information visible before commitment. In development only, all pool members are evaluated after commitment. A benchmark-specific rule assigns a positive label when an audited state or test covers the committed claim and all relevant checks pass, a negative label for an unrecovered claim failure, and no label for ambiguous evidence. The evidence is supervision, not an input to the deployed selector.

Positive and negative claims in the same pool form deduplicated preference pairs. A verifier adapter learns a logistic ranking loss on the difference between paired scores, retaining accumulated pair data. A new checkpoint replaces the prior verifier only if the paired 95% bootstrap lower bound on selection accuracy improvement is positive on a fresh 40-task development gate; absent pairs leave the prior verifier unchanged. The final selector is frozen before testing (Figure 2, Equations 1–4, Appendices A–B and G).

## Key Contributions

The principal evidence is the separation of generation and selection through immutable, ordered candidate pools, and comparison of claim-grounded supervision against outcome-derived supervision at a matched number of pairs. The article relates the underlying generation–verification gap to Weaver and distinguishes its pre-commit verifier from execution-aware rerankers. An adapted verifier is a better selection component on some tested panels; the evidence does not show that the evidence rule, gate, or procedure that improves the verifier has itself become better.

## Experimental Setup

Qwen3-8B is the primary solver and verifier base, with a rank-16 LoRA verifier adapter (reported 38 million trainable parameters). The primary solver samples eight trajectories per task in thinking mode, at temperature 0.6, top-p 0.95 and top-k 20. Appendix D gives AdamW settings and up to three epochs per candidate update. The pilot tracks six checkpoints from round 0 through round 10 of GEPA. Five seeds are used in the pilot, frozen test, diagnostic replay and ablation comparisons; routes and cross-model checks use three seeds. The pilot, test, diagnostic, route and ablation pools are distinct collections (Tables S2–S3). Split isolation and one-use gates are author-reported, not independently audited.

## Benchmarks and Baselines

AppWorld, LiveCodeBench and SWE-bench Verified use frozen panels of 240, 300 and 500 tasks, respectively. Exact benchmark revisions and task manifests: Not verified; the paper describes their retention in an experiment specification, but no public copy was identified. Fixed-pool selectors include static self-verification, Weaver, V-STaR and a pairwise prompted selector adapted from Pairwise Validator, plus a frozen GPT-5.5 judge and the complete-checker oracle. GEPA and AgentFlow are upstream solver or harness routes on separate route pools, with different realized GPU-hour budgets in Table 3. Unless stated otherwise, gains below are absolute percentage points.

## Quantitative Results

- **Development plateau (Figure 3; Appendix E):** On AppWorld, Qwen3-8B with eight candidates and the fixed self-verifier improves coverage from 39.0% to 57.6% from GEPA round 0 to 10, while realized accuracy rises from 30.3% to 33.8%. The five-seed paired growth in the gap is 15.1 points (95% interval 12.4–17.8). This is a development result, not test transfer.
- **Selector swap (Table 2):** On identical held-out eight-candidate Qwen3-8B pools, RVD versus pairwise prompting gives AppWorld 44.8% versus 40.1% and LiveCodeBench 63.0% versus 58.9%; both paired differences are significant after Holm adjustment over the reported comparisons. SWE-bench Verified changes from 33.6% to 34.4%, not significantly. Coverage stays at 57.1%, 70.1% and 45.4%, respectively. These are five-seed means; matching the pool budget does not match the verifier development or scoring cost.
- **Signal and iteration ablations (Table 4; Appendix B):** On separate Qwen3-8B eight-candidate ablation pools over five seeds, RVD exceeds an outcome-labeled control at equal training-pair count by 1.8 points (95% interval 0.6–3.0) on AppWorld and 1.1 points (0.2–2.0) on LiveCodeBench. On the static ablation pools, iterative updating versus one-shot training yields only 0.5 points (−0.2–1.2) and 0.7 points (−0.1–1.5), respectively; both intervals include zero.
- **Route cost (Table 3; Appendix F):** Route-level comparisons across the three benchmarks regenerate pools and do not match costs. In the separate AppWorld budget check, Appendix F reports 28.0 GPU-hours for RVD (21.8 baseline, 4.8 LoRA updates and 1.4 scoring) and gains over no adaptation of 9.8 points for RVD versus 3.1 for GEPA at matched GPU-hours. This is a benchmark-specific result, not a match on all execution, human-audit or deployment costs.

## Limitations

The method cannot recover a trajectory that is absent. The evidence rule is benchmark-specific, and subjective claims without auditable signals can remain unlabeled. The small SWE-bench Verified improvement is inconclusive, and fixed-pool replay does not prove transfer of one trained verifier to another benchmark or new tool interface. Different model bases in Appendix F are architecture controls, not cross-benchmark transfer of a single trained verifier. Repeated updates warrant a one-shot comparison, and the routing rule should not be generalized from three benchmarks. The contribution of full candidate execution and human auditing to end-to-end cost is Not verified from the available breakdown. Serving or training paid models was not attempted for this review.

## Reproducibility

The repository review checked the versioned paper, title-page mapping, method, experimental controls, limitations and Appendices A–G. It checked the displayed selection deltas against Table 2 and the resource subtotal against Appendix F. Public checkpoints, candidate hashes, task manifests, rule implementation, gate manifests and container digests are Not verified for lack of a located artifact release. Neither verifier training, candidate execution nor an independent benchmark reproduction was performed.

## Open Research Questions

- Can one trained verifier retain its benefit under a shift in solver family or tool schema, on isolated task families with common frozen candidate pools?
- At equal evidence-execution time and equal training-pair counts, does auditing only disagreement-heavy candidates retain the advantage of full execution over random acquisition?
- At matched cumulative development budgets, does iterative adaptation outperform one-shot fitting on solver shifts, and does any improvement survive restoring the same initial improver on unseen tasks?
