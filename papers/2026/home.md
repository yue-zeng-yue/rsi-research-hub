# HoMe

**Review date:** 2026-11-29. **Evidence:** Primary-reviewed; results are author-reported.

## Full Paper Title

HoMe: Toward Practical Harness Optimization of Memory Systems for AI Assistants.

## Authors and Affiliations

In source order: Yifei Xu (Shanghai Jiao Tong University); Li Yu, Zhaoyang Liu, Ce Wang, and Sen Huang (Alibaba Group); Yanyan Shen, Yun Lin, and Linpeng Huang (Shanghai Jiao Tong University); and Hong Mei (Peking University). The mappings follow the v1 PDF title page; Shen is the corresponding author.

## Publication Date

First submitted 2026-11-25 at 16:11:53 UTC. The arXiv history lists only v1 at the review cutoff.

## Venue or Preprint Status

arXiv preprint (cs.AI). Peer-reviewed publication: **Not verified**; the source provides no venue record and exact-title discovery did not establish one.

## Paper URL / DOI

[Canonical record](https://arxiv.org/abs/2611.34624) · [Reviewed v1](https://arxiv.org/html/2611.34624v1) · [Versioned PDF](https://arxiv.org/pdf/2611.34624v1) · [arXiv DOI](https://doi.org/10.48550/arXiv.2611.34624). The source lists DOI registration as pending; this is not a venue DOI.

## Official GitHub Repository

The paper explicitly links [AgentScope ReMe](https://github.com/agentscope-ai/ReMe). The inspected snapshot, [e3d602c](https://github.com/agentscope-ai/ReMe/tree/e3d602cc9d24e69348d4f243bafa7159c79bfc0e), contains the substantive [HoMe plugin](https://github.com/agentscope-ai/ReMe/tree/e3d602cc9d24e69348d4f243bafa7159c79bfc0e/plugins/home) and benchmark drivers. The snapshot is an inspection pin, not a verified paper-run revision.

## Research Problem

A long-horizon memory assistant can fail because evidence was never written, was subsequently lost, was not retrieved, or was misused during answering. HoMe asks whether a search procedure can localize recurring causes and change the memory harness under a practical evaluation budget. The edited object is plugin code, prompts, and configuration rather than model weights or the shared runtime.

## Methodology and Algorithm

Sections 3.1–3.4 and Appendix A.9 separate the Optimizer Agent, diagnostic and case-study agents, an early admission gate, and a construction-equivalence reviewer. The evaluator versions each case's memory after each session. A case-study agent traces a missed answer backward through retrieved evidence, final memory, session diffs, and the candidate implementation. The diagnostician aggregates evidence across cases, and the optimizer may branch from any previously evaluated harness. A short smoke test checks execution; early formal slots favor structural changes, whereas later slots permit prompt or parameter refinement. Rejections do not consume formal slots but can incur search costs.

Case and query priorities combine an exponential moving average of recent loss, staleness, sparse observations, and unresolved errors. A uniform component preserves some coverage (Equations 4–5). The optimizer uses overlapping observations and coverage rather than treating different sampled means as a common ranking. If an ancestor is judged construction-equivalent, the method can restore its memory probabilistically and rerun retrieval, answering, and judging. Otherwise, it rebuilds. Search stops at the formal budget and returns a selected harness; it does not train a successor optimizer.

## Key Contributions

The distinctive combination is session-level memory provenance, cross-case diagnosis, and selective reuse of construction artifacts in a fixed-runtime search. Section 4.3 and Appendix A.2 describe mechanisms including source-specific retrieval caps, compact cross-session indexes, and line selection. The paper builds on Meta-Harness-style free-form edits; a better final memory plugin does not demonstrate a better improver.

## Experimental Setup

Section 4.1 splits the cleaned LongMemEval-S set into 250 training and 250 held-out single-query cases. BEAM uses 20 BEAM-100K training histories and 35 distinct BEAM-1M test histories, each with 20 queries. The authors hold the ReMe runtime fixed; use qwen3.6-flash for construction, qwen3.7-max for other LLM calls including development and judging, and Qwen3-Embedding-0.6B for embeddings. HoMe starts with a full training evaluation and allows six formal candidate evaluations, each using 28 LongMemEval-S cases or 100 BEAM queries from 10 histories, with concurrency 28 and nominal reuse probability 0.6. The paper reports a second BEAM search in Appendix A.4, not a distribution over many independent searches for both tasks.

## Benchmarks and Baselines

Section 4.1 compares manually tuned ReMe, MemPro, A-MEM, and SimpleMem. HoMe and MemPro start from the same benchmark-specific ReMe harness, with the same developer model and AgentScope CLI. MemPro permits up to eight evaluations and uses 50 fixed training cases for LongMemEval-S or all 20 BEAM-100K histories per candidate, so the method comparison does not match formal evaluations or total tokens. A-MEM and SimpleMem hyperparameters were tuned on the benchmark test panels. The official answer-scoring protocols use an LLM judge, and query token accounting does not discount cache hits.

## Quantitative Results

- Under the six-evaluation search protocol and fixed models above, against initial ReMe on held-out LongMemEval-S the mean judged answer score is **0.888 versus 0.916**, and gross query usage is **43.9K versus 17.9K tokens per query**. The authors' paired score-gain 95% interval is **[−0.016, 0.072]**, so the mean score difference does not rule out zero (Table 1; Appendix A.1).
- With the same model roles, training on BEAM-100K and testing on BEAM-1M, ReMe versus HoMe yields **0.650 versus 0.704** mean score and **101.8K versus 60.4K gross tokens per query** (Table 1). Appendix A.1 reports a paired score-gain 95% interval **[0.028, 0.082]**. BEAM knowledge-update and information-extraction scores decline by **0.108** and **0.074**, respectively, under the same test conditions (Appendix A.1, Table 5).
- Frozen transfer is asymmetric (Table 2). Under the same source-search budget and without target optimization, the BEAM-derived harness scores **0.908** at **26.6K tokens per query** on the LongMemEval-S test set versus its target ReMe baseline of **0.888** at **43.9K**. The LongMemEval-derived harness scores **0.639** at **39.0K** on BEAM-1M versus **0.650** at **101.8K** for target ReMe. These are point estimates, and the target baseline is tuned for its benchmark.
- On the BEAM-100K search with the respective six- and up-to-eight-evaluation budgets and the same construction/developer model roles, HoMe versus MemPro uses **185.2M versus 331.2M** gross LLM tokens across construction, answering/scoring, and developer calls, including smoke evaluations but excluding embeddings and supplementary experiments (Appendix A.8, Tables 12–13). Developer-agent usage rises (**37.4M versus 24.7M**), while evaluation dominates the net count. This is a search-run token ledger, not equal compute or measured billing.

## Limitations

Sections 4.1–4.2 and Appendix A.7 qualify the unequal workloads, API-concurrency-dependent timing, and nonrepresentative sampled means. Formal-evaluation speedups exclude initial evaluation and developer work; Appendix A.8 supplies a broader but still incomplete token ledger. The paper has no separately titled limitations section. Review assessment: one memory system, shared model family and judging stack, selectively tuned baselines, and limited repeated search constrain attribution and transfer. The reported paired score intervals do not estimate variability between full searches. No evidence establishes that the construction-equivalence judgment preserves relative rankings under a clean rebuild.

## Reproducibility

Inspected the pinned [plugin guide](https://github.com/agentscope-ai/ReMe/blob/e3d602cc9d24e69348d4f243bafa7159c79bfc0e/plugins/home/README.md), [construction reuse implementation](https://github.com/agentscope-ai/ReMe/blob/e3d602cc9d24e69348d4f243bafa7159c79bfc0e/plugins/home/src/reme_home/evaluation/reuse.py), [LongMemEval training configuration](https://github.com/agentscope-ai/ReMe/blob/e3d602cc9d24e69348d4f243bafa7159c79bfc0e/benchmark/longmemeval/config_home.yaml), and [BEAM evaluation configuration](https://github.com/agentscope-ai/ReMe/blob/e3d602cc9d24e69348d4f243bafa7159c79bfc0e/benchmark/beam/config_home_eval.yaml). The latter defaults to full BEAM-100K and requires a candidate commit; it is not the paper's disjoint BEAM-1M test. The paper links a [cleaned LongMemEval-S dataset](https://huggingface.co/datasets/agentscope-ai/ReMe_longmemeval_clean_s_v2). A pin for the exact Table 1 winner, final answer trajectories and provider configuration matching the published runs are **Not verified**; the public driver alone does not resolve them. No experiment or independent reproduction was run.

## Open Research Questions

From identical candidates, developer histories, and tasks, do reused snapshots and independently rebuilt memories produce the same paired candidate ranking? Compare both with a candidate-blind full audit and measure false acceptance of previously failing candidates, regression of previously correct cases, and total cost. This extends the fixed-state control in [EvoLink-Bench](evolink-bench.md) and budget accounting in [The RSI Tax](rsi-tax.md); it is a proposed comparison, not a reported result.
