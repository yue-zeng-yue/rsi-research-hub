# SpatialDarwin

**Review date:** 2026-12-04. **Evidence:** Primary full text inspected; all reported experiments are author results.

## Full Paper Title

SpatialDarwin: Harness Evolution for Spatial Reasoning.

## Authors and Affiliations

Shwetha Ram, Fabian Caba Heilbron, and Pankaj Nathani, all affiliated with Adobe in v1.

## Publication Date

First submitted on 2026-12-02 at 18:55:16 UTC. The only listed revision at inspection was v1, submitted at the same time.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed publication: Not verified; no matching official venue record was found in the date-bounded exact-title search.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.04338), [v1 full text](https://arxiv.org/html/2612.04338v1), and [arXiv DOI](https://doi.org/10.48550/arXiv.2612.04338). The identifier resolved to the preprint at inspection; arXiv labels registration pending. It is not a proceedings DOI.

## Official GitHub Repository

Not verified. The paper links an [author project page](https://spatialdarwin.github.io/); neither it nor the versioned paper identified a runnable paper-specific implementation. GitHub Copilot executes the authors' editor but is not a code release for the benchmark runner.

## Research Problem

Can a harness evolved around a frozen vision-language model improve multi-image spatial reasoning beyond an unevolved harness with the same starting capabilities, while transferring across tasks or policy models? The editable object is the policy's external problem-solving procedure, not the policy weights or the evolver itself.

## Methodology and Algorithm

Section 3 and Algorithm 1 separate the task policy from the coding evolver. Starting from a minimal harness, each candidate is evaluated on the source training questions. The evolver receives training examples, reference answers, trajectories, tool traces, and accumulated candidate history, then revises the prompts, tools, or workflows permitted in that condition. Validation assesses candidates but supplies no feedback to the editor. At the end, the highest-validation-accuracy candidate in each run is selected, with earlier iteration preferred on ties; test and transfer sets are outside the evolution workspace. The prompt-only setting allows a single policy call, the tools setting starts with reconstruction, segmentation and 3D lifting, and the code setting additionally allows question-scoped computation. This is fixed-evolver search, not an editor-succession loop.

## Key Contributions

The study compares progressive editing surfaces under matching seed capabilities, tests source-grouped holdouts and frozen transfers, and separates inference usage from evolution usage. Its tool analysis (Section 4.4 and Appendix G) identifies classical spatial procedures expressed as reusable tools and workflows. This is evidence that search can elicit usable procedures, not evidence that the underlying geometry was invented or that the editor became more capable.

## Experimental Setup

Section 4.1 uses GPT-5.6 Sol as both the frozen task policy and the separate fixed coding evolver in the main experiment. MMSI-Bench is divided into 100 training, 200 validation, and 700 test questions, with shared images and scene sources kept within one split. Each of three independent evolutions permits ten edit iterations; the selected artifacts are evaluated on the same test questions. Seed performance uses three evaluations of one fixed harness, not three independently optimized seeds. Cross-benchmark and cross-policy tests reuse best-on-validation source artifacts without target tuning. Exact provider snapshots and task manifests beyond the paper description are Not verified.

## Benchmarks and Baselines

MMSI-Bench measures multiple-choice option accuracy. The matched starting controls retain the same task policy and initial tool or code access. Table 2 reruns AlloSpatial, GCA, MSSR, and SpatialClaw using GPT-5.6 Sol on the same held-out panel, rather than copying published scores. SpatialClaw is evaluated with its 30-step cap and a separate three-step variant. The test-time compute comparator votes over 16 runs of the corresponding seed. Table 3 reports frozen transfer to MindCube Tiny, BLINK, ERQA, CV-Bench 3D, and SPAR-Bench-Tiny; Table 4 instead keeps the MMSI panel and changes the policy. These are separate transfer axes, not a fully crossed test.

## Quantitative Results

- **Source test, Table 1:** Frozen Sol on 700 held-out MMSI questions, ten edit iterations, mean accuracy across three independent selected evolutions versus three fixed-seed passes: prompt only 52.95% to 60.62%, prompt and tools 62.24% to 66.43%, and prompt, tools and code 63.43% to 69.29%. Sample SDs for the final pair were 0.99 and 0.65 percentage points, respectively.
- **Inference cost, Tables 2 and 5:** On the same panel and policy, the 10-iteration full harness scored 69.29% versus 70.57% for full-budget SpatialClaw, at 27,379 versus 337,506 provider-reported input plus output tokens per question. The 16-sample seed vote scored 66.86% at 308,525 tokens per question. Section 4.3 reports approximately 92 million one-time tokens per evolution for training evaluation, validation evaluation and the editor combined, implying roughly 300 queries to amortize that search against SpatialClaw at these usage rates. This is token accounting, not a latency, currency, or accuracy-equivalence result.
- **Frozen transfer, Tables 3 and 4:** The selected Sol full harness improved on its corresponding seed on all five spatial test sets; on BLINK's 1,901 questions accuracy was 77.17% versus 87.53%. With the same MMSI test panel, the unchanged Sol-derived full harness improved all five target policies against their own seeds; GPT-6 Astra obtained 72.43% versus 84.43%. These are selected-artifact comparisons, not means across independent transferred evolutions.
- **Additional search, Appendix A.2 and Table 10:** Continuing the same three Sol full-harness runs to 20 edits raises the selected mean MMSI accuracy from 69.29% to 70.79%. The larger search uses a separate tuning budget, and the result does not establish statistical superiority to SpatialClaw.

## Limitations

Section 5 notes that source-disjoint evaluation does not rule out prior exposure by proprietary models. Review assessment: three search runs and selected transfer artifacts do not establish the stability of transfer across new search seeds. The baseline comparisons do not match all inference, vision-tool, and lifecycle costs. Transfer in one vision domain does not show generic transfer or better improvement capability.

## Reproducibility

The original preprint, project page, protocol, reported per-run trajectories, and example evolved prompts in Appendix H were inspected. An official runner, complete candidate histories, exact evaluation manifests, and executable artifact versions are Not verified; the paper and project do not provide enough to pin a reproduction. No experiment was executed.

## Open Research Questions

Following [TransHarness](transharness.md) and this study, test a preselected frozen harness on crossed policy and task-family holdouts at matched inference and vision-tool cost. Compare each arm with the same seed capabilities and report paired wins and regressions. A gain limited to the source model family or disappearing after cost matching would narrow the deployment claim; such a test would still not establish editor improvement.
