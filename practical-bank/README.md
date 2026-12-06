# AAC Practical Question Bank
Status: development; not production.
Public repository contains engine and synthetic test fixtures only. Never commit operational questions, keys, seeds, or exam packages.
## Contract
A case specification contains id, version, theme, narrative, dataset schema, generation constraints, and question patterns. Each pattern has id, difficulty, competency, answer type, parameters, and a declarative computation. No arbitrary executable code from AI imports.
## Blueprint
10 questions: 2 easy, 5 medium, 3 hard; 1.25 each; total 12.5. Reference domains: agriculture and fisheries. Target 100 cases, 30 patterns each; targets are not inventory.
## Release gates
Validate schema, deterministic seed reproduction, independent answer computation, unique extrema, nonempty filters, no duplicate questions, spreadsheet/XML consistency, and actual Moodle restore for MBZ. Difficulty labels are provisional until empirical calibration.
## Storage
Local browser private collection initially; authenticated private VPS for shared use. No operational secrets in GitHub Pages. Chat-based authoring optional; no paid API required.
## Outputs
Participant XLSX, restricted answer XLSX, quiz XML and instructions; MBZ only after compatible template and restore verification.
