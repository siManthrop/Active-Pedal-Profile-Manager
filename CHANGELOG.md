# Changelog

## 1.0.3 · 2026-12-19

- Brake, throttle and clutch share a chart and settings layout, with stacked sections on compact screens.
- Preview the final filename, add an optional date and review the same export dialog for every pedal. Cancel or press Escape to leave without a download.
- Enter X-Min in millimetres. The editor keeps the physical offset when full stroke changes and limits working travel to the remaining stroke. Native files and version 1 settings still use normalized positions.
- Fixed an event-order issue that changed the resting position when editing stroke. Reject settings with X-Min at 100% and wrap long names on small screens.
- Removed the internal measurement table and updated license scope, source credits and both guides.
- Verified 157 native export cases and replayed three prior SimPro round trips offline. See [validation](VALIDATION.md).
