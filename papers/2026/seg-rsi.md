# Seg-RSI: Harness–Tool Co-Evolution for Reasoning Segmentation

**Reviewed:** 2026-12-06 · **Evidence:** primary full text; author-reported results; independent execution not performed.

## Full Paper Title

*Seg-RSI: Harness–Tool Co-Evolution for Reasoning Segmentation*. The arXiv record uses a hyphen in “Harness-Tool”; the v1 title page uses an en dash.

## Authors and Affiliations

Xingyu Qian, Jiayang Xu, Yuelin Zhang, Songyou Li, Yufei Li, Jiacheng Cen, and Wenbing Huang: Renmin University of China. Dan Shen, the seventh author: Chinese People’s Liberation Army General Hospital. Affiliation mapping follows the v1 title page.

## Publication Date

First public arXiv submission: 2026-12-03 13:09:17 UTC (v1). The reviewed version is v1; no later version was listed at the review cutoff.

## Venue or Preprint Status

arXiv preprint, cs.CV. Peer-reviewed venue: **Not verified**; the primary record did not identify one and the targeted title search did not establish acceptance.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.05647), [reviewed v1 full text](https://arxiv.org/html/2612.05647v1), [arXiv-issued DOI](https://doi.org/10.48550/arXiv.2612.05647) (registration marked pending on the source record).

## Official GitHub Repository

**Not verified.** No author-linked paper-specific runnable implementation was identified in the inspected record, full text, or targeted title search. References to SAM2 and the compared systems are not a Seg-RSI release.

## Research Problem

Errors in reasoning segmentation can originate in localization, construction of spatial prompts, mask generation, or mask selection. Updating the harness changes the boxes and points supplied to the segmentation tool; updating the tool changes the masks and confidence scores that the harness receives. The paper asks whether repeatedly adapting these two components to each other improves mask quality with a fixed vision-language model.

## Methodology and Algorithm

Sections 3.1–3.4 and Appendices B–D define a bounded alternating loop. The editor inspects training trajectories, tests alternative spatial inputs, and records diagnoses, alternative explanations, target cases, and anchor cases. It proposes an executable harness revision under a fixed host interface. An eligible harness is admitted only if it strictly improves complete-system development gIoU with the tool fixed. Annotation-assisted interventions are offline evidence, not features available during deployment.

The retained harness generates a fresh spatial-prompt pool. Decoder training alternates ground-truth boxes with agent prompts whose boxes overlap the ground-truth bounding box by at least 0.7 IoU, with a ground-truth fallback if no agent examples qualify. The mask decoder is updated with supervised Dice and binary cross-entropy losses on the best candidate plus score calibration against candidate IoU. The image and prompt encoders remain frozen. Identical development prompts are replayed over checkpoints; the nominated checkpoint must then improve full-agent development gIoU with the new harness fixed. The retained pair generates the next round's training experience. The fixed editor's weights and the frozen executor's weights are not updated.

## Key Contributions

The paper combines evidence-guided harness edits with supervised, behavior-conditioned tool training and tests whether refreshing the interaction data outperforms a staged update with a fixed prompt pool. It also distinguishes tool improvement under identical inputs from benefit after the agent reacts to changed tool outputs. This is bounded harness–tool co-adaptation using labels, not autonomous foundation-model retraining or evidence that an editor learns to edit better.

## Experimental Setup

The agent and editor use deepseek-flash at temperature zero; the initial tool is SAM2 Hiera-Large. ReasonSeg Train supplies both evolution traces and supervised prompt–mask data. ReasonSeg Dev selects versions and screens decoder checkpoints; the final pair is frozen for ReasonSeg Test and transfer benchmarks. Appendix C specifies ten rounds, at most one harness proposal per round, up to 20 turns per editor phase, and up to 12 investigation requests per round. Agent episodes allow up to four VLM calls and three SAM calls, with a 2,048-token response limit. Each decoder stage runs 1,024 AdamW steps at batch size eight, mixing 4,096 ground-truth and 4,096 agent-sourced prompts, and screens five checkpoints. Independent run count, complete token bill, device-hours, and realized search spend: **Not verified**; the source supplies caps and training settings rather than an auditable cost ledger.

## Benchmarks and Baselines

Table 1 compares the selected pair with the initial harness and original SAM2 on ReasonSeg Test, ReasonSeg-X, SGDR, and LensBench, and separately on five medical image datasets without medical-specific adaptation. Adapted Self-Harness and RRSI use SAM2; EVOL-SAM3 uses a different VLM and segmentation model and is not an equal-budget control. Table 2 and Appendix D provide harness-only, tool-only, agent-prompts-only, and staged comparisons. The authors describe matched training budgets for these variants; a matched accounting of editor calls, screening, and realized end-to-end cost was not verified.

## Quantitative Results

In Table 1(a), against the initial harness and SAM2 under the stated deepseek-flash setup, the ten-round selected pair improves ReasonSeg Test gIoU from 60.02% to 63.40% and cIoU from 52.05% to 58.98%. On the three transfer datasets without additional adaptation, the mean gains are +1.79 and +4.04 percentage points respectively; equal-weight averages including ReasonSeg Test are +2.19 and +4.77 points. gIoU is the mean task-level IoU; cIoU pools intersections and unions. These are point estimates; uncertainty across independent search runs was not reported.

Under the author-described matched training budget, Table 2 puts recursive versus staged gIoU at 63.40% versus 62.02% on ReasonSeg Test and 46.17% versus 42.58% on ReasonSeg-X. Table 3 shows that only four of ten nominated decoder checkpoints improve full-system ReasonSeg Dev gIoU and are admitted; the last rejected checkpoint scores 65.06% versus its retained reference's 67.72%. These are development selection results, not repeated test gains or a measure of editor competence. Table 1(b) transfers the frozen pair to five medical datasets; benchmark overlap scores are not clinical safety or utility evidence.

## Limitations

Generalization is evaluated for one executor/editor family, one segmentation-tool lineage, and evolution on one dataset. Strict improvement on repeatedly used development data is a selection rule, not a significance test. Per-task or seed-level uncertainty, all-in economic cost, and independent data provenance checks across benchmarks are not established. Better final scores and a better result than the reported staged baseline do not alone isolate the effect of recursion from selection opportunities or resource allocation. No separate limitations section was identified; these are review judgments based on the reported design.

## Reproducibility

Sections 3–4, Tables 1–3, and Appendices A–D were inspected. The public paper specifies a host interface, component budgets, losses, and data roles, but the exact API snapshot, executable harness history, candidate artifacts, and rerunnable selection pipeline were **not verified**. No model calls, clinical validation, or independent experiment were performed.

## Open Research Questions

At identical realized editor, tool-training, and evaluation costs, does refreshing prompts outperform a frozen matched prompt pool over independent trajectories? A crossed evaluation of initial and evolved harnesses against initial and evolved decoder checkpoints can separate component main effects from partner compatibility. Comparing initial and evolved editing policies on the same sealed targets would be a distinct meta-RSI experiment; it is not established by the current study.
