In autumn 2026 government bond yields in the US, France and Japan reached their highest in more than 20 years. In October 2026 the 10-year US Treasury yield averaged 5.1%, its highest since 2002; Britain paid 5.3%, its highest since 2007; and in September Japan's yield reached 3.05%, its highest since 1996. In 2021 the US, Britain and Japan averaged 1.4%, 0.8% and 0.1%. This dataset gives the OECD's monthly long-term interest rates, mostly 10-year government bond yields, for 46 countries and the euro area, from 1953 for the US to November 2026, with short-term interest rates beside them.

## What stands out

- **France's bonds yielded more than Italy's in late 2026.** France's 10-year yield rose from 3.7% in June 2026 to 4.9% in October, above Italy's 4.7%. In the OECD data, whose long-term series for Italy starts in 1991, France's yield was above Italy's only in December 2025, January 2026 and July to October 2026. France is also above Spain and Greece; Germany paid 3.4%.
- **From below zero to 5% in seven years.** In August 2019, 15 countries, including Germany, France, Japan, Switzerland and the Netherlands, had negative 10-year yields: investors paid those governments to lend to them. By November 2026 Germany paid 3.3% and France 4.8%.
- **Still far from the peaks of the early 1980s.** US yields peaked at 15.3% in September 1981 and Britain's at 16.3% in October 1981.
- **Who pays least and most.** In October 2026 Switzerland paid 0.5% and China 1.7%; Colombia 13.3%, Brazil 9.3%, Mexico 9.3% and South Africa 8.9%.

## Data

- `data/interest-rates-monthly.csv`: one row per country and month, 24,132 rows. Long-term interest rate (in most countries the 10-year government bond yield) and short-term rate (usually the 3-month interbank rate), both in percent a year, with series-break flags.
- `data/interest-rates-annual.csv`: the OECD's annual averages, 1,937 rows.

Series start at different dates: 1953 for the US, the 1950s for Belgium, Canada, Switzerland, Germany, South Africa and the Netherlands, 1991 for Italy, and the 2000s or later for many others (long-term rates; short-term series start and end at other dates). A blank means the OECD has no value. The long-term series for Russia ends in June 2018, Iceland in August 2022 and Indonesia in December 2024. `long_term_break` and `short_term_break` mark the 12 months (and matching years) where the OECD flags a break in a series, such as France in 1968 and 1986 or Canada in 1982.

## Caveats

- **Long-term rates are not all the same bond.** Most countries report a 10-year benchmark government bond yield, but maturities and the bonds used differ in some countries and over time (see the country notes in the OECD Data Explorer). Compare levels between countries with that in mind.
- **A yield is the market price of existing bonds**, not the rate on any one new loan; a government's average cost of debt moves much more slowly.
- **Monthly values are averages** of daily or weekly rates, so they are lower than the peak yield on any one day in a volatile month.
- **The latest months can be revised** as the OECD updates its database.

## Source and licence

Source: OECD, Financial market indicators (dataflow `OECD.SDD.STES:DSD_STES@DF_FINMARK`), measures long-term interest rates (IRLT) and short-term interest rates (IR3TIB), retrieved on 12 December 2026 from the OECD Data Explorer API (`https://sdmx.oecd.org/public/rest/`). See `archive/PROVENANCE.md`.

Please cite: OECD (2026), Financial market indicators: long-term and short-term interest rates, https://sdmx.oecd.org/public/rest/data/OECD.SDD.STES,DSD_STES@DF_FINMARK (accessed on 12 December 2026). This is DataHub's tidy extract; it is not an official OECD product.

Licence: OECD [Terms & Conditions](https://www.oecd.org/en/about/terms-conditions.html), section 3 (Data), archived in `archive/oecd-terms-and-conditions.txt` from the Internet Archive's snapshot of 3 December 2026 (oecd.org refuses scripted requests). It says: "Except where additional restrictions apply as stated above, you can extract from, download, copy, adapt, print, distribute, share and embed Data for any purpose, even for commercial use. You must give appropriate credit to the OECD by using the citation associated with the relevant Data, or, if no specific citation is available, you must cite the source information using the following format: OECD (year), (dataset name),(data source) DOI or URL (accessed on (date)). When sharing or licensing work created using the Data, you agree to include the same acknowledgment requirement in any sub-licenses that you grant, along with the requirement that any further sub-licensees do the same." Reuse needs the credit above, passed on to anyone you share it with.

## Upkeep

Frozen snapshot of the OECD data retrieved on 12 December 2026 (latest month November 2026). `scripts/fetch.mjs` downloads it again and `scripts/build.mjs` rebuilds both CSVs with checks.
