# Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?

**Evidence:** Primary-full-text-reviewed on 2026-12-12. Results are author-reported; no benchmark was executed independently for this review.

## Full Paper Title

Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?

## Authors and Affiliations

In title-page order: Jiacheng Zhu (Meta FAIR), Yuxiang Wei (Meta FAIR), Fred Zhang (Meta TBD), Kilian Lieret (Meta FAIR), John Yang (Meta FAIR; Stanford University), Yichuan Wang (UC Berkeley), Zhifei Li (Princeton University), Andy Su (Meta FAIR), Dinghuai Zhang (Meta TBD), Pengcheng Yin (Meta TBD), Yi Zhang (Meta TBD), Yining Yang (Meta FAIR), Chao Zhou (Meta FAIR), Chen Liang (Meta TBD), JX Lin (Meta TBD), Joseph E. Gonzalez (UC Berkeley), Matei Zaharia (UC Berkeley), Tri Dao (Princeton University), Naila Murray (Meta FAIR), Luke Zettlemoyer (Meta FAIR; University of Washington), Tianhe Yu (Meta TBD), Zhiqing Sun (Meta TBD), Madian Khabsa (Meta FAIR), Siqi Zuo (Meta TBD), and Rui Hou (Meta TBD). Meta TBD is the affiliation printed in v1.

## Publication Date

Earliest verified public release: 2026-12-06 UTC, when the [first author announced the project](https://x.com/JiachengZhu_ML/status/2129615097903317421) and linked the report and code in the thread. The report itself prints only December 2026. arXiv v1 was submitted on 2026-12-10 at 18:59:30 UTC and appears in the December 11 listing. This review uses the arXiv PDF, not a presumed identical launch copy.

## Venue or Preprint Status

Public technical report and arXiv preprint. A peer-reviewed venue is Not verified: neither arXiv nor the project materials identify an acceptance, and focused venue discovery yielded no matching proceedings record.

## Paper URL / DOI

[arXiv record](https://arxiv.org/abs/2612.17333) · [Reviewed v1 PDF](https://arxiv.org/pdf/2612.17333v1) · [Project report](https://mini-frontier-lab.ai/paper/mini-frontier-lab.pdf) · [arXiv DOI](https://doi.org/10.48550/arXiv.2612.17333), marked pending registration in the primary record.

## Official GitHub Repository

The title page links [facebookresearch/Mini-Frontier-Lab](https://github.com/facebookresearch/Mini-Frontier-Lab). The MIT-licensed [snapshot](https://github.com/facebookresearch/Mini-Frontier-Lab/tree/25de3af9be9063bb77c331ea509b99431908ed85) contains task definitions, chain configurations, a Harbor runner wrapper, and tests. Availability of benchmark code is not availability of every original graded artifact or a demonstration of reproducibility.

## Research Problem

The benchmark measures how well a fixed research agent can improve other language models or their training and serving systems under constrained resources. It asks about both individual research tasks and whether their deliverables can be composed. It does not ask the delivered checkpoint to replace the research agent.

## Methodology and Algorithm

Sections 2.1–2.3 define a task by its start state, desired outcome, allowed resources and hidden grader. For a valid result, the normalized score is progress from the unchanged start to the hardware-specific expert threshold, with values clipped to zero and one; a separate hit indicator records whether the actual threshold was met. A replayed reference recipe informs the threshold. In a separate benchmark-maintenance process, stronger results can seed further search and experts can raise the threshold. Those maintenance runs are not leaderboard trials. The chain passes a checkpoint and notes to a fresh session at each stage; the tree gives separate sessions copies of a framework, then reveals their distinct downstream domains.

## Key Contributions

The benchmark joins system constraints, externally graded deliverables, and stage-to-stage artifact handoff. [HER-Bench](her-bench.md) separately evaluates research harness builders on held-out source papers; this benchmark instead tests the composition of model-development stages and downstream use of a common training framework. Neither simply producing a trained checkpoint nor passing it to the next stage shows an improved research agent.

## Experimental Setup

Sections 2.4 and 3.1 assign each of 29 single tasks one node of eight H100 or H200 GPUs and a task-specific limit of 3–14 hours. Eight model–harness combinations ran two trials per task, 464 total: Fable 5.2 and Opus 5.5 in Claude Code; gpt-6-2-astra, gpt-6-astra and GPT-6.1 Sol in Codex; Gemini 4 Carbon and Gemini 3.8 Flash in Antigravity; and Grok 4.7 in Grok Build. Agent work is offline; sealed outputs are evaluated in a separate container on held-out data. In the full loop, seven combinations received up to 54 agent hours each on eight H200s across pretraining, mid-training, SFT, RL and RLHF. In the meta-task, six combinations had a five-hour framework build and four separate eight-hour applications on eight H100s to the same Qwen3.5-9B student. Exact hosted model and harness builds are Not verified from the reported configuration.

## Benchmarks and Baselines

Single tasks compare against the unchanged start and a separate expert-set threshold backed by a replayed reference. The full-loop composite covers knowledge/reasoning, math, coding, instruction following, chat, and agentic work (Section 3.3, Figure 8 and Appendix G); the 38.8 reference is assembled by selecting between two agents' outputs at each stage, not an equal-compute single-agent baseline. The meta-task compares each submitted student against untouched Qwen3.5-9B on the same hidden Banking, AutomationBench, Terminal, and SWE-bench Verified kits (Table 3 and Appendix H). The hidden kits measure final products; there is no same-budget session without the framework to isolate its benefit.

## Quantitative Results

- **Single tasks:** Fable 5.2 with Claude Code led threshold hits at 2 of 58 trials (3.4% reported pass@1), under the common per-task clock and node rules. The threshold is relative to a verified reference, not generic task success; the continuous mean score is a separate statistic. gpt-6-2-astra with Codex led that mean at 0.437 versus Fable 5.2 at 0.404; reported 95% intervals overlap across the top six (Section 3.2, Table 2). Actual time and token use varied.
- **Full loop:** Under the five-stage 54-hour cap on eight H200s, gpt-6-2-astra's 1.64B checkpoint scores 37.4 on the composite at 52.5 agent hours, versus Fable 5.2's 33.7 at 49.1 hours and the two-agent selected reference at 38.8. The authors do not resolve the leading single-agent scores beyond noise. All seven generated checkpoints score zero on the full-loop terminal slice, not necessarily on every terminal benchmark (Section 3.3, Figure 8 and Table 11).
- **Meta-task:** Gemini 4 Carbon improves the untouched Qwen3.5-9B baseline by an unweighted mean of 8.9 points across the four hidden kits at 35.4 of 37 allowed agent hours. Fable 5.2 reaches +7.4 at 34.7 hours; Opus 5.5 declines by 3.3 at 31.8 hours. These are author-characterized clear changes versus the untouched student using paired hidden-task uncertainty, not estimates versus an equally funded no-framework training run (Section 3.4, Table 3 and Appendix H).

## Limitations

Section 6 notes moving thresholds, prior exposure to public methods, and the absence of multinode failures or scheduler effects from the sandbox. A useful final model is not evidence that it can repeat the improvement procedure. Vendor model and harness vary together, so differences are system-level rather than model-only effects. The meta-task combines framework reuse with domain-specific code, data and model decisions; the average across different metrics cannot establish framework transfer causally.

## Reproducibility

Inspected Sections 2–4 and 6, Tables 1–3 and 11, Figure 8 and Appendices G–H in the full PDF, and checked the author-linked code tree. The visible HTML v1 does not render the full report. No code, training job, or paid sandbox was run. Availability of the exact original hidden evaluation snapshots, service versions, all trial logs, and the delivered checkpoints is Not verified; the inspected repository does not establish them.

## Open Research Questions

Does the reusable framework add value beyond fresh specialist sessions at the same budget? Use an identical starting student, helpers, evaluator and start files, then compare inherited framework code with a fixed generic scaffold and no inherited framework, reserving whole task families and pinning thresholds. To test better improvers rather than better products, separately evaluate the resulting agent as an updater on the same held-out start states, with matched clocks and feedback. A matched no-framework result that preserves the gain would weaken the attribution to inherited code.
