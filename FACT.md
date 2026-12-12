# Fact check: long-term-interest-rates

Claims to check: README lede, "What stands out", Data section counts and dates, the `description` and the view (title, description, labels), and the quoted terms against `archive/oecd-terms-and-conditions.txt`.

Rebuild: `node scripts/build.mjs` (must leave `data/` unchanged). Recompute every number yourself from the CSVs.

Independent cross-check from the archive: `archive/finmark-rates.csv`, MEASURE=IRLT, FREQ=M: FRA 2026-10 4.9016, ITA 2026-10 4.67973, USA 2026-10 5.13, JPN 2026-09 3.05, GBR 2026-10 5.3393. Live: https://data-explorer.oecd.org (Financial market indicators).

Claims not in the data: none beyond the OECD's description of the measures.
