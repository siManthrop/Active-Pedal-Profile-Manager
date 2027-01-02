# Active Pedal Profile Manager

Create **brake, throttle and clutch** profiles for the SIMAGIC P-Active. Open a single HTML file in your browser, edit the force curve and save a native profile for manual import in SimPro Manager.

**[Download the latest release for Windows](https://github.com/siManthrop/Active-Pedal-Profile-Manager/releases/latest)** · [Deutsche Anleitung](README.de.md)

The editor runs offline. **Check for updates** asks GitHub for the latest release when you click it, or each time the app opens if you turn that on. It needs no installation, account, local server, SimHub plugin or connection to your pedal. SimPro Manager is required to use the exported files. The interface is in English.

> [!IMPORTANT]
> **Save any pending SimPro edits before importing.** During testing, importing an inactive copy discarded unsaved edits on the selected profile. Check the active role after importing. Brake files use **Force** mapping unless you choose Position, regardless of your current SimPro selection.

## First profile

1. Extract the release ZIP and open `Active-Pedal-Profile-Manager.html` in a desktop browser.
2. Select **Brake**, **Throttle** or **Clutch**. Choose a vehicle class or pedal type and review the force curve.
3. Enter full stroke and **X-Min** in millimetres. For example, 60 mm of stroke and 15 mm of X-Min leave up to 45 mm of working travel. X-Max is X-Min plus the actual working travel. Editing full stroke keeps your X-Min in millimetres. A blank, negative or out-of-range X-Min blocks export.
4. Review the suggested name or enter your own and optionally append the date. Select **Export SimPro Profile**. The same dialog shows role, force, travel, X-Min, X-Max and warnings for all three roles. Choose **Download profile** to save the reviewed file without an extension. **Cancel** or Escape closes the dialog without downloading.
5. Back up your existing settings, import the new file manually in SimPro and check the role, mapping, limits, curve and effects before activation.

On wide screens the chart is on the left and controls are on the right. Compact screens stack the sections. See the [changelog](CHANGELOG.md).

## What you can edit

| Workspace | Features |
| --- | --- |
| Brake | 41 vehicle classes, automatic eight-point curves, force cap, travel scaling, optional G-force model and seven native effect groups |
| Throttle | Four models, static press curve, separate research preview for return and damping |
| Clutch | Four models, peak and falling force, optional fixed bite feedback |
| Effect library | Frequency and strength models for exploration, kept separate from native profile export |
| Evidence & tests | Source tables, assumptions, validation checklist and a local measurement CSV viewer |

Use **Save / load my settings** to keep editor settings across sessions. Version 1 settings files continue to store X-Min as a percentage of full stroke. Loading them restores the millimetre display. The editor does not automatically read your existing SimPro profiles. It never activates a profile or commands the pedal.

If you see **STOP** because G compensation would make the curve non-monotonic, review the mass and exponent under **Advanced · G-force compensation** or turn compensation off. This can occur with the default settings for F1 2010-2025.

## Hysteresis, damping and deadzone

> **Coming from 1.0.3 or earlier?** Export your brake profiles again. Older brake files contain a hidden output deadzone of 15% of Y-Max.

**Mechanical** on the Brake page holds damping, friction and the end stops, named as in SimPro. Type the percentages directly. They start at the class value, and **Reset to …** next to a field returns to it. The section also shows the estimated force difference between pressing and releasing, and the chart draws it as a loop. Under **Calculate friction from a target force**, enter a target width in kgf and choose **Set friction from target** to fill in the friction percentages. **Release only** keeps the pressing force on the exported curve. Press friction comes on top of Y-Max: the page shows how much heavier pressing gets. Turn on **Include press friction in Y-Max** to lower the exported Y-Max so that full travel takes the force you asked for. 100% brake output then needs slightly less force. The option is off by default.

Damping works the same way: the page shows the resistance while pressing and releasing at a pedal speed you choose, and **Set damping from targets** converts target forces into damping percentages. Settings up to about 5 feel the same as 0. One step is stronger at a higher Y-Max. The **Explanations** tab covers ABS, friction and damping with example charts.

**Output deadzone** sets the force needed before the brake output starts, in kgf. The default is 2.7 kgf. The file stores whole percentages of Y-Max, so the page shows the rounded force and the empty travel before braking starts. The chart draws pressing and releasing as separate curves and marks the area without brake output.

**Effect influence** at the top of the Brake page shows the ABS swing of the brake output and the extra force from press friction. It also shows the ABS value when ABS is off. Details are in the **Explanations** tab. All pedal measurements used one P-Active brake with firmware **V1.0.19** and SimPro 3.2.7.14152. Other firmware versions may behave differently. 10–15 is a good starting strength.

One friction step changes the force by about 0.8% of Y-Max. The model comes from recordings of one brake pedal at 35, 64, 90 and 101 kgf maximum force. Values outside this range are extrapolated. Throttle and clutch are untested. See [validation](VALIDATION.md#pedal-feel-measurements).

## What was tested

Three reference profiles generated during development passed actual import and re-export as inactive copies in **SimPro 3.2.7.14152**, with P-Active firmware **V1.0.19**. Version 1.0.3 reproduced the three returned profiles offline after accounting for the new profile IDs. Version 1.1.1 creates the same bytes as 1.0.3 in all 157 regression cases, apart from the output mapping of brake files. An import of a brake profile into SimPro and its feel at the pedal were checked by hand for this version. See [validation and limits](VALIDATION.md).

Vehicle targets include estimates. Physical force, travel and effect strength depend on your setup. The software ceilings of 180 kgf and 73.67 mm are not verified operating limits. No test profile was activated in the file round-trip tests.

## Development

The HTML is the application source and the distributable. No build step or package installation is required. Run `node tests/verify.cjs` from the repository root to check deterministic offline exports. The test suite uses Node.js built-ins and was run on Node.js 24.

For bug reports, include the application version, SimPro version, browser, pedal role, settings needed to reproduce the issue, and expected and observed behavior. Remove personal data, profile IDs and hardware identifiers before posting.

Independent community project by **siManthrop**. Unaffiliated with SIMAGIC. SimPro Manager and the pedal firmware are distributed separately by their vendor.

## Licenses and attribution

- The original software and software documentation are available under the [MIT License](LICENSE).
- The validation report, listed in-app notes and validation checklist are covered by [CC BY-SA 4.0 within the listed scope](EVIDENCE-LICENSE.md).
- Other embedded data, digitized curves and third-party material have separate terms. See [source credits](THIRD-PARTY-NOTICES.md). The combined HTML includes these notices in **Evidence & tests**.

Evidence CSV files retain three trailing columns for sources, credits and reuse terms. Native SimPro exports, curve CSV files and saved settings keep their existing formats.
