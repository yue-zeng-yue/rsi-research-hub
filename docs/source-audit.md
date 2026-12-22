# Source Audit and Verification Boundaries

**Initial inspection:** 2026-11-19, Asia/Shanghai. See the [latest literature increment](../README.md#recently-reviewed). **Companion audit and synthesis:** 2026-12-01. Per-paper records retain their inspected versions and dates; older sources were not all re-audited. This curated collection does not claim exhaustive retrieval through these dates. First-submission dates follow source records, separately from revisions and review dates.

The [infrastructure audit](hub-audit.md) and [training matrix](../resources/training-support.md) have their own source dates. Method citations and static code inspections do not change the reviewed-paper count.

## Discovery and admission

The search began with all 19 requested names: Darwin Gödel Machine, Hyperagents, Harness², Meta-Harness, RRSI, SoL-Pi, AHE, Ouroboros, SIA, Evo-Harness, Harness Updating Is Not Harness Benefit, Skill∞, HMED, JoMoHa, HarnessForge, WHALE, RSI-Env, The RSI Tax, and HarnessAdapt-RL. Each resolves to a primary paper and receives a full review. Acronyms were disambiguated rather than assigned to a similarly named result.

[follow-rsi](https://github.com/adongwanai/follow-rsi) was used to discover source identifiers and related work. Its prose, scores, and editorial judgments were not treated as primary evidence or copied into this repository. Exact-title searches and forward/backward references led to additional evaluation, model-training, and meta-improvement papers.

Expanded query families included `recursive self-improvement November 2026`, `agent harness evolution`, `meta-harness`, `harness benefit`, `model harness co-evolution`, `self-improvement cost`, `same-start improver evaluation`, and exact titles for newly discovered candidates. Sources were restricted at the evidence stage to original arXiv full texts, official proceedings, author project pages, and author-linked repositories.

## Source provenance

The authoritative per-paper ledger is [data/papers.json](../data/papers.json). It records canonical paper URLs, reviewed-version URLs, inspected sections, author/affiliation metadata, first publication dates, venue qualifications, official code relationships, and reproduction status. Where available, code commits identify the inspected snapshot. The [paper index](../papers/paper-index.md) and [bibliography](../references.bib) are derived views.

The review includes primary Methods, Experiments, and Limitations sections rather than abstract-only summaries. Every review records quantitative conditions and distinguishes author reporting from independent verification. Public source pages and full texts were read; benchmark installations, full code execution, and numerical replication were not performed.

## Material identity and version decisions

- **HarnessForge** is the joint harness/policy paper, with an [official EMNLP 2026 record](https://aclanthology.org/2026.emnlp-main.1893/); unrelated software-verification projects with the same name were excluded.
- **HarnessAdapt-RL** is the method in *Training the Whole Agent, Not Just the Model*, not a guessed paper title.
- **Ouroboros** uses the current title including *Frontier Coding Agent*. Its version-specific affiliation ambiguity is preserved in the review.
- **Hyperagents** distinguishes arXiv revision date from the PDF's printed date. **AHE**, **GEPA**, and **Updating versus Benefit** use revised author lists or experiments where applicable.
- **Meta-Harness** has a substantive main repository as well as a separate optimized artifact. The author's COLM 2026 report is explicitly distinguished from independently verified proceedings.
- **SICA** has a verified ICLR 2025 SSI-FM workshop version. A submission comment is not evidence of main-conference acceptance.
- **AHE-Beta** was submitted on November 18 and discovered at the November 19 cutoff; its requirement-driven review loop is distinct from the earlier AHE paper.

## Benchmark-version decisions

SkillsBench's current 1.1 registry and paper v4 differ from its first paper snapshot. Terminal-Bench's current 4.1 guide differs from the historical 2.0 and 2.1 configurations in the reviewed papers; an 89-task historical count must not be relabeled as the current inventory. SWE-bench Full, Lite, and Verified use different instance sets. ALFWorld text and embodied protocols are distinct. WebShop small-catalog runs are not full-catalog results. ToolSandbox similarity is not automatically binary success.

The [benchmark catalog](../experiments/benchmarks.md) records source links, setup requirements, licenses where inspected, and missing compute estimates. Live web pages and repository default branches can change after inspection; immutable experiment pins remain necessary.

## Unresolved evidence and availability

Some individual affiliations remain unspecified or ambiguous in the primary source. Official implementations were not located for several papers, including HMED, RSI-Env, and The RSI Tax. Skill∞'s linked repository is an announcement placeholder. AHE's debugger release is partial. HDA's repository omits full raw trajectories. These limits are recorded at paper level rather than hidden behind a generic code badge.

Some arXiv DOI records explicitly show pending registration. Such identifiers are labeled as arXiv identifiers, not conference publication DOIs; resolver failures are reported separately from primary paper availability. An accessible URL confirms availability, not the correctness of the paper's claims.

## Research interpretation audit

The synthesis preserves the following distinctions: search versus held-out performance; absolute regression versus negative interaction; task score versus improver quality; repeated execution versus repeated full search; invocation versus causal benefit; and inference savings versus whole-loop savings. HMED already uses matched discovery states, SIM already structures optimizer memory, and TRUST already provides assumption-dependent sequential statistical admission. The four proposals acknowledge these overlaps and do not claim original results.

## Repository validation

The historical initialization validation record is [data/repository-validation.json](../data/repository-validation.json); the [current review summary](../README.md#recently-reviewed) links the latest incremental record. Records distinguish file and paper counts, English-script and path checks, local-link checks, review-field checks, and sensitive-content screening. The initialization URL audit is [data/link-audit.json](../data/link-audit.json); failures identify transport or source-access gaps and do not silently disappear from the record. Markdown validation is configured through the pinned npm lockfile and GitHub Actions.

Initialization checked 189 public source links: 186 were reachable and three OpenReview PDF endpoints returned HTTP 403 to the automated checker. Primary metadata and alternative full-text sources were used where available; the access limitation remains in the audit. All 76 initialization files were verified against the initial remote tree by blob hash. At the November 19 inspection, hosted documentation jobs could not start because of an account-level restriction; local Markdown validation passed. The historical validation record links that inspection's hosted attempt without presenting it as a passing check.

The homepage refresh preserved the subsequent literature addition, checked 180 local Markdown, HTML, image, and heading links, and passed Markdown validation across 63 files. Both self-contained SVG illustrations were parsed and visually inspected; the published homepage's images, research-map navigation, and expandable section were checked in GitHub's renderer. These presentation checks do not expand the scientific review scope.

These repository checks validate documentation and provenance. They must never be cited as experimental confirmation of a paper's algorithm.

## Incremental literature review: 2026-12-02

The [dated update](updates/2026-12-02-literature.md) admits [Harness Tax for GUI Agents](../papers/2026/harness-tax-gui.md) at v3. The review compares versioned sources and confirms the benchmark implementation and fixed task definitions in the author-linked repository. A distinct paper uses the same Harness² label. Main benchmark code does not establish exact feedback or fine-tuning reproduction; no runs were attempted. The catalog contains 49 paper reviews and retains the separate December 2 repository experiment.

## Incremental literature review: 2026-12-01

The [dated literature update](updates/2026-12-01-literature.md) admits MASH v1, bringing the count to 48; no earlier paper changed version. The full-text inspection covered the algorithm, shared experiment setup, optimization repetitions, cost accounting, transfer, and Section 6 future work. Appendix 8.1 reports filtering-threshold selection using test scores. The released core and Finance example were inspected at a pinned commit, but the example's exact-match evaluator is not the paper's rubric grader. No independent run was performed. Screening across the five RSI categories was selective; adjacent and deferred papers are listed separately in the dated update.

## Companion audit and synthesis: 2026-12-01

The [dated update](updates/2026-12-01.md) adds an [update-route comparison](parameter-update-routes.md) and an [executed teaching case](../experiments/reports/2026-11-27-llm-weight-editing.md). Three already reviewed primary sources were rechecked for mechanism distinctions; no new paper was admitted by that increment, which preserved the then-current count of 47 and left the catalog, bibliography, paper index, and historical audit records unchanged.

The companion is pinned to commit `8c0f21469f6305fceef3d5d1e63b07a1f033beae`. Its 26 software tests passed locally, and replay reproduced the archived proposals' decisions, final weights, and metrics exactly. No new model call was made. The [companion audit ledger](../data/companion-audit-2026-12-01.json) records the archive hash and validation scope. The experiment is a repository-authored demonstration of an external LLM editing a small classifier; it is not an independent SelfWrite reproduction or evidence that an LLM recursively improved its own weights.

## Incremental review: 2026-11-30

The [dated update](updates/2026-11-30.md) admits MemRSI v1 and Self-Upgrading Embodied Agents v1, bringing the count to 47. For MemRSI, Table 1 trains on each benchmark, while Tables 3 and 6 transfer one source-trained policy. The reused source development gate is not an independent audit. The author project provides affiliation mappings but does not identify a runnable implementation or edited checkpoint. The review distinguishes the search and confirmation pools from the paired ALFWorld validation panel, and inheritance of a single accepted edit from repeated positive updates. No earlier paper changed version.

## Incremental review: 2026-11-29

The [dated update](updates/2026-11-29.md) admits HoMe v1, bringing the count to 45. The v1 PDF supplies individual affiliation mappings. The pinned author-linked ReMe snapshot includes the HoMe plugin, reuse logic and benchmark drivers, but its default BEAM evaluation is full BEAM-100K, not the disjoint BEAM-1M evaluation in the paper. The exact winning candidate and paper-run configuration are not verified. No previously admitted review changed version.

## Incremental review: 2026-11-28

The [dated update](updates/2026-11-28.md) admits TransHarness v1 and EvoLink-Bench v1, bringing the count to 44. TransHarness paired gain intervals include zero; its archived-replay cost excludes collection and target evaluation. EvoLink-Bench provides a pinned runtime but the linked dataset was not verified against the paper manifests, and its historical contrasts are not equal-budget causal estimates. No previously admitted paper changed version.

## Incremental review: 2026-11-27

The [dated update](updates/2026-11-27.md) admits RoboEvo² v1 and the previously queued Language Models Can Rewrite Their Own Weights v2, for 42 reviews. The new ledger records selected primary and artifact sources, coverage limits, and unreviewed leads. No previously admitted revision was changed.

## Incremental review: 2026-11-25

The [dated update](updates/2026-11-25.md) admits four reviews against baseline `75a0be6`, bringing the collection to 40. CoEvoBench v1, AutoMaster v2, SelfWrite v1, and TT-RSI v1 were inspected beyond their abstracts. The report and [update ledger](../data/incremental-review-2026-11-25.json) preserve discovery-only candidates and exact artifact pins. No prior metadata was silently upgraded to a newer paper revision.

Material qualifications include AutoMaster's benchmark-feedback selection and partial release; CoEvoBench's audit sanction, weighted metric, and incomplete implementation acceptance; SelfWrite's four accepted changes across five generations; and TT-RSI's transductive setup and output-token budget. Missing affiliations, code, and independent runs remain explicitly qualified. Initialization audit files remain historical snapshots.

## Incremental review: 2026-11-19, Resolution Hypothesis

Baseline: commit `9fa2597` (November 19, 15:33 Asia/Shanghai). The baseline manifest contains 35 reviewed papers, including SIM; this update adds exactly one distinct paper, bringing the catalog to 36. All prior metadata, bibliography entries, review paths, and the 15-field template were consulted before admission.

The bounded discovery pass considered recent harness, model, meta-improvement, and co-evolution queries; existing AHE-Beta and SIM were excluded as duplicates. BaseRSI (`2611.24578`) appeared as a model/harness-internalization lead but was not fully reviewed or added. The selected addition, [The Resolution Hypothesis](../papers/2026/resolution-hypothesis.md), contributes directly to evaluation reliability, generalization boundaries, improver-versus-product measurement, cost, and negative results. This pass is not an exhaustive update of every taxonomy branch.

Primary evidence: the [arXiv record](https://arxiv.org/abs/2611.23068), [v1 full text](https://arxiv.org/html/2611.23068v1), PDF title-page affiliation mapping, and [author project](https://lineshogan.github.io/resolution-hypothesis/). The record lists only v1, submitted November 17 at 16:57:03 UTC. Exact-title OpenReview results did not establish acceptance; unrelated papers using the same phrase were excluded. No paper-specific official implementation was verified. The project page failed in the search renderer but was readable by direct HTTP retrieval; the paper promises artifacts after acceptance. Third-party code-release badges were not accepted as evidence.

The review preserves candidate-pool versus full-method differences, source-overlapping versus disjoint tasks, posterior uncertainty versus seed variability, differing Mini-SWE-agent starting versions, and non-uniform method budgets. Higher-repetition validation is acknowledged as positive counterevidence, without promoting its numerical result where the local configuration description is incomplete. Existing trend conclusions remain unchanged: this adds evidence, not a demonstrated new algorithm or independent reproduction.

The initialization records in `data/repository-validation.json` and `data/link-audit.json` remain historical snapshots and were not relabeled as current full audits. Increment-specific checks and new source reachability are recorded in [incremental-review-2026-11-19.json](../data/incremental-review-2026-11-19.json). No experiment, commit, or publication was performed as part of this review.

## Incremental literature review: 2026-12-03

The [dated update](updates/2026-12-03-literature.md) admits [FrontierSD v2](../papers/2026/frontiersd.md) and [SC2SE v1](../papers/2026/sc2se.md). It records a comparator correction between FrontierSD versions and distinguishes SC2SE’s same-pool headline from its fixed-library transfer and retrospective capped-budget comparisons. Versioned PDFs and author repositories were inspected; neither experiment was independently executed. The catalog now contains 51 reviews.

## Incremental literature review: 2026-12-04

The [dated update](updates/2026-12-04-literature.md) adds two arXiv v1 reviews, bringing the reviewed count to 53. [SpatialDarwin](../papers/2026/spatialdarwin.md) uses source-grouped held-out questions and separate cross-benchmark and cross-policy tests of a frozen artifact. [Waiting for Gödel](../papers/2026/waiting-for-godel.md) compares evolved and initial editors on matched targets, but the targets come from the same archive and aggregate validation affects selection. Versioned full texts, arXiv histories, DOI resolution and the SpatialDarwin author page were inspected; no standalone runnable implementation or independent execution was verified.

## Incremental literature review: 2026-12-05

The [dated update](updates/2026-12-05-literature.md) adds one arXiv v1 review, bringing the reviewed count to 54. The [matched-budget study](../papers/2026/self-modification-matched-budgets.md) uses a stateful fixed driver and sealed endpoint instances. Its wide-envelope comparison matches limits, not realized spend. The author-deposited archive and checksum were verified, and exported paired statistics were recomputed without model calls. This does not increase the independent-reproduction count.

## Incremental literature review: 2026-12-06

The [dated update](updates/2026-12-06-literature.md) adds [Seg-RSI v1](../papers/2026/seg-rsi.md), bringing the catalog to 55. The review checked fixed-prompt screening against full-agent selection, the Train/Dev/Test division, and the reported staged control. A standalone runnable implementation, realized matched search cost, and independent execution were not verified.

## Incremental literature review: 2026-12-07

The [dated update](updates/2026-12-07-literature.md) admits [MinRSI v1](../papers/2026/minrsi.md), bringing the catalog to 56. Four endpoint means and sample deviations were recomputed from the author ledger. No independent training or inference was performed. The earlier venue-version history of a separate co-evolution lead remains unresolved.

## Incremental literature review: 2026-12-08

The [dated update](updates/2026-12-08-literature.md) admits [HER-Bench v1](../papers/2026/her-bench.md), bringing the catalog to 57. The review distinguishes source-paper transfer from builder improvement, separates the longer-run plateaus from the development-only CLI comparison, and records the absent public artifact verification. No independent benchmark run was performed.

## Incremental literature review: 2026-12-09

The [dated update](updates/2026-12-09-literature.md) admits [EmbRSI-Bench v1](../papers/2026/embrsi-bench.md), bringing the catalog to 58. The review separates fixed-plan repair, retained executor state, and acquisition of a distinct improver. Public code and a venue record were not verified; no independent run was performed.

## Incremental literature review: 2026-12-10

The [dated update](updates/2026-12-10-literature.md) adds [RVD v1](../papers/2026/retrospective-verifier-distillation.md), bringing the catalog to 59. The review separates same-pool verifier gains, one-shot controls, and unequal-cost adaptation routes. Author code, task manifests, a venue record, and independent reproduction were not verified.

## Incremental literature review: 2026-12-11

The [dated update](updates/2026-12-11-literature.md) admits [ASSAY v1](../papers/2026/assay.md), bringing the catalog to 60. It distinguishes activation-conditional estimates from final task performance, shared rollout caps from realized costs, and fixed-proposer harness improvement from improver acquisition. No author implementation, exact task manifest, peer-reviewed venue record, or independent run was verified.

## Incremental literature review: 2026-12-12

The [dated update](updates/2026-12-12-literature.md) admits [Mini-Frontier-Lab v1](../papers/2026/mini-frontier-lab.md), bringing the catalog to 61. The author launch preceded arXiv submission, and the versioned PDF provides substantive sections absent from the HTML conversion. The official repository contains benchmark code; the complete historical run artifacts were not verified, and the meta-task lacks a matched no-framework control. The audit also verifies the official [ASSAY](../papers/2026/assay.md) repository association without claiming an implementation release.

## Incremental literature review: 2026-12-13

The [dated update](updates/2026-12-13-literature.md) admits [ErrorBook-RSI v1](../papers/2026/errorbook-rsi.md), bringing the catalog to 62. The first verified arXiv submission is December 10 at 12:46:28 UTC, listed December 11. The exact-title venue search did not establish peer review. The paper-linked project at `d90efd26bbaa27fe97d58e01ce9d7a8afa548edd` contains experiment code but not the original datasets, generated agents, raw logs, or results. Evidence inspection covers the parent-repeat Loss definition, held-out patch replay, task-level paired tests, the locked-cap meta pilot, and the disclosed regeneration of malformed repairs. No independent experiment was run.

## Incremental literature review: 2026-12-14

The [dated update](updates/2026-12-14-literature.md) admits [OPSD Automatisation v1](../papers/2026/opsd-automatisation.md), bringing the catalog to 63. The source inspection includes the frozen-teacher recipe, context-source and length controls, shared completion support, and hard-task transfer. No dedicated implementation, independent run, or peer-reviewed venue was verified. December 14 arXiv listings were screened for follow-up leads without admitting incomplete reviews.

## Incremental literature review: 2026-12-15

The [dated update](updates/2026-12-15-literature.md) admits [RSI-Drift v1](../papers/2026/rsi-drift.md), bringing the count to 64. The audit separates within-strategy state matching from between-strategy outcome comparisons, checks the shared 60-task panel and the false-completion denominator, and records the paper-linked repository as unverified for public implementation. ACM front matter with placeholder identifiers does not verify publication. No scientific run was performed.

## Incremental literature review: 2026-12-16

The [dated update](updates/2026-12-16-literature.md) admits [RSI-Audit v1](../papers/2026/rsi-audit.md), raising the count to 65. The audit distinguishes exact-match scores on the fixed 40-environment suite from training outcomes, checks unequal per-model trial counts and list-price estimates, and pins the author repository after static verifier inspection. The evaluation-only package was not executed or copied. No official publication venue or individual affiliation mapping was verified.

## Incremental literature review: 2026-12-17

The [dated update](updates/2026-12-17-literature.md) admits [Agent Token Efficiency v1](../papers/2026/rsi-agent-token-efficiency.md), bringing the count to 66. The audit verifies the title-page affiliation mapping, distinguishes submission history from the date on the PDF, checks held-out point estimates and conditional bootstrap intervals, and separates execution tokens from projected search amortization. The author release was inspected at `785c1965b955c815619032fc0769a7d58f114504`; no live calls or benchmark reruns were made.

## Incremental literature review: 2026-12-18

The [dated update](updates/2026-12-18-literature.md) admits [RoVeRSI v1](../papers/2026/roversi.md), bringing the count to 67. The audit separates later noisy verification from the clean test panels, checks the ablations and budget differences, and records the scope and limitations of the pinned public Banking L1 release. No scientific experiment was rerun.

## Incremental literature review: 2026-12-19

The [dated update](updates/2026-12-19-literature.md) admits [EvoServe v1](../papers/2026/evoserve.md), bringing the count to 68. The review distinguishes offered load from completed throughput, records the separate H20 latency load, and distinguishes human-guided deployment search and auxiliary draft-head training from improvement of the optimizing agent. No dedicated public implementation, peer-reviewed venue, or independent run was verified.

## Incremental literature review: 2026-12-20

The [dated update](updates/2026-12-20-literature.md) admits [EvoSynth v1](../papers/2026/evosynth.md), raising the count to 69. The audit checks the PDF affiliation mapping, fixed external improver, base-checkpoint restarts, same-count first-increment ablations, transfer protocol, and the scope of the pinned author release. No scientific experiment was rerun.

## Incremental literature review: 2026-12-21

The [dated update](updates/2026-12-21-literature.md) admits [Cirrus-Search v1](../papers/2026/cirrus-search.md), raising the count to 70. It distinguishes policy feedback from external task generation, verifies sequential checkpoint continuation and unequal round configurations, and identifies teacher-prompt access to the internal panel. The project repository is not evidence of an implemented release. No independent execution was performed.
