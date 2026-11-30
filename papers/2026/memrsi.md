# MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution

**Reviewed:** 2026-11-30. **Evidence:** Primary-reviewed; all experimental outcomes are author-reported. No independent reproduction was verified.

## Full Paper Title

MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution. The PDF typesets the compound “Policy–Harness” with an en dash; the catalog follows the canonical arXiv title.

## Authors and Affiliations

In v1 PDF order: Litong Liu (Georgia Tech), Tianxin Wei (Meta AI), Yuanchen Bei (UIUC), Sikai Cheng (Georgia Tech), Xuying Ning (UIUC), Zihao Li (UIUC), Zhining Liu (UIUC), Jiaru Zou (Stanford University), Haonan Wang (National University of Singapore), Zhenrui Yue (UIUC), Dongqi Fu (Meta AI), Jianhui Sun (Meta AI), Haixu Ma (Meta AI), Yao Zhang (Meta AI), Qifei Wang (Meta AI), Ruiyi Li (Meta AI), Serena Li (Meta AI), Xiangjun Fan (Meta AI), Bo Peng (Meta AI), Weiwei Li (Meta AI), and Lizhu Zhang (Meta AI). UIUC denotes the University of Illinois Urbana-Champaign, and Georgia Tech denotes the Georgia Institute of Technology.

## Publication Date

First arXiv submission and reviewed revision (v1): 2026-11-26, 22:43:57 UTC. This is the submission timestamp, not the later discovery or announcement date.

## Venue or Preprint Status

arXiv preprint. Peer-reviewed venue: **Not verified**; no matching venue record was found in the exact-title search.

## Paper URL / DOI

[Canonical record](https://arxiv.org/abs/2611.36706) · [Reviewed v1 PDF](https://arxiv.org/pdf/2611.36706v1) · [arXiv DOI](https://doi.org/10.48550/arXiv.2611.36706). The arXiv record lists DOI registration as pending.

## Official GitHub Repository

**Not verified:** the reviewed paper and exact-title project search did not establish a public author-linked implementation. Appendix A.4 describes an internal audit trail, which is not evidence that the artifacts were released. Links to earlier memory projects are not code for MemRSI.

## Research Problem

Learn a multimodal memory-writing policy that can improve the feedback and credit-assignment harness used in its own training. Distinguish the memory bank, the trainable write manager, the revisable training harness, and the frozen retrieval, answer, and grading protocol used to select and test revisions.

## Methodology and Algorithm

Sections 3.1–3.2: the manager issues validated add, update, delete, or no-op operations to a bank containing current state, history, and source-linked records. SFT establishes executable transactions. State-Conditioned GRPO samples multiple transactions for one session from isolated copies of the same prefix bank. The reward uses answer quality through a fixed read path, format penalties, and optional image-evidence rewards. The initial group-standardized advantage is shared across transaction tokens.

Section 3.3 and Algorithm 1: the inherited manager reads provenance-linked failure reports and proposes a change to memory construction, learning signals, or optimization. After verification and a fixed update budget, the pair of policy and harness is promoted if its development score exceeds its parent's. Rejected proposals leave both unchanged. Appendix A.4 notes coding-assisted repairs to trace alignment and validation guards; a fully autonomous implementation pipeline is not established.

The retained sequence moves from leave-one-operation-out replay to credit measured at the final bank, then groups around state-changing operations and restricts variance control to supported operations. Appendix A.4 describes a credit router that redistributes the group advantage across replay-supported spans while preserving the original group advantage as the sum. The formal read and evaluation path stays fixed.

## Key Contributions

A concrete policy–harness co-evolution case in which all retained revisions change training feedback or updates rather than deployment retrieval. This differs from [HoMe](home.md), which evolves an executable memory harness while optimizing query-time performance. A reproduction should distinguish gains from changing the training objective from gains from changing what evidence the final answer agent can see.

## Experimental Setup

Section 4.1 and Appendix A: default manager and answer agent Qwen3.5-9B; frozen Llama-3.3 judge. Gemini 3.1 Pro supplies warmup demonstrations, so the pipeline is not teacher-free. In Mem-Gallery, warmup uses 69 audited transactions across six dialogues, with one dialogue held out; the RL training specification lists 181 sessions and 1,091 grounded questions from 15 training dialogues, eight rollouts per session from identical prefix state, and eight groups per update. Formal answer inference uses ten retrieved evidence units, a 32,768-token context and a 4,096-token answer cap with a specified retry rule.

The 9B revision search reuses 426 questions from four conversations withheld from policy training for development selection. Each completed candidate starts from its recorded parent and uses ten optimizer updates and 640 sampled trajectories on the same episode schedule; learning rates vary across search stages. Table 7 includes four retained trials and ten non-retained attempts, including one stopped at two updates and one inactive before training. A public split manifest, independent training-seed intervals, and a full compute ledger are **Not verified**.

## Benchmarks and Baselines

Table 1 compares separately benchmark-trained MemRSI managers on Mem-Gallery, MemEye, and LoCoMo against eleven controlled memory methods, including UniversalRAG and trained Memory-R2; they share the frozen Qwen3.5-9B answer agent and Llama-3.3 grading, but not an equal training/search budget. GPT and Claude end-to-end references are a separate condition. The principal metric is the mean judge grade on a five-level rubric, not exact-match accuracy. PersonaMem uses normalized multiple-choice exact match.

Table 2 compares recursive evolution with continuing the initial harness for the same number of updates as the retained path, and with training a fixed final harness from SFT. The matched-continuation budget excludes non-retained proposal evaluation and replay overhead, so it is not a match in full cost. Tables 3 and 6 instead transfer a single Mem-Gallery policy with no target feedback or adaptation.

## Quantitative Results

- **Full system, Table 1 and Section 4.2:** on the three main benchmarks with separately trained Qwen3.5-9B managers and the common answer/grade protocol, mean benchmark judge score is 77.5 versus 68.9 for UniversalRAG (+8.6 points at the reported aggregate precision). This is a full-system comparison against a training-free memory system, not the marginal effect of RSI.
- **Revision selection, Table 2 and Appendix A.4:** on Mem-Gallery, with the 9B manager and reader, E0 SC-GRPO scores 85.62 and selected E4 scores 88.03 (+2.41 points), versus 84.36 for matched continuation and 86.33 for training the final harness from SFT. These results use the development source; the repeatedly reused gate does not certify each small increment out of sample.
- **Transfer and negative results, Table 6, Figure 7 and Appendix B.3:** relative to the 9B Mem-Gallery-only SC-GRPO policy, E4 improves five of seven untouched settings; LongMemEval falls from 84.2 to 81.6 (−2.6 judge points) and LoCoMo from 72.0 to 71.9 (−0.1). In separate Mem-Gallery credit-isolation searches, changing memory construction yields −4.58 points and changing reward-time retrieval yields −1.00 on the fixed formal read path despite a local reward increase. These are consequences under the author's setup, not a statement that memory-structure changes generally fail.

## Limitations

Section 5 restricts the recursive experiment to personal memory and two manager scales on one source benchmark. A policy can improve across held-out target settings relative to the untrained environment without improving all of them relative to the already-trained manager. Table 5 even shows a rejected source candidate with a better MemEye score than selected E4. Repeated selection on a single development set, small retained increments without independent-seed uncertainty, and unequal full costs limit attribution. The fixed- or transferred-proposer comparisons do not isolate how much the *same* improver changes across generations on identical starting states. A better policy–harness pair is not equivalent to a better improver.

## Reproducibility

Inspected v1 Sections 3–5, Algorithm 1, Figure 7, Tables 1–3 and 5–7, and Appendices A and B.3. The paper supplies pseudocode, budget and candidate accounting, and scoring details. Public code, paired checkpoints, example-level selection manifests, and complete proposal and counterfactual-replay costs remain **Not verified**. No reproduction was run.

## Open Research Questions

At each common parent, cross early and late proposers with the same diagnostics, execution checks, update budget, and blinded audit. Match total rollout, replay, grader, and rejected-candidate compute to a fixed credit-assignment search. Evaluate the retained and rejected candidates on disjoint task families and report when improving reward-time evidence fails to improve write-policy quality.
