# Model RSI training landscape

**What does the next round inherit?** A policy can supply examples, judgments, training tasks or the next improvement procedure. Identify which of these changes before interpreting a score. A stronger solver can still be a poor teacher.

[Find a framework implementation](../resources/training-support.md) · [Choose an experiment](#which-experiment-would-change-the-conclusion) · [Inspect the catalog](../papers/paper-index.md)

Consider a model that solves a problem incorrectly. Training on a corrected transcript changes the examples it imitates. Asking a teacher to score the model's own mistaken prefix changes the local signal. Letting the next checkpoint choose harder problems changes the curriculum. Only the last of these descriptions specifies how the updated policy influences the next round. None establishes that the policy has become better at improving another model.

## Where the five research areas meet

| Question | Read | Record |
| --- | --- | --- |
| What would count as improvement? | [RSI Fundamentals](rsi-fundamentals.md) | Target metric, fixed starting state, budget and audit population |
| Which external state survives deployment? | [Harness RSI](harness-rsi.md) | Tools, prompts, memory and admission rules |
| How do weights change? | [Model RSI](model-rsi.md) | Training distribution, objective, gradient path and checkpoint lineage |
| Did the procedure itself improve? | [Meta-RSI](meta-rsi.md) | Early and late improvers applied to the same fresh targets |
| Does a change help only with a particular partner? | [Model–Harness Co-Evolution](model-harness-coevolution.md) | All four old/new weight and harness combinations |

## Compare the learning signals

The rows describe overlapping choices. For example, an adaptive curriculum can feed either supervised fine-tuning (SFT) or reinforcement learning (RL). The sources below identify specific mechanisms. A method citation outside the [review catalog](../data/papers.json) does not add a reviewed paper.

| Method and primary locator | Who generates what? | Update and retained state | Essential control |
| --- | --- | --- | --- |
| **Self-generated supervision** · [STaR, Alg. 1](https://proceedings.neurips.cc/paper_files/paper/2022/file/639a9a172c044fbb64175b5fad42e9a5-Paper-Conference.pdf) | The current solver generates rationales. Gold answers filter them and can help repair failures. | Fit accepted traces from the original base. The trained solver supplies the next traces. | Remove answer hints at evaluation. Compare matched rationales with and without rationalization. |
| **Self-distillation** · [TT-RSI v1, §§2, 3.3](https://arxiv.org/html/2611.30965v1) | A policy supplies refinements. A frozen initial teacher sees the references. | The student internalizes answer and refinement guidance. The references can evolve while teacher weights stay fixed. | Separate adaptation on unlabeled target questions from transfer to unseen questions. |
| **[On-policy distillation (OPD)](../resources/training-support.md#opd)** · [GKD v3, Eq. 4 and Alg. 1](https://arxiv.org/html/2306.13649v3) | The student samples continuations. A teacher scores the next token at the student's prefixes, including errors. | Match conditional distributions. A student sampling fraction of one gives pure OPD. A fixed teacher can remain external. | Hold teacher and divergence fixed. Compare student prefixes with dataset prefixes and charge teacher scoring. |
| **[Self-OPD (OPSD)](../resources/training-support.md#self-opd)** · [Self-Distilled Reasoner v3, §3.2](https://arxiv.org/html/2601.18734v3) | The same model sees a reference solution only in its teacher role. Both views use the student's sampled completion. | Stop gradients through the privileged scores. Record whether teacher weights are live, frozen or averaged across updates. | Match completion IDs, token masks and teacher context lengths. Remove or shuffle the privileged evidence. |
| **[Self-rewarding](../resources/training-support.md#self-rewarding)** · [Self-Rewarding Language Models v3, §§2.2–2.4](https://arxiv.org/html/2401.10020v3) | The model generates and judges candidates. Highest and lowest distinct scores supply preferences. | Direct preference optimization updates the model used in the next iteration. The judge can drift alongside the solver. | Regrade the same candidate pool with an independent rubric. Track judge agreement separately from answer quality. |
| **[RL with GRPO](../resources/training-support.md#grpo)** · [DeepSeekMath v3, §§4.1.1–3](https://arxiv.org/html/2402.03300v3) | A rollout policy samples several responses per prompt. Outcome supervision supplies one reward per response. | Group-relative advantages weight policy updates. The policy can evolve under a fixed reward and optimizer. | Compare rejection-sampling SFT on the same pool. Report tie frequency, KL terms, clipping and length normalization. |
| **[Adaptive curriculum](../resources/training-support.md#adaptive-task-generation)** · [EvoSynth v1, §3 and App. A.1.1](https://arxiv.org/html/2612.29131v1) and [Cirrus-Search v1, §5.1](https://arxiv.org/html/2612.28290v1) | Failure diagnoses reallocate synthesis quotas in EvoSynth. The current solver helps screen new search questions in Cirrus. | EvoSynth retains curriculum and data but restarts the student. Cirrus also continues the checkpoint. | Cross curriculum refresh with checkpoint restart. Match training steps, rejected drafts, verification effort and feedback access. |
| **[Weight and harness co-evolution](../resources/training-support.md#co-evolution)** · [HarnessAdapt-RL v1, §3](https://arxiv.org/html/2610.28069v1) and [JoMoHa v1, §5](https://arxiv.org/html/2611.11499v1) | One method selects tools and hooks before policy training. The other trains an engineer and a solver from a shared outcome. | Record the retained tools and weights separately from temporary skills and critic-only information. | Swap partners and remove training-only guidance. Compare the joint change with both single-component changes. |

For direct parameter edits, follow [the numerical update](parameter-update-routes.md#follow-the-numerical-update). A low-rank displacement alone does not identify the training procedure.

## Trace one prompt through three objectives

Suppose the same prompt yields four completions with rewards `[0, 0, 0, 1]`. These are illustrative numbers.

1. **Filtered SFT** retains the final completion and fits its tokens. It discards the three failed prefixes unless a repair step recovers them.
2. **Outcome GRPO** subtracts the mean of 0.25, giving `[-0.25, -0.25, -0.25, 0.75]` before optional scaling. An all-zero group contributes no centered reward signal. A KL penalty can still produce a gradient. Inspect the reward distribution, advantages and policy loss separately.
3. **OPD** can supervise an incorrect prefix. Suppose a teacher assigns probability 0.8 to a corrective next token while the student assigns 0.2. A full-distribution loss can see that discrepancy even when that token was never drawn. A sampled log-ratio observes only the sampled token. In Self-OPD, check which additional evidence caused the teacher to prefer the correction.

Before comparing trainers, record the generation checkpoint, student prompt, teacher-only context, answer token IDs, loss mask, teacher update schedule, divergence direction, support truncation, reduction and total scoring cost. A frozen copy and an identical live teacher behave differently after the first update. Identical weights and inputs in deterministic evaluation give identical distributions and zero divergence.

## Which experiment would change the conclusion?

### Established findings within the inspected settings

- **Author-reported.** [OPSD Automatisation v1, §3.2 and Fig. 1](https://arxiv.org/html/2612.17319v1) reports that shorter reasoning under own-rollout contexts can coincide with worse hard-task accuracy. The [review](../papers/2026/opsd-automatisation.md) identifies the completion filter and single training seed.
- **Author-reported.** [FrontierSD v2, §§4–5 and Table 1](https://arxiv.org/html/2611.40408v2) combines localized teacher feedback with full-trajectory GRPO. The [review](../papers/2026/frontiersd.md) identifies imported baselines and evaluation seeds. The comparison does not isolate the value of localization at equal total cost.
- **Source inspection.** The [implementation matrix](../resources/training-support.md) documents different objectives behind similar trainer names. It supplies no runtime measurements or independent reproduction.

### Open problems and research hypotheses

| Open problem and nearest evidence | Hypothesis to test | Result that would weaken it |
| --- | --- | --- |
| Does useful context survive a control for length and style? [OPSD Automatisation](../papers/2026/opsd-automatisation.md), [SDFT App. A.2, Fig. 7](https://arxiv.org/html/2601.19897v2) | Correct privileged evidence shifts teacher scores toward valid continuations more than matched unrelated context. Start with the [frozen scoring study](../experiments/teacher-context.md). | The shift disappears on a held-out operation or is equally large for unrelated evidence. |
| Does the curriculum add value beyond longer training? [Cirrus-Search](../papers/2026/cirrus-search.md), [EvoSynth](../papers/2026/evosynth.md) | Policy-guided selection outperforms a fixed mixture from a common checkpoint at equal total cost. | Continued training on the fixed pool recovers the apparent gain. |
| Can a teacher improve independently of the recipient? [TT-RSI](../papers/2026/tt-rsi.md), [FrontierSD](../papers/2026/frontiersd.md) | Later rule generators improve a fresh recipient more than earlier ones on the same saved prefixes. | The gain requires inherited weights, a larger archive or more teacher tokens. |
| Which partner explains an interaction? [HarnessAdapt-RL](../papers/2026/harnessadapt-rl.md), [JoMoHa](../papers/2026/jomoha.md) | Pair-aware selection reduces regressions on unseen task families at fixed validation cost. | A simpler independent gate matches the [paired selector](../research/model-harness-compatibility.md) at equal coverage. |

These are proposed comparisons. No novelty, generality or performance advantage is established. Use the [evaluation protocol](../experiments/evaluation-protocol.md) to distinguish an inconclusive result from evidence against a practically useful effect.
