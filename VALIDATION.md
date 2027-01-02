# Validation of version 1.1.1

## Distribution check

The public distribution excludes original profiles, raw recordings and private test material. The native encoder retains the required role-specific field definitions. The 157 expected file hashes remain unchanged.

## Native file exchange

Earlier validation generated one brake, one throttle and one clutch file. Each was imported into SimPro 3.2.7.14152 as a separate inactive copy and exported again through the native SimPro interface. The connected P-Active reported firmware V1.0.19. These tests exercised file exchange only.

| Role | Internal role | Points | SimPro import and return | 1.0.3 offline replay |
| --- | ---: | ---: | --- | --- |
| Brake | 2 | 8 | Passed | Match |
| Throttle | 3 | 8 | Passed | Match |
| Clutch | 1 | 8 | Passed | Match |

SimPro assigned a new profile ID. During the first round trip 28 X/Y coordinates across the three files changed by up to 0.00000372 percentage points. Each change was exactly reproduced by rounding to single precision. The editor now performs this rounding on the eight control points before writing the existing double fields. Axis limits and other fields retain their original precision.

Version 1.0.3 builds the native envelope from typed field definitions in the HTML. The three generated files matched all decoded fields of the real returns after replacing the assigned profile ID. The public release was verified by offline replay. The original return files, device records and local working profiles remain private.

## Reproducible tests

Run `node tests/verify.cjs` from the repository root with Node.js 24. No network access, external packages, device or SimPro installation are required. The tests use a fixed synthetic ID and compare exported bytes with reference hashes. The suite includes 82 class and compensation scenarios, two brake limit cases, eight throttle and eight clutch cases, one baseline and 56 single-field variations. It also checks rejection of invalid entries.

For version 1.0.3, separate local checks decoded 157 profiles with the installed version's schema, covering 1,256 control points. The 56 variations covered 39 effect values, seven enable flags, eight mechanical settings and two axis maxima.

## Pedal feel measurements

Recorded with one P-Active brake, pedal firmware V1.0.19 and SimPro 3.2.7.14152. Every recording contains the firmware version. The SimPro version is saved with the ABS and mapping recordings. For friction and damping it follows from the installed program and the recordings before and after. Other firmware versions may behave differently. The first series on 26 December 2026 used 90 kgf maximum force and Position mapping with one recording per setting. The second series on 31 December 2026 used 101 kgf maximum force, 5.1 kgf minimum force and equal press and release friction, with two slow presses per setting. A third short run on the same day used 35 kgf maximum force with friction 0 and 10, two slow presses each. A repeat series on 2 January 2027 used 35, 64 and 101 kgf with three slow presses per setting. All used the internal force and travel sensors at about 960 samples per second. Force assumes about 100 sensor counts per kgf, derived from the SimPro force curve. All values are force as reported by the pedal and SimPro, not checked with an external scale. The repeat series covered about 3 to 19 kgf at 35 kgf, 4 to 34 kgf at 64 kgf and 8 to 48 kgf at 101 kgf maximum force.

| Setting | Result | Model |
| --- | --- | --- |
| Friction Press 0 / 50 / 100 at 90 kgf | 0 / +36 / +71 kgf while pressing, constant over travel | +0.8% of maximum force per step |
| Friction Release 0 / 10 / 50 / 100 at 90 kgf | 0 / −7 kgf / about half / about half of the curve force while releasing | −0.8% of maximum force per step, at most half of the curve force |
| Friction 3 / 10 / 25 / 50 at 101 kgf, pressing | +3 / +8 / +20 / +39 kgf | Same model |
| Friction 3 / 10 / 25 at 101 kgf, loop width | 5 / 16 / up to 35 kgf | Same model |
| Friction 0 / 1 / 2 / 3 / 5 / 10 at 64 kgf, loop width | 0.4 / 1.6 / 2.4 / 3.6 / 5.8 / 10.6 kgf | Same model, plus about 0.5 kgf without friction that is not modeled |
| Friction 0 / 1 / 2 / 3 / 5 at 101 kgf, loop width | 0.6 / 2.2 / 3.7 / 5.3 / 8.6 kgf | Same model |
| Friction 0 / 3 / 5 / 10 at 35 kgf, loop width | 0.3 / 2.2 / 3.1 / 5.9 kgf | Same model |
| Friction 5 on one side only at 64 kgf | +2.6 kgf only while pressing, −2.7 kgf only while releasing | Press and release act independently |
| Friction 10 at 35 kgf, press and release | about +3.0 / −3.0 kgf, loop width 6.1 kgf | Same model (2.8 kgf each) |
| Friction 10 / 20 / 30 / 40 / 50 at 64 kgf, pressing | +5.2 / +10.2 / +15.2 / +20.4 / +25.5 kgf | +0.8% of maximum force per step |
| Friction 10 / 20 / 30 / 40 / 50 at 35 kgf, pressing | +2.8 / +5.6 / +8.4 / +11.2 / +13.9 kgf | Same model |
| Friction 20 to 50 at 35 and 64 kgf, releasing | 48 to 49% of the curve force wherever the limit applies | At most half of the curve force |
| Damping 20 / 30 / 40 / 50 / 60 / 70 / 80 / 90 / 100 at 64 kgf, releasing | 4.2 / 6.4 / 8.5 / 10.6 / 12.6 / 14.7 / 16.9 / 19.0 / 21.0 kgf at one mechanical stroke per second | 0.0263 kgf × √maximum force per step |
| Damping 50 / 100 at 101 kgf, releasing | 13.2 / 26.4 kgf at one mechanical stroke per second | Same model |
| Damping 20 / 50 / 100 at 64 kgf and 50 / 100 at 101 kgf | 137 / 383 / 774 ms and 321 / 650 ms free return from 30 to 5% of travel | 7.7 ms per step at 64 kgf, falling with √maximum force |
| Damping Press 0 / 25 / 50 / 75 / 100 at 90 kgf | 1.2 / 5.8 / 11.1 / 16.5 / 21.9 kgf at one mechanical stroke per second, pressing only | About 0.25 kgf per step, at least 1.2 kgf |
| Damping Release 0 / 50 / 100 at 90 kgf | 1.2 / 13.9 / 27.7 kgf at one mechanical stroke per second, releasing only | Same model |
| Damping 0 / 5 / 10 / 15 at 101 kgf, press and release equal | 1.4 / 1.4 / 2.7 / 3.9 kgf at one mechanical stroke per second, both directions | Same model |
| Damping Release 0 / 50 / 100 | ≤125 / 466 / 928 ms free return from 90 to 10% | Not used, single recordings |

The change per step was about 0.71 kgf at 90 kgf and 0.80 kgf at 101 kgf, the same share of maximum force. The repeat series gave 0.80% of maximum force per step in both directions at 35, 64 and 101 kgf, with a standard deviation of up to 0.4 kgf between presses. The earlier short run at 35 kgf gave about 0.30 kgf, or 0.86% of maximum force, slightly above the model.

Damping values are fits of force against travel, speed and acceleration, with one mechanical stroke taken as 73.67 mm. The damping run at 101 kgf used friction 3 and five brisk or fast presses per setting. The model agrees with all settings within about 20%. At 50 and above, resistance per speed varied between about 9 and 14 kgf (setting 50) and between 18 and 28 kgf (setting 100) and tended to be lower during the fastest presses. The series with high settings on 2 January 2027 used 35, 64 and 101 kgf, a straight curve over the full stroke and three presses per setting, with friction 3 in the damping part. It showed that one damping step grows with the square root of maximum force: 0.21 kgf at 64 and 0.26 kgf at 101 kgf. Slow presses at high damping gave less precise values than the release. The pedal returned fully after every setting. A shorter travel or a progressive curve may change both damping and return time and was not measured.

The times until the pedal reaches its end position at 50 and 80 kgf and the example telemetry lines with ABS in the Manager are calculated from these values. They are not recordings. The same applies to the dashed fast press in the brake chart, which assumes full foot force after 0.1 s, neglects pedal mass and uses damping measured over the full stroke.

Untested: friction at maximum forces outside 35 to 101 kgf, damping below 64 kgf maximum force or with less than full travel, and all of these settings on throttle or clutch. The Node.js suite checks the friction and damping models against rounded values from these recordings.

## Press friction included in Y-Max

Press friction adds a constant force on top of the curve, so slow pressing to full travel takes more than Y-Max. The option **Include press friction in Y-Max** exports `target / (1 + 0.008 × press friction)` as Y-Max. With the friction model above, the force at full travel then equals the target. Control points, travel and friction settings are unchanged, and the deadzone percentage is recalculated. Below full travel, pressing stays heavier than the curve without friction. The brake output reaches 100% at the lower Y-Max. This is calculated from the measured model and was not recorded separately on the pedal. The option is off by default.

## ABS and brake output

Recorded with pedal firmware V1.0.19 and SimPro 3.2.7.14152. ABS was triggered through game telemetry while one driver held the pedal by foot at about 50, 70 and 80 kgf. Maximum force was 101 kgf, friction 3 / 3 and damping 10 / 5, with one recording per point. Values are the swing of the brake axis in percentage points of full output.

| Strength | 50 kgf, 20–50 Hz | 70 kgf, 20–50 Hz | 80 kgf, 20–50 Hz | 10 Hz, 50 to 80 kgf |
| --- | --- | --- | --- | --- |
| 10 | ±1.1 | ±1.4 to 1.6 | ±1.8 | ±1.4 to 2.4 |
| 30 | ±3.2 to 3.5 | ±4.5 to 4.8 | ±5.4 to 5.6 | ±4.1 to 7.0 |
| 50 | ±5.6 to 6.3 | ±7.8 to 8.3 | ±8.9 to 9.5, partly limited by 100% | ±8.3 to 11.6 (50 and 70 kgf only) |

A separate run at 60 kgf gave ±1.3 to 1.4, ±4.0 to 4.3 and ±6.9 to 7.3 at 20 to 50 Hz. The average output also rises by about 2 to 5 points at strength 10, 4 to 10 at 30 and 8 to 16 at 50, because ABS pushes against the foot. The app interpolates between these strengths. Strengths below 10 and frequencies below 10 Hz are estimated. Other maximum forces were not measured.

These values apply to Force mapping. With Position mapping the app multiplies them by the share of the swing found below: 0.6 at 10 Hz, 0.21 at 20, 0.08 at 30, 0.05 at 40 and 0.03 at 50 Hz. A comparison on 2 January 2027 held about 60 kgf at 100 kgf maximum force with a straight curve, friction 3 / 3 and damping 10 / 5, one press per point:

| Frequency | Strength | Swing, Force / Position | Change of the average, Force / Position |
| --- | --- | --- | --- |
| 10 Hz | 10 / 30 / 50 | ±1.8, 5.3, 8.9 / ±1.0, 3.2, 5.3 | +1.5, +7.7, +11.1 / −1.3, −3.2, −6.6 |
| 20 Hz | 10 / 30 / 50 | ±1.3, 4.0, 7.0 / ±0.28, 0.81, 1.4 | +1.9, +7.0, +9.1 / −1.8, −3.3, −2.4 |
| 30 Hz | 10 / 30 / 50 | ±1.4, 4.4, 7.5 / ±0.11, 0.34, 0.59 | +3.4, +5.4, +11.2 / −2.0, −2.2, −3.3 |
| 40 Hz | 10 / 30 / 50 | ±1.4, 4.2, 7.0 / ±0.07, 0.20, 0.34 | +3.8, +6.2, +9.9 / −2.1, −2.2, −3.2 |
| 50 Hz | 10 / 30 / 50 | ±1.3, 4.0, 6.8 / ±0.04, 0.13, 0.22 | +2.3, +6.3, +8.9 / −0.9, −3.2, −3.8 |

The force at the foot swung equally with both mappings. Softer curves, which let the pedal move more, were not measured with Position mapping.

## Position mapping

**Brake output follows** selects Force (default) or Position mapping. The export marks exactly one of the two as selected (field 41, key 2 or 3, subfield 5), as in the presets read from SimPro. Everything else in the file is identical, including the deadzone, which stays stored in the unused Force mapping. Recordings with Position mapping, with X-Max at 85.2% and with X-Min at 32.1%, show output equal to pedal travel between X-Min and X-Max within one raw step of 4095, reaching 100% at full travel. Switching the same selection through SimPro changed the pedal output as expected. Importing a Position file made by this app was not tested yet. A deadzone with Position mapping was not measured, so the app sets none.

## Output deadzone

A SimPro export with a deadzone stores it as `limit_min_y` in the force output mapping (field 41, key 3), in percent. Recordings with 3% at 34.4 kgf and with 2% and 3% at about 80 kgf show output starting at that share of the maximum force of the profile, above its minimum force, and rising linearly to 100% at maximum force. This also held when the mapping block named 90 kgf as its maximum. Profiles created by SimPro name the same maximum force in both blocks, so exports now do too. The output follows the real pedal force including friction. In the friction run at 101 kgf, the force dropped by up to 25 kgf at the turning point without pedal movement, which the chart shows as vertical edges. Only whole percentages were checked. On 31 December 2026 the import of a new brake profile into SimPro and its feel at the pedal were checked by hand and found good. This was not an instrumented measurement.

The tests compare brake files with the 1.0.3 hashes after restoring the old output mapping, which shows that nothing else changed.

## Browser checks

Version 1.1.1 was opened in Google Chrome at 390 and 1440 CSS pixels. The checks covered all 41 brake classes, the hysteresis target, damping targets, output deadzone, their notices, loading and saving settings, the export review and page width. No script errors occurred. The checks below were run for 1.0.3 and not repeated.

The offline app ran in Microsoft Edge at 390, 780, 900, 1024 and 1440 CSS pixels. All five tabs opened. The checks covered chart placement and page width, three review dialogs, names and dates, long names on compact screens, invalid inputs, Cancel, Escape and confirmed downloads. All three downloaded files were decoded with the installed SimPro schema. At 60 mm full stroke and 15 mm X-Min the normalized start was 25% for every role. The selected brake curve ended at 43 mm. The longer throttle and clutch curves were limited to 60 mm.

Changing the stroke to 50 mm retained 15 mm and updated the file start to 30%. Legacy settings loaded the correct physical position. A saved 100% start was rejected. Browser tests were run separately from the Node.js suite.

The browser sweep covered 41 brake classes, four throttle models, four clutch models and 21 effect variants. At default compensation settings the F1 2010-2025 brake model correctly blocked export because its compensated force curve was non-monotonic. The review dialog opened with G compensation disabled.

## Scope

- The editor does not test or guarantee compatibility with other SimPro versions, different devices or every possible combination of settings.
- Apart from the manual check described above, no test file was activated. The model does not establish physical operating limits. Research curves, damping and vibration targets require independent interpretation.
- The CSV viewer reads local files. The application has no telemetry service. The optional update check sends one request to the GitHub API, which sees the IP address like any website. Links to references open external websites when selected.
- Save pending edits before importing. A temporary role change was observed while restoring the working profile after import testing. Recheck the selected role and output mapping before use.

## Rights and distribution checks

The original text of this report is © 2026 siManthrop, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See [scope and credits](EVIDENCE-LICENSE.md). The release tests check the embedded software license, the validation checklist, the third-party notices and the attribution columns for all 15 Evidence tables.
