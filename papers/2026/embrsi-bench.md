# EmbRSI-Bench and PRISM-RSI

**Review date:** 2026-12-09. **Evidence:** primary full text; outcomes are author-reported.

## Full Paper Title

What Carries Forward After Failure? Budgeted Recursive Self-Improvement in Embodied Agents

## Authors and Affiliations

Hanbo Ma and Zhengtao Ding: Department of Electrical & Electronic Engineering, The University of Manchester, UK. Xuanlu Zhao and Zezhi Tang: University College London, UK. Zhongguo Li: School of Automation, Southeast University, Nanjing, China. The paper lists Ma, Zhao, Tang, Li, and Ding in that order.

## Publication Date

The earliest verified public record is arXiv v1, submitted 2026-12-04 at 22:34:09 UTC. This review inspects v1.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed venue: **Not verified**; no official acceptance record was located by exact-title search.

## Paper URL / DOI

[Canonical abstract](https://arxiv.org/abs/2612.08379) · [v1 full text](https://arxiv.org/html/2612.08379v1) · [arXiv-issued DOI](https://doi.org/10.48550/arXiv.2612.08379), labeled pending registration on the source record.

## Official GitHub Repository

**Not verified.** No implementation link was found in the inspected version, and exact-title and project-name searches did not establish an author-linked release for EmbRSI-Bench or PRISM-RSI.

## Research Problem

A failure can be addressed by repairing the current plan, editing the execution program for later tasks, or editing the improver that proposes such changes. A higher completion count cannot identify which mechanism helped. Sections 2–3 ask how to separate those effects, compare them at the same starting budget, and test transfer and old-skill retention rather than counting newly solved tasks alone.

## Methodology and Algorithm

Sections 2–4 separate the execution program, improver, router, and fixed validator. Paired branches start from the same checkpoint, future task sequence, exogenous random keys, and available budget. Branches pay for their own actions; an unserved task counts as failed. A fixed-recipient transplant tests early and late improvers against the same executor, prior notes, evidence, and caps; a separate deployment test allows accepted executor edits to persist.

Before scoring, Precondition-and-Goal Repair (PGR) tries to fix an inspectable plan by replaying bounded local edits using unmet preconditions and goals. It retains a passing plan and accepts a change only after verifier approval. After scoring a failure, PRISM-RSI can pay for a diagnostic trace, choose an affordable edit to the executor or improver, and retain the parent when verification fails. The development targets compare later completions from matched failure snapshots under separately charged continuations. This is budgeted routing of program edits, not model-weight training.

## Key Contributions

The authors introduce a paired transfer and retention benchmark, a bounded verifier-backed repair method, and separate tests for repair, deployment, and improver acquisition. The most useful negative result for meta-RSI is that a transplant protocol can be correctly matched yet uninformative about editor efficacy because the acquisition stage never supplies a distinct late editor. Reporting that stage separately is more informative than calling all assignable transplants successful experimental contrasts.

## Experimental Setup

Sections 2.4 and 5 and Appendices E, F, and J distinguish frozen benchmark runs, matched held-out plan replay, scripted workcell runs, and model continuations. The main replay panel uses 360 held-out tasks and 15 frozen planner checkpoints (including Gemma, Llama, Mistral, OLMo, and Qwen). Each raw plan is shared across the comparison; no extra generation is allocated to PGR. The default repair search uses a shared cap of eight candidate replays and 384 transition checks per plan (Section 4.1). The model improver study uses six checkpoints and separately charges donor acquisition, recipient deployment, and old-skill probes. No public package or seed manifest was verified.

## Benchmarks and Baselines

The replay control is the identical submitted plan without PGR. Section 5.1 additionally compares protocol adapters inspired by HyperAgents, DGM, Meta-Harness, and GEPA; these are not independent reruns of the original papers. Table 3 and Appendix J.4 contrast model donor snapshots at fixed recipients and separately report selected scripted donor contrasts. Table 4 compares routing rules within the same scripted cost contract; cached and uncached contracts are not equivalent. The learned-router holdout for model-generated work was not opened under the authors' prespecified readiness rule.

## Quantitative Results

- **Fixed-plan repair (Table 4, Appendix J.1/Table 19).** Across 5,400 plans from the 15 frozen checkpoints on 360 held-out EmbRSI-Bench tasks, raw versus PGR strict success is 225 versus 1,036, a gain of **15.02 percentage points** (95% paired interval 13.31–16.81). Strict success requires goal attainment without a rejected action. There are no additional model calls, but PGR uses the bounded replay and symbolic checks above. This is current-plan repair, not persistent improvement.
- **Model improver acquisition (Table 3B, Appendix J.4).** None of the 216 donor streams produces a distinct accepted late improver. The matched receiver crossing under identical versions reports 108 fresh-replay passes per arm out of 12,456 valid proposals; deduplication leaves three passes in 346 distinct workflows. Each arm charges 234,036 deployment steps and 1,080,900 old-probe steps before deduplication. Equal outcomes with identical versions do not test whether an actually improved editor would transfer.

## Limitations

Section 6 restricts the evaluation to replayable, verifiable transitions and inspectable plans. Alternative environments need dependable reset and scoring semantics. The main replay gain spends additional verification compute, and the comparative repair ranking changes with the check cap. The model continuation experiment cannot identify the effect of a different late improver when none was obtained. Scripted routing results do not validate the learned acquisition policy on an independent model holdout. Effects on physical systems and on tasks outside the benchmark are not verified.

## Reproducibility

Inspected the title block, submission record, Sections 2–6, and supporting Appendices B and E–J. The reported pooled strict-success difference was recomputed from the two counts. Exact runnable task manifests, checkpoint hashes, and official implementation: **Not verified**, because no author-linked public artifact was located. No plans were executed and no scientific reproduction was performed.

## Open Research Questions

Can an acquisition policy increase the fraction of genuinely distinct, viable late editors without spending more total resources or regressing old skills? Prespecify both acquired-version yield across all donors and a sealed same-recipient efficacy contrast, with matched validation expenditure. Keep each of these separate from the simpler question of whether current-task repair helps. Compare the fixed-recipient logic with [Waiting for Gödel](waiting-for-godel.md) and the accounting of [The RSI Tax](rsi-tax.md).
