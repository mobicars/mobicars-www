# RentCarSoft API specification

The vendor's OpenAPI files, kept here so every computer has the same baseline. The vendor sends a new version by e-mail; add it here as `openapi-<version>.json` and `spec-<version>.php` and never edit these files.

| Version | Files | Received |
| --- | --- | --- |
| 1.0.12 (current baseline) | `openapi-1.0.12.json`, `spec-1.0.12.php` | 25 November 2026 |
| 1.0.11 | `openapi-1.0.11.json`, `spec-1.0.11.php`, `diff-1.0.10-1.0.11.txt` | 24 November 2026 |
| 1.0.10 | `spec-1.0.10.php` | 22 October 2026 |
| 1.0.8 | `openapi-1.0.8.json`, `spec-1.0.8.php` | 8 October 2026 |

- `notes-for-api-author-2026-11-24.md`: what we sent the API author about 1.0.11 (in Polish). The author's answers and the live check of 1.0.12 are in `../quirks.md`.
- When the spec and the live API disagree, `../quirks.md` records the live result, and that wins for the wire format.
- What changed between versions, operation by operation: `../api-coverage.md`.
