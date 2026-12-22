# On-Policy Self Distillation As Automatisation

## Full Paper Title

On-Policy Self Distillation As Automatisation: When and Why Thinking Collapses in Reasoning Models

## Authors and Affiliations

Tommaso Green (University of Mannheim; work performed while interning at Cohere); Ava Batchkala (Cohere); Henry Conklin (Princeton University and Cohere); Seraphina Goldfarb-Tarrant (Cohere). Conklin and Goldfarb-Tarrant are joint last authors, as indicated on the title page.

## Publication Date

First verified public submission: December 10, 2026, at 18:57:36 UTC, listed December 11. Version inspected: v1. Review cutoff: December 14, 2026 (Asia/Shanghai).

## Venue or Preprint Status

arXiv preprint. Peer-reviewed venue: Not verified; the version identifies itself as a preprint, and exact-title venue and OpenReview searches did not establish acceptance.

## Paper URL / DOI

[Canonical record](https://arxiv.org/abs/2612.17319) · [Reviewed PDF, v1](https://arxiv.org/pdf/2612.17319v1) · [arXiv DOI](https://doi.org/10.48550/arXiv.2612.17319).

## Official GitHub Repository

Not verified. The v1 paper provides a recipe and links to constituent artifacts but does not identify a dedicated experiment repository; focused author and project searches did not establish an official release. Hugging Face TRL is a framework dependency, not this study's code.

## Research Problem

Does distilling a frozen copy of a reasoning model, which sees additional information during training, produce a more efficient student or one that underthinks difficult tasks? The study varies what the teacher sees, separates reasoning length from accuracy, and evaluates whether a math-trained change persists on a separate logic benchmark.

## Methodology and Algorithm

In Section 2.1, the student samples a response without privileged context. On each sampled prefix, the frozen base checkpoint, acting as teacher, receives the same problem and prefix plus a context such as an answer, a worked solution, or a rollout. The student minimizes full-logit symmetric Jensen–Shannon divergence on those prefixes (Equation 1; Section 3.1). The reverse-KL expression in Equation 2 is explanatory, not the experimental objective. The training loop updates all student weights but does not promote students to teachers. Section 4 independently changes revealed path information and unrelated padding on synthetic graphs. Section 5 compares task-conditional reasoning effort and estimates the usable answer information gained from reasoning.

## Key Contributions

The authors compare own and other-model rollout contexts, fixed answer and solution contexts, a length-controlled own rollout, and off-policy imitation of the same correct self-rollouts. They report that compression and collapse are separable. The length-controlled arm narrows, but does not eliminate, alternative explanations for the rollout-source contrast because truncation can also change content and coherence. The study is a negative-result boundary for Model RSI, not a demonstration of recursive checkpoint succession.

## Experimental Setup

Section 3.1 and Appendix A: Qwen3-8B and Gemma-4-E4B, with thinking enabled, train on 4,765 OpenThoughts-Math problems selected for which both can produce a correct rollout; 300 further problems are set aside. The frozen teacher is the respective base checkpoint. Table 2 specifies a single epoch (approximately 74 steps), batch size 64, one generation per step, learning rate 2 × 10⁻⁶, seed 42, BF16, and a 16,384-token training completion limit. Section 5 adds padded answer and solution conditions. The paper discloses unmatched teacher prompt lengths and no exact realized compute accounting for this comparison.

## Benchmarks and Baselines

BASE is the corresponding released checkpoint. Off-policy SFT learns from the same correct traces used as context in the correct-self-rollout condition, but changes both the training objective and whether the student samples on policy. AIME 2024 and AIME 2025 each have 30 problems, 50 sampled rollouts per problem, and a 32,768-token cap. ZebraLogic uses 1,000 total puzzles across difficulty strata, one rollout per puzzle, and the same cap. MBPP+ uses 378 coding problems, 100 rollouts each, and a 16,384-token cap. Accuracy uses answer exact match, exact grids, or execution respectively (Appendix A, Table 3). No new matched GRPO comparison is reported.

## Quantitative Results

- **AIME 2024 (Qwen3-8B):** relative to BASE on the paired completion support, pass@1 falls 27.3–27.7 percentage points for correct and unfiltered own rollout contexts; mean rollout length falls 54–55%. The Gemma-rollout context costs 8.9 points, versus 19.4 points for a Qwen own rollout truncated to the per-problem Gemma length. See Section 3.2 and Figure 1a–b for pointwise bootstrap intervals; all arms use the AIME cap above.
- **ZebraLogic XL (Qwen3-8B):** under the one-sample evaluation above, exact-grid accuracy is reported to fall from 38% for BASE to 5–7% for the two own-rollout arms, with 52–53% shorter rollouts; Figure 1c–d contrasts the Small stratum and reports pointwise intervals.
- **OpenThoughts-Math holdout (Qwen3-8B):** on the 300 reserved math problems, 50 rollouts each, Section 5 and Figure 6 compare BASE pass@1 of 94.0%, the padded worked-solution condition at 94.2% with 49% less reasoning, and the correct-self-rollout condition at 90.6% with 60% less reasoning. The teacher-context lengths are similar, not identical. The separate holdout generation cap is not explicit in Section 5.1 or Table 3; exact budget for that panel is Not verified.

## Limitations

The authors report nonuniform truncation and pointwise uncertainty, and show a sensitivity analysis counting incomplete traces as failures (Appendix C, Figure 11). Their primary AIME comparison uses shared completed-rollout indices and excludes insufficient-support problems; scores should not be equated with an unconditional deployment score. This review also notes one disclosed training seed, selected math training problems, only two base families, no verified independent contamination audit, and no matched end-to-end compute. The length proxy for difficulty and usable information are model-dependent operational measures, not proof of a general cognitive mechanism. No improved improver is tested.

## Reproducibility

The paper identifies base model and benchmark artifacts, lists hyperparameters, and gives prompt templates and completion filters. This review inspected the versioned methods, experiments, conclusions and reproduction statement, Appendix A and relevant Appendix C analyses. Dedicated code, exact selected row IDs, original traces and checkpoints were not verified; no training or independent evaluation was performed.

## Open Research Questions

Would difficulty-stratified trace selection preserve hard-task accuracy at matched realized end-to-end cost? Compare own and external contexts with matched length, correctness and completeness, log incomplete rollouts as a separate endpoint, and validate on unseen task families. Test checkpoint succession only after measuring each candidate against an unchanged-base and single-round control; a shorter final rollout is not a measure of improvement capability.
