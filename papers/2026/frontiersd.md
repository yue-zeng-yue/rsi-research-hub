# FrontierSD: Local Self-Distillation at an Agent's Error Frontier

**Review:** 2026-12-03. Primary full text and author code inspected; results are author-reported.

## Full Paper Title

Pushing the Error Frontier: Recursive Self-Improvement of Long-Horizon Agents via Frontier-Aligned Self-Distillation.

## Authors and Affiliations

Yuyang Hu (1), Yashu Liu (2), Tong Zhao (1), Xuanyu Zhou (1), Hongjin Qian (3), Jiajie Jin (1), Ling Huang (2), and Zhicheng Dou (1, corresponding). The versioned PDF lists (1) Gaoling School of Artificial Intelligence, Renmin University of China; (2) Bairong AI Inc.; and (3) Independent Researcher.

## Publication Date

First arXiv submission: 2026-11-30 at 04:23:32 UTC. Reviewed revision: v2, 2026-12-02 at 03:59:47 UTC. Comparing the versioned PDFs, v2 clarifies that Table 1 imports the ALFWorld and WebShop baseline results from OCSD and changes the Qwen3-4B OPSD WebShop score and success entries. The title, author list, and FrontierSD headline values are unchanged.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed venue or acceptance: Not verified; no matching official venue record was found in this search.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2611.40408) · [Reviewed v2 full text](https://arxiv.org/html/2611.40408v2) · [arXiv DOI](https://doi.org/10.48550/arXiv.2611.40408).

## Official GitHub Repository

The paper links [namespace-ERI/FrontierSD](https://github.com/namespace-ERI/FrontierSD/tree/dd131f4b0e3c184945de3cfaafbb8997e5ae6987), inspected at commit `dd131f4b0e3c184945de3cfaafbb8997e5ae6987`. The public tree includes inference configurations, a staged training implementation and source provenance. The paper separately links model and data cards. Complete identity between the fresh release pipeline and historical paper inputs is Not verified; the training README explicitly excludes some historical artifacts.

## Research Problem

A successful prefix and a failing later decision can receive the same episode-level signal. The paper asks where to add local supervision to the current policy, which hindsight evidence can guide that decision, and how far to carry the guidance. The optimized object is the policy's parameters, not the environment or a persistent test-time rule library.

## Methodology and Algorithm

Sections 4.1–4.5 describe a fixed training procedure with an updating policy. Rank recorded decisions by action-token entropy, then sample eight alternative responses at each of up to five candidates without executing them. Select the largest positive action-support margin with at least three votes for an alternative, or abstain. The current policy extracts a conditional decision rule from the selected point, observations, later recorded actions, outcome, and optionally a successful same-task trace. The same weights produce a stopped-gradient teacher by adding that rule to the student's original input. A smoothed Jensen–Shannon influence score weights a local forward-KL loss; the interval ends after two consecutive low-influence decisions or the trajectory end. Full-trajectory action-level GRPO remains active. Offline rule extraction is initialized with GLM-5.3 labels. The next policy generates new trajectories and rules.

## Key Contributions

The contribution is adaptive localization and duration of a self-distillation signal within long-horizon RL, compared with trajectory-wide or unguided updates. The study also measures guidance-free deployment and time variation of selected frontier positions. It does not compare the teaching policies of early and late checkpoints starting from identical improvement states.

## Experimental Setup

The authors use Qwen3-1.7B and Qwen3-4B, guidance-only SFT followed by 150 RL updates, with 16 tasks and eight environment rollouts per task per update. Section 5.1 and Appendix A report local OPD weight 0.01 and environment limits of 15 WebShop, 50 ALFWorld, and 30 MiniHack or ScienceWorld steps. Table 1 summarizes three evaluation seeds at a fixed checkpoint, not three independent training runs; imported baseline statistics retain their original protocols. The complete ALFWorld unseen split is evaluated with guidance disabled, temperature 0.4 and seed 0.

## Benchmarks and Baselines

WebShop uses success and a normalized shopping score; ALFWorld separates 140 seen and 134 unseen tasks; MiniHack uses completion and ScienceWorld reports score and success (Sections 5.1–5.4 and Appendix C). Controls include Vanilla, inference-time Skill-prompt, GRPO, OPSD, GRPO+OPSD, RLSD, SDAR, and OCSD. WebShop and ALFWorld Table 1 baseline values are imported, not a newly executed resource-matched comparison. Figure 4 separately contrasts unseen ALFWorld with GRPO.

## Quantitative Results

- **Table 1, Qwen3-4B at update 150:** With guidance removed and the 15-step WebShop cap, FrontierSD reports success of 78.0% ± 1.2 versus imported OCSD 73.7% ± 1.6. On the 140-task ALFWorld seen split at the 50-step cap, the corresponding figures are 93.6% ± 1.2 versus 82.8% ± 0.7. Dispersion is reported as evaluation standard deviation, not an interval for the difference or a measure of training repeatability.
- **Section 5.4 and Figure 4, Qwen3-4B:** The same update-150 checkpoint attains 91.8% success over all 134 ALFWorld unseen tasks under the guidance-free 50-step, seed-0 complete-split protocol. The authors report a higher success rate than their GRPO comparison in all six categories. This is held-out transfer within ALFWorld, not one policy transferred across environments.
- **Table 1, Qwen3-4B ScienceWorld:** At the reported 30-step evaluation cap, FrontierSD's mean success is 45.3% ± 2.1, below SDAR's 46.4% ± 3.2, even though its normalized score is higher. The table does not establish superiority under every metric.

## Limitations

Sampled action support is a policy-preference proxy, not an oracle for the first error. No extra environment branches does not mean no extra compute: local proposal sampling, rule generation and teacher scoring incur overhead (Sections 4.2–4.4). The paper reports evaluation variance but does not establish equal realized total training cost or multi-seed training robustness for the inherited comparisons. The initialization uses external labels; ALFWorld also permits specified training-time ground-truth information. Separate training in four environments does not establish cross-environment transfer. No improved-improver comparison or independent replication is established.

## Reproducibility

Inspected the public stage runner, training release instructions, method configuration and benchmark setup. The code requires external simulator assets, task manifests and a teacher endpoint for fresh initialization. Exact historic split inputs, labels, and all paper-run artifacts are Not verified; the launch documentation distinguishes a fresh pipeline from historical replay. Inference, training and artifact integrity were not run in this review.

## Open Research Questions

At matched teacher tokens and base rollout counts, does action-support reranking beat entropy-only or uniformly spaced teaching on sealed tasks? Compare saved trajectories and identical initialization, then measure calibration against intervention outcomes. To test teacher improvement rather than final-policy quality, replay identical bottlenecks with early and late rule generators and hold the recipient, update rule and supervision budgets fixed.
