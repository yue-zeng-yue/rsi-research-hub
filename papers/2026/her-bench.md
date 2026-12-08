# HER-Bench

**Review date:** 2026-12-08. **Evidence:** primary full text; numerical results are author-reported.

## Full Paper Title

HER-Bench: Can Agents Build and Evolve a Research Agent Harness?

## Authors and Affiliations

Haolun Li, Peixuan Han, and Jiaxuan You, all affiliated with the University of Illinois Urbana-Champaign in the v1 title block.

## Publication Date

The earliest verified public record is arXiv v1, submitted on 2026-12-06 at 17:31:30 UTC and appearing in the December 8 category listings. This review inspects v1; no earlier public release was verified.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed venue: **Not verified**; an exact-title venue search did not locate an official acceptance record. ICLR 2025 is the source venue of the task papers, not the publication venue of HER-Bench.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.09903) · [v1 full text](https://arxiv.org/html/2612.09903v1) · [arXiv-issued DOI](https://doi.org/10.48550/arXiv.2612.09903), labeled pending registration on the source record.

## Official GitHub Repository

**Not verified.** The v1 abstract withholds the artifact link for review, while Section 7 describes a release of tasks, platform, versions, and traces. A third-party repository lead returned HTTP 404 through both the GitHub web and API endpoints; the public paper does not establish its association. Vendor CLI links in Appendix B are dependencies, not the benchmark implementation.

## Research Problem

Measure whether a builder can construct and subsequently improve an executor harness for AI/ML research, including work on unseen source papers. A builder is the combination of an LLM and its own agent harness. The builder edits a separate program driving a fixed executor; it does not update its own LLM or agent harness. The library and reference material are controlled, and individual research stages are scored independently rather than as a single discovery trajectory.

## Methodology and Algorithm

Sections 3.1–3.4 and Appendices A–C define a build, evolve, and select protocol. The builder first submits a Python harness from platform specifications without seeing tasks. Each round freezes a new version after the builder inspects past development scores, traces, costs, and public judge feedback. It may branch from any earlier version. It nominates one version for all task types using only development evidence; held-out tasks, their scores, and private references are not available to it.

The scorer gates on required files, then averages task-type rubric grades from zero to four. Scores aggregate within paper before averaging papers and task types. The Build-Evolve Index equally weights the initial score as a fraction of four and the fraction of remaining score headroom closed by the nominated version (Equation 2). It is a product-based measure of a fixed builder under a specified protocol, not a same-start comparison of earlier and later builder policies.

## Key Contributions

The authors introduce a source-paper-disjoint, research-stage benchmark for harness building and evolution. They separate the harness the builder runs in from the executor harness the builder edits, and compare builder portability, early versus late evolution, and quality versus execution cost. The review interprets the design as evidence about retained artifact improvement and its evaluation, not recursive improvement of the builder itself.

## Experimental Setup

Sections 3.2 and 4.1 and Appendices B–E: the development set contains 98 tasks from 22 ICLR 2025 papers; the held-out set contains 66 tasks from 15 different papers. Tasks cover literature review, hypothesis generation, CPU experiments, and text or figure writing. Seven builder configurations use their native agent harnesses with pinned versions and a shared platform interface. The executor is Claude Haiku 5.5 at low effort; the judge is Claude Opus 5.5 at medium effort. Each frozen version is run and judged once per task. The main comparison has an initial build and four evolution rounds; two builder lineages continue through nine rounds. The setup states common task budgets, but the exact full per-task budget vector and run manifests were **Not verified** without the benchmark artifacts. Shared limits do not imply matched realized token use or spend.

## Benchmarks and Baselines

Table 2 compares each native builder's development-nominated executor harness against its own initial build on the held-out panel; there is no separately matched human-engineered harness in this comparison. Table 4 changes the builder-side CLI while holding the nominal builder model, executor, and protocol fixed for two rounds, and reports development scores only. Figure 4 compares earlier and later versions within two fixed builder lineages. Appendix E separates builder and executor list-price costs from judging cost.

## Quantitative Results

- **Held-out improvement, Table 2 and Section 4.2.** Across the seven builder configurations, the mean overall score on the 66-task held-out panel rises from **0.54 to 2.08 out of 4** versus the initial build, using the same Haiku executor and Opus judge, one run per task and artifact, four evolution rounds, and development-only selection. All seven reported contrasts are positive; uncertainty across reruns is not reported. The arithmetic means from the rounded table entries reproduce the reported endpoints.
- **Longer evolution, Section 4.4 and Figure 4.** With the same evaluation protocol and five additional rounds beyond the main four, GPT-6.1-sol/Codex never exceeds its held-out round-two score of **2.84/4** in a later version. Opus 5.5/Claude Code reaches **2.88/4** at rounds seven and eight versus **2.85/4** at round two. These are within-lineage descriptive scores, including selected peaks; they are not an equivalence test or a bound on other builders.
- **Builder–harness interaction, Section 4.5 and Table 4.** At round two on the 98-task development panel, switching from the model's native CLI to Claude Code changes Gemini 3.8 Flash's executor-harness score from **0.00 to 1.85/4**, but GPT-6.1-sol's from **2.77 to 1.92/4**. Each uses the same declared tools, inputs, effort, fixed executor and judge, and two-round protocol. The contrasts have no reported seed uncertainty and do not establish held-out transfer or isolate an individual CLI component.
- **Executor cost, Table 8 and Appendix D.** For GPT-6.1-sol/Codex, average executor-only cost per held-out task for the fixed Haiku endpoint is **USD 0.043** for the initial harness and **USD 0.237** for the nominated round-four version, at list prices without cache discounts. Builder and judge costs are excluded from that comparison. Gemini is an exception to the general upward cost pattern: Table 8 reports **USD 0.003 to USD 0.002** under the same accounting, while Table 2 reports a higher aggregate score but continued zero scores on experiments and figure writing. That is not evidence of comparable task coverage at lower cost.

## Limitations

Section 6 restricts generalization to CPU-feasible research tasks drawn from one venue and year with public code. The task types run independently, so their scores do not test multi-stage error propagation. The paper's leakage controls protect the benchmark inputs, not the models' pretraining exposure. The rubric depends on one judge configuration; the authors do not establish judge-independent ranking or uncertainty across repeats. Initial builds frequently miss deliverables, making headline improvements partly mechanical. The two extended lineages do not establish a universal plateau. The development-only CLI comparison may conflate several implementation differences and does not support ranking the CLIs independently of the model. The main model and artifact budget caps constrain access, not realized spend.

## Reproducibility

Inspected arXiv history, the v1 title block, Sections 2–7, and Appendices A–H, including rubric details, version pins, held-out tables, and cost accounting. The rounded Table 2 endpoint arithmetic was checked. Benchmark release, exact budget manifests, and traces are **Not verified** as publicly obtainable. No model calls, training, or benchmark runs were made.

## Open Research Questions

Under the same development-feedback and realized executor budgets, do evolved harnesses outperform a strong, already-functional starting implementation on source-paper-disjoint tasks? Compare a deliverable-valid baseline and a trace-driven editor under matched candidate and grading expenditure, with independent judge checks. To measure builder improvement directly, freeze the same starting executor artifact and task targets for candidate builders, rather than reusing scores from their different historical lineages. Compare that design with [Waiting for Gödel](waiting-for-godel.md) and [matched-budget self-modification](self-modification-matched-budgets.md).
