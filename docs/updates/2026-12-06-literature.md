# Literature Update: 2026-12-06

**Search date:** 2026-12-06, Asia/Shanghai. **Remote baseline:** `f80d620c7d92fa1951473d22c91d943058c90f76`. One new review brings the catalog to **55**. No previously admitted version changed.

## Admitted evidence

[Seg-RSI v1](../../papers/2026/seg-rsi.md) alternates executable harness edits with supervised SAM2 mask-decoder updates under a frozen deepseek-flash executor and editor. ReasonSeg Train supplies trajectories and mask supervision; ReasonSeg Dev selects candidates; the retained pair is evaluated on ReasonSeg Test and three additional reasoning segmentation datasets without further adaptation. Relative to the initial harness and original SAM2, final average gIoU and cIoU increase by 2.19 and 4.77 percentage points across the four benchmarks (Table 1a).

The staged baseline keeps one prompt pool fixed, whereas recursive selection refreshes prompts after running the new pair. The reported training budgets are matched, but the full search and evaluation cost, variation across independent runs, and a better improver are not established. Four of ten nominated tool checkpoints passed the development gate (Table 3). The study supports an explicit distinction between tool quality on fixed prompts, end-to-end utility, and partner compatibility.

## Discovery-only and search limits

The selective pass checked recent arXiv listings and topical queries for foundations and evaluation, harness, model, meta-improvement, and co-evolution. It also checked the selected paper's version history and searched for matching venue and author artifact records. No independent experiment was run.

- [NoteTaker](https://arxiv.org/abs/2612.06319) is a learned memory-updater lead; later-task credit and per-benchmark training do not establish editor succession.
- [Coding-agent HarnessTax](https://arxiv.org/abs/2612.05657) is a fixed-model harness cost comparator distinct from the GUI study.
- [Weight-space edit configuration audit](https://arxiv.org/abs/2612.05890) is an external follow-up on the released Qwen3.5-0.8B edit; it is not a replication of the 27B study.
- [Zero-Data On-Policy Self-Evolution](https://arxiv.org/abs/2612.00577) remains pending a full feedback and comparator audit.

The [incremental ledger](../../data/incremental-review-2026-12-06.json) records the run scope. These leads are not included in the reviewed-paper count.
