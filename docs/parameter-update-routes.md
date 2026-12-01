# Parameter Updates in RSI: RL, SFT, and Direct Editing

**Synthesis checked:** 2026-12-01. This guide organizes already reviewed methods; it does not add papers or extend the literature search window. Paper findings remain author-reported. The linked [teaching case](../experiments/reports/2026-11-27-llm-weight-editing.md) has a separate execution and replay record.

## Separate the improver from the update operator

An improvement loop can decide what to change while a different mechanism computes the numerical parameter update. Identify four objects before comparing systems: the target model, the proposal-producing editor, the update operator, and the evaluator. Retaining a stronger target does not establish that the editor or update operator has improved.

| Route | What the outer loop can select | What writes the target weights | Essential evidence |
| --- | --- | --- | --- |
| Reinforcement learning | Tasks, harness, rewards, rollout allocation, training settings | Gradient updates from a reward-based objective | Reward validity, policy/harness versions, held-out outcomes, complete sampling and training cost |
| Supervised fine-tuning | Teacher instructions, examples, filters, mixture, training settings | Gradient updates fitting selected demonstrations | Data lineage, rejected-example denominator, teacher access, checkpoint selection, evaluation separation |
| Direct editing | Target modules, directions, numeric factors, edit programs | Explicit tensor arithmetic producing a parameter displacement | Actual stored displacement, validation constraints, candidate outcomes, unchanged-target comparison |

These are update routes, not a ranking of intelligence, efficiency, or strength of recursion. A system can use more than one route.

## Three concrete anchors

| Reviewed work | Mechanism relevant to this guide | State boundary |
| --- | --- | --- |
| [Knowledge in the Harness, Reliability in the Weights](../papers/2026/knowledge-harness-reliability-weights.md) | Rule revision followed by multi-turn GRPO LoRA updates | The base model remains the editor; improved target weights do not establish a progressively improved editor |
| [AutoMaster](../papers/2026/automaster.md) | Skill-guided teacher demonstrations and selection feed student SFT | The teacher is fixed and each student training round restarts from the same initial checkpoint |
| [SelfWrite](../papers/2026/selfwrite.md) | The current model writes a program constructing low-rank edits, with acceptance on a hidden gate | Accepted weights are merged into the model that proposes the next generation |

Primary locators: [co-evolution v1, Sections 4.1–4.4](https://arxiv.org/html/2611.15268v1); [AutoMaster v2, Section 3](https://arxiv.org/html/2611.26510v2); [SelfWrite v1, Section 3](https://arxiv.org/html/2611.29513v1). These bounded checks support the distinctions above; the existing reviews retain their original metadata and reproduction status.

## Follow the numerical update

For an RL or SFT route, an editor can choose useful data or settings while the optimizer still computes the update from derivatives. The important questions include whether the proposed recipe is better under matched resources and whether its feedback overlaps evaluation. Improving the training data is valuable, but it does not by itself demonstrate a new optimizer.

A direct update can instead be represented as `W_new = W + B A`, with a program computing the factors. The low-rank representation alone does not tell us whether the factors were trained, constructed analytically, or emitted by a model. Record how the numbers were produced.

For example, a unit output direction `d` and scalar `0 < alpha <= 1` define `delta_W = -alpha d d^T W`. Choosing `B = -alpha d` and `A = d^T W` realizes that intervention with rank-one factors. It reduces the matrix output along `d`; it does not automatically identify a causally harmful feature. Contrasts between successful and failed examples can be confounded by class balance, difficulty, or trajectory length.

The accompanying [worked experiment](../experiments/reports/2026-11-27-llm-weight-editing.md) shows another possibility: an external LLM supplies numeric factor vectors directly. The resulting patch can be inspected independently of its verbal rationale.

## Read an update claim in five passes

1. **Trace the starting state.** Does each round inherit the target, restart it, or switch to a different model? Does the editor inherit any changed parameters?
2. **Trace the evidence.** Which examples, labels, diagnostics, validation scores, and past programs are visible to proposal generation? Repeated validation feedback is part of the search information.
3. **Trace the arithmetic.** Identify the gradient step or explicit tensor operation. Record precision, adapter scaling, and actual stored displacement after merging.
4. **Trace admission.** Preserve invalid, rejected, and unselected proposals. A positive selection score is not automatically a significance test or evidence of no regression elsewhere.
5. **Trace the final claim.** Keep task performance, generalization, editing capability, and total cost as separate measurements.

For cost comparisons, include proposal inference, diagnostic forwards, teacher calls, failed programs, gate evaluations, target optimization, and checkpoint handling. Removing backpropagation from one stage does not remove the rest of the improvement loop's cost.

## Controls that answer different questions

The following are proposed evaluation controls, not completed studies or additional algorithm proposals.

| Question | Controlled comparison | What a positive result would support |
| --- | --- | --- |
| Did the retained patch help? | Original versus edited target on the same untouched examples | Benefit of that patch on that evaluation |
| Did the LLM improve proposal quality? | LLM versus fixed or random proposers using the same operators and complete budget | Benefit of this proposal policy in that search space |
| Did the editor become better? | Initial versus later editor on one common target checkpoint, with identical archive access | Improvement of the editor under that information boundary |
| Did target changes make editing easier? | Hold the editor fixed; compare its edits of initial and later targets | An effect of the target state, rather than an editor change |
| Does the improvement transfer? | Freeze selection and evaluate an excluded task family | Transfer beyond the search distribution |

A useful editor-by-target design evaluates `(initial editor, initial target)`, `(later editor, initial target)`, `(initial editor, later target)`, and `(later editor, later target)`. Keep archive access fixed or make it a separate experimental factor. Otherwise, better memory can be mistaken for better model parameters.

Use the [evaluation protocol](../experiments/evaluation-protocol.md) for budgets and holdouts, and the [model RSI guide](model-rsi.md) for training objectives. The small companion is a place to inspect mechanisms; it does not satisfy the hub's benchmark-reproduction milestone.
