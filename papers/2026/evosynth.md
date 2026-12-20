# EvoSynth: Self-Evolving Data Synthesis for Tool-Use Agents via Capability Diagnosis

## Full Paper Title

EvoSynth: Self-Evolving Data Synthesis for Tool-Use Agents via Capability Diagnosis. The PDF and arXiv record include the EvoSynth prefix; the HTML heading omits it.

## Authors and Affiliations

In PDF title-page order: Yifan Zhou (Shanghai Jiao Tong University), Wenhao Wang (Zhejiang University), Ruiwen Hu (Tsinghua University), Yaxin Du and Yijun Lu (Shanghai Jiao Tong University), Lifeng Fan (State Key Laboratory of General Artificial Intelligence, BIGAI), and Siheng Chen (Shanghai Jiao Tong University).

## Publication Date

First arXiv submission: December 17, 2026, 16:56:28 UTC. Version v1 was the only version listed at the December 20 review cutoff (Asia/Shanghai).

## Venue or Preprint Status

arXiv preprint (cs.AI). Peer-reviewed venue: Not verified; the primary record and exact-title venue search did not establish acceptance.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.29131) · [Reviewed PDF v1](https://arxiv.org/pdf/2612.29131v1) · [HTML v1](https://arxiv.org/html/2612.29131v1). The arXiv record lists DOI `10.48550/arXiv.2612.29131` as pending registration.

## Official GitHub Repository

The PDF links [justLittleWhite/EvoSynth](https://github.com/justLittleWhite/EvoSynth), inspected at [aaf4e397](https://github.com/justLittleWhite/EvoSynth/tree/aaf4e397eacf3664b7c416ffad260956b9a1fc2f). It includes capability diagnosis and evolution, simulated worlds, rollout and judging entry points, and quota filling. Exact paper-run checkpoints and complete per-round benchmark traces: Not verified in this release.

## Research Problem

Static supervision does not adjust to the remaining failures of a trained tool-use policy. EvoSynth asks whether failure-specific data generation can improve the next policy without constructing an executable backend for synthetic training tasks. Its evaluations still use the benchmark harnesses.

## Methodology and Algorithm

Sections 3.1–3.4 define a feedback loop over policy scores, training data, and a two-tier capability tree. A fixed external diagnosis model categorizes failures as covered, too broad, or missing. Recurring broad failures can split a node; recurrent uncovered skills can create a new base node. Active, maintenance, and retired states determine which nodes get new trajectory quotas, while past verified data remains in a reservoir. In simulation, an initial entity state and checked observations constrain new tool responses; repeated calls replay cached observations. A teacher generates trajectories and a judge filters them before assistant-token SFT. Appendix A.1.1 says each round restarts from the same base checkpoint: data and curriculum carry forward, not the preceding weights.

## Key Contributions

The authors combine structurally editable failure categories and a cache-backed simulator. A fixed-size first-increment ablation is more diagnostic of targeted synthesis than comparison with the unfine-tuned backbone. Structurally evolving the data curriculum does not demonstrate that the improved policy becomes a better improver; synthesis and diagnosis remain with an external model.

## Experimental Setup

Section 4 and Appendix A: the learner is Qwen3-8B; DeepSeek-V4-Pro handles diagnosis, synthesis, teacher rollout, and synthetic trajectory verification. Two lineages use MCP-Universe or MCP-Atlas as their respective diagnostic target. Each lineage starts with 5,000 trajectories and adds 1,250 per evolution round, for 7,500 by Round 2 (Section 4.3). Full-parameter BF16 SFT uses eight NVIDIA A100 GPUs, DeepSpeed ZeRO-3, gradient checkpointing, three epochs per round, and seed 42 (Appendix A.1.1). Each round takes about ten hours on that setup; the three main-table evaluation runs are not three independent training seeds.

## Benchmarks and Baselines

The authors evaluate Qwen3 foundation models and official checkpoints of AWM, EnvScaler, EnvACE, EnvFactory, and AgentWorld in official evaluation harnesses under a common 128K context cap (Section 4; Appendix A.2). Comparator training and synthesis budgets were not matched. The target benchmark contributes capability extraction and failed traces, so its endpoint is not a sealed test. The other three benchmarks are zero-shot by the reported protocol. Exact tool-schema disjointness against the full synthesis pool: Not verified; the stated text-overlap check is not a tool-family audit.

## Quantitative Results

- **First increment, Section 4.2 and Figure 4(b):** Qwen3-8B variants use a common Round-0 diagnosis source and 1,250 added trajectories. Compared with sampling without HCET feedback, full EvoSynth reports MCP-Atlas Pass@75 of 40.88% versus 34.68% and general-domain Claw-Eval mean score of 51.36% versus 50.24%. The counts match, not necessarily token spend.
- **Evolution and external transfer, Table 2:** in the Atlas-directed Qwen3-8B lineage, target Pass@75 rises from 33.95% to 48.91%, and the diagnosis-unseen Claw-Eval mean score rises from 49.25% to 53.80%, as the cumulative dataset grows from 5,000 to 7,500 examples. Toolathlon mean accuracy reaches 6.90% after Round 1 and stays there in Round 2. These are point estimates, not independent training-seed intervals.
- **Cost, Appendix A.1.2 Table 3:** under the authors' declared API rates and cache conditions, one DeepSeek-V4-Pro synthesis round averages about US$0.29 per complete trajectory for task construction, teacher rollout, simulated observations, and judging. This is not an all-in search, training, or evaluation cost.

## Limitations

The paper has no standalone limitations section; Section 4.3 reports the Toolathlon plateau. The review distinguishes simulator self-consistency from agreement with an independently executed environment: the generation pipeline shares a model across several roles. Persistence under independent, changing environments was not established. Longer-round gains confound changing data distributions with dataset growth; the first-round ablation is stronger but does not match realized tokens. A full-budget multi-seed comparison isolating curriculum structure, independent simulator error checks, and a same-start improver evaluation are absent.

## Reproducibility

The title page, Sections 3–5, Tables 1–3, Figure 4 and Appendix A.1–A.3 were inspected. The author repository was inspected statically for the feedback, world, and rollout implementation. Versioned manifests for every accepted and rejected trajectory, the exact trained checkpoints, and independent reproductions: Not verified. No scripts, training runs, evaluation environments, or live model calls were executed.

## Open Research Questions

At matched generated tokens and accepted assistant-token budgets, does diagnosing and splitting capabilities beat fixed-category reweighting on a clean holdout with disjoint tool families? Candidate selection and feedback would be frozen before scoring. A stronger result would need to persist over independent training seeds and on genuinely stateful tasks; the existing Toolathlon plateau makes that a useful falsification target.
