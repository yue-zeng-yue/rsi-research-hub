# RoVeRSI

Evidence: primary-full-text-reviewed on 2026-12-18. All experimental findings are author-reported.

## Full Paper Title

RoVeRSI: Rolling-Verified Recursive Self-Improvement from Noisy Feedback in Batched Data Streams.

## Authors and Affiliations

Hui Liu, Ziwei Wu, Ziwei Dong, Yan Han, Juanhui Li, Xing Wu, Hongye Sun, Rui Mao, Zhiji Liu, and Qi He. The v1 PDF title page gives one shared affiliation, Microsoft.

## Publication Date

First submitted to arXiv on December 15, 2026, at 18:31:32 UTC. Version v1 was inspected on December 18, 2026 (Asia/Shanghai). No later arXiv revision was listed at inspection.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed publication: Not verified; no exact-title official venue record was located.

## Paper URL / DOI

[arXiv record](https://arxiv.org/abs/2612.25282) · [Reviewed PDF v1](https://arxiv.org/pdf/2612.25282v1) · [arXiv DOI](https://doi.org/10.48550/arXiv.2612.25282), listed as pending registration in the arXiv record.

## Official GitHub Repository

The PDF links the [project page](https://roversi-paper.github.io/) and [RoVeRSI repository](https://github.com/roversi-paper/RoVeRSI/tree/0e1f5e80d9265f770705e7a8d2f88038a0ad9230). The pinned release contains the public Banking L1 implementation, data manifests, configuration, and offline tests; it is not the internal RCA environment or the full comparator suite.

## Research Problem

A proposed harness edit can appear effective merely because it repeats the erroneous feedback that motivated it. The objective is to govern persistent configuration changes using later, still noisy observations, without clean supervision during evolution. Clean test references are available for research evaluation.

## Methodology and Algorithm

Sections 3.1–3.5 hold the harness fixed within each batch. The proposer uses traces, observed scores and prior dispositions to suggest an add, replace or remove operation on a named component. Generation and screening tasks are logged and excluded from verification. On later inputs, run the current harness and its candidate variant against the same observed feedback. Accumulate their paired score differences; merge at the positive threshold with positive in-scope evidence, reject at the negative threshold, or expire at the comparison limit. A reused current-harness execution reduces duplicate work.

After merging, the paper compares the current harness against a variant that removes the edit and its dependents. The adverse-evidence statistic is reset toward zero by favorable comparisons, so old gains do not indefinitely shield recent harm. A removal restores prior versions at the batch boundary. The Banking L1 release implements per-rule version stacks for operating notes; general dependency-graph behavior is not established by that release. Model weights and the evaluation mechanism are not editable.

## Key Contributions

The paper combines source-excluded temporal verification with reversible post-merge monitoring over a single feedback stream. The distinctive evidence concerns both admitting and retaining edits under noisy feedback, not invention of paired evaluation itself. ASSAY, PACE and SAGE are relevant comparators for paired tests or admission gates; the paper does not provide a matched comparison against all of them.

## Experimental Setup

Section 4.1 and Appendix B use gpt-5.6-terra at medium reasoning effort for both execution and proposing edits across methods. RCA uses a gpt-5.6-sol maximum-effort judge. Banking L1 uses exact final-state agreement. RCA evolves instructions on 148 clean examples or 196 observations including 48 added feedback variants, with repeats and 16 observations without usable supervision. The public Banking L1 stream has 336 tasks in four windows; the noisy condition replaces 28 references with a consistent incorrect policy. The fixed clean test panels contain 76 RCA cases, averaged over three inference rounds with the evolved agent fixed, and 178 window-specific Banking L1 tasks. Independent evolution-seed uncertainty: Not verified; the headline table does not report intervals across repeated searches.

Appendix B.3 uses batches of 12 and merge, reject-magnitude and removal boundaries of 1, 1.5 and 3. In-scope verification per batch is capped at eight RCA tasks or 12 Banking tasks, plus one out-of-scope task. Candidates expire on dataset-specific limits, including six RCA batches or ten Banking batches; the latter also caps comparisons with nonzero differences at 12.

## Benchmarks and Baselines

The internal RCA benchmark scores issue coverage, not root-cause diagnosis or fix correctness. ServeLearnBench Banking L1 scores simulated account-state agreement. Table 1 compares the initial agent, GEPA, ACE, RRSI, Meta-Harness and DREAM-RSI. On Banking L1 the last two restart from the initial agent per window; other methods carry configurations forward. Search budgets are method-specific, not matched by total tokens. The author release pins ServeLearnBench at `57aa919b5ae71d60c38a7ed559262447406f1e8b`.

## Quantitative Results

Under noisy evolution feedback and the common model and clean-test setup above, Table 1 reports RCA mean issue coverage on a 0–100 scale of 64.25 versus 61.84 for RRSI, the strongest noisy comparator (+2.41 points). Banking L1 window-specific state agreement is 92.70% versus 89.89% for DREAM-RSI (+2.81 percentage points). With clean evolution feedback, RoVeRSI trails RRSI on RCA (68.42 versus 70.18) and Meta-Harness and DREAM-RSI on Banking L1 (97.75% versus 98.31%). These are point estimates at unequal search budgets, not confidence bounds.

Table 2 holds models, proposer, screening and task streams fixed. On noisy Banking L1, removing pre-merge verification yields 85.96%, and removing post-merge monitoring yields 91.01%, compared with 92.70% for both stages. On clean RCA, omitting both stages scores 72.15 versus 68.42 for both, so verification is not uniformly helpful across conditions. Section 4.5 and Figure 5 report about 37% and 63% fewer recorded evolution tokens on noisy Banking L1 than Meta-Harness and DREAM-RSI, respectively. This covers execution, search, verification, monitoring and judging where applicable, but excludes final test evaluation and does not imply equal-token-budget superiority.

## Limitations

The authors require dataset-specific editable surfaces, scoring, and verification-task selection. Appendix A.2 proves an expected comparison result for fixed configurations under symmetric label noise and exact-match scoring, not a finite-sample or adaptive guarantee for systematic error, graded judges or changing harnesses. RCA adds feedback variants rather than corrupting an identical stream. Banking provides a controlled noisy reference policy, not field evidence on arbitrary deployment feedback. The headline result does not establish that the proposer became better at improving agents.

## Reproducibility

Statically inspected the author release's method, feedback generator, noisy configuration, and public dataset documentation; line counts agree with the released serving and test manifests. The code's scope lookup can also use serving traces, whereas Appendix B.3 describes a phrase in the input, so exact alignment of that implementation detail with the reported run is Not verified without raw logs. Internal RCA data, complete comparator runs, raw reported run logs, and broader dependency-graph behavior are Not verified from the inspected release. No model calls, experiments, or independent replications were performed.

## Open Research Questions

At equal total token budgets and identical carry-forward rules, does temporal admission still beat same-batch admission when coupled with the same rollback mechanism? Vary repeated or concentrated reference error by task family, and include an untouched protected test panel to measure regressions outside edit scope. Compare fixed admission with monitoring-only and scope-matched random-delay controls before attributing improvements to temporal verification.
