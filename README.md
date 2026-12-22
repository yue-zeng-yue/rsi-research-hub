<h1 align="center">
  <img src="assets/rsi-hero.svg" alt="RSI Research Hub — understanding systems that improve themselves" width="1280">
</h1>

<p align="center">
  <strong>Primary-source reviews. Testable hypotheses. Reproducible protocols.</strong><br>
  Recursive self-improvement · Agent harness evolution · Model–harness co-evolution
</p>

<p align="center">
  <a href="docs/training-landscape.md"><strong>Training landscape</strong></a> &nbsp; · &nbsp;
  <a href="resources/training-support.md"><strong>Framework matrix</strong></a> &nbsp; · &nbsp;
  <a href="papers/README.md#search-and-compare"><strong>Search and compare</strong></a> &nbsp; · &nbsp;
  <a href="experiments/evaluation-protocol.md"><strong>Evaluation protocol</strong></a>
</p>

**What improves, and what survives the next round?** Recursive self-improvement (RSI) occurs when a retained change helps produce subsequent changes. To show that the *improver* got better, compare early and late versions on the same fresh starting system with the same budget.

**Try one question.** Can a model teach itself from a worked solution? [Compare OPD with Self-OPD](docs/training-landscape.md#compare-the-learning-signals), [inspect teacher defaults and unmerged proposals](resources/training-support.md#self-opd), then [test whether the hint changes teacher scores](experiments/teacher-context.md).

<!-- catalog:summary -->

| Reviewed papers | Research areas | Algorithm proposals | Independent paper reproductions |
| :---: | :---: | :---: | :---: |
| **[70](papers/paper-index.md)** | **[5](#research-map)** | **[4](#from-evidence-to-experiments)** | **[0](docs/source-audit.md)** |

Paper results are **author-reported** unless a review documents independent reproduction. The [research proposals](#from-evidence-to-experiments) remain unvalidated.

<!-- /catalog:summary -->

## Start exploring

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>01 / Understand the field</h3>
      <p>Separate self-improvement, recursion, and evidence for a better improver.</p>
      <a href="docs/rsi-fundamentals.md">Foundations →</a> &nbsp; <a href="docs/research-trends.md">Trends →</a>
    </td>
    <td width="50%" valign="top">
      <h3>02 / Read the literature</h3>
      <p>Download <a href="papers/library.html">library.html</a> and open it locally to filter papers, compare study designs and export citations.</p>
      <a href="papers/paper-index.md">Paper index →</a> &nbsp; <a href="papers/README.md#recommended-reading-routes">Reading routes →</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>03 / Choose an implementation</h3>
      <p>Trace a training signal to its paper, source commit, configuration and limitations.</p>
      <a href="docs/training-landscape.md">Training methods →</a> &nbsp; <a href="resources/training-support.md">Framework support →</a>
    </td>
    <td width="50%" valign="top">
      <h3>04 / Design an experiment</h3>
      <p>Define held-out tasks, matched budgets, whole-loop costs, and independent audits.</p>
      <a href="experiments/evaluation-protocol.md">Evaluation protocol →</a> &nbsp; <a href="experiments/experiment-ideas.md">Study designs →</a>
    </td>
  </tr>
</table>

## Research map

![Conceptual RSI loop: propose a change to the model, harness, or improver; evaluate the candidate; retain admitted changes; use the retained state in the next improvement round.](assets/rsi-loop.svg)

The diagram is a conceptual loop. Its presence does not establish that a system improves its own improvement capability; that requires a separate, controlled comparison.

| Track | What changes | The question to answer |
| --- | --- | --- |
| **[RSI Fundamentals](docs/rsi-fundamentals.md)** | Definitions and evidence | What distinguishes adaptation, recursion, and a better improver? |
| **[Harness RSI](docs/harness-rsi.md)** | Prompts, skills, tools, memory, workflows | Does a persistent update benefit the executor and transfer? |
| **[Model RSI](docs/model-rsi.md)** | Weights, synthetic data, RL, post-training | Does capability improve under a fixed or changing interface? |
| **[Meta-RSI](docs/meta-rsi.md)** | Improvement policies, meta-skills, search | Can a better improver transfer from a clean starting state? |
| **[Model–Harness Co-Evolution](docs/model-harness-coevolution.md)** | Model–harness pairs | Can coupled updates improve utility without harmful regression? |

<details>
<summary><strong>The recursive loop, formally</strong></summary>

An agent may improve by changing model weights, prompts, tools, memory, skills, or control flow. Recursive self-improvement additionally involves retained changes participating in the production of further improvements. This mechanism should be distinguished from the stronger empirical claim that a later improver is actually better at improving a common starting agent.

Let $s_t=(\theta_t,h_t,m_t)$ be the model, harness, and memory, and $I_{\phi_t}$ an improvement procedure. A simplified loop is

**Propose a candidate:** $`\tilde{s}_{t+1}=I_{\phi_t}(s_t,E_t;B_t)`$.

**Admit or reject it:** $`s_{t+1}=\mathrm{Gate}(s_t,\tilde{s}_{t+1};V_t)`$.

Changing $\phi_t$ or reusing modified agent code can create recursion. Demonstrating a better improver requires a same-start, same-budget comparison and a separate audit. Merely increasing a benchmark score, writing more skills, or repeating a fixed training rule is insufficient. See [Foundations](docs/rsi-fundamentals.md).

Agent performance depends on the surrounding software as well as model parameters. Automating its improvement could reduce engineering effort, adapt smaller models to specialized workflows, and reuse knowledge across tasks. Feedback loops can also amplify benchmark shortcuts, noisy selection, incompatible updates, and hidden evaluation costs. Useful research must separate these effects before asserting progress.

</details>

## Recently reviewed

<!-- catalog:recent -->

Latest literature review · [2026-12-21](docs/updates/2026-12-21-literature.md) · [Review ledger](data/incremental-review-2026-12-21.json). The table is ordered by first public date. Individual reviews retain their own inspection dates.

| First public | Paper and review | Evidence boundary |
| --- | --- | --- |
| 2026-12-17 | [EvoSynth: Self-Evolving Data Synthesis for Tool-Use Agents via Capability Diagnosis](papers/2026/evosynth.md) | Base checkpoint restarted per round; fixed external improver; target benchmark informs curriculum |
| 2026-12-17 | [Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis](papers/2026/cirrus-search.md) | Sequential checkpoint continuation; externally generated tasks; unequal RL rounds; no frozen-curriculum continuation control verified |
| 2026-12-16 | [EvoServe: Evolving LLM Inference Serving Systems through Recursive Self-Improvement](papers/2026/evoserve.md) | Two synthetic SGLang deployments; mixed-load RTX headline; no matched guidance or improver control |
| 2026-12-15 | [RoVeRSI: Rolling-Verified Recursive Self-Improvement from Noisy Feedback in Batched Data Streams](papers/2026/roversi.md) | Fixed weights and proposer; clean test outcomes after noisy evolution; method-specific budgets |

**[Browse all reviews →](papers/paper-index.md)** · [Search and compare](papers/README.md#search-and-compare) · [Machine-readable catalog](data/papers.json) · [BibTeX](references.bib)

<!-- /catalog:recent -->

<details>
<summary><strong>Eight anchor papers for a deeper reading path</strong></summary>

| Work | Reason to read | Evidence qualification |
| --- | --- | --- |
| [Darwin Gödel Machine](papers/2025/dgm.md) | Archive-based evolution of self-modifying agents | Bounded coding evaluations; empirical selection is not formal proof |
| [Hyperagents](papers/2026/hyperagents.md) | Editable task and meta-agent programs | Transfer results require attention to significance and retained state |
| [Meta-Harness](papers/2026/meta-harness.md) | Code-space search with rich experiment history | Coding search/test overlap differs from classification holdouts |
| [Harness²](papers/2026/harness2.md) | Behavioral contrasts and reusable harnessing experience | Feedback access and total probing cost matter |
| [Updating versus Benefit](papers/2026/harness-updating-not-benefit.md) | Distinguishes updater and executor capabilities | Skill use is not itself a causal effect |
| [HMED](papers/2026/hmed.md) | Learning from revision consequences | Same-state replay is already prior art |
| [JoMoHa](papers/2026/jomoha.md) | Joint model–harness RL | Compare fixed components, budgets, and seed coverage |
| [The RSI Tax](papers/2026/rsi-tax.md) | Whole-loop resource accounting | Charge unsuccessful verification and writing costs |

For earlier foundations, read [Gödel Machines](papers/foundations/godel-machines.md), [STaR](papers/foundations/star.md), [STOP](papers/foundations/stop.md), [DeepSeekMath/GRPO](papers/foundations/deepseekmath-grpo.md), and [GEPA](papers/2025/gepa.md). The [review guide](papers/README.md) provides routes by topic.

</details>

## From evidence to experiments

**Start with the [research gaps and decision criteria](research/research-gaps.md).** For an executed example, the [paired weight-edit study](experiments/reports/2026-12-02-weight-edit-ablation.md) measures how readout and representation edits interact in a small classifier. This teaching case is separate from paper reproduction.

The reviewed work supports useful **bounded** harness and model adaptation. Development gains, held-out gains, and improved-improver evidence can diverge. Generalization, stable co-evolution, reliable update admission, and whole-loop cost remain central problems. The [trend report](docs/research-trends.md) separates findings, open questions, and hypotheses.

| Research proposal | Core question | Read the design |
| --- | --- | --- |
| **Compatibility-aware co-evolution** | Can harmful model–harness interactions be predicted and controlled? | [Formulation and baselines →](research/model-harness-compatibility.md) |
| **Generalizable Meta-RSI** | Do improvement policies transfer across tasks, executors, and budgets? | [Transfer protocol →](research/generalizable-meta-rsi.md) |
| **Utility-aware harness adaptation** | Which specific updates produce a measurable causal benefit? | [Randomized evidence →](research/harness-benefit.md) |
| **Budget-efficient RSI** | Which evaluations are worth their cost for final selection? | [Cost-aware design →](research/efficient-rsi.md) |

These are **research hypotheses**, not original results. HMED, SIM, TRUST, and recent co-evolution methods cover important nearby ideas; each proposal specifies the comparisons needed before a novelty claim.

**Evaluation environments:** [SkillsBench · ALFWorld · WebShop · Terminal-Bench · SWE-bench · ToolSandbox](experiments/benchmarks.md). The benchmark catalog separates current releases from historical paper configurations.

**Next milestone:** a pinned, costed direct comparison of update utility with sealed task-family evaluation. Follow the [roadmap](ROADMAP.md) for exit criteria.

## Research toolkit

| Find | Resources |
| --- | --- |
| Implementations and data | [Frameworks](resources/frameworks.md) · [Datasets](resources/datasets.md) · [Open-source projects](resources/open-source-projects.md) |
| Weight-update mechanisms | [RL, SFT, and direct editing](docs/parameter-update-routes.md) · [Executed teaching case](experiments/reports/2026-11-27-llm-weight-editing.md) |
| Review and experiment formats | [Paper review template](templates/paper-review.md) · [Experiment report template](templates/experiment-report.md) |
| Provenance and citations | [Source audit](docs/source-audit.md) · [Paper metadata](data/papers.json) · [Bibliography](references.bib) · [CITATION.cff](CITATION.cff) |
| Maintenance | [Contribution guidelines](CONTRIBUTING.md) · [Companion audit](data/companion-audit-2026-12-01.json) · [Infrastructure audit](docs/hub-audit.md) · [Roadmap](ROADMAP.md) |

## Contribute

Add primary evidence, correct a source interpretation, or sharpen a testable claim. Use professional academic English, identify exact source versions, and distinguish reported findings, independent reproduction, and proposals. Start with the **[contribution guidelines](CONTRIBUTING.md)**.

<details>
<summary><strong>Run documentation checks</strong></summary>

Requires Node.js 22 or later:

```bash
npm ci --ignore-scripts
npm run lint
git diff --check
```

The existing workflow runs these npm checks on pull requests and pushes to main. They verify Markdown, local links, catalog consistency and generated views. Scientific interpretation and upstream merge decisions require a separate source review. See the [source audit](docs/source-audit.md) and [contribution guide](CONTRIBUTING.md#training-implementation-evidence).

</details>

---

<p align="center">
  <strong>Understand the mechanism. Audit the evidence. Test the next idea.</strong><br>
  <sub>Cite original papers for their methods and results; cite this hub for its synthesis and proposed protocols.</sub>
</p>
