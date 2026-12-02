# Harness Tax for GUI Agents

**Reviewed:** 2026-12-02 · **Evidence:** Primary full text (arXiv v3); author-reported results; no independent reproduction.

## Full Paper Title

Harness Tax for GUI Agents. This paper calls its evaluation framework Harness². It is distinct from [Harness²: Harnessing Agent Harnesses for Autonomous Optimization](harness2.md) (arXiv:2610.14224).

## Authors and Affiliations

Ji Zhao, Taiqiang Wu, Xinlei Yu, Caoyuan Ma, Haiyuan Wan, Wenzheng Chang, Hongyang Li, Shuai Dong, Wenpu Liu, Jinghao Zhang, Zheming Liang, Yuqi Xu, Ziyue Wang, Haowen Hou, Dianyi Wang, Jun Yu, Yufei Gu, Zeke Xie, Ngai Wong, Xuehui Wang, Yongfu Zhu, Jiaqi Wang, and Wenqi Shao. Page 1 lists USTC, HKU, CUHK, UTokyo, THU, SJTU, FDU, PKU, HKUST-GZ, SII, and Explore Academy, JD. Individual affiliation mapping: Not verified; the inspected title page presents a collective institution list.

## Publication Date

First submitted 2026-11-26 at 16:52:13 UTC; v2 submitted 2026-11-30 at 12:32:55 UTC; reviewed v3 submitted 2026-12-01 at 06:31:44 UTC. Compared with v1, v2 expands the SFT appendix and adds evaluation-task and inference-setting detail. Comparing the rendered v2 and v3 texts revealed a title-page institution-label change and no changes to the results. The first-publication date is unchanged.

## Venue or Preprint Status

arXiv preprint (cs.AI). Peer-reviewed venue: Not verified; an exact-title search did not establish an official acceptance or proceedings record.

## Paper URL / DOI

[Canonical record and submission history](https://arxiv.org/abs/2611.36377) · [Reviewed v3](https://arxiv.org/html/2611.36377v3) · [Title-page PDF](https://arxiv.org/pdf/2611.36377v3) · [arXiv DOI](https://doi.org/10.48550/arXiv.2611.36377). The DOI identifies the preprint, not a venue publication.

## Official GitHub Repository

The paper and [author project](https://masslab-sii.github.io/Harness2/) link [MassLab-SII/Harness2](https://github.com/MassLab-SII/Harness2). Inspected commit [e819323](https://github.com/MassLab-SII/Harness2/tree/e819323cab6d9a3c9383da34546bacf558de3763), including the bundled task suite, episode runner, and metrics. This is a substantive benchmark release. The inspected runner records unchanged-request retries with feedback disabled; equivalence to the separate feedback experiment is Not verified.

## Research Problem

A high score under a customized GUI harness can conceal dependence on its action interface, output protocol, or retained interaction history. The paper measures compatibility of a fixed executor when these conditions are changed. It does not test whether an agent learns to propose better harness revisions.

## Methodology and Algorithm

Sections 3–4 and Appendix B define a factorial evaluation crossing three action interfaces, three output protocols, seven valid history–image combinations, and two input resolutions. Interface switches can change both action semantics and coordinate conventions. A common episode loop validates all actions in a response before execution and uses the OSWorld final-state grader. In the main protocol invalid responses receive up to three total attempts without explanation; exhaustion assigns zero. The feedback intervention adds an error explanation and the rejected response to the next attempt without executing the invalid action. The separate SFT intervention changes model weights once; no optimizer is inherited or evaluated.

For each task the Harness Index (HI) subtracts the root-mean-square deficit from a perfect score, across harnesses, from 100. It then averages over tasks. At a fixed mean, additional dispersion decreases HI; the statistic does not make a claim about untested configurations or their deployment frequencies (Section 4.3, Eq. 1; Appendix A.5).

## Key Contributions

The evidence distinguishes a reference-relative harness loss from aggregate robustness over a defined configuration distribution. Matched interface swaps provide a useful control for evaluating evolved harnesses: an executor ranking can change without a weight update or a better improver. The feedback and SFT experiments are separate mitigation tests, not a recursive improvement loop.

## Experimental Setup

Section 5.1 compares six open-weight and two closed models on a fixed, author-selected panel of 55 OSWorld tasks across ten application domains and 126 harness configurations. Main runs evaluate each task–configuration pair once. A decision caps one model response, not individual actions: up to 50 decisions per episode, three format attempts per decision, and 16,384 output tokens per request. Within each model the serving and inference settings are fixed; effort labels and realized compute are not matched across providers. Appendix A.4 trains the entire Qwen3.8 27B model for one epoch on approximately 300,000 step examples, about one tenth collected across the harness matrix. The authors report training-task exclusion of the 55 evaluation tasks, not held-out interface families.

## Benchmarks and Baselines

The benchmark is the bundled 55-task OSWorld subset, not the full OSWorld leaderboard. The paper's paired comparisons hold other components fixed, and the SFT comparator is the corresponding untuned Qwen3.8 27B at the same inference settings. OSWorld scores include partial credit. Public-serving checkpoint immutability and complete per-episode costs are Not verified; the source does not provide enough information to establish those conditions.

## Quantitative Results

- **Interface swap, Section 3 and Figure 2:** On those same 55 tasks, Qwen3.8 Flash Next falls from **81.64 to 28.90** mean task-score points (0–100) from unified schema to primitive API. The matched conditions use native tool calls, one screenshot, one recent step, 1920 × 1080 inputs, up to 50 decisions and three attempts without feedback; each configuration is evaluated once. The comparison changes the interface as a bundle, including its coordinate conventions.
- **Opposite effects across executors, Section 5.3:** Across 18 matched pairs with one screenshot on the 55-task OSWorld panel, the unified-to-primitive switch raises Kimi K3 mean score by 38.52 points and lowers Qwen3.8 Flash Next mean score by 34.48 points. The same 50-decision and three-attempt limits apply, with one episode per task and configuration; this is not a compute-matched comparison between models.
- **Fine-tuning, Section 5.5 and Appendix A.4, Table 5:** Relative to the untuned Qwen3.8 27B, one epoch of the stated mixed-harness SFT improves mean score **63.19 to 68.30** and HI **42.78 to 46.86** on the 55-task × 126-configuration panel with Appendix A.6 inference settings and the common evaluation limits. The configuration-level mean increases in **95 of 126**, not every configuration. The comparison does not isolate the effect of mixing harnesses from the effect of SFT itself.

## Limitations

Section 6 leaves transfer to unseen interfaces, component combinations, and tasks as future work. The main grid is descriptive: one episode per cell, selected tasks, and no stated claim that matched request limits equalize realized tokens, latency, or cost. Coordinate conventions and callable affordances change together in the illustrative swap. Recovery of a valid action in Section 5.4 is not the same as task completion. A same-data, equal-budget single-harness SFT ablation is Not verified in Appendix A.4. None of the interventions measures improvement of the improvement procedure.

## Reproducibility

The inspected release includes the selected task definitions, the main episode loop, and HI computation. External desktop execution and model endpoints are required for a paper-style rerun. Availability of exact historical endpoint versions, full evaluation trajectories, the SFT data mixture and weights, and a feedback-enabled runner matching the reported intervention is Not verified from the inspected code snapshot. No benchmark, model call, training, or independent replication was run.

## Open Research Questions

Test whether compatibility-aware harness selection beats a source-only selector at a fixed total search and inference budget. Pre-register disjoint task and interface families, charge unsuccessful probes, and report scores for each executor–harness pair rather than a selected maximum. Compare unchanged execution, syntax-only interface translation, validation feedback, and learned adaptation before attributing transfer to the optimizer.
