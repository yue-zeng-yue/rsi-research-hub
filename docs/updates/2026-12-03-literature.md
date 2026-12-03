# Literature Update: 2026-12-03

**Search date:** 2026-12-03, Asia/Shanghai. **Remote baseline:** `29fe9313703d84cbb8c6aa95bf027ab936c7862b`. Two first-time reviews bring the catalog to **51**. No previously cataloged record was revised.

## Admitted evidence

- [FrontierSD](../../papers/2026/frontiersd.md), first submitted November 30, reviewed at v2. In the authors' update-150 Qwen3-4B evaluation, the policy acts without guidance and attains 91.8% success on all 134 ALFWorld unseen tasks (Section 5.4 and Figure 4). This tests new tasks in the same environment. The v2 Table 1 caption identifies the imported WebShop and ALFWorld comparators; its 4B OPSD WebShop entries also change from v1.
- [SC2SE](../../papers/2026/sc2se.md), first posted December 2, reviewed at arXiv v1. The headline compares adaptation and final evaluation on the same problem pool. Table 8 instead freezes the learned library before later-year math tests and applies the same corrector to both arms; the updated DeepSeek Flash endpoint and GPT Luna each benefit in that comparison. Appendix E.4 shows that a tighter call budget can change the ranking.

These are different mechanisms: learned weights retain training-time guidance in the first study, whereas a library supplies persistent external guidance in the second. Use a held-out, matched-cost comparison for either, and evaluate later improvers separately before making a meta-improvement claim. Both author repositories contain inspected source. Historical run records, realized end-to-end budget equivalence, and independent reproduction remain unverified.

## Discovery-only and search limits

The pass covered RSI fundamentals and evaluation, harness evolution, model improvement, meta-improvement, and model–harness co-evolution through date-qualified arXiv search and listings, venue discovery, OpenReview, and author sources on December 2–3 and relevant deferred November work. Search indexing and source access limit recall; absence here does not imply absence of other work.

- [MESH](https://arxiv.org/abs/2612.00733): optimizer budget and held-out protocols remain to be fully audited.
- [How Far Can a Robot Agent Recursively Improve Its Own Harness?](https://arxiv.org/abs/2611.39595): compare paired safety and transfer evidence before inclusion.
- [What Improves, Who Drives It](https://arxiv.org/abs/2611.37168) and [Harness-Zero](https://arxiv.org/abs/2609.24974) remain deferred.

See the [incremental review ledger](../../data/incremental-review-2026-12-03.json).
