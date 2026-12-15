# RSI-Drift: Do Recursively Self-Improving Agents Evolve in the Right Direction When the World Changes?

**Review date:** 2026-12-15 (Asia/Shanghai). **Evidence:** Primary full text inspected; experimental outcomes are author-reported.

## Full Paper Title

RSI-Drift: Do Recursively Self-Improving Agents Evolve in the Right Direction When the World Changes?

## Authors and Affiliations

Xianyang Liu and Shangding Gu, both affiliated with the Safe AI and Robot Learning Lab at Shanghai Jiao Tong University. The v1 title page also lists Pegasus as Liu's alternate affiliation.

## Publication Date

The first verified arXiv submission and reviewed version are v1, dated 2026-12-14 at 08:45:36 UTC in the [submission history](https://arxiv.org/abs/2612.21771). It appeared in the 2026-12-15 cs.AI listing. An earlier public release was not verified.

## Venue or Preprint Status

arXiv preprint. **Not verified:** accepted or published venue. The title page uses ACM Web Conference 2027 front matter with placeholder publication identifiers; exact-title searches did not locate an official venue or proceedings record. The front matter is not evidence of acceptance.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.21771); [v1 full text](https://arxiv.org/html/2612.21771v1). The arXiv record lists [10.48550/arXiv.2612.21771](https://doi.org/10.48550/arXiv.2612.21771) with registration pending. No proceedings DOI was verified.

## Official GitHub Repository

The paper links [SAIL-Research-Lab/RSI-Drift](https://github.com/SAIL-Research-Lab/RSI-Drift) and describes code, data, and a tutorial. **Not verified:** public artifact availability. GitHub's repository API returned 404 and an unauthenticated Git lookup yielded no readable reference on the review date. This verifies the association, not a release, and does not establish whether a private repository exists.

## Research Problem

Experience learned before an API change can cause errors after it, even if old requests still succeed. The study tests whether a frozen-model agent can repair its behavior without a direct correctness signal and whether allowing the improvement procedure itself to change helps. The setting is longitudinal adaptation in simulated Web services, not model training.

## Methodology and Algorithm

In Section 3, a fixed model executes each round's tickets using carried-over skills and notes. It records trajectories and reports each ticket as done, failed, or uncertain. An improvement phase consumes those records to update persistent state; the execution-based grader reads the resulting platform state but its verdict is withheld from the agent. First-order fixes the improvement procedure; Recursive permits rewriting it, making the new instructions available to the next improvement phase. Neither condition changes model weights. Section 4.4 starts a fresh conversation for each ticket and improvement phase: importable Python skills, free-text notes, and the procedure, rather than an unbroken conversation, carry forward.

Before round four, the study restores the same agent and environment snapshot into stable and changed branches **within each strategy**. The two branches receive the same tickets, but only one receives a changed API convention. They continue adapting separately. This isolates the environmental intervention within a strategy. It does not imply that the First-order and Recursive strategies have identical states at the branch point, since they may already have evolved differently.

## Key Contributions

The benchmark separates stable performance, failure after a version change, recovery, and falsely reported completion on paired tickets. Reference and stale clients test whether the changed behavior can be solved and whether it genuinely breaks earlier practice. Scripted gates also check for a discoverable trace and compare the simulated change with its upstream provenance (Section 4.3). The novelty boundary is the combination of paired restored states and an explicit editable-procedure comparison. [ReScopeBench](https://arxiv.org/abs/2611.05450v2) already studies revising retained experience under changing environments.

## Experimental Setup

A common harness runs GPT-5.6 Sol, Claude Sonnet 5, Gemini 3.8 Flash, DeepSeek-V4.1-Flash, GLM-5, Qwen3.5-397B-A17B, Kimi-K2.5, and MiniMax-M2.5 via tool calls. Each six-round task allows up to 20 platform calls per ticket and 16 tool calls per improvement phase; notes have a soft target of about 5,000 characters. Temperature is zero, but reasoning is disabled only where available and native settings otherwise differ. There is no training, separate external proposer, or LLM judge. **Not verified:** independent whole-loop reruns, matched realized token, dollar, and time costs, and immutable API model revisions (Section 5.1).

## Benchmarks and Baselines

RSI-Drift v1 covers three deterministic simulated services for e-commerce, deployment, and data or ML pipelines. The benchmark's 165 entries comprise 105 First-order tasks, including 15 error-raising controls, and 60 reused scenarios with the Recursive strategy, including those controls; these are not 165 unique scenarios. Main accuracy pools tickets from rounds 4–6, excluding controls. The stable branch provides the same-ticket environmental comparator, and the error-raising controls provide a discoverability contrast on separate tickets. The procedure comparison recomputes First-order on the shared 60-task panel. The paired tickets are not a source-disjoint transfer set; the deployment scorer is hidden, but the agent updates using traces from earlier rounds of the same task (Sections 3, 4.1 and 5.1).

## Quantitative Results

- **Environmental effect (Table 4):** With the fixed procedure and shared nominal caps in Section 5.1, GPT-5.6 Sol's stable-to-changed execution accuracy is 100.0% to 40.6% and Gemini 3.8 Flash's is 97.3% to 60.0% on paired rounds 4–6 across the three services. GPT-5.6 Sol reports 99.0% of wrong changed-branch tickets as done. This denominator excludes correctly executed tickets; its 100.0% on error-raising controls is a separate panel, not proof that the agent can solve every silent variant.
- **Editable procedure (Table 10):** On the shared 60-task panel under the same nominal limits, GPT-5.6 Sol gains from 37.4% to 73.6% on the changed branch, but falls from 100.0% to 85.9% on the stable branch, comparing First-order with Recursive. Changed-branch accuracy also rises for DeepSeek-V4.1-Flash (62.6% to 77.9%) and GLM-5 (33.1% to 58.3%); no model's changed-branch result under Recursive reaches its own Recursive stable result. The estimand concerns downstream outcomes of permitting procedure edits, not isolated improver quality.

Tables 4 and 10 report point estimates without whole-loop confidence intervals. Shared limits are not evidence of equal realized computational expenditure.

## Limitations

The authors limit conclusions to three simulated domains, one change per task, and a six-round horizon (Section 6). The same-start environment fork does not isolate the rewritten procedure from other differences that accrue between strategy runs. Documentation and error-raising controls inform failure analysis but do not establish that documentation checking alone caused the gain. **Not verified:** causal benefit relative to no updates or a fixed procedure with a strong, cost-matched change probe; post-drift transfer to unseen task families; and robustness across independent whole-loop repeats.

## Reproducibility

Inspected the versioned specification, task construction and grading rules, model settings, published tables, limitations, and procedure examples. **Not verified:** public runnable code, exact task manifests, raw trajectories, model request logs, and the reproduction environment, because no readable author artifact was obtained. The review does not reproduce either the benchmark or the reported outcomes.

## Open Research Questions

Does a revised procedure improve outcomes when replayed from the same skills, notes, and model checkpoint on unseen API families? Compare it with a fixed procedure using a predeclared contract check, charging the detection and repair calls to both arms. A useful test would report incorrect completions and regressions or unnecessary abstentions on the unchanged branch, with paired intervals clustered by scenario. This is an evaluation proposal, not a demonstrated improvement or a claim of originality.
