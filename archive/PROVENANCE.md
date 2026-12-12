# Provenance

Retrieved 2026-12-12 by `scripts/fetch.mjs`. No key or login. Every request sends `User-Agent: datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`.

## What was fetched

| File here | Source | Notes |
|---|---|---|
| `finmark-rates.csv` | https://sdmx.oecd.org/public/rest/data/OECD.SDD.STES,DSD_STES@DF_FINMARK/.M+A.IRLT+IR3TIB......?format=csvfilewithlabels | OECD Financial market indicators, SDMX-CSV with labels: long-term (IRLT) and short-term (IR3TIB) interest rates, monthly and annual, percent per annum, all reference areas. 46,031 observations. |
| `finmark-structure.xml` | https://sdmx.oecd.org/public/rest/dataflow/OECD.SDD.STES/DSD_STES@DF_FINMARK/latest?references=all | Data structure, code lists and metadata. |
| `oecd-terms-and-conditions.txt` | https://www.oecd.org/en/about/terms-conditions.html | From the Internet Archive snapshot of 2026-12-03 21:18:59 UTC (oecd.org returns 403 to scripts). Same file as in hours-worked-by-country. Plain text; nothing to redact. |

`sources.json` records URL, size, sha256 and retrieval date for the two fetched files.

## What the build does

`scripts/build.mjs` pivots the two measures into columns, one row per area and month (monthly file) or year (annual file), rounds to 3 decimals and renames China (People's Republic of) to China. Checks (the build stops if any fails): only the two measures, unit percent per annum, values between -2 and 300 (Romania's short-term rate reached 203% in 1997), no duplicate area-period-measure, latest month at least October 2026, US long-term series from 1953 with at least 850 months, at least 45 areas, US 1981 annual long-term rate between 13% and 14.5%.

## Terms

OECD Terms & Conditions, section 3 "Data", quoted in the README: any use, including commercial, with credit to the OECD, passed on to sub-licensees. Not labelled CC BY 4.0, so the package licence names the OECD terms. Same terms as the seven OECD datasets already in Core.
