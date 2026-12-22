# Paper Index

<!-- catalog:index -->

**70 primary-full-text-reviewed papers** · Latest literature inspection **2026-12-21** · Independent scientific reproductions **0**.

<!-- /catalog:index -->

First-publication year determines placement. Exact author lists, affiliations, venue status, reviewed versions, setup, numerical conditions, and code availability appear in each 15-field review. This is a curated collection, not an exhaustive systematic review.

Canonical metadata: [papers.json](../data/papers.json). Citation export: [references.bib](../references.bib). Verification scope: [source audit](../docs/source-audit.md).

**Jump to:** [2026](#2026) · [2025](#2025) · [Historical foundations](#historical-foundations) · [Reading routes](README.md) · [Hub home](../README.md)

## 2026

| First public date | Paper and review | Area | Primary source | Evidence boundary |
| --- | --- | --- | --- | --- |
| 2026-12-17 | [EvoSynth: Self-Evolving Data Synthesis for Tool-Use Agents via Capability Diagnosis](2026/evosynth.md) | Model RSI comparator / failure-directed curriculum | [Paper](https://arxiv.org/abs/2612.29131) | Fixed external improver; restarts from base; target feedback and separate transfer suites |
| 2026-12-17 | [Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis](2026/cirrus-search.md) | Model RSI comparator / adaptive search curriculum | [Paper](https://arxiv.org/abs/2612.28290) | Successive weights and policy feedback; no budget-matched frozen-curriculum control |
| 2026-12-16 | [EvoServe: Evolving LLM Inference Serving Systems through Recursive Self-Improvement](2026/evoserve.md) | Harness RSI comparator / serving optimization | [Paper](https://arxiv.org/abs/2612.27311) | Human-guided; two synthetic deployments; no matched improver control |
| 2026-12-15 | [RoVeRSI: Rolling-Verified Recursive Self-Improvement from Noisy Feedback in Batched Data Streams](2026/roversi.md) | Harness RSI / rolling verification | [Paper](https://arxiv.org/abs/2612.25282) | Noisy evolution, clean test panels, unmatched search budgets |
| 2026-12-14 | [Evaluating Recursive Self-Improvement for Agent Token Efficiency](2026/rsi-agent-token-efficiency.md) | Harness RSI / token efficiency | [Paper](https://arxiv.org/abs/2612.22689) | Frozen executor; held-out quality and token costs; no equal-budget direct-edit arm |
| 2026-12-14 | [RSI-Audit: Measuring Frontier Agents on Auditing RL Environments for Recursive Self-Improvement](2026/rsi-audit.md) | RSI Fundamentals / environment-grader audit | [Paper](https://arxiv.org/abs/2612.22670) | Exact-set audit; unmatched model/CLI costs; no trained successor |
| 2026-12-14 | [RSI-Drift: Do Recursively Self-Improving Agents Evolve in the Right Direction When the World Changes?](2026/rsi-drift.md) | Harness and Meta-RSI / paired environment-drift evaluation | [Paper](https://arxiv.org/abs/2612.21771) | Fixed weights; partial recovery and stable-branch regression; no isolated improver swap |
| 2026-12-10 | [On-Policy Self Distillation As Automatisation: When and Why Thinking Collapses in Reasoning Models](2026/opsd-automatisation.md) | Model RSI comparator / on-policy self-distillation collapse | [Paper](https://arxiv.org/abs/2612.17319) | Own rollout contexts reduce hard-task accuracy; fixed teacher and one training round |
| 2026-12-10 | [ASSAY: Testing Harness Edits Where the Agent Fails](2026/assay.md) | Harness RSI / paired intervention and admission | [Paper](https://arxiv.org/abs/2612.17171) | Activation-conditional edit tests; rollout-cap matching, not end-to-end cost parity; fixed proposer |
| 2026-12-10 | [Better at Tasks, Better at Self-Improvement? Controlling Collateral Regressions in Recursive Self-Improvement via Error Books](2026/errorbook-rsi.md) | Meta-RSI / same-start audit and two-ledger regression repair | [Paper](https://arxiv.org/abs/2612.16674) | Held-out Gain improves while Loss remains above replay noise; meta-transfer is a one-lineage-per-arm pilot |
| 2026-12-08 | [When Solver Progress Outruns Selection in Self-Evolving Agents](2026/retrospective-verifier-distillation.md) | Evaluator adaptation / solver–verifier attribution | [Paper](https://arxiv.org/abs/2612.12902) | Same-pool selection gains; limited evidence for iterative benefit; unequal route costs |
| 2026-12-06 | [Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?](2026/mini-frontier-lab.md) | RSI Fundamentals / research-agent and pipeline benchmark | [Paper](https://arxiv.org/abs/2612.17333) | Artifact handoff is not improver succession; meta-task lacks a matched no-framework control |
| 2026-12-06 | [HER-Bench: Can Agents Build and Evolve a Research Agent Harness?](2026/her-bench.md) | Harness RSI / research-agent builder evaluation | [Paper](https://arxiv.org/abs/2612.09903) | Source-paper holdout; unequal realized costs; fixed builders and late plateaus |
| 2026-12-04 | [What Carries Forward After Failure? Budgeted Recursive Self-Improvement in Embodied Agents](2026/embrsi-bench.md) | Meta-RSI / embodied improver attribution | [Paper](https://arxiv.org/abs/2612.08379) | Fixed-plan repair gains; identical early and late model improvers; scripted routing only |
| 2026-12-04 | [Minimalist Recursive Self-Improvement: Autonomous Strategy Evolution and Its Stability Limits](2026/minrsi.md) | Model RSI / outcome-verified checkpoint succession | [Paper](https://arxiv.org/abs/2612.07676) | Fixed trainer and verifier; non-equivalent training budgets; one-lineage late tool regression |
| 2026-12-03 | [Waiting for Gödel: Do Self-Improving Agents Improve at Improving?](2026/waiting-for-godel.md) | Meta-RSI / fixed-target editor evaluation | [Paper](https://arxiv.org/abs/2612.06167) | Task gains do not imply better editing; archive-derived targets and reused aggregate validation |
| 2026-12-03 | [Seg-RSI: Harness–Tool Co-Evolution for Reasoning Segmentation](2026/seg-rsi.md) | Harness–tool co-evolution / frozen VLM | [Paper](https://arxiv.org/abs/2612.05647) | Supervised decoder and harness updates; selected on ReasonSeg Dev; no improved-editor or matched realized-cost evidence |
| 2026-12-03 | [Self-Modification Without Self-Improvement? Self-Applying Improvers under Matched Budgets in LLM-Driven Algorithm Design](2026/self-modification-matched-budgets.md) | Meta-RSI / matched-cap policy comparisons | [Paper](https://arxiv.org/abs/2612.04773) | Sealed endpoint equivalence under a shared cap; realized spend and driver-reset capability not matched |
| 2026-12-02 | [SpatialDarwin: Harness Evolution for Spatial Reasoning](2026/spatialdarwin.md) | Harness RSI / frozen artifact transfer | [Paper](https://arxiv.org/abs/2612.04338) | Source-grouped holdouts and frozen transfer; no evolved editor; separate search cost |
| 2026-12-02 | [From Self-Correction to Self-Evolution: Agentic Test-Time Learning for Mathematical Reasoning](2026/sc2se.md) | Frozen-weight skill-library evolution | [Paper](https://arxiv.org/abs/2612.03069) | Main same-pool comparison; positive later-year fixed-library transfer under the same corrector; non-equivalent token budgets |
| 2026-11-30 | [Pushing the Error Frontier: Recursive Self-Improvement of Long-Horizon Agents via Frontier-Aligned Self-Distillation](2026/frontiersd.md) | Model RSI / localized on-policy self-distillation | [Paper](https://arxiv.org/abs/2611.40408) | Imported WebShop and ALFWorld main-table baselines; within-environment held-out behavior; no independent improver test |
| 2026-11-28 | [Multi-Agent Harness Optimization Across Node, Edge, and Graph](2026/mash.md) | Multi-agent harness optimization | [Paper](https://arxiv.org/abs/2611.38998) | Test-score threshold selection; unequal realized cost; fixed improver |
| 2026-11-26 | [Harness Tax for GUI Agents](2026/harness-tax-gui.md) | Model–harness compatibility and evaluation | [Paper](https://arxiv.org/abs/2611.36377) | Fixed GUI task panel; descriptive interface contrast; no unseen-interface transfer or improver evaluation |
| 2026-11-26 | [MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution](2026/memrsi.md) | Memory-policy and training-harness co-evolution | [Paper](https://arxiv.org/abs/2611.36706) | Development-set selection; mixed marginal transfer; cost excludes rejected search |
| 2026-11-25 | [RoboEvo²: Recursive Robot Self-Improvement via Harness–Policy Co-Evolution](2026/roboevo2.md) | Harness–policy co-evolution | [Paper](https://arxiv.org/abs/2611.34675) | Episode-seed transfer; external coding agent and incomplete total-cost accounting |
| 2026-11-25 | [HoMe: Toward Practical Harness Optimization of Memory Systems for AI Assistants](2026/home.md) | Memory-harness optimization / replay | [Paper](https://arxiv.org/abs/2611.34624) | Asymmetric transfer; reuse fidelity and exact paper-run artifacts not verified |
| 2026-11-25 | [EvoLink-Bench: A Benchmark for Evaluating Self-Evolving Agents in Long-Horizon Interdependent Task Streams](2026/evolink-bench.md) | Long-horizon evaluation / harness state | [Paper](https://arxiv.org/abs/2611.34400) | Selected unequal-cost cohorts; state retention is not verified learning |
| 2026-11-25 | [TransHarness: From Benchmark Overfitting to Transferable Harness Evolution](2026/transharness.md) | Harness evolution / cross-benchmark transfer | [Paper](https://arxiv.org/abs/2611.33757) | Paired gain intervals include zero; partial and unequal search-cost accounting |
| 2026-11-23 | [Self-Upgrading Embodied Agents](2026/self-upgrading-embodied-agents.md) | Direct weight editing / inherited editor | [Paper](https://arxiv.org/abs/2611.31117) | One accepted edit in four sessions; one simulator; search rules changed between sessions |
| 2026-11-23 | [Beyond Self-Consistency: Recursive Self-Improvement at Test Time](2026/tt-rsi.md) | Test-time adaptation / refinement distillation | [Paper](https://arxiv.org/abs/2611.30965) | Transductive main evaluation; output-token matching excludes reference inputs |
| 2026-11-22 | [Recursive Self-Editing: LLMs Program Their Own Weight Edits for Self-Improvement](2026/selfwrite.md) | Direct weight editing / editor succession | [Paper](https://arxiv.org/abs/2611.29513) | Single mathematics source; reused selection gate; four accepted edits in five generations |
| 2026-11-20 | [CoEvoBench: Can LLMs Drive Recursive Co-Evolution of Agentic Systems?](2026/coevobench.md) | Co-evolution evaluation / research decisions | [Paper](https://arxiv.org/abs/2611.27116) | Weighted aggregate; audit sanctions and incomplete public runtime acceptance |
| 2026-11-19 | [AutoMaster: Autonomous Post-Training by Making the Same Model a Better Teacher](2026/automaster.md) | Skill-guided demonstrations / autonomous post-training | [Paper](https://arxiv.org/abs/2611.26510) | Students restart from base; benchmark feedback informs selection; partial artifact release |
| 2026-11-18 | [Agentic Harness Engineering Beta: Requirement-Centered Evolution of Agent Harnesses](2026/ahe-beta.md) | Requirement-driven harness evolution | [Paper](https://arxiv.org/abs/2611.24924) | Frozen transfer baselines and incomplete cost ledger |
| 2026-11-17 | [The Resolution Hypothesis: Agent Evolution’s Key Is Identifying Improvements](2026/resolution-hypothesis.md) | Evaluation resolution | [Paper](https://arxiv.org/abs/2611.23068) | Terminal-Bench candidate pool; code release not verified |
| 2026-11-16 | [Language Models Can Rewrite Their Own Weights](2026/self-rewriting.md) | Direct weight editing / fixed editor | [Paper](https://arxiv.org/abs/2611.21885) | Independent restarts from base; selected gain on same-source mathematics |
| 2026-11-16 | [Evaluation-Free Recursive Self-Improvement for Coding Agents](2026/evaluation-free-rsi-elite.md) | Low-evaluation harness evolution | [Paper](https://arxiv.org/abs/2611.21056) | No task evaluation inside loop; outcome evaluation still required |
| 2026-11-13 | [Self-Improvement Memory Enables Continual Recursive Self-Improvement](2026/sim.md) | Continual optimizer memory | [Paper](https://arxiv.org/abs/2611.18856) | Structured provenance; solver does not receive memory |
| 2026-11-11 | [Knowledge in the Harness, Reliability in the Weights: Teacher-Free Co-Evolution of an LLM Agent](2026/knowledge-harness-reliability-weights.md) | Teacher-free co-evolution | [Paper](https://arxiv.org/abs/2611.15268) | Fixed base editor; external rules and weights differ |
| 2026-11-10 | [The RSI Tax: When Recursive Self-Improvement Is Not Worth the Cost](2026/rsi-tax.md) | Cost evaluation | [Paper](https://arxiv.org/abs/2611.13524) | Full loop including unsuccessful verification |
| 2026-11-08 | [JoMoHa: Joint Model–Harness Optimization with Reinforcement Learning](2026/jomoha.md) | Joint RL | [Paper](https://arxiv.org/abs/2611.11499) | Partner-aware optimization; imported baselines noted |
| 2026-11-07 | [Trustworthy Recursive Self-Improvement with Statistical Guarantees](2026/trust.md) | Statistical admission | [Paper](https://arxiv.org/abs/2611.10787) | Conditional expected false-evolution proportion control |
| 2026-11-02 | [SelfImprove-Bench: Evaluating Generalization in Self-Improving Agents](2026/selfimprove-bench.md) | Evaluation / generalization | [Paper](https://arxiv.org/abs/2611.02797) | Separate levels of transfer |
| 2026-11-01 | [RSI-Env: An Open-Ended Environment for Recursive Self-Improvement of Agents](2026/rsi-env.md) | Open-ended environment | [Paper](https://arxiv.org/abs/2611.01736) | Validity admission does not certify capability gain |
| 2026-10-26 | [Skill∞: Recursive Self-Improvement for Agent Skill Optimization](2026/skill-infinity.md) | Skill / meta-skill | [Paper](https://arxiv.org/abs/2610.35434) | Official code repository is a placeholder |
| 2026-10-20 | [Training the Whole Agent, Not Just the Model](2026/harnessadapt-rl.md) | Training-time harness RL | [Paper](https://arxiv.org/abs/2610.28069) | Count teacher calls and additional rollouts |
| 2026-10-20 | [Auditing the Product, Not the Recursion: The Evaluation Evidence Behind Recursive Self-Improvement Claims](2026/auditing-product-recursion.md) | Meta-research | [Paper](https://arxiv.org/abs/2610.27610) | 114-study search frame; product versus process |
| 2026-10-15 | [Harness-Delta Attribution: Dissecting Gains From Harness Evolution](2026/harness-delta-attribution.md) | Evaluation / attribution | [Paper](https://arxiv.org/abs/2610.22466) | Residual is an upper bound, not proven transfer |
| 2026-10-09 | [Harness²: Recursive Agent Harnessing for an Open World](2026/harness2.md) | Harness / meta-experience | [Paper](https://arxiv.org/abs/2610.14224) | Behavioral contrasts; account for probing costs |
| 2026-10-06 | [Learning from Revision Consequences: Hindsight Meta-Experience Distillation for Self-Improving Agents](2026/hmed.md) | Meta-experience | [Paper](https://arxiv.org/abs/2610.07979) | Matched discovery states and revision consequences |
| 2026-09-21 | [RRSI: Regularized Recursive Self-Improvement of Agent Harnesses](2026/rrsi.md) | Regularized harness search | [Paper](https://arxiv.org/abs/2609.24972) | Cost relative to initial and evolved controls differs |
| 2026-09-17 | [SoL-Pi: Recursively Scaling Auto-Research Loops for Efficient Agent Harness](2026/sol-pi.md) | Efficiency | [Paper](https://arxiv.org/abs/2609.20519) | Cost savings include a quality tradeoff |
| 2026-09-08 | [Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails](2026/co-evolving-harnesses-models.md) | Co-evolution / compatibility | [Paper](https://arxiv.org/abs/2609.09134) | Full imitation regresses; local correction is a close baseline |
| 2026-08-31 | [WHALE: A Simple Recipe for Joint Harness-Weight Optimization](2026/whale.md) | Co-evolution | [Paper](https://arxiv.org/abs/2609.00196) | Training-driven switching; domain-dependent benefit |
| 2026-08-15 | [Evo-Harness: Context-to-Harness Skill Compilation for Self-Evolving Agents](2026/evo-harness.md) | Skill compilation | [Paper](https://arxiv.org/abs/2608.15071) | Context-to-harness adaptation |
| 2026-08-08 | [Ouroboros: A Self-Developing Frontier Coding Agent with Reviewed Core Evolution](2026/ouroboros.md) | Coding self-development | [Paper](https://arxiv.org/abs/2608.08311) | Snapshot quality does not isolate evolution benefit |
| 2026-07-14 | [Rethinking the Evaluation of Harness Evolution for Agents](2026/rethinking-evaluation.md) | Matched-feedback evaluation | [Paper](https://arxiv.org/abs/2607.12227) | Terminal results and task-local game benefits differ |
| 2026-06-01 | [HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems](2026/harnessforge.md) | Co-evolution | [Paper](https://arxiv.org/abs/2606.01779) | Official EMNLP 2026 proceedings verified |
| 2026-05-28 | [Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents](2026/harness-updating-not-benefit.md) | Harness utility | [Paper](https://arxiv.org/abs/2605.30621) | Updater and executor are different factors |
| 2026-05-26 | [SIA: Self Improving AI with Harness & Weight Updates](2026/sia.md) | Co-evolution | [Paper](https://arxiv.org/abs/2605.27276) | Nominal test-split feedback limits generalization claim |
| 2026-04-28 | [Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses](2026/ahe.md) | Harness observability | [Paper](https://arxiv.org/abs/2604.25850) | Main evolution panel versus held-out SWE-bench |
| 2026-03-30 | [Meta-Harness: End-to-End Optimization of Model Harnesses](2026/meta-harness.md) | Harness optimization | [Paper](https://arxiv.org/abs/2603.28052) | Coding overlap differs from classification holdouts |
| 2026-03-19 | [Hyperagents](2026/hyperagents.md) | Meta-RSI | [Paper](https://arxiv.org/abs/2603.19461) | Editable meta-agent; significance-qualified transfer |

## 2025

| First public date | Paper and review | Area | Primary source | Evidence boundary |
| --- | --- | --- | --- | --- |
| 2025-07-25 | [GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning](2025/gepa.md) | Reflective prompt search | [Paper](https://arxiv.org/abs/2507.19457) | Version-specific task and RL comparisons |
| 2025-05-29 | [Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents](2025/dgm.md) | Harness / bounded recursion | [Paper](https://arxiv.org/abs/2505.22954) | Archive search; coding benchmarks |
| 2025-04-21 | [A Self-Improving Coding Agent](2025/sica.md) | Executable self-modification | [Paper](https://arxiv.org/abs/2504.15228) | Small fixed subsets; peak and final differ |

## Historical Foundations

| First public date | Paper and review | Area | Primary source | Evidence boundary |
| --- | --- | --- | --- | --- |
| 2024-02-05 | [DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](foundations/deepseekmath-grpo.md) | Model training / GRPO | [Paper](https://arxiv.org/abs/2402.03300) | Fixed optimizer is not itself recursive improvement |
| 2023-10-03 | [Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation](foundations/stop.md) | Recursive code optimization | [Paper](https://arxiv.org/abs/2310.02304) | Editable improver; fixed task utility |
| 2022-03-28 | [STaR: Bootstrapping Reasoning With Reasoning](foundations/star.md) | Self-training | [Paper](https://arxiv.org/abs/2203.14465) | Gold-answer supervision remains necessary |
| 2003-09-25 | [Goedel Machines: Self-Referential Universal Problem Solvers Making Provably Optimal Self-Improvements](foundations/godel-machines.md) | Formal foundations | [Paper](https://arxiv.org/abs/cs/0309048) | Conditional proof-theoretic guarantee; no LLM benchmark |

## Reading the evidence

A primary review checks the source and analyzes its methods and experiments. Code availability is recorded separately; a placeholder or an unavailable repository is never counted as a reproduced algorithm. See the [review guide](README.md) for reading routes and admission rules.
