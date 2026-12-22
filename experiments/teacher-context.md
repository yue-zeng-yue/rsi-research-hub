# Does privileged context improve teacher scores?

**Proposed diagnostic. No execution or training.** The [training landscape](../docs/training-landscape.md#which-experiment-would-change-the-conclusion) motivates a cheap test before implementing a full Self-OPD loop. The [OPSD objective](https://arxiv.org/html/2601.18734v3) uses a privileged teacher on student prefixes. [OPSD Automatisation](../papers/2026/opsd-automatisation.md) varies that context and reports different downstream outcomes. This study isolates the first answer position, where the completion prefix is empty. It cannot estimate a student update, multi-token behavior or recursive improvement.

## Frozen protocol

Use [Qwen2.5-0.5B-Instruct and its tokenizer](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct/tree/7ae557604adf67be50417f59c2c2f167def9a775) at the linked revision. Use Transformers 4.46.3, PyTorch 2.5.1, eager attention, float32, batch size one, evaluation mode, no gradients or sampling. Record hardware, package lock, prompt token hashes and per-item log probabilities. Use the checkpoint's chat template with one user turn and `add_generation_prompt=True`. Keep the default system message fixed.

Enumerate ordered pairs of digits `a,b` from 0 to 9, with `a` outermost. Use addition for development and reserve subtraction for a single audit after freezing code, thresholds and inputs. Compute `y = (a op b) mod 10` in 0–9. Grouping by operation tests transfer of the scoring intervention across these two operations only. No corpus or external grader is required.

Use exactly this user message, replacing the bracketed fields with decimal digits and the operator with `+` or `-`. The second line is omitted in the unassisted condition.

```text
Return ( [a] [op] [b] ) modulo 10 as one digit from 0 to 9.
The answer modulo 5 is [r].
Answer with the digit only.
```

For each problem, evaluate the unassisted prompt, all five values of `r` from 0 through 4, and an answer-revealing positive control replacing the second line with `The answer is [y].` The correct partial hint leaves two possible digits. The mean over all five hints is the exact expectation for an independent uniform hint, including chance matches. The four incorrect hints form a corruption ablation. Never use a hint in a claimed student evaluation.

For example, `3 - 7` has target 6. The truthful hint is 1, consistent with 1 or 6. The full-answer control tests whether the model can use directly supplied information. Require equal input lengths among the five partial hints for each pair, and verify that each answer digit is one token at this boundary. Stop on truncation, alignment failure, nonfinite logits or any repeated input with different scores beyond 0.0001 nats.

## Decision rule and budget

- Score the correct digit by its natural log probability over the full vocabulary. Record unconstrained top-one accuracy, invalid-token rate and regressions from the unassisted condition. Record the ten digit logits separately for auditing.
- For each subtraction item, subtract the mean uniform-hint log score from the truthful-hint score. Average these paired differences over the complete 100-item panel. Also compare truthful hints against the unassisted prompt to rule out an apparent benefit caused solely by misleading controls.
- Report gains separately for targets 0–4 and 5–9. On the first half the hint is literally the answer. On the second half report how often the model copies the hint, and the change in the log odds of the correct digit against that copied digit relative to no hint. Report all ten first-operand means and the range of leave-one-first-operand-out estimates. This is an exhaustive finite panel with deterministic scoring. These sensitivity summaries provide no confidence interval for unseen tasks or training seeds.
- Require a mean gain of at least 0.05 nats over uniform hints, a positive truthful-minus-uniform gain on targets 5–9, a positive gain over no hint, positive leave-one-block-out gains over uniform hints and no drop in top-one accuracy versus no hint. These are proposed screening thresholds. If the full-answer control fails to improve mean log score over no hint, report an inconclusive assay. Otherwise, failure of any threshold ends this route for this checkpoint.
- Cap the study at 1,400 scored prompts plus 14 repeat checks (repeat all seven prompts for the first pair of each operation), 128 input tokens per prompt, two local CPU-hours and zero paid calls. Stop at the first cap and mark incomplete results as such. These limits are design choices, not measured costs.

A positive screen would justify testing richer evidence on sampled prefixes. A subsequent training study would still require matched off-policy SFT, no-update and unprivileged controls, several independent training seeds, a new sealed family and [whole-loop cost accounting](evaluation-protocol.md). No training decision follows automatically.
