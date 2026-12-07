# MinRSI: Outcome-Verified Checkpoint Succession

**Reviewed:** 2026-12-07. **Evidence status:** Primary full text and author artifacts inspected; published aggregate arithmetic checked; no independent execution.

## Full Paper Title

Minimalist Recursive Self-Improvement: Autonomous Strategy Evolution and Its Stability Limits.

## Authors and Affiliations

Yuxiang Lu, Dongjie Wang, Yanjie Fu, Yanyong Huang, Dong Han, and Wei Fan. The v1 title page maps Lu, Wang, and Han to Northeast Normal University; Fu to the University of Macau; Huang to Southwestern University of Finance and Economics; and Fan to the University of Auckland.

## Publication Date

First verified public submission: December 4, 2026, at 15:41:47 UTC. The arXiv history listed only v1 at the December 7 inspection.

## Venue or Preprint Status

arXiv preprint, primary class cs.LG. Peer-reviewed acceptance is Not verified: no matching official venue decision or proceedings record was located in the bounded exact-title search.

## Paper URL / DOI

[arXiv record](https://arxiv.org/abs/2612.07676) · [Reviewed v1](https://arxiv.org/html/2612.07676v1). The record identifies [10.48550/arXiv.2612.07676](https://doi.org/10.48550/arXiv.2612.07676) as an arXiv-issued DOI with registration pending; external DOI registration is Not verified.

## Official GitHub Repository

The paper links [TheKingOfFPS/MinRSI](https://github.com/TheKingOfFPS/MinRSI) and [YuxiangLu/MinRSI-1.5B](https://huggingface.co/YuxiangLu/MinRSI-1.5B). Inspected repository commit: [2bde254](https://github.com/TheKingOfFPS/MinRSI/tree/2bde2544373d1827674bf10d193880fb67c3cff6). The release includes a documented training pathway, a checkpoint registry and exported result counts. Exact original replay requires restricted inputs beyond the release.

## Research Problem

The study asks whether a small mathematics model can sustain learning without supervised warm-up, reference-solution training or a teacher, and whether more frequent use of a learned strategy tracks greater capability. The update target is the policy adapter. The optimization rule and outcome verifier are external, not recursively rewritten.

## Methodology and Algorithm

Section 2 and Appendices A–B distinguish two update routes. ScafRSI generates four supervised candidates per generation from the incumbent and selects one on a reused greedy validation panel. MinRSI starts from the unchanged Qwen2.5-Math-1.5B Base with rank-32 LoRA. It samples groups of eight responses to questions from a fixed training corpus, assigns binary verifiable answer rewards, and applies Dr. GRPO. The next generation inherits the resulting adapter and training state rather than choosing among independently restarted editors. The dynamic curriculum reuses family-level difficulty history; the uniform control removes this selection rule. The main training schedule fixes the number of updates; there is no held-out admission gate for each MinRSI checkpoint.

At R5 the study forks matched checkpoints into text-only and live-Python environments. The latter exposes execution feedback in context and masks tool observations out of the policy gradient. This is a researcher-designed environment change, not a model-authored harness revision. In the separate reward-shuffling control, rewards are permuted within each group, preserving reward counts while breaking their association with the corresponding response.

## Key Contributions

The paper provides a longitudinal comparison of supervised candidate selection and outcome-only checkpoint succession, an environment fork from checksum-matched states, and a stability analysis that distinguishes tool invocation from answer accuracy. It is evidence about what can happen under a fixed learning rule, not a matched demonstration that an evolved improver designs better updates.

## Experimental Setup

Section 2 uses a 25,576-family, predominantly K12 NuminaMath-1.5 pool. Three dynamic Text lineages run 1,875 updates across 15 generations, with a single same-update uniform lineage and a five-generation shuffled-reward control. The three online-tool branches inherit their respective R5 adapter, optimizer, and random state; only the first extends to R17. Internal endpoints use greedy decoding with a 3,000-generated-token ceiling and a 4,096-token context limit. External mathematics evaluation uses the shared completion ceiling and model-native templates, with a separate sampled competition protocol and mainly model-judged semantic grading.

## Benchmarks and Baselines

Unified Audit is the 5,292-question longitudinal panel. Its 3,889-question ShadowAudit subset excludes ScafRSI's validation items; it is not a prospectively sealed certification of transfer. Table 1 evaluates the common base, three ScafRSI M22 and three MinRSI Text-R15 endpoints under the same A100 greedy protocol. The supervision, selection and training hardware differ. The paper's external mathematics suite includes stricter overlap masks and separate benchmark views; Section 7 documents remaining source and adjudication limitations.

## Quantitative Results

- Table 1, three seeds, percentages with sample SD: on ShadowAudit, the shared base is 29.80%; ScafRSI M22 is 59.39% ± 1.65 percentage points and MinRSI Text-R15 is 71.28% ± 1.04 points. On Unified Audit, the endpoints are 57.28% ± 1.02 and 67.78% ± 0.99 points. All use the same Qwen2.5-Math-1.5B starting model, rule-based grading and the greedy budget above; these are not matched-training-compute comparisons.
- Section 3.1, under the same seed and 1,875-update budget, Uniform-R15 scores 68.42% on Unified Audit and dynamic Text Seed 1 scores 68.86%, a single paired curriculum control rather than an equivalence result.
- Appendix F, Table 15: the same Online TIR Seed 1 lineage on 5,292 Unified Audit items goes from R16 to R17 with tool invocation rising from 89.19% to 94.95%. Tool-On accuracy falls from 73.03% to 67.67%, and Tool-Off accuracy from 64.61% to 58.86%. These are checkpoint comparisons under the internal evaluation budget, not evidence that calling the tool caused the regression.

## Limitations

Section 7 limits the conclusions to one 1.5B pretrained family, one predominant training domain, finite inference budgets and single-lineage evidence for several controls. GPU-hours combine unlike architectures and training workflows, not equal FLOPs or equal realized cost. Some training-source prompts contain answer text; the formal external suite uses contamination masks and the adjudication audit records residual judge inconsistencies. Repeated internal scoring cannot substitute for an untouched final panel. Tool frequency is observational, and the late regression is not established across seeds.

## Reproducibility

Inspected the [training guide](https://github.com/TheKingOfFPS/MinRSI/blob/2bde2544373d1827674bf10d193880fb67c3cff6/docs/reproduce.md), artifact-fetch code, and [endpoint counts](https://github.com/TheKingOfFPS/MinRSI/blob/2bde2544373d1827674bf10d193880fb67c3cff6/results/internal/endpoint_scores.csv). Recalculated the four Table 1 endpoint means and sample deviations from author-released per-seed correct counts and denominators; all agree after rounding. This is an arithmetic audit of author results, not a new model run. Exact historical data exposure, private study inputs and optimizer-state replay are Not verified because they are not established by the public release.

## Open Research Questions

Do late checkpoints produce better updates than early checkpoints when both supply data to the same frozen learner and start from the same target state? Use sealed task families and matched generation, scoring and update budgets, with a fixed-model data generator and a frozen-verifier control. Separately, ask whether monitoring accuracy and tool-output use at fixed checkpoints detects regressions earlier than invocation frequency alone on multiple independent lineages.
