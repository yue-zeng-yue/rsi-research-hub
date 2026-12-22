# Paper Review Guide

The [paper index](paper-index.md) links the admitted primary reviews and their canonical sources. The [machine-readable catalog](../data/papers.json) preserves inspection dates, versions and source locators. See the [latest literature increment](../README.md#recently-reviewed) and [bibliography](../references.bib). Coverage is selective.

Each admitted paper has 15 fields: full title; authors/affiliations; publication date; venue; paper URL/DOI; official code; problem; method; contributions; setup; benchmarks/baselines; quantitative results; limitations; reproducibility; and open questions. Reviews summarize original sources in independent academic prose and add clearly identified critical analysis.

## Search and compare

Open the [offline paper library](library.html) in a browser. On GitHub, choose **Download raw file** and open the saved HTML file. The catalog, review excerpts and citations work offline with JavaScript enabled. Links to complete reviews, papers and artifacts require a connection. The [Markdown index](paper-index.md) works directly on GitHub.

1. Search by author, title, citation key, arXiv identifier or indexed term. All search terms and filters must match. Dates refer to the first public record, with inclusive endpoints.
2. Try **Self-OPD** and **AIME 2025**. Select [OPSD Automatisation](2026/opsd-automatisation.md) and [TT-RSI](2026/tt-rsi.md). Under **Compare**, check which inputs the teacher sees, when the model adapts and how the authors account for tokens. The same benchmark name can conceal different evaluation conditions.
3. Select two to four papers across searches. Model and benchmark links open a review section mentioning the label. **Evidence** shows the reviewed revision, source locators, implementation status and limitations. Follow **Results and conditions** for the original review's numerical comparisons.
4. **Collection statistics** and **Export BibTeX** apply to the filtered results. **Compare** exports only the selected records. **Cite** copies or downloads one entry. The URL fragment preserves filters and selections on reload. Clear the selection separately to start a new comparison.

The [bibliography](../references.bib) uses stable keys, canonical paper URLs and the first public year. Its notes identify the reviewed version and venue status. An arXiv DOI alone cannot establish conference acceptance. For a specific claim, include the source revision and the relevant table, section or page.

## How to interpret the collection

All indexed scientific results are **author-reported** unless a review explicitly links an independent reproduction. No independent experiment was run during initialization. Full-text review means methods and experiments were inspected; it does not imply that every table was recomputed, every code path audited, or every source claim verified experimentally.

First-publication year determines the folder. A 2025 paper revised in 2026 remains under `2025/`; older foundations live under `foundations/`. Venue status is independent of first arXiv date. Author-reported acceptance is labeled separately from an official proceedings record.

Missing metadata or official code is recorded as `Not verified`, with a reason. A verified paper can still have an unavailable implementation. A claimed release can be a placeholder. Source revisions, mutable APIs, missing trajectories, and incomplete benchmark splits affect reproduction feasibility.

### Filters and evidence

Research areas and methods are editorial classifications grounded in the reviews. A paper may have several labels. A training method can be a component of the system under study. Its inclusion does not establish recursion. Model tags can refer to students, teachers or evaluators. Both model and benchmark tags are selective. **Not indexed** means the review has no curated tag for that field.

**Author-reported** identifies empirical findings attributed to the paper. **Formal argument** marks theory under stated assumptions. **Independently reproduced** requires separate run evidence. **Research hypothesis** identifies an untested prediction and **Not verified** marks unresolved evidence. A zero count describes this collection only.

| Code status | What the review establishes |
| --- | --- |
| Inspected | The reviewer examined substantive implementation or evaluation code. Historical logs or checkpoints may still be unavailable. |
| Partial | The release covers only part of the method or study, such as inference without training or a subset of the experimental environments. |
| Linked | The review connects the paper to a release or project. The record does not establish implementation coverage. |
| Placeholder | The identified release lacked a substantive implementation at inspection. |
| Not verified | The review could not verify the relevant public implementation. |

Code status is separate from scientific reproduction. An unpinned link may change. See the [framework matrix](../resources/training-support.md) for algorithm-specific checks at fixed commits.

## Recommended reading routes

### Concepts

[Gödel Machines](foundations/godel-machines.md) → [STaR](foundations/star.md) → [STOP](foundations/stop.md) → [SICA](2025/sica.md) → [DGM](2025/dgm.md) → [Hyperagents](2026/hyperagents.md).

Distinguish formal self-rewriting, self-training, persistent code modification, and editable improvement mechanisms.

### Model training

[STaR](foundations/star.md) → [DeepSeekMath](foundations/deepseekmath-grpo.md) → [OPSD Automatisation](2026/opsd-automatisation.md) → [FrontierSD](2026/frontiersd.md) → [Cirrus-Search](2026/cirrus-search.md).

Compare the [training signals](../docs/training-landscape.md), then check the [framework defaults](../resources/training-support.md) before selecting a baseline.

### Harness methods

[GEPA](2025/gepa.md) → [Meta-Harness](2026/meta-harness.md) → [AHE](2026/ahe.md) → [Harness²](2026/harness2.md) → [RRSI](2026/rrsi.md) → [SoL-Pi](2026/sol-pi.md) → [MASH](2026/mash.md).

Compare edit surfaces, evidence supplied to the proposer, acceptance rules, and total cost.

### Evidence first

[Updating versus Benefit](2026/harness-updating-not-benefit.md) → [Rethinking Evaluation](2026/rethinking-evaluation.md) → [HDA](2026/harness-delta-attribution.md) → [Auditing the Product](2026/auditing-product-recursion.md) → [SelfImprove-Bench](2026/selfimprove-bench.md) → [The RSI Tax](2026/rsi-tax.md) → [TRUST](2026/trust.md).

Determine what an improvement claim establishes, and which comparison is still missing.

### Co-evolution and meta-learning

[SIA](2026/sia.md) → [HarnessForge](2026/harnessforge.md) → [WHALE](2026/whale.md) → [On-policy correction](2026/co-evolving-harnesses-models.md) → [HarnessAdapt-RL](2026/harnessadapt-rl.md) → [JoMoHa](2026/jomoha.md) → [HMED](2026/hmed.md) → [SIM](2026/sim.md).

Read the [trend report](../docs/research-trends.md) and four research proposals alongside them; this is a conceptual route rather than a publication chronology.

## Search and update policy

The [November 20–25 update](../docs/updates/2026-11-25.md) adds [CoEvoBench](2026/coevobench.md), [AutoMaster](2026/automaster.md), [SelfWrite](2026/selfwrite.md), and [TT-RSI](2026/tt-rsi.md). Read them together to distinguish research decisions, teacher interventions, editor succession, and transductive adaptation. Their dates follow first arXiv submission in UTC; a revision or local-calendar date is recorded separately.

The initial search used the supplied candidates, the follow-rsi discovery repository, exact-title queries, and expanded queries for November 2026 harness, meta-improvement, evaluation, and co-evolution research. See [source-audit.md](../docs/source-audit.md) for scope, evidence boundaries, and unresolved items. New leads are not counted until their primary full text is reviewed.

The [November 28 review](../docs/updates/2026-11-28.md) adds [TransHarness](2026/transharness.md) and [EvoLink-Bench](2026/evolink-bench.md). Read them together to distinguish transferring a frozen policy from benefiting causally from persistent state.

The [November 27 review](../docs/updates/2026-11-27.md) adds [RoboEvo²](2026/roboevo2.md) and [Language Models Can Rewrite Their Own Weights](2026/self-rewriting.md). Compare the unit of improvement: a motor policy, a harness, an edited language model, or the editor itself.

The [November 29 review](../docs/updates/2026-11-29.md) adds [HoMe](2026/home.md), a memory-harness search method that separates construction from query-time evaluation. Its reuse mechanism makes fresh-rebuild ranking a concrete control.

The [November 30 review](../docs/updates/2026-11-30.md) adds [Self-Upgrading Embodied Agents](2026/self-upgrading-embodied-agents.md), which distinguishes persistence from successive editor gains, and [MemRSI](2026/memrsi.md), which separates adaptation of policy credit from changes to memory construction and retrieval.
