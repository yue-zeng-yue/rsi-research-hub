# Research Trends and Evidence Gaps in Recursive Self-Improvement

**Latest incremental synthesis: 2026-12-18; initial synthesis: 2026-11-19.** This is a critical synthesis of the indexed primary sources, not an exhaustive systematic review. Earlier paper versions retain their original review dates. Numerical claims below are author-reported and were checked against the cited paper version; this repository has not independently rerun them. Proposed mechanisms are labeled as hypotheses.

## November 20–25 update

Four additions sharpen the existing research agenda. [CoEvoBench](../papers/2026/coevobench.md) supplies a close evaluation setting for choosing between model and harness interventions; [AutoMaster](../papers/2026/automaster.md) separates teacher behavior shaping from student-weight succession; [SelfWrite](../papers/2026/selfwrite.md) makes the updated model the next direct-weight editor; and [TT-RSI](../papers/2026/tt-rsi.md) links refinement and adaptation on unlabeled target questions.

**Synthesis:** compare these methods by the component improved, information available, retained state, and complete resource cost before comparing their scores. None removes the need to distinguish product gains from better-improver evidence. The [dated report](updates/2026-11-25.md) records admission decisions, pending leads, and implications for the roadmap.

## Established Findings

Here, established means **supported within the cited experiments**, not a universally replicated scientific law.

### Persistent harness changes can improve bounded agent systems

SICA, DGM, Meta-Harness, and AHE demonstrate useful changes to executable scaffolding while keeping the underlying model fixed. Search archives, failure traces, context management, and tool design can matter. However, the setting determines the claim: Meta-Harness's coding experiment searches and scores on the same 89 Terminal-Bench tasks; its classification generalization experiments provide different evidence. AHE's reported held-out SWE-bench change is 75.2% to 75.6%, alongside lower token usage, rather than the much larger improvement observed on its evolution panel. [DGM](https://arxiv.org/abs/2505.22954), [Meta-Harness, Sections 4.1–4.3](https://arxiv.org/html/2603.28052v1), [AHE, Tables 1–2](https://arxiv.org/html/2604.25850v4).

### Harness benefit depends on the executor and task

The ability to write an update and the ability to benefit from it are distinct. Update quality cannot be inferred solely from the updater's model size; utilization can be non-monotonic across executors. In a separate enterprise-task study, complete expert imitation under an evolved harness reduced Qwen's mean success from 78.0% to 63.1%, while local on-policy correction reached 79.7%. This is evidence of a consequential interaction in that setup, not proof that all expert imitation fails. [Updating versus benefit, v2](https://arxiv.org/html/2605.30621v2), [Co-evolution, Table 1](https://arxiv.org/html/2609.09134v1).

[Harness Tax for GUI Agents](../papers/2026/harness-tax-gui.md) gives a matched negative control for ranking-based selection: changing the interface can reverse frozen-executor rankings on the same task panel. Report a matched executor-by-harness matrix, not just a best paired score. The observed robustness gain after a single supervised fine-tune still does not establish transfer to an unseen interface or better harness-improvement ability.

[Seg-RSI](../papers/2026/seg-rsi.md) extends this distinction to a supervised segmentation tool: decoder quality under the same spatial prompts is a screening result, not evidence of end-to-end utility under changed agent decisions. The paper applies both tests with its VLM frozen. A crossed harness-by-decoder evaluation is needed to isolate partner compatibility; it is not implied by the final system gain.

### Search-set improvement is an unreliable proxy for transfer

On the 34-task held-out Terminal-Bench 2.1 split in Rethinking Evaluation, mean pass@1 across three models remains 63.2% before and after evolution. The same paper finds harness adaptation useful in long-horizon games with richer feedback. Domain, feedback, and comparison budget therefore matter more than a blanket verdict that harness evolution works or fails. HDA attributes substantial portions of search gains to detected artifacts and extra inference, while explicitly interpreting its residual as an upper bound rather than measured generalization. [Rethinking Evaluation, Tables 3–5](https://arxiv.org/html/2607.12227v4), [HDA, Sections 3–5](https://arxiv.org/html/2610.22466v1).

### Later evidence can improve admission under noisy feedback

[RoVeRSI](../papers/2026/roversi.md) supports a distinction between screening an edit on the cases that motivated it and evaluating its effect on later cases. In the noisy Banking L1 ablation, pre-merge verification contributes more to clean-test performance than post-merge monitoring, whereas both stages are not uniformly advantageous under clean feedback. This is evidence about gate placement in a specific fixed-proposer setup. Whether the effect survives matched budgets, consistent carry-forward rules and other forms of noise remains open.

### Shorter responses need not reduce whole-task cost

[Agent Token Efficiency](../papers/2026/rsi-agent-token-efficiency.md) finds that fixed brevity instructions can shorten individual ALFWorld responses while increasing total tokens per task. Held-out savings from selected revisions were concentrated in particular stages, and their projected recovery of search costs differed sharply by method and task. Report repeated input and auxiliary calls, then account for search and selection at a stated deployment horizon. Neither a quality floor on Selection nor several accepted generations demonstrates noninferiority on Test or an advantage over equal-budget direct edits.

### Passing a reference solution does not validate the grader

[RSI-Audit](../papers/2026/rsi-audit.md) finds substantial missed defects and false alarms on a fixed, executable coding-audit suite. An improvement in reward is ambiguous if valid alternatives are rejected by hidden tests. Separate grader validity from task solving and improver quality; assess both clean and defective environments, and charge audit cost separately. The study measures auditing, not whether a corrected grader improves a later learner.

### Static reliability can conceal brittleness under API drift

[RSI-Drift](../papers/2026/rsi-drift.md) contrasts execution on stable and changed versions of the same simulated services, starting each pair from the same state. High static accuracy coexists with incorrect results reported as done. Making the improvement procedure editable yields partial recovery for some executors and can reduce unchanged-task accuracy. Add a stable counterpart to drift evaluations and distinguish validated task success from the agent's own report. General improvement of the improver remains unestablished.

### Shorter reasoning need not indicate a better policy

[OPSD Automatisation](../papers/2026/opsd-automatisation.md) compares teacher contexts under a fixed student-training recipe. Own-rollout contexts shorten reasoning but reduce hard-task accuracy, including on out-of-domain logic. A padded worked solution also shortens reasoning without the same loss on the held-out math panel. Report difficulty-stratified accuracy and truncation alongside token use; neither fewer tokens nor a single weight update establishes recursive progress.

### Product improvements do not establish improved improvers

The October 2026 census in Auditing the Product examines 114 eligible studies. Among 26 claiming better improvement procedures, only four satisfy its strict same-start, matched-budget comparison criterion. This is a property of that search frame and codebook. HMED already uses restored discovery states and revision-effect comparisons, so simply proposing same-start replay is not an original algorithm. [Auditing the Product, Sections 5–6](https://arxiv.org/html/2610.27610v1), [HMED, Sections 3–5](https://arxiv.org/html/2610.07979v1).

[ErrorBook-RSI](../papers/2026/errorbook-rsi.md) adds a distinct diagnostic: at the same start, more newly solved items can coexist with net harm and regressions above the unedited parent's repeat-evaluation loss. A repair method should therefore report Gain, raw Loss, and excess Loss against repeat noise, not just a selected net score. Its locked-cap meta-evolution pilot has a positive mean across three cross-domain targets but does not dominate the evolved greedy control on the in-domain panel. Untouched parent lineages and realized cost accounting remain necessary.

### Checkpoint succession need not yield a sequence of gains

[Self-Upgrading Embodied Agents](../papers/2026/self-upgrading-embodied-agents.md) adds an interactive-policy example distinct from independent weight-editing restarts. The edited checkpoint becomes the next editor and persists through subsequent rejected changes, but only one edit is accepted. Because the measurement protocol changes between sessions, the lineage cannot establish improved editor quality. Keep separate records for inherited state, accepted interventions, and same-start editor outcomes.

### Internalized guidance and external skill reuse call for different controls

[FrontierSD](../papers/2026/frontiersd.md) removes its hindsight rules at deployment and evaluates the resulting policy on held-out tasks within an environment. [SC2SE](../papers/2026/sc2se.md) instead freezes the model and the learned library before applying the library to later-year problems with the same corrector. Neither measures a better updater at matched cost. The distinction matters experimentally: ablate training-only guidance for policy internalization, and ablate the deployed library while keeping correction fixed for external reuse. SC2SE’s retrospective budget analysis reverses the ranking at the lowest reported model-call cap, which makes the evaluation budget an explicit part of the result.

### Training-harness gains depend on which feedback changes

[MemRSI](../papers/2026/memrsi.md) reports that its retained credit-assignment revisions outperform fixed continuation on the source development panel, whereas modifying training-time retrieval raises local reward without improving formal scoring. With the source-trained policy held fixed, the incremental revisions improve five of seven target settings over SC-GRPO, not all seven. Comparisons should freeze the formal read path and separate transfer of policy training from transfer of the revisions.

### More tool use is not an improvement criterion

[MinRSI](../papers/2026/minrsi.md) supplies a within-lineage counterexample: from R16 to R17 in one online-tool run, tool invocation increased while accuracy fell both with and without tools. A stability audit should track task scores and whether the policy acts correctly on verified tool outputs, not call frequency alone. This does not establish causal harm from tool use or prove the regression generalizes across seeds.

## What has been solved, and in what sense?

The literature provides workable building blocks: code-level agent modification, feedback-driven prompt search, persistent skill libraries, model/harness alternation, controlled component swaps, and cost measurement. These are demonstrated techniques. It has **not** established a universal acceptance rule, a reliable general-purpose benefit predictor, indefinite compounding improvement, or cheap transfer across arbitrary model and task distributions.

The distinction is practical. A domain-specific harness can be valuable without learning a better improver. A better improver can be scientifically interesting even when its current deployment score is modest. Repository reviews therefore separate mechanism, final-product effect, process effect, cost, and transfer.

## Directions becoming crowded

This is an editorial assessment of overlap in the reviewed set, not a bibliometric saturation estimate.

| Crowded formulation | Why another instance is insufficient | What could still contribute |
| --- | --- | --- |
| Generate, evaluate, and retain prompt/skill edits | Many methods share this loop | A predictive mechanism with strong same-budget transfer evidence |
| Add memory or an archive to agent evolution | Persistent histories are already common | Controlled evidence about what information improves future search |
| Alternate fine-tuning and harness search | SIA, WHALE, and multiple co-evolution systems already do so | Stable pair selection or new credit assignment with isolated gains |
| Report a higher score after more attempts | Sampling and refinement are strong controls | Better audited quality at equal total cost and feedback |
| Call an editable meta-skill recursive | Mechanism alone does not establish process improvement | Same-start late-versus-early improver gains across families |

Avoid novelty claims based on a new acronym, more components, or an additional benchmark alone. See the four proposal documents for nearest-neighbor comparisons.

## Emerging 2026 trends

**From text editing to observable executable systems.** AHE and Meta-Harness expose execution and search artifacts to the optimizer. Harness² explores behavioral contrasts and reuse of improvement experience. These directions move diagnosis into the optimization loop, but trace access can also expose benchmark-specific information. [AHE](https://arxiv.org/abs/2604.25850), [Meta-Harness](https://arxiv.org/abs/2603.28052), [Harness²](https://arxiv.org/abs/2610.14224).

The November 18 [AHE-Beta](https://arxiv.org/abs/2611.24924) extends this direction toward requirements, simulated users, and reviewed code evolution. Its comparisons include frozen transferred harnesses rather than equal-cost reruns of every search method, and its evolution-cost ledger is incomplete. It supplies a new development mechanism, not conclusive evidence of superior whole-loop efficiency.

**From a single score to attribution and generalization ladders.** HDA distinguishes artifact exploitation, test-time scaling, and residual gain; SelfImprove-Bench examines multiple kinds of shift; RSI-Env provides an open-ended modification environment while exposing that executable changes need not improve all capabilities. These motivate multidimensional evaluation rather than ranking every method on one number. [HDA](https://arxiv.org/abs/2610.22466), [SelfImprove-Bench](https://arxiv.org/abs/2611.02797), [RSI-Env](https://arxiv.org/abs/2611.01736).

**From independent model and harness tuning to coupled learning.** HarnessForge, HarnessAdapt-RL, and JoMoHa explore joint optimization. November's teacher-free co-evolution study separates knowledge carried by external rules from reliability learned in weights; its fixed base editor should not be described as a recursively improved improver. [HarnessForge](https://aclanthology.org/2026.emnlp-main.1893/), [HarnessAdapt-RL](https://arxiv.org/abs/2610.28069), [JoMoHa](https://arxiv.org/abs/2611.11499), [teacher-free co-evolution](https://arxiv.org/abs/2611.15268).

**From executor efficiency to whole-loop economics.** The RSI Tax motivates charging for unsuccessful verification. SoL-Pi studies token-saving mechanisms with explicit quality tradeoffs. ELITE removes downstream candidate task evaluation from the search loop and uses implementation inspection and validity gates, but still requires generation, integration, and scientific outcome evaluation. [The RSI Tax](https://arxiv.org/abs/2611.13524), [SoL-Pi](https://arxiv.org/abs/2609.20519), [ELITE](https://arxiv.org/abs/2611.21056).

**From greedy gates and ad hoc memory to explicit statistical and transfer mechanisms.** TRUST supplies online false-evolution-rate control under stated overlap and sampling assumptions; its guarantee is not universal no-regression. Self-Improvement Memory stores structured optimizer-side revision evidence across compatible model or task changes. These November papers materially narrow the novelty space: an LLM-guided acceptance gate or structured transfer memory alone is already prior art. [TRUST](https://arxiv.org/abs/2611.10787), [SIM](https://arxiv.org/abs/2611.18856).

**Transfer gates and persistent-state controls now have closer baselines.** [TransHarness](../papers/2026/transharness.md) replays archived source contrasts to screen trigger timing before a frozen cross-benchmark evaluation. Its positive point estimates coexist with paired intervals that include zero and negative transfer with smaller archives; preserving existing successes is an explicit design objective, not a demonstrated universal guarantee. [EvoLink-Bench](../papers/2026/evolink-bench.md) separates Reset, Frozen and Evolving on interdependent tasks. Selected cohorts and unequal recorded usage prevent causal attribution. The combination narrows the research gap to matched-cost prospective selection and causal update value rather than the existence of transfer or the retention of state.

**Memory construction reuse changes the evaluation control.** [HoMe](../papers/2026/home.md) conditionally reuses session-versioned memory during search; it reports cheaper query evaluation and a partially accounted search ledger, with asymmetric frozen transfer. For methods evaluated against persisted state, add a separate clean-rebuild comparison before treating a selected candidate as better under its own construction process. This is a methodological implication, not evidence that reuse changes rankings.

**Multi-agent repair requires level-specific attribution.** [MASH](../papers/2026/mash.md) limits edits to node, handoff, and coordination hooks and tests cross-level repairs under a fixed topology. Its comparison distinguishes evaluations filtered out before launch from the actual search ledger; neither measure alone demonstrates an equal-cost advantage. Its use of test scores for threshold selection illustrates a second evaluation boundary: an individually frozen harness is not an untouched audit of the entire search protocol. This strengthens the case for pre-registered thresholds and task-family-level outer audits in multi-agent methods.

**Portable artifacts and better editors require different controls.** [SpatialDarwin](../papers/2026/spatialdarwin.md) adds source-disjoint spatial evaluation, distinct cross-policy and cross-benchmark swaps, and separate search accounting; its artifact transfer does not change its editor. [Waiting for Gödel](../papers/2026/waiting-for-godel.md) holds targets fixed and finds limited editor advantages; its Hyperagents ablation shows that making existing evidence explicit can narrow the gap to a fixed editor. For prospective editor comparisons, include an evidence-aware fixed baseline and independent target lineages, and record edit quality and full resource cost separately. These are evaluation implications, not established improvements in recursion.

**A shared cap does not isolate editor ability or match realized costs.** [Self-Modification Without Self-Improvement?](../papers/2026/self-modification-matched-budgets.md) adds a stateful fixed-driver control and a prespecified bounded-equivalence test on sealed endpoints. The reported margin exceeds the fixed driver's measured gain over the seed, and actual call usage diverges under the wider cap. In prospective studies, distinguish whole-policy comparisons from common-reset editor swaps, report realized costs, and justify the margin independently of the observed result.

## Open Problems

1. **Predict actual benefit.** How can an update's utility be estimated for an executor before extensive evaluation, without confusing invocation with a causal outcome effect?
2. **Transfer improvement behavior.** Which parts of an improver transfer when solver, memory, task generator, and budget change? Does a late improver outperform an early one from identical states?
3. **Reduce total cost.** Can candidate selection use cheaper evidence without missing rare regressions or shifting cost into a hidden proposer or teacher?
4. **Stabilize co-evolution.** Can component interactions be predicted under model drift, and can risk-sensitive selection protect minority task families?
5. **Maintain evaluator validity.** How can feedback remain informative as the agent learns its weaknesses, while preserving a genuinely untouched audit?

## Research Hypotheses and Potential Contributions

| Hypothesis, not finding | Concrete potential contribution | Evidence needed | Failure condition |
| --- | --- | --- | --- |
| Randomized update exposure can train transferable utility estimates | Conditional benefit predictor with calibrated abstention | Unseen-family and unseen-executor policy value | Direct paired validation matches it at equal cost |
| Mechanism-level meta-training improves clean-start transfer | Budget-conditioned robust operator policy | Reset-state late/early improver comparisons | Gains vanish after removing inherited task memory |
| Crossed component evidence improves pair selection | Compatibility-aware risk-sensitive selector | Four-cell interactions and family regression analysis | Independent selection or existing co-training is as effective |
| Information-aware scheduling improves whole-loop efficiency | Multi-fidelity candidate scheduler | Prospective quality–cost frontier versus uniform search and ELITE | Savings disappear when all evaluation and training costs count |

These hypotheses are developed in [utility-aware adaptation](../research/harness-benefit.md), [generalizable Meta-RSI](../research/generalizable-meta-rsi.md), [compatibility-aware co-evolution](../research/model-harness-compatibility.md), and [budget-efficient RSI](../research/efficient-rsi.md).

## Missing experimental evidence and a realistic publication path

Priority evidence includes full-loop reruns, controlled model/harness swaps, task-generator holdouts, feedback-matched sampling controls, confidence intervals on small transfer gains, complete failure-cost logs, and evaluator independence. A single new leaderboard score is unlikely to resolve these gaps.

The most economical starting point is utility-aware harness selection with fixed weights: it exposes a clear estimand and avoids training cost while testing a central claim. Compatibility-aware co-evolution becomes credible after reliable paired evaluation and rollout provenance exist. Meta-RSI requires the most careful separation of transferred state. Budget-efficient search should be evaluated throughout, rather than appended after the main result. This ordering is a proposed research strategy, not a claim that any topic will yield a positive or publishable result.
