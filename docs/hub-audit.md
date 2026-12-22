# Research infrastructure audit

**Baseline** [5090e8b](https://github.com/yue-zeng-yue/rsi-research-hub/tree/5090e8b5cc8660088804a481158c3337a02c7d0f), inspected on 2026-12-22. This audit covers the repository structure, catalog, review fields, bibliography, incremental records, research protocols, experiment code, templates, assets and validation workflow. It does not repeat the primary-source review of every historical claim.

## What to preserve and what to change

| Reader decision | Existing evidence | Gap at the baseline | Priority |
| --- | --- | --- | --- |
| What counts as recursion? | [Five research areas](../README.md#research-map), a [definition](rsi-fundamentals.md) and an explicit same-start test | The test is easy to miss on a first visit. Lead with the retained state and the required comparison. | 1 |
| Can I implement this update? | [Parameter updates](parameter-update-routes.md) and an [infrastructure survey](../resources/frameworks.md) | A framework name leaves the sampling policy, teacher, token support and merge status unresolved. Trace named paths through pinned code. | 1 |
| Can I trust the evidence? | All 70 catalog entries have 15 review sections. The index, BibTeX and dated ledgers are valuable independent checks. | The home page linked two different latest ledgers. The bibliography header described the initial review. Only 34 records had a dedicated code-status field. Preserve citation keys and distinguish placeholders from inspected implementations. | 1–2 |
| Which experiment could change my mind? | [Four hypotheses](../research/research-gaps.md), [study designs](../experiments/experiment-ideas.md), and [paired classifier edits](../experiments/reports/2026-12-02-weight-edit-ablation.md) | The replay script checks a companion archive and compares edits on common inputs. It cannot estimate language-model training gains. Add a bounded study with explicit stopping rules before scaling. | 1–3 |
| How can I correct a claim? | Three issue forms, a pull request template, a [review standard](../CONTRIBUTING.md) and a [citation file](../CITATION.cff) | A contributor needs a specific way to challenge a source revision or an implementation classification. Extend the existing forms. | 1 |

The baseline [workflow](../.github/workflows/documentation.yml) invoked Markdown lint. The [December 21 check](https://github.com/yue-zeng-yue/rsi-research-hub/actions/runs/50783666800) did not start because of an account billing lock. A local check can establish internal consistency even when hosted execution is unavailable. Neither check demonstrates scientific reproduction.

## Practices worth adopting

These design choices make other research projects useful to contributors. They are qualitative observations, without a causal claim about popularity.

- [EleutherAI's evaluation harness](https://github.com/EleutherAI/lm-evaluation-harness#documentation) exposes task configurations and validation. A reviewer can discuss the same task definition. Here the analogous unit is one inspectable algorithm path, including the conditions that activate it.
- [Open-R1](https://github.com/huggingface/open-r1#training) pairs training code with model-specific recipes. This helps distinguish the capabilities of a trainer from the settings of a study. Record overrides when a default changes the scientific comparison.
- [HELM](https://github.com/stanford-crfm/helm#leaderboards) connects distinct evaluation suites to papers and reproduction instructions. Preserve separate questions for solver utility, transfer, improvement capability and cost. A single score would obscure the trade-offs.

## Maintenance sequence

These work packages support the existing [scientific roadmap](../ROADMAP.md). They do not advance its reproduction milestones.

1. **Training evidence.** A visitor should be able to move from a method to a versioned source, see which implementation is available, identify a missing control and propose a correction. Require deterministic regeneration and offline checks.
2. **Catalog and comparison.** Generate the paper index, counts, recent entries and bibliography from [papers.json](../data/papers.json). Preserve curated boundaries and citation keys. Add controlled, multi-valued method, model and benchmark identifiers with per-field provenance. Keep unknowns searchable. Compare records under common splits, metrics and budgets before presenting results side by side.
3. **Independent tests.** Start with low-cost mechanism checks, then pursue the existing harness-benefit design. Publish failures and full costs. Require sealed evaluation and an independent run before changing reproduction labels.

### Should paper auditing become a standalone skill?

A read-only assistant could locate a claim across a note, a source revision and a code snapshot. Deterministic lookups already work without an agent. First compare direct search against an instruction-only prototype on a blinded set of corrections. Include a revised table ([FrontierSD](../papers/2026/frontiersd.md)), a placeholder ([ASSAY](../papers/2026/assay.md)), a denominator change ([OPSD](../papers/2026/opsd-automatisation.md)) and a training versus evaluation seed distinction. Require an exact locator or a justified abstention. Score correct decisions, false confirmations and time per case against two human adjudicators. Reject a prototype that invents evidence, upgrades a reproduction label or writes to the workspace. Utility remains untested. No service integration is needed for this evaluation.

### Rights and attribution

The baseline contains no repository license. [GitHub's licensing guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) explains the limits of public visibility. The citation file describes attribution. It grants no license. The two local illustrations, prose, code and metadata need a contributor and provenance review before any grant. A possible owner decision is CC BY 4.0 for original prose and figures and Apache-2.0 for original code, with an explicit exclusion list for third-party material. No such grant is made here.

Keep paper text, tables, weights, task assets and external source code under their respective terms. Link to the inspected version, paraphrase the claim and cite its locator. Audit permissions separately before redistributing any material, including companion artifacts. The [DeepSeekMath review](../papers/foundations/deepseekmath-grpo.md) illustrates why code and checkpoint terms must be checked separately.
