# Which layer improved the classifier?

On December 2, 2026, we measured the two accepted programs in the [LLM weight-editing case](2026-11-27-llm-weight-editing.md). Each program changed both the representation matrix and the readout vector. On 2,560 fresh examples, applying the representation step alone corrected more predictions than applying the readout step alone in both rounds. Applying both steps together corrected the most. These comparisons concern four specific steps proposed by one fixed external LLM for one two-layer linear classifier.

## What was held fixed

Each comparison starts from the weights immediately before that round. We evaluated four versions on identical inputs: the starting checkpoint, each of its two single-module edits, and the full recorded program in its original order. Round 3 always starts from the accepted **full** round 2 checkpoint. The interpreter enforces the original displacement limits for every applied edit. Round 1 had no accepted program. All decisions and programs come from the [pinned November 27 archive](https://github.com/yue-zeng-yue/selfwrite-weight-editing-lab/blob/8c0f21469f6305fceef3d5d1e63b07a1f033beae/results/live-2026-11-27/run.json).

We used the original 256 test examples (seed 17) for retrospective comparison and generated ten additional test panels of 256 examples each (seeds 18 through 27) with the same task generator. All arms used the same panels. The label is the sign of the first input coordinate. The fixed programs were evaluated directly, with zero new model requests, training steps, or gate-based selections.

## Correct predictions on paired examples

Parentheses give the net gain over the starting checkpoint **in that round**. Every changed prediction in these panels corrected a previous error. The [per-seed counts](2026-12-02-weight-edit-ablation.csv) record corrections and regressions separately.

| Round | Applied steps | Original panel (out of 256) | Ten fresh panels (out of 2,560) |
| --- | --- | ---: | ---: |
| 2 | Unchanged | 175 | 1,827 |
| 2 | Readout only | 185 (+10) | 1,951 (+124) |
| 2 | Representation only | 194 (+19) | 2,004 (+177) |
| 2 | Both | 206 (+31) | 2,121 (+294) |
| 3 | Unchanged | 206 | 2,121 |
| 3 | Readout only | 218 (+12) | 2,231 (+110) |
| 3 | Representation only | 224 (+18) | 2,271 (+150) |
| 3 | Both | 237 (+31) | 2,383 (+262) |

The representation-only arm corrected more examples than the readout-only arm on **each of the ten fresh panels** in each round. Relative to their respective starting checkpoints, the joint edits corrected 24–36 examples per fresh panel in round 2 and 16–29 in round 3. Across the full two-round trajectory, accuracy on the pooled fresh panels rose from 71.37% to 93.09% (+21.72 percentage points).

## Why the individual gains need not add up

Consider archived example `test-0009`, with coordinates `[-0.234913, 0.471916]` and true label −1. At the start of round 2 its score was +0.14262, giving the wrong sign. The readout step alone lowered the score to +0.07561. The representation step alone lowered it to +0.04778. Applying both lowered it to −0.01923 and corrected the prediction. A step can move the score toward the label without receiving any credit under an accuracy metric.

On the fresh panels the round 2 gains were +124 and +177 individually and +294 together. The interaction on the count scale was `294 - 124 - 177 = -7`. In round 3 it was `262 - 110 - 150 = +2`. These values combine overlapping corrections and cases that cross the decision threshold only after both edits. Individual gains therefore do not uniquely allocate the joint improvement to layers.

The ten extra seeds vary the examples drawn from the same synthetic distribution. All ten share the same edited weights and proposal history. Estimating variability across editors, training runs, or task families would require additional runs at those levels.

## Reproduce the eight comparisons

Run from the hub root with Git and Python 3.11 or later (analysis run with Python 3.13.3). The script imports the pinned companion's interpreter and evaluator, checks the archive's SHA-256, replays its original selections, and checks that each full arm recovers its archived endpoint. The output contains one row per round, variant, and panel. The last command compares all 88 rows and the header byte for byte.

```bash
lab_dir=$(mktemp -d)
git clone --quiet https://github.com/yue-zeng-yue/selfwrite-weight-editing-lab.git "$lab_dir"
git -C "$lab_dir" checkout --quiet --detach 8c0f21469f6305fceef3d5d1e63b07a1f033beae
PYTHONPATH="$lab_dir" python3 experiments/ablate_weight_edits.py > "$lab_dir/ablation.csv"
diff -u experiments/reports/2026-12-02-weight-edit-ablation.csv "$lab_dir/ablation.csv"
```
