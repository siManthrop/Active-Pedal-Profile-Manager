# Changelog

## 1.1.1 · 2027-01-02

- **Effect influence** at the top of the Brake page shows in large type how much ABS makes the brake output swing and how much force press friction adds.
- **Tidier pages:** each value now appears once. The list below the chart is replaced by four tiles: maximum force, travel, where braking starts and where 100% brake output is reached. Duplicate readouts for ABS, friction, damping, pedal position and profile name are gone, and long notes are shorter or folded. Class data, reference measurements, manufacturer data and the hydraulic model moved from the Brake page to **Evidence & tests**.
- **What ABS does to the brake output**, **What friction changes** and **What damping changes:** the new **Explanations** tab covers ABS, friction and damping with example charts, one topic at a time. They show your ABS setting in an example telemetry line, press and release friction separately, and how long the pedal keeps sinking at full force. A measured comparison shows how much less ABS reaches the game with Position mapping.
- **Firmware:** all measured values now state the pedal firmware (V1.0.19) and SimPro version (3.2.7.14152) they were recorded with.
- **Mechanical:** the Damping & Friction section now has the same name as in SimPro. Type press and release values directly instead of picking them from a list. Fields start at the class value, and one click returns to it. The target calculators are folded.
- **Explanations in the chart:** numbered bubbles show what ABS, damping, friction and the output setting do with your current values. Each links to the full explanation. They can be turned off. A dashed line shows a fast press with damping: at the end it runs level, because the pedal keeps sinking at constant force.
- **Brake output follows:** choose Force (default, as before) or Position mapping for the exported brake file. Readouts for ABS, press friction and the output range follow the choice. The output deadzone only applies to Force.
- **Damping** now takes Y-Max into account. One step is weaker at a lower Y-Max, for example 0.21 instead of 0.26 kgf per mechanical stroke per second at 64 kgf. Shown forces, **Set damping from targets** and the free return time use new measurements up to 100.
- **Friction** was measured up to 50 at 35 and 64 kgf and confirms the model. Nothing changes there.
- Removed notes about an effect option that SimPro does not have.

Exported profiles are the same as with 1.1.0 for the same settings.

## 1.1.0 · 2027-01-02

**Re-export older brake profiles.** Brake files from version 1.0.3 and earlier contain a hidden output deadzone of 15% of Y-Max. Export them again with this version, or check the deadzone in SimPro.

New on the Brake page, based on measurements with one P-Active brake:

- **Hysteresis:** the chart draws slow pressing and releasing as separate curves. The profile curve without friction and the vehicle reference are optional there. Readouts show the loop width, and **Set friction from target** converts a target width in kgf into friction percentages. One friction step is about 0.8% of Y-Max.
- **Press friction:** the page shows how much heavier pressing gets. The option **Include press friction in Y-Max** lowers the exported Y-Max so that full travel takes the requested force. Off by default.
- **ABS:** the page shows the measured swing and rise of the brake output at the chosen strength.
- **Damping:** the page shows the resistance while pressing and releasing at a chosen pedal speed. **Set damping from targets** converts target forces into damping percentages. Settings up to 4 or 5 have no measurable effect.
- **Output deadzone:** enter in kgf how much pedal force is needed before the brake output starts. Default 2.7 kgf. Readouts show the empty travel before braking, the travel where it ends and the point of 100% output. The file stores whole percentages of Y-Max.
- Notices appear when a setting exceeds the force cap or has no effect. The export review repeats the friction notices and the deadzone.
- **Check for updates** compares the app with the latest release on GitHub, on click or, if turned on, when the app opens. The app never downloads or installs anything itself.
- Help texts describe measured behavior. The Evidence tab lists the measurements and their limits.

Fixed:

- Brake files no longer carry the hidden 15% deadzone from the file template.
- The output mapping contains the maximum force of the profile instead of 90 kgf. The old value could make SimPro show a wrong deadzone in kgf.

Class defaults, throttle files and clutch files are unchanged. Settings saved with 1.0.3 still load.

## 1.0.3 · 2026-12-19

- Brake, throttle and clutch share a chart and settings layout, with stacked sections on compact screens.
- Preview the final filename, add an optional date and review the same export dialog for every pedal. Cancel or press Escape to leave without a download.
- Enter X-Min in millimetres. The editor keeps the physical offset when full stroke changes and limits working travel to the remaining stroke. Native files and version 1 settings still use normalized positions.
- Fixed an event-order issue that changed the resting position when editing stroke. Reject settings with X-Min at 100% and wrap long names on small screens.
- Removed the internal measurement table and updated license scope, source credits and both guides.
- Verified 157 native export cases and replayed three prior SimPro round trips offline. See [validation](VALIDATION.md).
