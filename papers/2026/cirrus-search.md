# Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis

## Full Paper Title

Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis.

## Authors and Affiliations

Siqi Miao (Georgia Institute of Technology and Google Cloud AI), Xuehan Xiong, Youbao Tang, and Bo Wu (Google Cloud AI), Pan Li (Georgia Institute of Technology and Google Research), and Ting Yu (Google Cloud AI), in v1 title-page order.

## Publication Date

First arXiv submission: December 17, 2026, 09:52:55 UTC. Version v1 was the only version listed at the December 21 review cutoff (Asia/Shanghai).

## Venue or Preprint Status

arXiv preprint (cs.AI). Peer-reviewed venue: Not verified; the primary record, project README, and exact-title venue search did not establish acceptance.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.28290) · [Reviewed HTML v1](https://arxiv.org/html/2612.28290v1). The arXiv record lists DOI `10.48550/arXiv.2612.28290` as pending registration.

## Official GitHub Repository

The paper identifies the [project site](https://cirrus-agents.github.io/cirrus-search/). The corresponding [project repository](https://github.com/cirrus-agents/cirrus-search/tree/392f6a2e81f3676a5afaf1cd6b35d5ee315cf5e2) links the exact paper and lists the inference harness, checkpoint, and a subset of training questions as planned releases. Implementation availability: Not verified; the inspected release README describes plans rather than a runnable training loop.

## Research Problem

As search policies improve, a fixed training pool can cease to challenge them. Cirrus asks whether attempts by the current policy can identify questions near its current capability and supply a more useful curriculum. A second problem is whether correct final answers can be rewarded without ignoring the evidence lost during repeated context compaction.

## Methodology and Algorithm

Sections 2–4 construct a local search and page-visit environment and derive questions from claim graphs rooted in hyperlinked Wikipedia pages. A high-throughput loop screens drafts for answer leakage and easy retrieval, then uses blind search attempts to assess difficulty. The more expensive verification-guided loop checks clue entailment, looks for alternate answers, and audits the final interpretation. The current checkpoint acts as a blind solver in subsequent rounds; fixed external LLM modules still generate and review drafts. Section 5.1 resumes training from the same evolved checkpoint after refreshing the curriculum. It does not rewrite the synthesis program or judge.

Section 5.3 defines a trajectory reward that gates both auxiliary penalties on a correct final answer. Among correct trajectories, the penalties distinguish missing claims in the final report and evidence lost across notes. The reported claim-retention measure estimates what is recoverable from the available evidence, not what the agent actually knew.

## Key Contributions

The authors couple policy-conditioned difficulty assessment with sequential model-weight updates, then use the same evidence graphs for question verification and training supervision. Unlike [EvoSynth](evosynth.md), where an external diagnoser interprets failures and each SFT round restarts from base weights, Cirrus reuses the evolved policy as a solver and starts the next RL round from that policy. This is a bounded Model RSI comparator, not evidence of a learned general-purpose improver or model–harness co-evolution.

## Experimental Setup

Sections 4–6 and Appendices D–E: Qwen3.5-35B-A3B is the base policy. Qwen3.8-27B supplies the non-search synthesis modules in both loops. The SFT checkpoint serves as blind solver for the first RL curriculum; the first RL checkpoint informs the second. NeMo RL uses distributed Muon, with 600 SFT updates followed by 150 and 50 asynchronous RL updates. The two RL rounds use 32 prompt groups per update and respectively four and eight rollouts per prompt, with the same 182,768-token rollout context limit, but different maximum token age and scheduler lead. Exact isolated synthesis GPU-hours, end-to-end costs, and independent training-seed uncertainty: Not verified.

## Benchmarks and Baselines

Figure 9(b) compares base, SFT, and both RL checkpoints on the authors' internal evaluation. Appendix E reports using a subset of that evaluation set for teacher compaction-prompt selection; a sealed manifest excluding that subset from the plotted scores was not verified. Section 6.2 reports a final-checkpoint transfer evaluation on BrowseComp-Plus (official fixed corpus, BM25 retrieval) and live BrowseComp, text-only Humanity's Last Exam with tools, DeepSearchQA, and WideSearch. The reported exclusion of some dataset-hosting pages is not a full contamination audit. Table 1 uses heterogeneous retrievers, and Table 2 includes external results with different systems and budgets (Appendix F).

## Quantitative Results

- **Sequential training, Section 6.1, Figure 9(b), and Appendix E Table 7:** the Qwen3.5-35B-A3B lineage scores 17.5% base, 46.8% after SFT, 69.6% after Round 1, and 73.1% after Round 2 on the authors' internal search evaluation. The final increment is 3.5 percentage points. The second round adds 50 optimizer updates, uses eight versus four rollouts per prompt, and changes data and asynchrony settings; this is not a matched test of adaptive synthesis. Internal per-answer inference spend and across-seed intervals: Not verified.
- **Live BrowseComp, Section 6.2 and Table 2:** the authors report 61.0% accuracy for Qwen3.5-35B-A3B versus 85.6% for final Cirrus-Search-35B and 89.1% for Cirrus-Search-35B-M. The latter uses two independent searchers and one tool-enabled verifier powered by the final checkpoint. Matched inference calls or token budgets were not established for this comparison; the multi-agent gain does not establish additional model learning.
- **Observed failure mode, Section 5.3.1:** the authors report that a simple additive reward improved auxiliary scores without a corresponding accuracy gain. They switched to outcome gating. A matched quantitative ablation for the size of that effect was not verified.

## Limitations

The paper has no standalone limitations section. In Section 6.2 the authors identify single-answer synthesis and the absence of Chinese-language search training tasks as possible explanations for some weaker benchmark outcomes. The number of rounds is small. A comparison with additional RL on a budget-matched frozen curriculum was not verified. Changed rollout counts, policy-age limits, and task mix prevent a causal attribution of the second-round gain to the updated solver. Live search and heterogeneous baseline retrievers complicate attribution, and the final-policy benchmark does not independently measure the quality of tasks constructed by earlier and later improvers.

## Reproducibility

The versioned text and pinned public project README were inspected. The checkpoint, runnable harness, exact corpus snapshot and reconstruction pipeline, per-round data manifests, and full evaluation traces were not verified as available. No model, search agent, or benchmark was executed in this review. All experimental results are author-reported.

## Open Research Questions

Starting from the same first-round checkpoint, does a refreshed curriculum beat a frozen-curriculum continuation at matched total synthesis, rollout, and training budgets? To measure the policy's contribution as an improver, freeze the generator and verifiers, swap only the checkpoint supplying search feedback on common draft pools, and evaluate the resulting students on a sealed audit that excludes prompt-development questions and related entity families. Report positive and negative transfer, including multilingual and multi-answer tasks.
