# Experiments and Reproducibility

No large training, benchmark, or API-agent experiment was run during initialization. The benchmark studies below remain planned. A separately executed teaching experiment is now linked with its precise scope and artifact provenance.

Start with the [benchmark catalog](benchmarks.md), adopt the [evaluation protocol](evaluation-protocol.md), and select an [experiment idea](experiment-ideas.md). The four research proposals specify algorithms and nearest baselines. Before launching, pin concrete model checkpoints, dataset revisions, a dependency lockfile, hardware, and a resource budget. No generic launch command is supplied because those choices materially change what an experiment measures.

## Executed teaching case

The [LLM-authored weight-editing case](reports/2026-11-27-llm-weight-editing.md) links a separately published experiment in which a real external LLM supplied numerical edits to a tiny linear classifier. It includes accepted and rejected proposals, screen/gate/test boundaries, token-accounting limits, and a pinned replay command. Its final test accuracy changed from 175/256 to 237/256.

The December 1 audit passed 26 software tests and exactly replayed the archived computation without new model calls. This is an executed teaching example, not an independent SelfWrite reproduction, an LLM target, or completion of the benchmark stages below. See the [audit ledger](../data/companion-audit-2026-12-01.json).

A December 2 follow-up isolates each accepted representation and readout edit on the original test panel and ten fresh panels. [Results and reproduction instructions](reports/2026-12-02-weight-edit-ablation.md).

## Planned sequence

| Stage | Work | Exit evidence |
| --- | --- | --- |
| Environment validation | Install one pinned benchmark, check task manifests, run evaluator/oracle validation | Environment and verifier logs; no agent performance claim |
| Fixed-system baseline | Execute a fixed model/harness with repeated trials | Per-task scores, cost ledger, variance estimate |
| Direct controlled comparison | Run update versus no-update or four-cell component swaps | Matched feedback/budget and paired effects |
| Full-loop comparison | Compare search procedures with independent search seeds | Search cost and final sealed outcome distribution |
| Transfer study | Hold out task families and executor models | Clean-start, no-adaptation and adaptation results separated |

Use [experiment-report.md](../templates/experiment-report.md) for each run. Preserve model, harness, improver, and evaluator identities separately. A result table with no raw denominators, versions, or failed runs is not ready for inclusion in a research claim.

## Artifact policy

Future reports belong in `experiments/reports/` only when a real run exists. Large raw traces, checkpoints, and environments belong in an approved artifact store, with access-controlled references where necessary. Empty result directories and invented sample measurements are intentionally absent.
