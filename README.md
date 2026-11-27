# Spoolmargin

**Leave room for what you don't know.**

[Open Spoolmargin](https://spoolmargin.vercel.app)

Spoolmargin assesses one manually weighed filament spool against an ordered print queue. It carries gross/tare uncertainty, one reserve and per-job extra usage through every cumulative balance.

- Enter your own gross weight, tare and absolute ± bounds.
- Deduct a reserve once, before the queue.
- Give each job an estimate, fixed additional use and an upper overrun allowance.
- Inspect net mass, usable budget, reserve shortfall and each complete queue prefix.
- Export a complete HTML report, CSV, exact JSON receipt, SVG chart or editable project.
- Work locally without accounts, uploads, printer connections or browser storage.

## Actual example output

![Actual generated cumulative queue chart](examples/queue.svg)

This is an actual exported chart, not an application screenshot.

[Complete example report](examples/report.html) · [Exact receipt](examples/receipt.json) · [Queue CSV](examples/queue.csv) · [Editable project](examples/project.json)

## Use it

1. Weigh the loaded spool and enter its empty-spool tare. Verify what your scale reading includes.
2. Enter absolute gross and tare uncertainty bounds in grams. Zero means you are assuming no uncertainty.
3. Enter a single keep-aside or unusable reserve.
4. Add 1–30 ordered jobs, one per line:

```text
Name | estimate g | additional g | overrun %
Bracket set | 80 | 3 | 10
Cable tray | 85 | 2 | 10
Small spacer | 35 | 1 | 0
```

5. Assess, inspect every prefix and check the assumptions before deciding what to print.
6. Save a project if needed. Edits lock previous downloads until you reassess.

The estimate is treated as the lower modelled usage, with fixed additional grams added to both bounds. The percentage applies only to the estimate and adds upward allowance. Enter only additional purge, supports or other use **not already included** in the estimate. Job fields are trimmed when converted from the line editor.

## Read the example

Gross **380 ± 2 g**, tare **180 ± 5 g** gives net mass **193–207 g**. After one **10 g reserve**, the queue budget is **183–197 g**.

| Prefix through | Cumulative need, g | Balance range, g | Assessment |
| --- | ---: | ---: | --- |
| Bracket set | 83–91 | 92–114 | Within entered bounds |
| Cable tray | 170–186.5 | -3.5–27 | Uncertain under entered bounds |
| Small spacer | 206–222.5 | -39.5–-9 | Exceeds entered range |

A negative balance is a shortfall. The second row includes both jobs, rather than assigning the entire spool to each job independently.

- **Within entered bounds:** upper need ≤ lower budget.
- **Uncertain under entered bounds:** some entered combinations fit and others do not.
- **Exceeds entered range:** lower need > upper budget.

These are model assessments, not probabilities or guarantees that a print will finish.

## Setup

Node.js 22 or 24:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run example
npm run build
npm run dev
```

Open the printed local address, normally `http://127.0.0.1:4227`. The server reads `dist/`. JSDOM is a development dependency; production has no package dependencies.

## Manual Vercel setup

Import the repository, select **Other**, leave the root directory empty, set Node.js 24, use `npm run build` and output directory `dist`. Leave the install command empty because the build uses Node's standard library. Build settings and restrictive response headers are included in `vercel.json`. No backend or environment variables are needed.

## Calculation and checks

Weights are integer centigrams using BigInt. Each upper allowance is `ceil(estimate_centigrams × percentage / 100)`, so it rounds upward to 0.01 g. No floating-point display values feed back into decisions.

Gross/tare lower bounds clamp at zero. If no nonnegative filament mass can satisfy the two measurement intervals, the plan is rejected. Net mass and usable budgets clamp at zero; the receipt also exposes the reserve shortfall. Queue balances remain signed.

`npm test` runs 25 checks, including 5,184 tiny measurement scenarios enumerating feasible gross/tare pairs, 2,475 assessments compared with all integer budget/demand combinations, 20,200 independent rounding checks, exact examples, equality boundaries, 30-job exports, tampered receipt rejection, import races, invalid UTF-8, stale results and actual local Blob payloads. CI runs tests and builds on Windows and Linux with Node 22 and 24.

These are arithmetic and simulated-DOM checks. They do not establish scale accuracy, native browser layout, assistive-technology behavior, operating-system downloads or real printer results.

## Boundaries

- One spool and one ordered queue; no refills, swaps, material compatibility checks or optimization.
- No guessed tare, manufacturer database, density conversion or filament-condition assessment.
- No printer integration, G-code parsing, actual consumption logging or remaining-time prediction for an active print.
- Bounds are user assumptions, not confidence intervals. Actual values can lie outside them; reweigh before relying on a plan.
- A reserve cannot fix an inaccurate tare. Reserve shortfall means the full requested reserve is not covered under some or all entered measurement bounds.
- Estimates are the lower job-use assumption, additional use is fixed and percentage allowance goes upward only. This is not a calibrated error model.
- Weights 0–100,000 g with up to two decimal places; positive job estimates; 1–30 jobs; whole 0–100% overruns.
- Names are 1–60 well-formed text characters without control characters or `|`. Project JSON is limited to 50,000 UTF-8 bytes.
- Charts shorten names to 22 characters; tables and receipts retain full names. Dashed markers show budget bounds, dark bars cumulative entered need and light bars upper allowance.
- CSV cells starting with formula-trigger characters get an apostrophe, including negative balances. This affects the review CSV only; the JSON receipt keeps exact signed centigram strings.
- No automatic saving. Static hosting receives ordinary page requests; measurements are not sent by the application.

MIT licensed.
