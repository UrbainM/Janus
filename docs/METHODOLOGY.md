# Methodology

[Overview](../README.md) · [Results](RESULTS.md) · [Limitations](LIMITATIONS.md)

## Reading the replay

The six scenarios contain 20 recorded frames. Each component can be up or down. Reports refer to an earlier or current time window. The model permits any transition between windows and at most one false report across both. A clear report asserts that all components are up. An alarm asserts that at least one is down.

A current assignment survives if some earlier assignment makes the pair consistent with the allowance. Vertex labels read A, B, C from left to right, with 1 meaning down. Cyan indicates a compatible history with one error still available. Amber means every compatible history has spent it. Crossed vertices are excluded. Red marks a conflict requiring review. Violet rings indicate membership in the other branch. Edges and transparent faces are coordinate guides.

**Hold for review** is a recorded choice among feasible alternatives. **Conflict review** is mandatory when no compatible state exists. The two branches in Alternative histories share a starting point. Neither branch inherits the other's additional reports.

Rotate by dragging, pan with Shift-drag and zoom with the wheel. Select a vertex for its status. The timeline supports pause, step, scrub and speed adjustment. The guided tour schedules 20 frames at 12 seconds each at 1× speed. Browser scheduling or pauses can extend the duration. The 128-component display shows individual possibilities only. The label DX refers to component 127 with indexing from zero.

## Measurement design

A recorded run used Python 3.14.4 on x86_64. The matrix combines seven component counts (2, 4, 8, 16, 32, 64, 128) with four history lengths (16, 256, 4,096, 65,536) and five models. Of 140 rows, 84 were measured and 56 skipped.

The synthetic sequence alternates earlier and current reports for each component in order, then repeats. Every third component starting at zero is down. Insertion adds a current alarm. Correction changes the first report to an earlier clear. Branch creation measures a named fork where supported. Projection requests a representation of possible current states.

| Operation | Samples per measured row |
|---|---|
| Construction | 9 below 4,096 observations, otherwise 3 |
| Insertion and correction | 21, except 3 for list masks, symbolic counts and face unions at 4,096 or more |
| Branch and projection | 21 |
| Allocation measurement | One separate trace per construction or correction |

Timings are median elapsed nanoseconds. Cleanup occurs outside the timed operation. Construction uses a batch interface where available or sequential insertion otherwise. Memory values are traced Python allocations in bytes, excluding prebuilt inputs. Correction allocations are incremental while the original remains live. MB means 1,000,000 bytes.

Both mask references support only two components, accounting for 48 skips. The list reference skips the largest supported history length because of construction cost. The face-union reference skips the largest length at each dimension because of temporary allocations. Unavailable measurements are left empty and never treated as zero.

## Inspecting the data

The [local records](../demo/assets/records.js) contain a JavaScript constant with scenario frames and benchmark rows. The browser renders these records directly. To verify the headline comparison, select **Benchmarks**, **Historical correction**, **128** components and **65536** observations. Divide nanoseconds by 1,000 for microseconds or by 1,000,000 for milliseconds. Choose **Retained memory** to compare allocations for the same setting.
