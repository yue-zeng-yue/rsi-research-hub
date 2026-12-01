# RSI Literature Review: December 1, 2026

**Search date:** 2026-12-01, Asia/Shanghai. **Baseline:** `14b2bad2bd4433f1924a16aaa2e98a4719edad04`. The same-day [companion audit and synthesis](2026-12-01.md) remains a separate, non-admission update. This literature increment adds one paper and brings the catalog to **48 primary-full-text-reviewed papers**. No existing paper was revised.

## Admitted evidence

[Multi-Agent Harness Optimization Across Node, Edge, and Graph](../../papers/2026/mash.md) (MASH, arXiv v1) tests a fixed external optimizer that turns trace-supported diagnoses into executable changes to agent, handoff, and orchestration hooks. On centralized WorkBench with frozen Gemini 2.5 Flash-Lite, it reports 48.22% expected-state success versus 43.56% for adapted Meta-Harness (Table 1; three independent optimizations, each with three frozen test repetitions; common task-attempt cap, not verified equal tokens). The paper reports selecting filtering thresholds using test scores, even though each harness was frozen before its test runs.

The release includes the optimization core but does not establish a replay of the reported benchmarks. Its Finance example requires a supplied integration and uses exact match rather than the paper's rubric judge. The author-reported gains concern the final harness, not a more capable improver.

## Research implication

Multi-agent studies should distinguish failure attribution from edit selection: hold topology and hook access fixed when comparing diagnoses, then reserve a task-family audit that threshold selection never sees. Track actual launches and optimizer calls separately from evaluations that were scheduled but never started. The evidence does not establish an equal-cost advantage across all workflows.

## Discovery-only and excluded leads

- [What Improves, Who Drives It](https://arxiv.org/abs/2611.37168): foundations and improver taxonomy; full evidence-mapping and venue checks deferred.
- [Harness Tax for GUI Agents](https://arxiv.org/abs/2611.36377) and [Harness-Zero](https://arxiv.org/abs/2609.24974): compatibility and revision-audit leads retained for further review, not counted.
- [No Reset](https://arxiv.org/abs/2611.41417): adjacent persistent-agent evaluation; not evidence of recursive improvement of an improver, and not admitted in this increment.

Queries covered foundational and meta-level RSI, harness evolution, direct weight revision, and policy–harness co-evolution, focusing on November 27 to December 1 and selected backlog. Discovery used arXiv listings and date-qualified searches, OpenReview and proceedings queries, and author-linked repositories. The admission rests on versioned primary text and inspected code; this is selective screening, not exhaustive retrieval. No independent benchmark or paid experiment was run. See the [incremental ledger](../../data/incremental-review-2026-12-01.json) and [source audit](../source-audit.md).
