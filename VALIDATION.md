# Validation of version 1.0.2

## Distribution check

Version 1.0.2 omits both factory reference tables, the comparison controls and the associated CSV download. The offline suite checks for removed table and export markers in the entire HTML. The native encoder still contains role-specific fields and default values. Its 157 expected file hashes remain unchanged.

## Native file exchange

A development build generated one brake, one throttle and one clutch file. Each was imported into SimPro 3.2.7.14152 as a separate inactive copy and exported again through the native SimPro interface. The connected P-Active reported firmware V1.0.19. These tests exercised file exchange only.

| Role | Internal role | Points | SimPro import and return | V1 offline replay |
| --- | ---: | ---: | --- | --- |
| Brake | 2 | 8 | Passed | Match |
| Throttle | 3 | 8 | Passed | Match |
| Clutch | 1 | 8 | Passed | Match |

SimPro assigned a new profile ID. During the first round trip 28 X/Y coordinates across the three files changed by up to 0.00000372 percentage points. Each change was exactly reproduced by rounding to single precision. The editor now performs this rounding on the eight control points before writing the existing double fields. Axis limits and other fields retain their original precision.

Version 1.0.2 builds the native envelope from typed field definitions in the HTML. The three generated files matched all decoded fields of the real returns after replacing the assigned profile ID. The public release was verified by offline replay. The original return files, device records and local working profiles remain private.

## Reproducible tests

Run `node tests/verify.cjs` from the repository root with Node.js 24. No network access, external packages, device or SimPro installation are required. The tests use a fixed synthetic ID and compare exported bytes with reference hashes. The suite includes 82 class and compensation scenarios, two brake limit cases, eight throttle and eight clutch cases, one baseline and 56 single-field variations. It also checks rejection of invalid entries.

Separate local checks decoded 157 profiles with the installed version's schema, covering 1,256 control points. The 56 variations covered 39 effect values, seven enable flags, eight mechanical settings and two axis maxima. All five browser tabs opened in the release check. A throttle download was decoded and verified for role, travel, force and point count.

## Scope

- The editor does not test or guarantee compatibility with other SimPro versions, different devices or every possible combination of settings.
- No test file was activated. The model does not establish physical operating limits. Research curves, damping and vibration targets require independent interpretation.
- The CSV viewer reads local files. The application has no telemetry service. Links to references open external websites when selected.
- Save pending edits before importing. A temporary role change was observed while restoring the working profile after import testing. Recheck the selected role and output mapping before use.

## Rights and distribution checks

The original text of this report is © 2026 siManthrop, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See [scope and credits](EVIDENCE-LICENSE.md). The release tests check the embedded software license, both project datasets, the third-party notices and the attribution columns for each Evidence table.
