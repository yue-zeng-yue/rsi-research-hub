# Waiting for Gödel

**Review date:** 2026-12-04. **Evidence:** Primary full text inspected; experiments below were reported by the authors, not rerun for this review.

## Full Paper Title

Waiting for Gödel: Do Self-Improving Agents Improve at Improving?

## Authors and Affiliations

Anja Surina (Inherent Laboratories and EPFL), Thomas Foster, Louis Kirsch, and Edward Hughes (the latter three at Inherent Laboratories in v1).

## Publication Date

First submitted on 2026-12-03 at 17:55:15 UTC. The inspected v1 is the only revision identified at review time.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed status: Not verified; the preprint and exact-title venue discovery did not identify a proceedings record.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.06167), [v1 full text](https://arxiv.org/html/2612.06167v1), and [arXiv DOI](https://doi.org/10.48550/arXiv.2612.06167). The DOI is a preprint identifier; the arXiv record labels registration pending.

## Official GitHub Repository

Not verified. The paper documents the method and examples but does not identify a runnable release of the new experiments. Its link to [Hyperagents](https://github.com/facebookresearch/HyperAgents) is the upstream implementation used for the separate baseline ablation, not a release of this study.

## Research Problem

Determine whether self-modification improves the process of proposing useful edits, rather than merely creating a better task solver. A rising task-score trajectory confounds the editor's ability with the changing target's ease of improvement and accumulated solver changes.

## Methodology and Algorithm

Sections 2–3 and Appendix C distinguish an editor from the repository it modifies. An archive records each agent's validation reward, lineage and a local editor advantage. For an expansion, a parent edits itself, then its child independently edits a fresh copy of that parent under the same external history and edit budget. The difference in post-edit scores estimates the local child-versus-parent advantage. The next parent is sampled using ranks for both reward and advantage, penalizing heavily expanded parents. The agent repository can change both its task and editor behavior, while task definitions and model weights remain fixed.

After the run, the evolved editor with highest mean descendant reward among eligible archive members is compared with the initial editor. Both edit the same archived targets from fresh copies and get the same target-specific history and budget. The resulting score contrast holds target and supplied evidence fixed, but does not isolate which component of the editor changed or establish long-run feedback.

## Key Contributions

The multi-target editor swap turns improvement ability into a direct comparison separate from a best-so-far task curve. The work also demonstrates how the strength of a fixed-editor comparator can depend on whether it is explicitly directed to available evidence. A local positive editor advantage does not by itself imply a sustained recursive loop.

## Experimental Setup

Section 4.1 uses Kimi-K3, Kimi-K3.1-Pro, and GLM-5.3-Flash as both editor and task model in their respective runs; Claude Sonnet 5.5 and Claude Opus 5.5 serve only as editors with GLM-5.3-Flash as task model. Polyglot, Terminal-Bench 2.0, and the ARC-Interactive community corpus split into 112/112, 44/45, and 126/126 train/validation tasks, respectively (Appendix A.7). Editors can see training trajectories and aggregate validation scores, but not individual validation traces. Task-generation limits are 20 expansions for Polyglot and ARC-AGI-3 and 10 for Terminal-Bench. In each final swap, three targets spaced over archive reward each receive three edits per editor under a matched edit cap and identical supplied history. Equality of realized total token or dollar spend is not established.

## Benchmarks and Baselines

Polyglot uses language-grouped exercises graded by hidden unit tests. Terminal-Bench 2.0 uses the paper's 89 tasks and their task-local verifiers. The ARC experiment uses the pinned ARC-Interactive community corpus, grouped by game family and scored by fraction of levels completed; it is not the hidden official ARC-AGI-3 leaderboard. The no-edit target and the initial editor on the same target are comparisons in the editor swap. The separate Hyperagents ablation compares full evolution with fixed editing in paper review and robotics reward design under each of three starting prompts (Section 4.4 and Appendix A.8).

## Quantitative Results

- **Figures 3–4:** For the five model configurations and three train/validation panels above, author-reported best-so-far validation reward rises from the initial agent. The fixed-target comparison averages post-edit validation reward differences across the three targets and three edits per editor per target. The estimates favor evolved editors in most configurations, but are not uniformly distinguishable from zero; either editor can worsen strong starting targets. The best-so-far plot includes editor-advantage descendants, and is not an audit score or a uniform improvement for every candidate.
- **Figure 5:** On the same fixed targets with the same per-edit constraints, evolved editors mostly use fewer generated tokens, including reasoning tokens across calls. The metric excludes prompt tokens, task evaluations, and the cost to evolve the editor. It cannot establish savings in end-to-end compute.
- **Figure 6 and Figure B.1:** The same base models compare evolving versus fixed Hyperagents editors on paper review and robotics reward design, reporting median best-so-far scores across five seeds with 95% bootstrap intervals. Adding the path to prior evaluations reduces the descriptive median gap; additionally spelling out the improvement objective yields similar medians. This does not demonstrate statistical equivalence or generalize to every run in the original paper.

## Limitations

Section 6 scopes the findings to harness changes with fixed weights and hardware and distinguishes one-step advantage from accumulation. The reviewer additionally notes that selection and reporting reuse aggregate validation outcomes, and the target repositories come from the same search archive. Matching furnished histories is not a fresh task-family holdout; a small number of edit attempts can leave meaningful effects unresolved. Neither fewer completion tokens nor a prompt-sensitive baseline is universal evidence against meta-improvement.

## Reproducibility

Methods, benchmark splits, parent sampling, baseline prompt variations, and agent-tree/usage figures are inspectable in the source and appendices. The exact new runner, archived candidate lineage assets, full resource ledgers and service snapshots are Not verified. The authors reran a prior baseline using upstream Hyperagents; the hub did not execute or independently reproduce either study.

## Open Research Questions

Compare initial, explicitly instructed fixed, and evolved editors at identical resource ceilings and controlled external evidence on fresh target states from separate lineages. Evaluate resulting edits on a sealed outer task panel and repeat on independent trajectories. If apparent advantage vanishes under the stronger fixed baseline or outside the source archive, restrict the conclusion to product improvement or editor efficiency.
