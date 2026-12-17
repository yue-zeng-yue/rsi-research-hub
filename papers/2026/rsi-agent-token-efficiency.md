# Agent Token Efficiency via Harness Revision

## Full Paper Title

Evaluating Recursive Self-Improvement for Agent Token Efficiency

## Authors and Affiliations

Junle Li and Hehe Fan: College of Artificial Intelligence, Zhejiang University. Weijian Deng: Shenzhen International Graduate School (SIGS), Tsinghua University. The title page marks Hehe Fan as corresponding author.

## Publication Date

First submitted on 2026-12-14 at 16:59:41 UTC (arXiv v1). The PDF front matter is dated December 15; catalog ordering follows arXiv submission history. The first and only verified version was reviewed on 2026-12-17 (Asia/Shanghai).

## Venue or Preprint Status

ArXiv technical report. Peer-reviewed venue: Not verified; an exact-title search did not establish a proceedings or venue record.

## Paper URL / DOI

[Canonical record](https://arxiv.org/abs/2612.22689) · [Reviewed PDF v1](https://arxiv.org/pdf/2612.22689v1). The record lists arXiv DOI `10.48550/arXiv.2612.22689` as pending registration. Proceedings DOI: Not verified.

## Official GitHub Repository

The title page and arXiv record link [RSI-Efficiency](https://github.com/junle-li/RSI-Efficiency/tree/785c1965b955c815619032fc0769a7d58f114504). The pinned snapshot contains an experiment runner, the model and search configuration, measurement code, frozen task manifests, and tests. This is substantive source, not merely a release announcement.

## Research Problem

Can a reusable harness revision lower total tokens per task without materially reducing quality on new tasks? Cost is the sum of input and output tokens over all counted calls in a completed trajectory, not response length alone. This includes repeated context and eligible auxiliary calls; failed and successful final trajectories both enter the averages (Section 3.2 and Appendix A.1).

## Methodology and Algorithm

Five search variants edit different objects: GEPA-P edits a short instruction, ACE a bounded playbook, RRSI registered stages and components, AFlow workflow code, and HarnessMM action-bank policy with guarded reuse. The model weights and scoring remain fixed. Each Evolve round reflects on and screens against ten tasks, then adds benchmark-specific tasks for expansion. The total-score floor allows a deficit of two points relative to the parent at screening and to the native harness at expansion; both limit mean token cost to 103% of the parent's. On the separate Selection split, the lowest-cost frozen finalist is chosen subject to the native-harness cost ceiling and the two-point floor relative to that baseline. Test is held out. Diagnostic and native-fallback outcomes are distinguished from qualifying selections (Sections 3–4, Tables 2–3, Figure 2).

## Key Contributions

The report provides a shared quality-constrained protocol for comparing distinct harness edit surfaces. It separates recurring token consumption from search and selection and identifies the stages that account for the largest measured savings. The reviewed evidence concerns product efficiency under fixed models, not a learned or improved improver.

## Experimental Setup

The fixed task model is `qwen3.8-27b` at medium reasoning effort; reflection uses `gpt-6.1-sol` at high effort. The two search/execution seed pairs are 11/101 and 22/102. Runs allow up to 70 unique proposals and stop after six successive rounds without acceptance. Proposal definitions and realized tokens differ by method; there is no common token budget. HotpotQA and ALFWorld use temperature zero and a 16,384-token output cap per call, with episode limits of 7,200 and 14,400 seconds, respectively (Section 3.1 and Appendix A.4). Immutable provider snapshots and exact service replay: Not verified; the named endpoints and configuration do not guarantee them.

## Benchmarks and Baselines

IFBench, ALFWorld (AdaPlanner), HotpotQA fullwiki (IRCoT chat-v2), τ²-Bench, and AppWorld are covered where each method applies. Native H0 and fixed brevity instructions (Caveman) are controls. HotpotQA uses 500 Evolve and 100 Selection tasks drawn from train and 1,000 held-out tasks from validation, graded by exact match. ALFWorld uses 512/128/274 tasks, with train used for development and both valid-seen and valid-unseen sampled for Test, graded by environment success. Evolve, Selection, and Test are disjoint by task and group ID; the internal screen and expansion within Evolve are sampled by task ID. See Tables 1 and 7 and Appendix A.2.

## Quantitative Results

- **HotpotQA, AFlow versus IRCoT H0:** for the fixed models, search caps and 1,000-task Test above, mean tokens fell from 30,218.02 to 6,133.66 per task (79.70% relative saving); answer exact match moved from 53.90% to 54.80%. The paired 95% task-group bootstrap interval is [79.22%, 80.17%] for savings and [−0.55, +2.30] percentage points for quality change. Calls per task were 3.523 versus 3.481. The savings were mainly input tokens as revised workflows sent fewer demonstrations while retaining retrieved passages (Sections 5.1–5.2, Tables 4 and 12, Figure 4).
- **ALFWorld, RRSI versus AdaPlanner H0:** under the same model protocol on 274 held-out tasks, mean tokens fell from 8,298.03 to 6,415.95 (22.68% saving), and environment success moved from 95.44% to 96.35%. Paired 95% intervals are [18.12%, 27.10%] for savings and [−0.18, +2.17] points for quality. Checker responses shortened. The fixed brevity control is a counterexample: in S01 on the same test set, output per call fell by 11.66% but whole-task tokens rose by 104.55% as calls and repeated input increased (Figures 1 and 5, Tables 4 and 12).
- **Coverage and amortization:** three of the 15 method–benchmark pairs with candidates tested in both seeds used fewer tokens and met or exceeded mean H0 quality; the third was GEPA-P on τ²-Bench, whose savings interval spans zero. Of 40 searches, 29 qualified on Selection. Section 5.5 projects break-even at 841 or 915 additional tasks for AFlow/HotpotQA versus 79,542 or 87,461 for RRSI/ALFWorld across the two seeds. This charges reported search and selection tokens, excludes baseline archive construction and final testing, weights models' tokens equally, and assumes savings persist. It is not a cost-matched ranking or a measured deployment result.

## Limitations

The authors test one executor and two whole-search seeds. The paired intervals resample task groups conditional on the realized policies; they do not measure lineage-to-lineage uncertainty or establish statistical noninferiority. Equal point allowances imply different quality tolerances across splits. Native fallback and diagnostic tests cannot be read as successful optimization. Costs do not measure latency, energy, cache-adjusted billing, or non-model computation, and some early failed attempts are omitted from completed-trajectory accounting. The selected AFlow lineages crossed the quality floor after the first generation, but comparison to an equally funded direct-edit search was not run (Sections 5–6 and Appendix A.1).

## Reproducibility

Inspected Sections 3–6, Tables 1–5, 7–8 and 11–12, Appendices A and E, and the pinned repository's configuration, manifest layout and aggregation implementation. The release references separately downloaded public inputs, and live reruns require the relevant model endpoints. Published-run raw logs, exact provider snapshots, and independent reproduction: Not verified. No code execution, provider calls, or benchmark reruns were performed for this review.

## Open Research Questions

From identical starting harnesses, compare inherited edits with direct edits and a static demonstration-removal control at the same complete search, selection and execution budget. Before search, set a practically meaningful held-out quality margin and price role-specific tokens and retries. Repeat whole searches on independent task families and test whether savings survive under an alternative frozen executor and observed deployment traffic.
