# Contributing to RSI Research Hub

Contributions should improve the accuracy, explanatory depth, or reproducibility of the research record. All filenames, prose, comments, templates, and commit messages must be written in professional academic English. Preserve author names and official titles accurately.

## Paper admission

Use a primary paper, official proceedings record, or author-linked project to resolve identity. Search results, aggregators, and curated lists are discovery tools. An acronym match is insufficient. Check first publication date separately from revisions and recommendation dates. Do not infer conference acceptance from an arXiv identifier, a nearby bibliography entry, or a third-party list.

Read methods, experimental setup, results, and limitations. Use the [paper template](templates/paper-review.md) with all 15 fields. Cite a section, page, figure, or table for material claims. Record the exact paper revision in [data/papers.json](data/papers.json). Use `Not verified` with the missing evidence and reason; do not leave an unexplained empty field.

For a numerical comparison, identify the benchmark version, task subset, executor and proposer, comparator, metric, budget/feedback conditions, and repetition count when available. Distinguish percentage points from relative percentages. Do not present a selected peak as a final checkpoint or a single task as a benchmark aggregate. Report uncertainty and known split overlap.

## Evidence labels

- **Primary-reviewed:** source identity and substantive sections were inspected; results remain author-reported.
- **Code available:** the paper or author project links a repository whose relevant code was inspected. A placeholder is not an implementation.
- **Independently reproduced:** an actual run with versioned configurations, raw outcomes, and analysis exists in this repository or an explicitly cited independent artifact.
- **Research hypothesis:** a proposed mechanism or prediction has not been validated.
- **Discovery-only:** a lead has not completed full-text review and is excluded from the reviewed-paper count.

Repository initialization contains no independently reproduced scientific result. Documentation CI is not a benchmark reproduction.

## Updating the catalog

Add the review under the first-publication year, or `papers/foundations/` for pre-2025 work. Add a unique stable ID to `data/papers.json`, including title, authors, affiliations, first date, venue status, paper URL, reviewed-version URL, official code or null, note path, inspected sections, review date, and reproduction status. Preserve source-specific metadata such as repository commits or venue-verification caveats.

1. Assign a unique `citation_key` that will remain stable across revisions. Keep authors in source order. Record DOI registration caveats and the exact `reviewed_version_url`. Explain any revision change and its effect on the study design or conclusions.
2. Use the [controlled vocabulary](scripts/facets.mjs) for `facets.areas`, `methods`, `code` and `evidence`. Apply the [evidence definitions](papers/README.md#filters-and-evidence). Include both RL and GRPO for a GRPO update. For Self-OPD, include OPD and self-distillation. Classify the studied method from the paper and review. A baseline mentioned in passing is insufficient.
3. Reuse precise model and benchmark names, including versions or years. Each label must occur in the title or sections 8–12 of the review. Check its role in context. Leave `models` or `benchmarks` as an empty array when there is no verified label. Document code status in section 6 and reproducibility in section 14. Independent reproduction requires a linked `replication_url` and matching status fields.
4. For a new literature inspection, add the dated update and incremental ledger. Update affected synthesis documents. Run `npm run generate` and inspect the changes to the [index](papers/paper-index.md), [library](papers/library.html), [bibliography](references.bib) and homepage. These views are generated. Edit their source records and review sections. Check a filter, open the corresponding review and compare the exported citation against the source.

## Training implementation evidence

1. Identify the exact claim in the [support matrix](resources/training-support.md). Check the primary paper method and the upstream source at a full commit. Follow the call from input construction through scoring or reduction. Record the flags that change the interpretation.
2. Edit [training.json](data/training.json). Use a catalog ID and its inspected revision where available. A versioned method reference outside the catalog requires a locator and does not count as a full paper review. Give each new source snapshot a separate key. Updating a shared snapshot requires rechecking every dependent row.
3. Record the repository, commit and UTC inspection date. Use the upstream repository for native paths, a distinct repository for third-party code, and the head commit, number and observed state for unmerged proposals. Check the merge field as well as open or closed state. A merged change requires a new upstream inspection. Describe the missing evidence for any unverified route.
4. Link concrete file and line ranges, include limitations and run `npm run generate`. Inspect the rendered changes and run `npm run lint`. These offline checks cannot confirm a live PR state or execution. For a correction alone, use the [existing evidence form](.github/ISSUE_TEMPLATE/evidence-correction.yml).

## Homepage and visual maintenance

Keep the homepage concise and preserve its navigation, research map, evidence labels and generated block markers. The generator derives the counts, latest review links and four most recent publications from the catalog, homepage tables and ledger. Edit the [library source](scripts/library/page.html) for interface changes. A revised paper retains its original publication date. Advance the review cutoff only after completing the corresponding source review. Discovery-only leads do not belong in the recent-reviewed table.

The banners in `assets/` are self-contained SVGs with a dark navy, cyan, blue, and violet palette. Keep changing paper counts and dates in selectable Markdown rather than in illustrations. Preserve image descriptions and text equivalents for diagrams. Use GitHub-supported Markdown and HTML; avoid external font, script, and image-service dependencies. Check image paths, heading anchors, collapsed sections, and the rendered homepage when changing layout.

## Research and experiment contributions

Research ideas require a nearest-work comparison and a falsifiable distinction. Avoid claiming originality before literature review and controlled results. Follow the [evaluation protocol](experiments/evaluation-protocol.md), use the [experiment report](templates/experiment-report.md), and distinguish planned, smoke-tested, executed, analyzed, and independently reproduced stages.

Keep evaluators and audit tasks outside the improver's editable surface. Log rejected candidates and resource costs. Publish null and negative results with the same artifact standard as positive ones. Do not replace a failed run silently or tune on the final audit.

## Validation before a pull request

Run:

```bash
npm ci --ignore-scripts
npm run generate
npm run lint
git diff --check
git status --short
```

Stage new files before linting so the local-link check can resolve them. Inspect relative links and heading anchors, compare metadata with primary sources, audit all reported numbers, and review staged filenames and content. Do not commit credentials, private datasets, API responses containing secrets, model weights, raw paper downloads, or machine-specific paths. Prefer a source link and artifact hash when redistribution is not established.

Use focused English commits, such as `docs: review a new harness-evolution paper` or `docs: correct evaluation split interpretation`. The issue templates support paper submissions, evidence corrections, and experiment proposals. Include a source locator and explain the effect of every substantive correction.

## Interpretation standards

GitHub stars do not establish algorithmic quality. A single benchmark does not establish general RSI. A non-significant difference does not prove equivalence. A better final agent does not prove a better improver. A theoretical guarantee applies only under its stated assumptions. A source's claim of code release must be checked against the actual release state.
