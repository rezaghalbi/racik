# 02 — Scope

> Status: **draft**. Domain scope is locked only after `01-discovery.md` is complete.

## Problem statement

Small F&B businesses run on retail-shaped POS tools. Those tools track stock as sellable items, so they cannot answer:

- What does one plate actually cost today?
- Which ingredient batch must be used first?
- How much margin did today's menu make?

## Target user

| Attribute | Value |
|---|---|
| Business type | Café, warung, small kitchen, catering |
| Daily transactions | 30–300 |
| Outlets | 1 |
| Current tools | Notebook, spreadsheet, or retail POS |
| Technical skill | Low — assumes phone-first usage |

## In scope (MVP)

- Ingredients, purchase units, and conversion to recipe units
- Recipes (bill of materials) with yield and waste percentage
- Batch tracking with expiry (FEFO)
- Automatic stock deduction on sale
- Cost per menu (HPP) using **moving weighted average**
- Daily gross profit report per menu
- Two roles: cashier, owner

## Out of scope (deliberately)

| Excluded | Why |
|---|---|
| Multi-outlet | Adds tenancy complexity before product-market fit |
| Offline mode | Requires sync design; revisit after first paying customer |
| Printer / payment terminal integration | Hardware-specific, not a differentiator |
| Loyalty, promotions, table management | Retail features, not the wedge |
| Payroll, full accounting | Different product |

## Non-functional requirements

| Requirement | Target |
|---|---|
| API latency (p95) | < 200 ms for list endpoints at 100k rows |
| Availability | 99.5% monthly |
| Recovery point | Daily backup, max 24h data loss |
| Deploy | Zero-downtime for schema-compatible changes |
| Money precision | `NUMERIC(19,4)`, never floating point |

## Open questions

- [ ] Which cost method do customers actually expect — moving average or FIFO?
- [ ] Is batch/expiry tracking useful for dry goods, or only perishables?
- [ ] Can a cashier tolerate a two-tap flow at peak hour?
- [ ] What is the acceptable monthly price?

## Definition of done for MVP

- [ ] Discovery documented with at least 3 consistent signals
- [ ] Domain model and state transitions documented
- [ ] Costing engine covered by unit tests, including rounding cases
- [ ] Deployed with CI/CD, Terraform, and a runbook
- [ ] One real outlet using it, even if only for a week
