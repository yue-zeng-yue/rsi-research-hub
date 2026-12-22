# Paper Index

**70 primary-full-text-reviewed papers** · Latest literature inspection **2026-12-21** · Independent scientific reproductions **0**.

The index uses the first public date. Each title opens a review with the study design, numerical conditions and limitations. The source column links to the exact version inspected. Coverage is selective.

[Search and compare](README.md#search-and-compare) · [Offline library](library.html) · [Catalog](../data/papers.json) · [BibTeX](../references.bib) · [Source audit](../docs/source-audit.md)

<details>
<summary><strong>Collection statistics</strong></summary>

Each paper counts once per label. Research areas and methods overlap. A zero means no admitted record has that label in this collection.

| Dimension | Label | Papers |
| --- | --- | ---: |
| Research area | RSI Fundamentals | 14 |
| Research area | Harness RSI | 40 |
| Research area | Model RSI | 15 |
| Research area | Meta-RSI | 15 |
| Research area | Model–Harness Co-Evolution | 12 |
| Method | Self-distillation | 3 |
| Method | OPD | 3 |
| Method | Self-OPD | 3 |
| Method | Self-generated data | 4 |
| Method | Self-rewarding | 0 |
| Method | Preference learning | 1 |
| Method | SFT | 13 |
| Method | RL | 9 |
| Method | GRPO | 7 |
| Method | Adaptive curriculum | 3 |
| Method | Direct weight editing | 3 |
| Method | Harness optimization | 43 |
| Method | Meta-optimization | 12 |
| Method | Co-evolution | 12 |
| Method | Evaluation | 22 |
| Method | Theory | 3 |
| Code status | Inspected | 20 |
| Code status | Partial | 10 |
| Code status | Placeholder | 3 |
| Code status | Linked | 12 |
| Code status | Not verified | 25 |
| Evidence | Author-reported | 69 |
| Evidence | Formal argument | 1 |
| Evidence | Independently reproduced | 0 |
| Evidence | Research hypothesis | 0 |
| Evidence | Not verified | 0 |
| First public year | 2026 | 63 |
| First public year | 2025 | 3 |
| First public year | 2024 | 1 |
| First public year | 2023 | 1 |
| First public year | 2022 | 1 |
| First public year | 2003 | 1 |

</details>

**Jump to** · [2026](#2026) · [2025](#2025) · [Historical Foundations](#historical-foundations) · [Reading routes](README.md) · [Hub home](../README.md)

## 2026

| First public date | Paper and review | Area | Inspected source | Evidence boundary |
| --- | --- | --- | --- | --- |
| 2026-12-17 | [EvoSynth: Self-Evolving Data Synthesis for Tool-Use Agents via Capability Diagnosis](2026/evosynth.md) | Model RSI comparator / failure-directed synthetic curriculum | [v1](https://arxiv.org/pdf/2612.29131v1) | Base checkpoint restarted per round; fixed external improver; target benchmark informs curriculum |
| 2026-12-17 | [Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis](2026/cirrus-search.md) | Model RSI comparator / policy-guided synthetic curriculum | [v1](https://arxiv.org/html/2612.28290v1) | Sequential checkpoint continuation; externally generated tasks; unequal RL rounds; no frozen-curriculum continuation control verified |
| 2026-12-16 | [EvoServe: Evolving LLM Inference Serving Systems through Recursive Self-Improvement](2026/evoserve.md) | Harness RSI comparator / human-guided serving optimization | [v1](https://arxiv.org/html/2612.27311v1) | Two synthetic SGLang deployments; mixed-load RTX headline; no matched guidance or improver control |
| 2026-12-15 | [RoVeRSI: Rolling-Verified Recursive Self-Improvement from Noisy Feedback in Batched Data Streams](2026/roversi.md) | Harness RSI / temporal admission and rollback under noisy feedback | [v1](https://arxiv.org/pdf/2612.25282v1) | Fixed weights and proposer; clean test outcomes after noisy evolution; method-specific budgets |
| 2026-12-14 | [Evaluating Recursive Self-Improvement for Agent Token Efficiency](2026/rsi-agent-token-efficiency.md) | Harness RSI / quality-constrained token efficiency | [v1](https://arxiv.org/pdf/2612.22689v1) | Fixed executor and proposer; held-out token and quality estimates; no matched-budget direct-edit comparison |
| 2026-12-14 | [RSI-Audit: Measuring Frontier Agents on Auditing RL Environments for Recursive Self-Improvement](2026/rsi-audit.md) | RSI Fundamentals / environment-grader audit | [v1](https://arxiv.org/html/2612.22670v1) | Whole-environment exact-set grading; unequal effort and trial counts; no downstream training or RSI loop |
| 2026-12-14 | [RSI-Drift: Do Recursively Self-Improving Agents Evolve in the Right Direction When the World Changes?](2026/rsi-drift.md) | Harness and Meta-RSI / paired environment-drift evaluation | [v1](https://arxiv.org/html/2612.21771v1) | Fixed weights; partial recovery and stable-branch regression; no isolated improver swap |
| 2026-12-10 | [On-Policy Self Distillation As Automatisation: When and Why Thinking Collapses in Reasoning Models](2026/opsd-automatisation.md) | Model RSI comparator / on-policy self-distillation collapse | [v1](https://arxiv.org/pdf/2612.17319v1) | Own rollout contexts reduce hard-task accuracy; fixed teacher and one training round |
| 2026-12-10 | [ASSAY: Testing Harness Edits Where the Agent Fails](2026/assay.md) | Harness RSI / paired intervention and admission | [v1](https://arxiv.org/html/2612.17171v1) | Activation-conditional edit tests; rollout-cap matching, not end-to-end cost parity; fixed proposer |
| 2026-12-10 | [Better at Tasks, Better at Self-Improvement? Controlling Collateral Regressions in Recursive Self-Improvement via Error Books](2026/errorbook-rsi.md) | Meta-RSI / same-start audit and two-ledger regression repair | [v1](https://arxiv.org/html/2612.16674v1) | Held-out Gain improves while Loss remains above replay noise; meta-transfer is a one-lineage-per-arm pilot |
| 2026-12-08 | [When Solver Progress Outruns Selection in Self-Evolving Agents](2026/retrospective-verifier-distillation.md) | Evaluator adaptation / solver–verifier attribution | [v1](https://arxiv.org/html/2612.12902v1) | Same-pool selection gains; limited evidence for iterative benefit; unequal route costs |
| 2026-12-06 | [Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?](2026/mini-frontier-lab.md) | RSI Fundamentals / research-agent and pipeline benchmark | [v1](https://arxiv.org/pdf/2612.17333v1) | Artifact handoff is not improver succession; meta-task lacks a matched no-framework control |
| 2026-12-06 | [HER-Bench: Can Agents Build and Evolve a Research Agent Harness?](2026/her-bench.md) | Harness RSI / research-agent builder evaluation | [v1](https://arxiv.org/html/2612.09903v1) | Source-paper holdout; unequal realized costs; fixed builders and late plateaus |
| 2026-12-04 | [What Carries Forward After Failure? Budgeted Recursive Self-Improvement in Embodied Agents](2026/embrsi-bench.md) | Meta-RSI / embodied improver attribution | [v1](https://arxiv.org/html/2612.08379v1) | Fixed-plan repair gains; identical early and late model improvers; scripted routing only |
| 2026-12-04 | [Minimalist Recursive Self-Improvement: Autonomous Strategy Evolution and Its Stability Limits](2026/minrsi.md) | Model RSI / outcome-verified checkpoint succession | [v1](https://arxiv.org/html/2612.07676v1) | Fixed trainer and verifier; non-equivalent training budgets; one-lineage late tool regression |
| 2026-12-03 | [Waiting for Gödel: Do Self-Improving Agents Improve at Improving?](2026/waiting-for-godel.md) | Meta-RSI / fixed-target editor evaluation | [v1](https://arxiv.org/html/2612.06167v1) | Task gains do not imply better editing; archive-derived targets and reused aggregate validation |
| 2026-12-03 | [Seg-RSI: Harness–Tool Co-Evolution for Reasoning Segmentation](2026/seg-rsi.md) | Harness–tool co-evolution / frozen VLM | [v1](https://arxiv.org/html/2612.05647v1) | Supervised decoder and harness updates; selected on ReasonSeg Dev; no improved-editor or matched realized-cost evidence |
| 2026-12-03 | [Self-Modification Without Self-Improvement? Self-Applying Improvers under Matched Budgets in LLM-Driven Algorithm Design](2026/self-modification-matched-budgets.md) | Meta-RSI / matched-cap policy comparisons | [v1](https://arxiv.org/html/2612.04773v1) | Sealed endpoint equivalence under a shared cap; realized spend and driver-reset capability not matched |
| 2026-12-02 | [SpatialDarwin: Harness Evolution for Spatial Reasoning](2026/spatialdarwin.md) | Harness RSI / frozen artifact transfer | [v1](https://arxiv.org/html/2612.04338v1) | Source-grouped holdouts and frozen transfer; no evolved editor; separate search cost |
| 2026-12-02 | [From Self-Correction to Self-Evolution: Agentic Test-Time Learning for Mathematical Reasoning](2026/sc2se.md) | Frozen-weight skill-library evolution | [v1](https://arxiv.org/pdf/2612.03069v1) | Main same-pool comparison; positive later-year fixed-library transfer under the same corrector; non-equivalent token budgets |
| 2026-11-30 | [Pushing the Error Frontier: Recursive Self-Improvement of Long-Horizon Agents via Frontier-Aligned Self-Distillation](2026/frontiersd.md) | Model RSI / localized on-policy self-distillation | [v2](https://arxiv.org/pdf/2611.40408v2) | Imported WebShop and ALFWorld main-table baselines; within-environment held-out behavior; no independent improver test |
| 2026-11-28 | [Multi-Agent Harness Optimization Across Node, Edge, and Graph](2026/mash.md) | Multi-agent harness optimization | [v1](https://arxiv.org/pdf/2611.38998v1) | Test-score threshold selection; unequal realized cost; fixed improver |
| 2026-11-26 | [Harness Tax for GUI Agents](2026/harness-tax-gui.md) | Model–harness compatibility and evaluation | [v3](https://arxiv.org/html/2611.36377v3) | Fixed GUI task panel; descriptive interface contrast; no unseen-interface transfer or improver evaluation |
| 2026-11-26 | [MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution](2026/memrsi.md) | Memory-policy and training-harness co-evolution | [v1](https://arxiv.org/pdf/2611.36706v1) | Development-set selection; mixed marginal transfer; cost excludes rejected search |
| 2026-11-25 | [RoboEvo²: Recursive Robot Self-Improvement via Harness–Policy Co-Evolution](2026/roboevo2.md) | Harness–policy co-evolution | [v1](https://arxiv.org/html/2611.34675v1) | Episode-seed transfer; external coding agent and incomplete total-cost accounting |
| 2026-11-25 | [HoMe: Toward Practical Harness Optimization of Memory Systems for AI Assistants](2026/home.md) | Memory-harness optimization / replay | [v1](https://arxiv.org/html/2611.34624v1) | Asymmetric transfer; reuse fidelity and exact paper-run artifacts not verified |
| 2026-11-25 | [EvoLink-Bench: A Benchmark for Evaluating Self-Evolving Agents in Long-Horizon Interdependent Task Streams](2026/evolink-bench.md) | Long-horizon evaluation / harness state | [v1](https://arxiv.org/html/2611.34400v1) | Selected unequal-cost cohorts; state retention is not verified learning |
| 2026-11-25 | [TransHarness: From Benchmark Overfitting to Transferable Harness Evolution](2026/transharness.md) | Harness evolution / cross-benchmark transfer | [v1](https://arxiv.org/html/2611.33757v1) | Paired gain intervals include zero; partial and unequal search-cost accounting |
| 2026-11-23 | [Self-Upgrading Embodied Agents](2026/self-upgrading-embodied-agents.md) | Direct weight editing / inherited editor | [v1](https://arxiv.org/html/2611.31117v1) | One accepted edit in four sessions; one simulator; search rules changed between sessions |
| 2026-11-23 | [Beyond Self-Consistency: Recursive Self-Improvement at Test Time](2026/tt-rsi.md) | Test-time adaptation / refinement distillation | [v1](https://arxiv.org/html/2611.30965v1) | Transductive main evaluation; output-token matching excludes reference inputs |
| 2026-11-22 | [Recursive Self-Editing: LLMs Program Their Own Weight Edits for Self-Improvement](2026/selfwrite.md) | Direct weight editing / editor succession | [v1](https://arxiv.org/html/2611.29513v1) | Single mathematics source; reused selection gate; four accepted edits in five generations |
| 2026-11-20 | [CoEvoBench: Can LLMs Drive Recursive Co-Evolution of Agentic Systems?](2026/coevobench.md) | Co-evolution evaluation / research decisions | [v1](https://arxiv.org/html/2611.27116v1) | Weighted aggregate; audit sanctions and incomplete public runtime acceptance |
| 2026-11-19 | [AutoMaster: Autonomous Post-Training by Making the Same Model a Better Teacher](2026/automaster.md) | Skill-guided demonstrations / autonomous post-training | [v2](https://arxiv.org/html/2611.26510v2) | Students restart from base; benchmark feedback informs selection; partial artifact release |
| 2026-11-18 | [Agentic Harness Engineering Beta: Requirement-Centered Evolution of Agent Harnesses](2026/ahe-beta.md) | Requirement-driven harness evolution | [v1](https://arxiv.org/html/2611.24924v1) | Frozen transfer baselines and incomplete cost ledger |
| 2026-11-17 | [The Resolution Hypothesis: Agent Evolution's Key Is Identifying Improvements](2026/resolution-hypothesis.md) | Evaluation resolution / frozen-model harness evolution | [v1](https://arxiv.org/html/2611.23068v1) | Candidate-level evidence is Terminal-Bench-only; code release not verified |
| 2026-11-16 | [Evaluation-Free Recursive Self-Improvement for Coding Agents](2026/evaluation-free-rsi-elite.md) | Low-evaluation harness evolution | [v1](https://arxiv.org/html/2611.21056v1) | No task evaluation inside loop; outcome evaluation still required |
| 2026-11-16 | [Language Models Can Rewrite Their Own Weights](2026/self-rewriting.md) | Direct weight editing / fixed editor | [v2](https://arxiv.org/html/2611.21885v2) | Independent restarts from base; selected gain on same-source mathematics |
| 2026-11-13 | [Self-Improvement Memory Enables Continual Recursive Self-Improvement](2026/sim.md) | Continual optimizer memory | [v1](https://arxiv.org/html/2611.18856v1) | Structured provenance; solver does not receive memory |
| 2026-11-11 | [Knowledge in the Harness, Reliability in the Weights: Teacher-Free Co-Evolution of an LLM Agent](2026/knowledge-harness-reliability-weights.md) | Teacher-free co-evolution | [v1](https://arxiv.org/html/2611.15268v1) | Fixed base editor; external rules and weights differ |
| 2026-11-10 | [The RSI Tax: When Recursive Self-Improvement Is Not Worth the Cost](2026/rsi-tax.md) | Cost evaluation | [v1](https://arxiv.org/html/2611.13524v1) | Full loop including unsuccessful verification |
| 2026-11-08 | [JoMoHa: Joint Model–Harness Optimization with Reinforcement Learning](2026/jomoha.md) | Joint RL | [v1](https://arxiv.org/html/2611.11499v1) | Partner-aware optimization; imported baselines noted |
| 2026-11-07 | [Trustworthy Recursive Self-Improvement with Statistical Guarantees](2026/trust.md) | Statistical admission | [v1](https://arxiv.org/html/2611.10787v1) | Conditional expected false-evolution proportion control |
| 2026-11-02 | [SelfImprove-Bench: Evaluating Generalization in Self-Improving Agents](2026/selfimprove-bench.md) | Evaluation / generalization | [v1](https://arxiv.org/html/2611.02797v1) | Separate levels of transfer |
| 2026-11-01 | [RSI-Env: An Open-Ended Environment for Recursive Self-Improvement of Agents](2026/rsi-env.md) | Open-ended environment | [v1](https://arxiv.org/html/2611.01736v1) | Validity admission does not certify capability gain |
| 2026-10-26 | [Skill∞: Recursive Self-Improvement for Agent Skill Optimization](2026/skill-infinity.md) | Skill / meta-skill | [v1](https://arxiv.org/html/2610.35434v1) | Official code repository is a placeholder |
| 2026-10-20 | [Training the Whole Agent, Not Just the Model](2026/harnessadapt-rl.md) | Training-time harness RL | [v1](https://arxiv.org/html/2610.28069v1) | Count teacher calls and additional rollouts |
| 2026-10-20 | [Auditing the Product, Not the Recursion: The Evaluation Evidence Behind Recursive Self-Improvement Claims](2026/auditing-product-recursion.md) | Meta-research | [v1](https://arxiv.org/html/2610.27610v1) | 114-study search frame; product versus process |
| 2026-10-15 | [Harness-Delta Attribution: Dissecting Gains From Harness Evolution](2026/harness-delta-attribution.md) | Evaluation / attribution | [v1](https://arxiv.org/html/2610.22466v1) | Residual is an upper bound, not proven transfer |
| 2026-10-09 | [Harness²: Recursive Agent Harnessing for an Open World](2026/harness2.md) | Harness / meta-experience | [v1](https://arxiv.org/html/2610.14224v1) | Behavioral contrasts; account for probing costs |
| 2026-10-06 | [Learning from Revision Consequences: Hindsight Meta-Experience Distillation for Self-Improving Agents](2026/hmed.md) | Meta-experience | [v1](https://arxiv.org/html/2610.07979v1) | Matched discovery states and revision consequences |
| 2026-09-21 | [RRSI: Regularized Recursive Self-Improvement of Agent Harnesses](2026/rrsi.md) | Regularized harness search | [v3](https://arxiv.org/html/2609.24972v3) | Cost relative to initial and evolved controls differs |
| 2026-09-17 | [SoL-Pi: Recursively Scaling Auto-Research Loops for Efficient Agent Harness](2026/sol-pi.md) | Efficiency | [v1](https://arxiv.org/html/2609.20519v1) | Cost savings include a quality tradeoff |
| 2026-09-08 | [Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails](2026/co-evolving-harnesses-models.md) | Co-evolution / compatibility | [v1](https://arxiv.org/html/2609.09134v1) | Full imitation regresses; local correction is a close baseline |
| 2026-08-31 | [WHALE: A Simple Recipe for Joint Harness-Weight Optimization](2026/whale.md) | Co-evolution | [v1](https://arxiv.org/html/2609.00196v1) | Training-driven switching; domain-dependent benefit |
| 2026-08-15 | [Evo-Harness: Context-to-Harness Skill Compilation for Self-Evolving Agents](2026/evo-harness.md) | Skill compilation | [v2](https://arxiv.org/html/2608.15071v2) | Context-to-harness adaptation |
| 2026-08-08 | [Ouroboros: A Self-Developing Frontier Coding Agent with Reviewed Core Evolution](2026/ouroboros.md) | Coding self-development | [v3](https://arxiv.org/html/2608.08311v3) | Snapshot quality does not isolate evolution benefit |
| 2026-07-14 | [Rethinking the Evaluation of Harness Evolution for Agents](2026/rethinking-evaluation.md) | Matched-feedback evaluation | [v4](https://arxiv.org/html/2607.12227v4) | Terminal results and task-local game benefits differ |
| 2026-06-01 | [HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems](2026/harnessforge.md) | Co-evolution | [v1](https://arxiv.org/html/2606.01779v1) | Official EMNLP 2026 proceedings verified |
| 2026-05-28 | [Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents](2026/harness-updating-not-benefit.md) | Harness utility | [v2](https://arxiv.org/html/2605.30621v2) | Updater and executor are different factors |
| 2026-05-26 | [SIA: Self Improving AI with Harness & Weight Updates](2026/sia.md) | Co-evolution | [v2](https://arxiv.org/html/2605.27276v2) | Nominal test-split feedback limits generalization claim |
| 2026-04-28 | [Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses](2026/ahe.md) | Harness observability | [v4](https://arxiv.org/html/2604.25850v4) | Main evolution panel versus held-out SWE-bench |
| 2026-03-30 | [Meta-Harness: End-to-End Optimization of Model Harnesses](2026/meta-harness.md) | Harness optimization | [v1](https://arxiv.org/html/2603.28052v1) | Coding overlap differs from classification holdouts |
| 2026-03-19 | [Hyperagents](2026/hyperagents.md) | Meta-RSI | [v2](https://arxiv.org/pdf/2603.19461v2) | Editable meta-agent; significance-qualified transfer |

## 2025

| First public date | Paper and review | Area | Inspected source | Evidence boundary |
| --- | --- | --- | --- | --- |
| 2025-07-25 | [GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning](2025/gepa.md) | Reflective prompt search | [v2](https://arxiv.org/html/2507.19457v2) | Version-specific task and RL comparisons |
| 2025-05-29 | [Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents](2025/dgm.md) | Harness / bounded recursion | [v3](https://arxiv.org/html/2505.22954v3) | Archive search; coding benchmarks |
| 2025-04-21 | [A Self-Improving Coding Agent](2025/sica.md) | Executable self-modification | [v2](https://arxiv.org/html/2504.15228v2) | Small fixed subsets; peak and final differ |

## Historical Foundations

| First public date | Paper and review | Area | Inspected source | Evidence boundary |
| --- | --- | --- | --- | --- |
| 2024-02-05 | [DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](foundations/deepseekmath-grpo.md) | Model training / GRPO | [v3](https://arxiv.org/html/2402.03300v3) | Fixed optimizer is not itself recursive improvement |
| 2023-10-03 | [Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation](foundations/stop.md) | Recursive code optimization | [v3](https://arxiv.org/pdf/2310.02304v3) | Editable improver; fixed task utility |
| 2022-03-28 | [STaR: Bootstrapping Reasoning With Reasoning](foundations/star.md) | Self-training | [Official proceedings version](https://proceedings.neurips.cc/paper_files/paper/2022/file/639a9a172c044fbb64175b5fad42e9a5-Paper-Conference.pdf) | Gold-answer supervision remains necessary |
| 2003-09-25 | [Goedel Machines: Self-Referential Universal Problem Solvers Making Provably Optimal Self-Improvements](foundations/godel-machines.md) | Formal foundations | [v5](https://arxiv.org/pdf/cs/0309048v5) | Conditional proof-theoretic guarantee; no LLM benchmark |

## Reading the evidence

A primary review checks the source and analyzes its methods and experiments. Code availability is recorded separately. A placeholder or an unavailable repository is never counted as a reproduced algorithm. See the [review guide](README.md) for reading routes and admission rules.
