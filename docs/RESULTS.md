# Results

[Overview](../README.md) · [Demo files](../demo/index.html) · [Methodology](METHODOLOGY.md) · [Limitations](LIMITATIONS.md)

## Correcting an earlier report

The benchmark changes the first observation in a synthetic history. Each row below holds the component count fixed at 128. JANUS denotes the integrated research model. The symbolic counts reference reconstructs its result after an edit.

![First-report correction and retained allocations](../assets/performance.svg)

| Observations | JANUS median | Symbolic counts median |
|---:|---:|---:|
| 16 | 7.730 µs | 42.320 µs |
| 256 | 11.270 µs | 146.090 µs |
| 4,096 | 14.420 µs | 1,840.515 µs |
| 65,536 | 17.319 µs | 35,631.311 µs |

The left chart uses a logarithmic time axis. Adjacent history lengths differ by a factor of 16. Lines connect measured points. The memory bars use a linear scale and decimal MB.

## Cost of keeping an editable history

At 128 components and 65,536 observations, the reference built the history faster and retained less memory. JANUS completed insertions and corrections faster. Measurements below are rounded to the displayed precision.

| Measurement | JANUS | Symbolic counts |
|---|---:|---:|
| Construction | 243.994 ms | 33.184 ms |
| One additional observation | 30.180 µs | 34,211.444 µs |
| First correction | 17.319 µs | 35,631.311 µs |
| Branch creation | 2.090 µs | No named fork |
| Current-state projection | 3.490 µs | 1.440 µs |
| Retained allocation | 30.95 MB | 4.73 MB |
| Peak construction allocation | 35.58 MB | 5.28 MB |

Across the 28 matched settings, JANUS had lower median insertion and correction times. Symbolic counts had lower median construction and projection times and lower retained allocations in all 28. The implementations have different responsibilities. These comparisons describe the recorded interfaces.

## What changes in the demonstration?

- **Contraction.** Two alarms and three component reports narrow eight possible current states to three. Exactly one component is down in each survivor. The evidence does not identify which one.
- **Correction.** Two contradictory report pairs exceed the shared allowance. Correcting an earlier alarm to clear leaves just one conflicting pair. All four current assignments become possible again.
- **Restoration.** Undoing one of two reports that A is up restores the two assignments where A is down.
- **Scale.** With 128 unconstrained binary components, the initial set represents 2¹²⁸ current assignments. Two reports confirming one component is up leave 2¹²⁷ assignments. These are set sizes derived from free binary choices. The demo displays 128 component indicators. It never enumerates those assignments.

Explore all recorded rows under **Benchmarks**. The [bundled data](../demo/assets/records.js) includes exact integer timings and allocation measurements.
