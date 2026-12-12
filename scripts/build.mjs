// Build data/interest-rates-monthly.csv and data/interest-rates-annual.csv from archive/finmark-rates.csv
// (see scripts/fetch.mjs). Values are the OECD's, unchanged except rounding to 3 decimals.
//   node scripts/build.mjs
// The build stops if a check fails.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const fail = (m) => { throw new Error(m); };

function parseCsv(text) {
  const rows = [];
  let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { f += '"'; i++; }
      else if (c === '"') q = false;
      else f += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n") { row.push(f.replace(/\r$/, "")); rows.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  const [h, ...body] = rows;
  for (const [i, r] of body.entries()) if (r.length !== h.length && !(r.length === 1 && r[0] === "")) throw new Error(`malformed row ${i + 2}: ${r.length} fields`);
  return body.filter((r) => r.length === h.length).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])));
}

const src = parseCsv(readFileSync(join(ROOT, "archive", "finmark-rates.csv"), "utf8"));
const COL = { IRLT: "long_term_rate", IR3TIB: "short_term_rate" };
const BRK = { IRLT: "long_term_break", IR3TIB: "short_term_break" }; // OECD flag B: time series break
const monthly = new Map(), annual = new Map(), names = new Map();
for (const r of src) {
  if (!(r.MEASURE in COL)) fail(`measure ${r.MEASURE}`);
  if (r.UNIT_MEASURE !== "PA") fail(`unit ${r.UNIT_MEASURE}`);
  if (r.OBS_VALUE === "") continue;
  const v = Number(r.OBS_VALUE);
  if (!Number.isFinite(v) || v < -2 || v > 300) fail(`value ${r.REF_AREA} ${r.TIME_PERIOD} ${v}`);
  names.set(r.REF_AREA, r["Reference area"].replace("China (People’s Republic of)", "China"));
  const map = r.FREQ === "M" ? monthly : r.FREQ === "A" ? annual : fail(`freq ${r.FREQ}`);
  const k = `${r.REF_AREA}|${r.TIME_PERIOD}`;
  if (!map.has(k)) map.set(k, { code: r.REF_AREA, period: r.TIME_PERIOD });
  const o = map.get(k);
  if (o[COL[r.MEASURE]] !== undefined) fail(`duplicate ${k} ${r.MEASURE}`);
  o[COL[r.MEASURE]] = Math.round(v * 1000) / 1000;
  if (r.OBS_STATUS === "B") o[BRK[r.MEASURE]] = true;
  else if (r.OBS_STATUS !== "A") fail(`status ${r.OBS_STATUS}`);
}

const esc = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const write = (file, objs) => {
  const cols = Object.keys(objs[0]);
  writeFileSync(join(ROOT, "data", file), [cols.join(","), ...objs.map((o) => cols.map((c) => esc(o[c] ?? "")).join(","))].join("\n") + "\n");
  console.log(`${file}: ${objs.length} rows`);
};
const sorted = (map) => [...map.values()].sort((a, b) => names.get(a.code).localeCompare(names.get(b.code)) || a.period.localeCompare(b.period));

const m = sorted(monthly).map((o) => {
  if (!/^\d{4}-\d{2}$/.test(o.period)) fail(`month ${o.period}`);
  return { iso3: o.code, country: names.get(o.code), date: `${o.period}-01`, long_term_rate: o.long_term_rate, short_term_rate: o.short_term_rate, long_term_break: o.long_term_break ?? false, short_term_break: o.short_term_break ?? false };
});
const a = sorted(annual).map((o) => ({ iso3: o.code, country: names.get(o.code), year: Number(o.period), long_term_rate: o.long_term_rate, short_term_rate: o.short_term_rate, long_term_break: o.long_term_break ?? false, short_term_break: o.short_term_break ?? false }));

// Checks
const latest = m.reduce((x, r) => (r.date > x ? r.date : x), "");
if (latest < "2026-10-01") fail(`latest month ${latest}`);
const usa = m.filter((r) => r.iso3 === "USA" && r.long_term_rate !== undefined);
if (usa[0].date > "1953-12-01" || usa.length < 850) fail("US series too short");
if (new Set(m.map((r) => r.iso3)).size < 45) fail("too few countries");
const usa1981 = a.find((r) => r.iso3 === "USA" && r.year === 1981).long_term_rate;
if (usa1981 < 13 || usa1981 > 14.5) fail(`US 1981 ${usa1981}`);

write("interest-rates-monthly.csv", m);
write("interest-rates-annual.csv", a);
