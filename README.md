![JANUS — Reversible Computational Intelligence for Infrastructure Defense](assets/banner.svg)

**What changes when an earlier report turns out to be wrong?** JANUS shows which explanations survive, which return after a correction, and when conflicting evidence leaves no defensible answer.

[**Open the demo files**](demo/index.html) · [**Measured results**](docs/RESULTS.md) · [Methodology](docs/METHODOLOGY.md) · [Limitations](docs/LIMITATIONS.md)

On a synthetic history of **65,536 observations across 128 components**, correcting the first report took a median **17.319 µs** with JANUS versus **35.631 ms** with the symbolic counts reference. The tradeoff was higher retained memory, **30.95 MB versus 4.73 MB**.

![Three binary components begin with eight possible states. Reports narrow the set to three. Reverse playback restores all eight.](assets/replay.gif)

## Demo
View the Interactive Demo [GitHub Pages](https://urbainm.github.io/Janus/demo/index.html)
Does not demonstrate much, functionality has been redacted.  Contact urbain@uiowa.edu, framework passes comprehensive tests for reversibility and quantum compatibility.

## Run locally

Download and extract the repository. Open [demo/index.html](demo/index.html) in a modern browser with JavaScript enabled. GitHub displays the file as source. The local copy runs offline without a server or installation.

- **Historical correction** — select **Apply correction** to see four possible states return after one earlier report changes.
- **Alternative histories** — compare two branches that support different decisions.
- **128 dimensions** — inspect which components could be down without listing every joint configuration.

Choose **Guided tour** for a four-minute walkthrough or **Benchmarks** to explore the recorded measurements.

## Where the tradeoff appears

![At 128 components, first-report correction time increases more slowly for JANUS across the four tested history lengths. Retained allocation is higher at the largest size.](assets/performance.svg)

The demo replays synthetic research records. It includes no inference engine, live monitoring or operational defense capability. The benchmark covers one workload on one host. [See the full comparison and caveats.](docs/RESULTS.md)
