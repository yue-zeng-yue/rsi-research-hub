# Case Study: An LLM-Authored Weight Edit

**Experiment date:** 2026-11-27. **Hub audit date:** 2026-12-01. **Evidence status:** executed teaching experiment; archived computation replayed locally. This is a repository-authored example, not an independent reproduction of a paper result.

## Artifact and roles

The companion is [selfwrite-weight-editing-lab](https://github.com/yue-zeng-yue/selfwrite-weight-editing-lab), pinned to commit [`8c0f214`](https://github.com/yue-zeng-yue/selfwrite-weight-editing-lab/tree/8c0f21469f6305fceef3d5d1e63b07a1f033beae). Its [report](https://github.com/yue-zeng-yue/selfwrite-weight-editing-lab/blob/8c0f21469f6305fceef3d5d1e63b07a1f033beae/results/live-2026-11-27/REPORT.md) and [raw archive](https://github.com/yue-zeng-yue/selfwrite-weight-editing-lab/blob/8c0f21469f6305fceef3d5d1e63b07a1f033beae/results/live-2026-11-27/run.json) contain the evidence summarized here.

| Role | This experiment |
| --- | --- |
| Target | A two-layer linear binary classifier with explicitly specified initial weights |
| Editor | An external Codex-served LLM; requested identifier `gpt-6-astra`, low reasoning effort |
| Update operator | A validated JSON program specifying rank-one additions or output projections |
| Evaluator | Deterministic classification correctness on a gate, followed by a final held-out test |
| Retained state | Accepted target weights, previous aggregate outcomes, and the best accepted program |

The editor is fixed and distinct from the target. It does not receive the target's changed parameters as its own model weights. The provider did not separately attest a model revision: **Not verified**. The target uses no gradient-based training. No generated Python program is executed; a trusted interpreter implements the permitted tensor operations.

## Task and information boundary

The two input coordinates are synthetic. The label follows the sign of the first coordinate; the second is irrelevant. The initial effective score is `x_1 + 0.8 x_2`, deliberately exposing a simple nuisance-feature error. The task is constructed to be transparent, not to approximate language-model reasoning difficulty.

Seed 17 produces 96 screen, 128 gate, and 256 test examples. The editor receives current weights, screen examples and labels, predictions, activation summaries, and previous aggregate feedback. Gate and test examples are excluded from its prompt. Every valid candidate is evaluated once on the gate; the first maximum strictly positive gain is accepted. Initial and final test performance are calculated only after all selection rounds finish.

## Observed outcome

Three actual model requests returned one candidate each. The first was invalid; the next two were accepted. These requests are one search trajectory, not three independent experimental replications.

| State | Screen correct | Gate correct | Final audit correct |
| --- | ---: | ---: | ---: |
| Initial | 65/96 | 86/128 | 175/256 |
| After round 1 | 65/96 | 86/128 | Not evaluated during selection |
| After round 2 | 78/96 | 109/128 | Not evaluated during selection |
| After round 3 | 87/96 | 117/128 | 237/256 |

The final test change is **68.36% to 92.58%**, or **24.22 percentage points**. Nineteen test examples remain incorrect. These are single deterministic predictions, not avg@4 or pass@4.

## What the model actually changed

In round 2, the editor supplied readout factors `left = [1]` and `right = [0.0695, -0.1074]`, together with a rank-one representation update. The readout changed from `[1, 0.8]` to approximately `[1.0695, 0.6926]`. These values came from the recorded LLM response, not a predefined proposal bank.

After both accepted updates, the effective input-to-score coefficients were approximately `[1.21805750908, 0.24044565056]`. The nuisance coordinate's influence decreased. This provides a direct arithmetic explanation for the observed behavior without claiming that the editor discovered an interpretable feature in a language model.

The first proposal illustrates a separate point. It claimed to fit the allowed budget, but its readout displacement had relative Frobenius norm `0.100001249992`, exceeding `0.1`. The interpreter rejected it before gate evaluation. The next round received unchanged weights and aggregate no-improvement feedback, not the textual rejection reason. Numerical validation, rather than the model's explanation, determined admissibility.

## Rejected work, numerical reliability, and cost

The companion preserves an earlier complete run and an interrupted attempt in its [execution ledger](https://github.com/yue-zeng-yue/selfwrite-weight-editing-lab/blob/8c0f21469f6305fceef3d5d1e63b07a1f033beae/results/README.md). The earlier run reached 100% on the test but preceded a guard correction; the interrupted attempt timed out on its third model request. The final reported run is retained despite its lower score. These are not independent data-seed replications.

The guard checks actual stored `W_after - W_before`. An extreme add-then-subtract sequence can lose information through floating-point rounding even when nominal update factors cancel. Checking only their symbolic sum would miss that displacement. Separately, accurate summation with `math.fsum` made strict replay consistent across the checked Python versions. These are software reliability findings, not new RSI algorithms.

The final successful requests reported 59,043 input tokens and 1,123 output tokens. Cache and reasoning counters are recorded separately and should not be added as if necessarily disjoint. These totals exclude the preliminary run, interrupted attempt, and connectivity check; usage for the timed-out request is **Not verified**. Complete monetary cost and GPU-hours are **Not verified**, so this case does not establish efficiency over training.

## Recheck without generating new candidates

The following commands pin the published companion and replay its recorded proposals. They make no new model request.

```bash
git clone https://github.com/yue-zeng-yue/selfwrite-weight-editing-lab.git
cd selfwrite-weight-editing-lab
git checkout --detach 8c0f21469f6305fceef3d5d1e63b07a1f033beae
python3 -m unittest discover -s tests -v
python3 -m weightlab replay \
  --input results/live-2026-11-27 \
  --output runs/hub-audit
```

Use a new output directory for each replay. On 2026-12-01, the local recheck passed all 26 tests and reproduced the archived decisions, weights, and metrics exactly on Python 3.13.3. The archive SHA-256 is `fa29a2f8a7b75e7eee0cfa486a503eb5c2ddef39dfb4161c787bdf416b544087`. This check did not rerun live inference. The [audit ledger](../../data/companion-audit-2026-12-01.json) records its scope.

## What remains unestablished

There is no same-budget training, random-proposer, or fixed-rule comparator, no new task-family evaluation, and no common-target initial-versus-later editor comparison. The result demonstrates that a real LLM generated useful parameter changes for this small target under the stated protocol. It does not demonstrate recursive self-editing of an LLM, a progressively better editor, or a reproduction of [SelfWrite](../../papers/2026/selfwrite.md).

The [update-route guide](../../docs/parameter-update-routes.md) specifies the distinct controls needed for those claims. Phase 2 of the [roadmap](../../ROADMAP.md) remains a planned benchmark comparison.
