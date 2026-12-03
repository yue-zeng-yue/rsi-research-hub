# SC2SE: A Frozen-Weight Skill Library Learned from Corrections

**Review:** 2026-12-03. Primary full text and author code inspected; results are author-reported.

## Full Paper Title

From Self-Correction to Self-Evolution: Agentic Test-Time Learning for Mathematical Reasoning.

## Authors and Affiliations

Rui Zou (1), Yutao Zhu (1), Mengqi Wei (2), and Ji-Rong Wen (1, corresponding). The PDF lists (1) Gaoling School of Artificial Intelligence, Renmin University of China, and (2) National Engineering Research Center of Educational Big Data, Central China Normal University.

## Publication Date

First public date: 2026-12-02. The author-linked Zenodo record has a creation timestamp of 03:05:28 UTC on that date; the arXiv v1 submission followed at 03:27:36 UTC. This review uses arXiv v1.

## Venue or Preprint Status

arXiv and Zenodo preprint. Peer-reviewed venue or acceptance: Not verified; the reproducibility statement conditions release of supporting experimental records on acceptance, but does not establish acceptance.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.03069) · [Reviewed v1](https://arxiv.org/html/2612.03069v1) · [Author-linked Zenodo DOI](https://doi.org/10.5281/zenodo.24736226). The arXiv record also lists `10.48550/arXiv.2612.03069` as pending registration at inspection.

## Official GitHub Repository

The paper links [TicusFFF/SC2SE](https://github.com/TicusFFF/SC2SE/tree/ee13c955d62d6f3a5b934b5df2e237f9b344ffe7), inspected at commit `ee13c955d62d6f3a5b934b5df2e237f9b344ffe7`. It contains staged source, dataset preparation, unified evaluation, and a two-problem demo. Exact published experimental records are Not verified; the paper says they will be released following acceptance.

## Research Problem

A correction can repair one response without changing how the solver approaches later problems. The study asks whether frozen models can turn stepwise verification traces into a durable skill library that improves initial answers, separately from the benefit of further correction.

## Methodology and Algorithm

Sections 3.1–3.3 distinguish four prompt roles using the same base model: solver, stepwise corrector, skill evolution agent, and role calibration agent. A corrector identifies an early failed step with natural-language or programmatic checks and revises the solution. The evolution agent distills trajectory evidence into candidate skills and proposes changes to the library. Calibration checks candidates and merged guidance for use by the solver, rather than copying a retrospective critique into a solving instruction. An updated library conditions new initial answers, whose correction traces supply subsequent updates. The base weights are frozen throughout; the library is the persistent state. Section 4 and Appendix C distinguish fixed-library initial and corrected evaluation.

## Key Contributions

The paper supplies an iterative skill acquisition procedure that separates applying a learned library from repairing its output. Later-year fixed-library evaluation is stronger evidence for reuse than the main same-pool outcome. It does not establish that a later skill updater makes better updates under the same initial state and budget.

## Experimental Setup

The main experiment covers DeepSeek-V4.1-Flash, DeepSeek-V4-Pro, Qwen3.6-35B-A3B, and GPT-5.6-Luna. There are 170 problems across five datasets: 30 each in AIME 2024, AIME 2025, BRUMO 2025 and HMMT February 2025, plus 50 AMO-Bench problems. Four library-update rounds start from empty. Appendix C specifies non-thinking mode, temperature 0 for solving and correction, seed 42 for skill updates and trajectory shuffling, and a correction round parameter of three. Reference answers score outputs; they are not supplied as SC2SE learning feedback. The main protocol reuses the problem pool for adaptation and final evaluation.

## Benchmarks and Baselines

Section 4 compares natural-language correction (including Self-Refine), programmatic verification (ProgCo and ProgCo-Py), sampling with voting, and experience accumulation (Dynamic Cheatsheet and ACE). ACE receives ground-truth feedback, unlike SC2SE. The headline compares each method under its own computational budget. Appendix B.2 tests leave-one-dataset-out and later-year transfer; Appendix E.4 provides a separate retrospective resource-cap analysis, not an equal-token prospective transfer evaluation.

## Quantitative Results

- **Table 1, same-pool:** Mean accuracy is 64.6% for SC2SE after correction versus 50.3% for Self-Refine, the best baseline mean. This is the equal average of four model accuracies, each weighted by dataset problem counts. The compared procedures start from a shared initial-answer setup but differ in realized cost; SC2SE includes four skill-learning rounds.
- **Table 8, later-year transfer:** A pooled source library is frozen before AIME 2026 and HMMT February 2026 evaluation. With the same correction procedure, accuracy rises from 80.95% to 84.13% for the updated DeepSeek Flash endpoint and from 50.79% to 57.14% for GPT Luna versus an empty library. Initial-answer accuracy rises from 63.49% to 69.84% and 23.81% to 30.16%, respectively. This is held-out problem transfer within competition mathematics, not an across-domain result or a matched-total-token claim.
- **Appendix E.4, Table 19:** At a retrospective cap of 16 model calls per problem on the five-dataset pool with DeepSeek Flash and its updated endpoint for subsequent calls, SC2SE attains 55.3% versus Self-Refine's 65.9%. At 32 calls, SC2SE attains 71.8% versus 65.9%. Scoring calls are counted separately and the replay uses the last complete answer; this analysis does not imply equal input/output tokens, wall time, or held-out transfer at either cap.

## Limitations

The main headline is transductive: the same questions can contribute both learning traces and scores. The later-year test controls the correction procedure but does not isolate equal token cost or guarantee source-family independence or no model-pretraining exposure. The updated Flash endpoint cannot recover the exact main-run API snapshot. Section 5 frames program reasoning, scientific reasoning, and broader tasks as future work. Appendix E shows that the rank ordering depends on budget. The protocol does not identify improvements to the update procedure itself.

## Reproducibility

Inspected the public demo instructions, runner, and evaluation entry points. The demo requires a model API and its programmatic verification can execute generated Python, so documentation inspection does not establish runtime safety or full reproduction. Exact API snapshots, raw calls, final libraries and paper-run scoring records are Not verified. No API calls, generated code, or benchmarks were executed.

## Open Research Questions

Does a fixed learned library beat both a no-library corrector and an equal-length mismatched library on disjoint math families at the same prospective token and tool budget? Track first answers, preserved correct answers, and final repairs separately. A same-start comparison of earlier and later library updaters would require a separate audit, not a higher final solver score.
