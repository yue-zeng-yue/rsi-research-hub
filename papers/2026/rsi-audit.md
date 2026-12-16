# RSI-Audit

## Full Paper Title

RSI-Audit: Measuring Frontier Agents on Auditing RL Environments for Recursive Self-Improvement

## Authors and Affiliations

Zhengyan Shi, Yixuan Su, Anqing Zheng, Billy Porter, Jeonghye Kim, Yao Lu, Hyunwoo Kim, Qiang Zhang, and Xingdi Yuan. The versioned title page lists Scalable Worlds, University of Colorado Boulder, KAIST, University College London, and NVIDIA collectively. Individual mappings: Not verified; the inspected title page does not identify them.

## Publication Date

First submitted 2026-12-14 at 16:49:03 UTC. Version v1 is the first and reviewed submission. Reviewed on 2026-12-16 (Asia/Shanghai).

## Venue or Preprint Status

December 2026 technical report and arXiv preprint. Peer-reviewed publication: Not verified; exact-title checks did not identify an official venue record.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.22670) · [Version v1 full text](https://arxiv.org/html/2612.22670v1). The record lists arXiv DOI `10.48550/arXiv.2612.22670` as pending registration; no proceedings DOI was verified.

## Official GitHub Repository

The title page links [Scalable Worlds' RSI-Audit repository](https://github.com/Scalable-Worlds/rsi-audit/tree/8790948d7887e22d32ec04387e36bd37124f143b). The inspected snapshot contains Harbor task packages, a registry, provenance, and executable grading code. Benchmark materials carry an evaluation-only license that excludes training on the materials or derived trajectories. No task package or reference artifact is redistributed here.

## Research Problem

A coding RL grader can reject valid solutions even when its reference implementation passes. The study asks whether an auditor can identify exactly which held-out solver checks are unfair from the task specification and its runnable environment. It measures a prerequisite for reliable synthetic curricula, not an actual recursion loop.

## Methodology and Algorithm

Section 2 defines fairness against the explicit specification, workspace evidence, and established domain conventions, in that order. A valid implementation that fails a check is a counterexample to the check's fairness. The auditor operates on the inner coding-task package; the outer audit labels and scorer are withheld. On completion the scorer awards one point when the submitted set exactly matches its adjudicated labels, otherwise zero (Section 3.1). The tested model, CLI harness, and grader are fixed in each condition. There is no weight update, audit-label feedback loop, or successor improver.

## Key Contributions

The authors make whole-environment fairness auditing a test-set prediction problem with both clean and defective environments. Unlike the single-test or task-level controls discussed in Section 5, the measure penalizes both overlooked false rejections and unwarranted flags on other tests. This review treats it as an evaluator-quality benchmark, not as evidence that an RSI system learns how to generate better tasks.

## Experimental Setup

The 40 coding environments span five languages; 34 contain unfair fail-to-pass checks, with 119 adjudicated unfair checks among 2,061 candidates (Table 2 and Appendix A). Public network and search are disabled during evaluation. Twenty-five of 26 model/CLI pairs run three trials per environment; Claude Fable 5.2 runs one, for 3,040 trials overall (Section 4.1). Reasoning-effort settings and timeout multipliers differ; the repository README documents timeout exceptions. Exact provider snapshot and seed parity: Not verified; the report identifies API model variants and harnesses but does not establish identical replay conditions.

## Benchmarks and Baselines

The comparator is an always-empty auditor, correct on the six clean tasks, plus the other frozen model/CLI pairs in Table 1. Trials use the same 40 audit environments; there is no train/search versus held-out transfer experiment. Pass@3 means at least one exact audit in three tries, not the accuracy of a single deployed audit. Appendix C checks partial-credit metrics on the same benchmark, not on an independent dataset.

## Quantitative Results

In the offline 40-environment Table 1 comparison, Claude Fable 5.2 (max effort, Claude Code) reports 23/40 exact matches (57.5%) versus the always-empty 6/40 (15.0%). This is one trial per environment, with no run-to-run standard deviation and mean estimated list-price cost of USD 110.76 per audit. Claude Opus 5.5 (max effort, Claude Code) reports 45.0% ± 5.2 percentage points across the three-trial protocol and 60.0% Pass@3. These are different operating points, not a cost-matched backbone ranking. Appendix C checks macro F1 as a partial-credit sensitivity analysis.

## Limitations

The authors limit the first release to coding fail-to-pass false rejections in isolated, single-agent CLI runs; false acceptance, regression checks, and broader graders are outside scope (Section 6). The test counts are skewed (Table 2); exact match is demanding but does not separately price discarded data versus a missed false rejection. This review additionally flags model–harness confounding, nonuniform effort and timeouts, the one-trial leading result, and the absence of a downstream audit-to-training intervention or improver succession test.

## Reproducibility

Inspected versioned Sections 2–6, Tables 1–2, Appendix A and Appendix C, then checked the pinned repository README, registry layout, and one outer grader's exact-set comparison. Container pulls, provider calls, end-to-end reruns, and independently re-adjudicated labels: Not verified; no benchmark run or label audit was performed. List prices are author estimates, not measured infrastructure cost.

## Open Research Questions

Under a fixed total audit budget, compare one-pass auditing with counterexample-backed review on repository families excluded from development. Track false removals and missed unfair tests separately and estimate downstream reward changes using a separately adjudicated reference. Test whether an initially stronger auditor changes later policy or improver behavior; higher audit accuracy alone is not evidence of that transfer.
