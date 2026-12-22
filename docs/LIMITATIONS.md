# Limitations

[Overview](../README.md) · [Results](RESULTS.md) · [Methodology](METHODOLOGY.md)

- **Synthetic evidence.** The examples do not measure detection quality, availability, incident response, safety or effectiveness on deployed infrastructure. The decisions illustrate a research policy.
- **Model assumptions.** Window assignments are trusted. At most one distinct report may be false. Extra errors, duplicated observations or an incorrect transition assumption can produce misleading conclusions even without a visible conflict.
- **Partial views.** Projecting onto the current window loses earlier history. A component map cannot generally recover which combinations of failures are possible. Continuous surfaces in the illustrations have no feasible-state meaning.
- **Scale.** Representing a large set of assignments does not mean that each assignment was tested. The 128-component count follows from this example's simple constraints. Arbitrary constraints may have very different costs.
- **Performance.** One host, one structured report sequence and a small sample of timings do not establish production latency, tail behavior or scaling guarantees. The measured models differ in identity tracking, batch construction, branching and projection interfaces. Traced allocations exclude process overhead and do not predict memory across many live branches.
- **Replay scope.** The browser supports the recorded corrections and branches only. It does not evaluate new evidence or rerun the benchmark. Local display time measures UI work, excluding paint. The research implementations and data-generation tools are excluded.
