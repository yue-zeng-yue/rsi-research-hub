# ASSAY: Testing Harness Edits Where the Agent Fails

**Evidence:** Primary-full-text-reviewed on 2026-12-11. All experimental outcomes are author-reported; no independent benchmark run was performed.

## Full Paper Title

ASSAY: Testing Harness Edits Where the Agent Fails. Capitalization follows the arXiv record; the body typesets the method name as Assay.

## Authors and Affiliations

Yang Meng (University of Chicago), Jiachun Li (Massachusetts Institute of Technology), Qizheng Zhang (Stanford University), Zhenya Liu (University of Chicago), Zhuokai Zhao (University of Chicago), and Yuxin Chen (University of Chicago), in title-block order.

## Publication Date

First arXiv submission: 2026-12-10 at 17:37:56 UTC. The submission history listed only v1 at the 2026-12-11 review cutoff.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed venue: Not verified; neither the primary record nor a focused venue search established acceptance.

## Paper URL / DOI

[arXiv record](https://arxiv.org/abs/2612.17171) · [Reviewed v1](https://arxiv.org/html/2612.17171v1) · [arXiv-issued DOI](https://doi.org/10.48550/arXiv.2612.17171), labeled pending registration by arXiv at review time.

## Official GitHub Repository

The [arXiv v1 comments](https://arxiv.org/abs/2612.17171v1) link [ymeng3/assay](https://github.com/ymeng3/assay). The [repository snapshot](https://github.com/ymeng3/assay/tree/40679631bfad0e740c14ff6bfc6bb67387ab825a) checked on 2026-12-12 contains only an announcement README; it does not distribute code, a license file, or task manifests. This corrects the repository association, not the paper version or the absence of a verified implementation.

## Research Problem

In a stochastic agent, a failed episode does not locate the failure, and a successful rerun does not show that an edit was used. ASSAY optimizes small executable changes to a frozen model's harness. Its local target is the success-rate difference for an edit switched on versus off from the same state where it first activates, conditional on states reached by the current harness. This is distinct from unconditional task-level benefit and from identifying the mechanism claimed by the proposer (§3.1).

## Methodology and Algorithm

- **Locate (§3.2):** Run the current harness repeatedly and organize same-task trajectories by action and observation prefix. Rank branch states by smoothed failure frequency and uncertainty. Pair a failed trajectory with the successful trajectory sharing its longest prefix where possible. A fixed-model proposer receives discovery cases and writes prefix-triggered edits, such as contextual instructions or action rewrites. Offline replay checks that a trigger targets the motivating failure rather than its paired success.
- **Test (§3.3; Appendix A.4):** Screen for failure-selective activation, coverage, and redundant triggers before making new model calls. Restore a logged prefix and run one continuation per condition from the same state. A candidate gets up to 20 discovery states, with two on/off pairs per state. The local gate combines a positive task-weighted difference with a posterior sign check over states; these are not the same weighting.
- **Admit (§3.4; Appendix A.4):** Use one activation state per validation task and one pair per state. The Bayesian sign decision compares the probability of rescue with that of regression, examines evidence in batches, and may extend borderline cases. A candidate requires positive observed gain, at least four states and posterior sign probability of at least 0.9. This threshold is not a frequentist error guarantee. Separately admitted edits accumulate; interactions between edits admitted in the same round are encountered only in the next round.

## Key Contributions

The combination of repeated same-task divergence localization, trigger-state intervention, and sequential validation makes activation and selection evidence explicit. Restoring a discovery state to examine revision effects is already present in [HMED](hmed.md). ASSAY's distinctive evaluated combination is a constrained prefix-trigger search space and separate intervention tests for candidate admission. It evolves a harness, not its proposer or the model weights.

## Experimental Setup

The executors are frozen Qwen3.8-27B (local vLLM) and DeepSeek V4.1-Flash (API); each doubles as the proposer for its condition. Appendix B.1 specifies executor temperature 0.4 with thinking disabled and proposer temperature 0.7. The runner fixes scoring, step and output limits, with an output-limit exception for the Qwen Best-of-N GAIA2 baseline. GAIA2 uses its benchmark judge with Llama-3.3-70B-Instruct. Discovery and validation feed search; the selected harness is run twice on separate test tasks. The selection cap is 2,000 executor rollouts per benchmark and model except 1,400 on GAIA2. Continuations from replayed prefixes count as rollouts. Repeated test execution is not repetition of the entire search procedure. Exact model checkpoint and API build identifiers: Not verified from Appendix B.1.

## Benchmarks and Baselines

Table 5 reports discovery/validation/test sizes of 120/120/400 for the WebShop 1,000-product build, 120/89/224 for ScienceWorld official split variations, 90/57/168 for AppWorld train/dev/test-normal, and 75/65/160 for GAIA2 with the mini set held out. WebShop and ScienceWorld may use additional validation reserve tasks charged to the cap. GEPA 0.1.4 edits instructions; SkillOpt edits an injected skill document; the adapted official Meta-Harness loop can replace harness source; Best-of-N selects an independent single edit from ASSAY's proposer on discovery performance. All search methods share the starting loop, proposer model within each cell, evaluator, and rollout cap. They differ in edit surface, feedback use, and stopping. Hand-written references are adapted to the frozen runner and are not tuned upper bounds (Appendix B.2).

## Quantitative Results

- **Held-out WebShop, Qwen3.8-27B:** ASSAY reaches 60.0% versus 51.5% for Meta-Harness, the best evolution comparator, and 15.5% for the initial loop, averaging two evaluations of 400 goals. Search uses 1,250 versus 1,952 rollouts under a cap of 2,000. Tables 1, 3 and 5.
- **Held-out AppWorld, DeepSeek V4.1-Flash:** ASSAY reaches 83.1% versus 78.0% for SkillOpt, the best evolution comparator, on 168 test-normal tasks evaluated twice. Search uses 1,262 versus 1,994 rollouts under a cap of 2,000. The separate hand-written reference reaches 82.1%, so improvement over the strongest reported alternative is smaller here. Tables 1, 3 and 5.
- **Eight-cell summary:** The authors report a 5.6-point mean advantage. Taking the maximum over the four evolution baselines in each displayed Table 1 cell gives an unweighted mean of 5.725 points (about 5.7). The source does not explain the difference. This combines success percentage-point differences on WebShop, AppWorld and GAIA2 with raw 0–100 score differences on ScienceWorld; it is not a pooled success-rate improvement. The table reports no uncertainty for the endpoint contrasts.
- **Cost counterexample:** On ScienceWorld with Qwen3.8-27B, Best-of-N uses 1,352 executor rollouts versus ASSAY's 1,477 (Table 3). Table 6 nevertheless logs 109.0 million versus 71.7 million executor prompt-plus-completion tokens respectively, excluding proposer and final test costs. Count, token usage and billed cost are not interchangeable; token logging and cache reporting vary across the table.
- **Admission trade-off:** For the Qwen3.8-27B WebShop analysis, Figure 6 evaluates 42 locally screened edits against paired effects on the 400 test goals. The gate admits 27 of the 31 significantly positive reference edits versus 12 for whole-trajectory score comparison at the same rollout count, but also admits six of 11 without a significant effect. Lack of significance is not equivalence. The candidate audit is not a separate end-to-end replication.

## Limitations

The authors note that a reliable gate cannot recover edits the proposer never generates and that logged prefixes must restore the environment. The local estimand is conditional on activation under the current harness; it neither identifies the proposer's mechanism nor captures later interactions or changes in activation frequency. The method-level comparison does not match edit expressiveness or realized total cost. Figure 7's replay comparison counts executor tokens per pair, not total procedure cost. Table 6 excludes GAIA2 judge calls and final tests, flags missing or estimated entries, and identifies some same-rollout-count local substitutes. Final performance across repeated search seeds, transfer to unseen executor families, and robustness to unrestorable state are not established.

## Reproducibility

Inspected §§3–5, Tables 1–3, Figures 5–7 and Appendices A–C, including pseudocode, decision rules, comparative adapters, task sources, and cost-accounting caveats. Recomputed the displayed eight-cell mean and compared Table 3 rollout counts. Exact split manifests, full runner and replay implementation, candidate outcomes, and a runnable artifact release: Not verified; the author-linked repository checked on 2026-12-12 is a placeholder. No model calls or benchmark executions were made.

## Open Research Questions

On a fixed corpus of candidate edits, does replay-based admission retain more useful edits than repeated whole-episode scoring under equal total sampled tokens, including proposer and judge calls? Freeze candidate triggers before validation, repeat the entire selection procedure across seeds, log reset failures and activation rates, and reserve distinct test tasks for both single and combined edits. A loss of the paired advantage at equal cost, or irreversible interference among accepted edits, would weaken the case for adopting this gate.
