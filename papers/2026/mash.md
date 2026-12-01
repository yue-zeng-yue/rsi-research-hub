# Multi-Agent Harness Optimization Across Node, Edge, and Graph

**Reviewed:** 2026-12-01. **Evidence:** Primary-reviewed; all experimental outcomes are author-reported. No independent reproduction was verified.

## Full Paper Title

Multi-Agent Harness Optimization Across Node, Edge, and Graph (MASH).

## Authors and Affiliations

In v1 PDF order: Xinyu Lin (National University of Singapore), Yufan Liu (University of Science and Technology of China), Chen Xu (Carnegie Mellon University), Denghong Luan (University of Science and Technology of China), Yongqi Li (The Hong Kong Polytechnic University), Fuli Feng (University of Science and Technology of China), and Wenjie Wang (University of Science and Technology of China). The first two authors contributed equally; Chen Xu and Wenjie Wang are corresponding authors.

## Publication Date

First arXiv submission and reviewed revision (v1): 2026-11-28, 17:35:46 UTC. The date displayed on the PDF cover is not the submission timestamp.

## Venue or Preprint Status

arXiv preprint, primarily classified as cs.CL. Peer-reviewed venue: **Not verified**; exact-title venue and proceedings searches did not establish acceptance.

## Paper URL / DOI

[Canonical record](https://arxiv.org/abs/2611.38998) · [Reviewed v1 HTML](https://arxiv.org/html/2611.38998v1) · [Reviewed v1 PDF](https://arxiv.org/pdf/2611.38998v1) · [arXiv DOI](https://doi.org/10.48550/arXiv.2611.38998). The arXiv record marks DOI registration as pending.

## Official GitHub Repository

The abstract and v1 paper link [GeniusNew/MASH_code_public](https://github.com/GeniusNew/MASH_code_public). At [the inspected commit](https://github.com/GeniusNew/MASH_code_public/tree/b730852b55ccb5a84115b38ea6dcb158a5a158a7), the repository contains the search controller, typed hook runtime, diagnosis validation, paired evaluator, and Finance integration example. This is a substantive core implementation, not a complete release of benchmark integrations and paper-run artifacts.

## Research Problem

A defect in one agent's work can produce a chain of correlated failures in downstream handoffs and final coordination. Editing each symptom independently wastes candidate evaluations and may preserve the source defect. MASH targets individual execution, inter-agent exchanges, and team orchestration without changing executor weights or communication topology.

## Methodology and Algorithm

Sections 3–4 and Algorithm 1 treat the harness as persistent executable constraints on native decision points. The diagnosis model records the failed decision, what it needed, what it received, the gap, and supporting trace evidence. Evidence of a common origin, not just similar symptoms, licenses consolidation. Non-information failures are recorded separately. With the current harness, paired traces, and prior adoptions as context, the generator proposes a repair hypothesis and bounded hook edits that can span multiple levels.

The staged filter checks syntax, edit boundaries, and behavior contracts; then measures a candidate against the same parent on a diagnosis subset, followed by a disjoint validation panel. The paired score difference is the mean of per-task candidate-minus-parent scores. A survivor is eligible for a larger paired diagnosis evaluation in the next round, not automatically accepted. The strongest completed strictly positive candidate becomes the parent; otherwise the parent is retained. The selected harness is frozen at termination. The offline GPT-5.4 optimizer is not itself updated.

## Key Contributions

A multi-agent edit surface with evidence-linked repairs across levels, plus separate accounting of planned evaluations, launched executions, and optimizer usage. Unlike the filesystem-mediated search in [Meta-Harness](meta-harness.md), MASH narrows changes to declared runtime hooks and explicitly consolidates propagated symptoms. This is iterative improvement of the harness, not evidence that later proposers improve faster from the same starting state.

## Experimental Setup

Sections 5.1, 8.1–8.4, and 9: centralized multi-agent workflow for the main comparison, with frozen Gemini 2.5 Flash-Lite at temperature zero and GPT-5.4 for MASH's offline diagnosis and generation. Within a benchmark and workflow, the authors hold roles, agent count, topology, tools, scorer, and per-task limits fixed. MASH uses at most 20 rounds with up to three initial candidates per generation round. There are three independent optimization runs on the same splits, each followed by three repetitions of the frozen harness on test tasks.

Finance-Agent uses five outer folds with 32 diagnosis, eight validation, and ten test tasks per fold; four diagnosis tasks are used for screening. Other benchmarks each use 80 diagnosis, 20 validation, and 100 test tasks. The common Finance-Agent cap is 4,000 launched development task attempts per fold. The paper describes common benchmark-specific attempt caps elsewhere, but the exact WorkBench cap and realized cost ledger are **Not verified** in the inspected material. Method-specific schedules and realized usage differ.

## Benchmarks and Baselines

Finance-Agent uses the fraction of rubric items satisfied, with whole-checklist model grading. BrowseComp-Plus uses binary answer correctness with model grading. Plancraft and WorkBench use deterministic environment success and expected-state replay, respectively. Baselines include the unchanged multi-agent system and adapted GEPA, RHI, ACE, AHE, Life-Harness, Meta-Harness, HarnessX, Meta-Team, AFlow, MASPO, and MASPOB. The comparisons concern adaptations to common interfaces and fixed topologies, not the unrestricted original methods (Appendix 8.3).

## Quantitative Results

- **Main comparison, Table 1 and Appendix 9:** under the centralized Gemini 2.5 Flash-Lite workflow, with the shared within-benchmark task-attempt cap, WorkBench expected-state success is 48.22% (SD 0.69 points) for MASH versus 43.56% (SD 1.17) for adapted Meta-Harness, or +4.67 percentage points before rounding. Each of the three optimizations is followed by three frozen tests on the same 100-task test split. The exact WorkBench cap and realized token match are not verified.
- **Finance-Agent, Table 1:** with the same model and fold protocol, average rubric score on a 0–100 scale is 52.04 (SD 0.89) versus 48.69 (SD 1.19) for adapted HarnessX, a 3.35-point gap. The shared cap is 4,000 launched development attempts per fold, not equal spend. Table 42 separately reports five-fold development usage for the Run 1 setting, excluding final testing: 16,946 launches and 913 optimizer requests for MASH versus 17,533 and 2,286 for HarnessX. These are not means over the three optimization runs.
- **Cost qualification, Tables 40–43:** for centralized Finance-Agent under the same per-fold cap, the MASH cascade avoids 9,640 of 24,928 scheduled candidate evaluation launches (38.7%) relative to its own full schedule. This is not a reduction relative to another method: the free-form, single-level R variant uses 14,868 actual launches compared with 16,946 for MASH. In the separate Run 1 extension, adapted ACE decreases from 38.23 to 37.89 rubric points as aggregate development attempts increase from 3,118 to 17,038. This is a negative result for that tested extension, not a general comparison of algorithmic scaling.

## Limitations

Section 6 leaves joint topology optimization, automatic assignment of arbitrary hooks to levels, reducing survivor-evaluation cost, and simplifying accumulated constraints open. Appendix 8.1 states that default filtering thresholds were chosen by comparing test scores (Table 39). Individual harnesses are frozen before their test repetitions, but the reported configuration is not a clean untouched audit at the method-selection level. Future evaluations should tune these thresholds in development and reserve an outer audit not consulted for hyperparameters.

Appendix 12.1 optimizes separate harnesses for different workflows; it does not transfer one frozen artifact across topologies. Appendix 12.2 does test frozen source harnesses on two alternative executors, but only for the Finance-Agent setup; subsequent target-side search is a distinct condition. Matching attempts does not match model requests, tokens, grader/tool costs, or stopping rules. No test compares early and late improvers at identical starting states.

## Reproducibility

Inspected v1 Sections 3–6, Algorithm 1, Appendices 7–9 and 11–12, and the linked source snapshot. The code includes source and behavior checks, fresh paired execution, and parent selection. The released Finance example requires a caller-supplied runner, tasks, split, runtime context, and optimizer client. It uses exact-match scoring rather than the paper's Finance-Agent rubric grader (Appendix 8.2.1). Exact paper-run integrations, complete versioned traces, final harnesses, grader replay, and independent replication are **Not verified**. No benchmark was run.

## Open Research Questions

At identical initial harnesses and pre-registered budgets, compare structured diagnosis with free-form diagnosis while keeping the hook surface, edit acceptance, optimizer model, and feedback fixed. Hold out entire task families and at least one topology from threshold selection. Report paired outcome and regression rates alongside realized tokens, evaluator launches, and total cost. A separate same-start late-versus-early improver test is necessary if a subsequent system claims to improve its own search process.
