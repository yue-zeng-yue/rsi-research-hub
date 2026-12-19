# EvoServe: Evolving LLM Inference Serving Systems through Recursive Self-Improvement

## Full Paper Title

EvoServe: Evolving LLM Inference Serving Systems through Recursive Self-Improvement.

## Authors and Affiliations

Daili Hua (Peking University), Guoqing Jiang, Liwei Chen, Zhiheng Qin, Xuanping Li (all Kuaishou Technology), and Wentao Zhang (Peking University), in title-page order.

## Publication Date

arXiv v1 was first submitted on 2026-12-16 at 15:40:32 UTC. The version history showed only v1 at the 2026-12-19 review cutoff (Asia/Shanghai).

## Venue or Preprint Status

arXiv preprint (cs.DC). Peer-reviewed venue: Not verified. Neither the primary record nor the exact-title venue search established an acceptance.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.27311) · [Reviewed v1](https://arxiv.org/html/2612.27311v1). The arXiv record lists DOI `10.48550/arXiv.2612.27311` with registration pending.

## Official GitHub Repository

Not verified. No EvoServe implementation was linked in the primary record or full text, or established by exact-title and author search. The Apple ML RSI inference benchmark cited in related work is not an EvoServe release.

## Research Problem

Optimize a serving deployment for throughput subject to latency and output-quality requirements. Serving changes shift bottlenecks and interact with the incumbent configuration, so a failed trial is evidence about a specific configuration and workload, not a universal result.

## Methodology and Algorithm

In Section 3 and Algorithm 1, each round starts from the last accepted deployment. The coding agent retrieves settings, measurements, and reasons for failed trials from a persistent skill, profiles the incumbent, and proposes a change. A local reference can differ from the incumbent when both arms need a shared prerequisite. The automatic screen compares against the incumbent and applies rejection checks before acceptance criteria (Appendix A, Table 4); repeated performance tests use the local reference to assess a candidate. Selected candidates undergo quality tests. Accepted changes carry forward; rejected trials can inform later proposals without changing deployment. The researcher sets targets, redirects exploration, and reviews deployment proposals. A separate session log preserves interaction context. No controlled experiment isolates the value of the skill itself.

## Key Contributions

The paper demonstrates human-guided, multi-round engineering on two deployments and documents rejected changes and retests. The mutable artifacts are serving code, settings, and an experimental skill. Appendix B also describes an agent-initiated draft-head distillation episode; it updated the served model's auxiliary predictor, not the optimizing agent. This is evidence of persistent deployment optimization and a cross-layer case study, not improved improver ability or a controlled model–harness co-evolution result.

## Experimental Setup

Section 4.1 and Appendix A: both deployments used SGLang and in-house MoE checkpoints. The Qwen3.5-122B-A10B derivative ran on two RTX PRO 5000 GPUs per instance, with two instances available. The Qwen3.6-35B-A3B derivative used four H20 GPUs, three for prefill and one for decode, with sequential comparisons. The main-text campaigns spanned approximately 366 and 184 elapsed hours respectively, including idle intervals and review (Appendix G); these are not accelerator-hours or agent costs. The main RTX paired series used at least three runs per arm on the same GPU pair. Exact coding-agent checkpoint, total agent token spend, and matched whole-campaign repeat count: Not verified; no corresponding complete specification is given.

## Benchmarks and Baselines

The campaigns started from engineer-tuned configurations. RTX PRO 5000 performance used synthetic batches of 64 requests with a 1,000-token shared prefix, 7,000-token questions, and 500-token outputs; H20 used 2,560 requests with a 1,000-token prefix, 3,000-token questions, and 150-token outputs (Appendix A.2). Selected RTX candidates were screened on 300 GSM8K problems, with targeted AIME 2025 checks; selected H20 quality comparisons used the same evaluation script as an earlier GSM8K, GPQA, and AIME 2024 baseline (Appendix A.4). These panels informed engineering decisions and do not form a sealed serving-distribution audit. There was no budget-matched manual, stateless-agent, or no-guidance campaign.

## Quantitative Results

- **H20, Table 2 and Section 4.3:** on the four-GPU 35B deployment, completed throughput increased from 28.81 to 34.34 QPS at the same 44 requests/s offered load, from initial H01 to H37 after cumulative changes. At a separate common load of 28 requests/s, mean time to first token fell from 670.14 to 518.90 ms. The two metrics use different loads. After later cache expansion and a restart, a single run at 29.75 requests/s exceeded the 670 ms latency target; the earlier success was not a durable guarantee.
- **RTX PRO 5000, Table 1 and Appendix A.2:** on the two-GPU 122B instance using target-model verification, the headline 1.14 to 2.14 completed QPS spans different offered loads (1.5 and 3 requests/s). The same-load R134 local comparison was 2.08 to 2.14 QPS at 3 requests/s, using repeated-run medians. The R109 comparison instead reduced median throughput from 2.05 to 1.92 QPS at the same load when a prefill-overlap schedule was used with the B12x backend. These are local comparisons against their own references, not independent campaign replications.

## Limitations

Appendix F limits the evidence to two deployments on the same engine, with synthetic shared-prefix traffic, and leaves the contributions of human guidance and retained experience unresolved. The review also notes that the platform, model, and serving architecture changed jointly between deployments. Human-directed skill adaptation is not held-out transfer of a frozen improver. Quality screening is selective, and no full-loop confidence interval, complete search-cost ledger, or matched resource comparison was established.

## Reproducibility

Sections 3–5, Tables 1–2, and Appendices A, B, F, and G were inspected. The paper provides screening rules, synthetic workload specifications, and trial summaries. Exact public serving patches, in-house weights, raw profiles, and complete agent logs: Not verified; no versioned EvoServe artifact supplying them was found. No code or benchmark was executed for this review.

## Open Research Questions

With the same starting deployment, proposer, and wall-clock and trial budgets, does retaining the failure ledger improve the rate of accepted changes on untouched request mixes relative to clearing it? Would the gain persist if human interventions were standardized and if several independent campaigns had to pass restart and repeatability checks? An advantage confined to the original synthetic load, or removed by equal human effort, would not support the broader claim.
