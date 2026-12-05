# Self-Modification Without Self-Improvement?

**Evidence status:** Primary-reviewed; author-reported results. **Review date:** 2026-12-05.

## Full Paper Title

Self-Modification Without Self-Improvement? Self-Applying Improvers under Matched Budgets in LLM-Driven Algorithm Design.

## Authors and Affiliations

Yin Ching Zhao and Harrison Ou, both listed as independent researchers in China on the v1 title page. Author spelling follows the arXiv metadata.

## Publication Date

First arXiv submission: 2026-12-03 at 00:45:14 UTC. Version v1 was reviewed on 2026-12-05; no later version was listed at inspection.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed venue: Not verified; neither the source record nor the exact-title venue search identified proceedings or an acceptance.

## Paper URL / DOI

[Canonical arXiv record](https://arxiv.org/abs/2612.04773), [reviewed v1 full text](https://arxiv.org/html/2612.04773v1), and [arXiv-issued DOI](https://doi.org/10.48550/arXiv.2612.04773). The DOI resolved to the paper; arXiv labels its registration pending. The [Zenodo DOI](https://doi.org/10.5281/zenodo.24764825) identifies the evidence package, not the paper.

## Official GitHub Repository

Not verified: v1 links an author-deposited Zenodo evidence package and preregistration materials, not a complete public GitHub implementation. The package is a partial release (§10 and Appendix K), not a full replay bundle.

## Research Problem

Does allowing a currently evolved improver to rewrite itself produce a better deliverable improver than freezing the driver, when both branches start from the same seed, receive the same kind of history, and operate under the same enforced resource caps?

## Methodology and Algorithm

Both policies carry forward an incumbent improver and access their own history through the same interface. The fixed policy F invokes the original seed driver to propose revisions to the incumbent; self-application R invokes the current incumbent as its own driver. An improver emits Python source, can vary proposals, feedback use and allocation, and is scored through a host-controlled utility call. The host, sandbox, counters and evaluation remain fixed. At the meta level, a complete candidate panel averages two runs for each of six problems with adaptation on A and selection on S. A new panel is admitted only if its worst case fits the remaining envelope; actual resource use is charged as incurred. The returned endpoint improver then adapts a fresh heuristic on sealed B-adapt instances and is scored on sealed B-test instances, without returning those results to discovery (§3, Appendices A and H).

## Key Contributions

The paper tests a stateful, evidence-aware fixed driver rather than comparing recursive editing only with the initial object. It reports bounded equivalence as well as superiority or disadvantage, and uses paired blocks to distinguish an improved output from a gain attributable to the self-application policy. As summarized in §9, this policy comparison is not a fixed-target comparison of the evolved and original driver at a common reset state; [Waiting for Gödel](waiting-for-godel.md) illustrates that complementary design.

## Experimental Setup

All studies use the DeepSeek API identifier `deepseek-flash` in non-thinking, non-streaming mode, temperature 0.7, with output capped at 8,192 tokens and input at 16,000 bytes (§3.4). Provider fingerprints differed between Studies 1–2 and Study 3; these are not weight attestations. The per-lineage, per-generation cap counts nested calls: 200 in tight conditions versus 440 under Study 3's wider envelope, which also raises other caps (Table 2). Endpoint budgets are separate and common across arms; each deliverable has eight endpoint episodes per problem, each under the fixed per-episode contract. Study 1 uses 30 blocks for five generations; Study 2 continues those same blocks to ten. Study 3 uses 30 fresh blocks crossing policy with envelope; Study 4 uses 36 fresh blocks crossing policy with seed (Sections 4–7).

## Benchmarks and Baselines

Six transformed IOHprofiler pseudo-Boolean problems at dimension 100: LABS, NK landscapes, Ising ring, Ising torus, maximum independent set, and concatenated trap. A heuristic receives up to 1,000 counting-oracle evaluations. Utility U normalizes performance against fixed random search (0) and a fixed RLS/(1+1)-EA hybrid (1); it is neither bounded nor a percentage. The primary comparison is paired endpoint U of R minus F under a shared cap, not a comparison of their respective internal selection scores. Each block has distinct adaptation, selection, and two sealed endpoint instances (§3; Tables 2–5).

## Quantitative Results

All contrasts below are author-reported differences in mean paired endpoint U, using the same DeepSeek non-thinking model, six equally weighted problems, and common endpoint budget described above.

| Study and discovery condition | R minus F and uncertainty | Interpretation and locator |
| --- | --- | --- |
| Study 1: tight envelope, 30 blocks, generation 5 | +0.003; 90% CI [−0.027, +0.032] | Inside prespecified ±0.05 U. F gained +0.044 over the seed (95% CI [+0.015, +0.072]); small R advantages remain possible (Table 3). |
| Study 2: same envelope and same 30 blocks, generation 10 | +0.010; nominal 90% CI [−0.009, +0.029] | Inside the same margin; an adaptive continuation, not independent confirmation (Table 3). |
| Study 3: wide envelope, 30 fresh blocks, generation 5 | −0.019; 90% CI [−0.036, −0.002] | Inside the margin; the 95% interval crosses zero. Mean realized model-call usage was 64% of allowance for R and 97% for F, so the caps do not establish matched spend (§6.4; Table 4). |
| Study 4: tight envelope, weaker seed, 36 fresh blocks, generation 5 | −0.055; 95% CI [−0.107, −0.003] | Disadvantage by the specified criterion; both policies beat the weaker seed. The original 24 blocks alone give −0.036, 95% CI [−0.098, +0.026] (§7.3; Table 5). |

## Limitations

The result concerns one non-thinking model setting, one task family and a single incumbent per lineage; it does not prove general equivalence or exclude a gain smaller than the chosen margin. The margin exceeds the fixed driver's observed gain over the seed in Study 1. Some per-problem intervals are wider and transfer to other problems is uncertain. Study 3 includes four blind completion blocks on reassigned nodes; Study 4 depends on an amendment allowing a second completion run, and its deficit is concentrated by problem and batch. Private planning timestamps and a later external deposit do not constitute a fully external ex ante audit. No equal-billed-token, equal-runtime, reasoning-mode, or editor-reset causal conclusion follows (§9 and Appendices D, G and L).

## Reproducibility

The [author-linked Zenodo record](https://zenodo.org/api/records/24764825) matches the supplement metadata and lists exported endpoint data, frozen plans, partial code and offline verifiers. The paper states that raw model requests and responses, other evolved states, and a fully runnable public end-to-end experiment are absent. The downloaded package matched the Zenodo MD5 checksum. Recalculation from the released block CSVs matched the rounded primary contrasts and paired intervals for Studies 1, 3 and 4 in Tables 3–5. This is an arithmetic audit of author-supplied data, not independent scientific reproduction. The private replay offered to organizers is not a public reproduction. No model calls or independent lineage runs were conducted in this review.

## Open Research Questions

Can self-application improve fixed-target editing or realized-cost efficiency even when endpoint utility is equivalent? Cross two paired tests: sealed independent lineages for discovery-policy effects and frozen, independently sourced targets at a common reset state for driver capability. Define a practically meaningful margin before data, record all realized inference and evaluation costs, and include a weaker seed and an envelope-adapted fixed driver. This is a research hypothesis, not a finding.
