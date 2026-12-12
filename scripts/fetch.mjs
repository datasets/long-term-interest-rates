// Download long-term and short-term interest rates from the OECD Data Explorer SDMX API
// (https://sdmx.oecd.org/public/rest/, no key) into archive/.
//   node scripts/fetch.mjs        (no dependencies; Node 18+ and curl)
//
// Dataflow OECD.SDD.STES:DSD_STES@DF_FINMARK (Financial market indicators): long-term interest
// rates (IRLT, mostly 10-year government bond yields) and short-term interest rates (IR3TIB,
// 3-month interbank or similar), monthly and annual, % per annum, every country. curl, not Node
// fetch: sdmx.oecd.org answers Node fetch with HTTP 500 on larger files (Factory docs/dataset-flow.md).
// Writes archive/finmark-rates.csv, archive/finmark-structure.xml and archive/sources.json.

import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const API = "https://sdmx.oecd.org/public/rest";
// REF_AREA.FREQ.MEASURE.UNIT_MEASURE.ACTIVITY.ADJUSTMENT.TRANSFORMATION.TIME_HORIZ.METHODOLOGY
const KEY = ".M+A.IRLT+IR3TIB......";

const sha = (b) => createHash("sha256").update(b).digest("hex");
const sleep = (s) => execFileSync("sleep", [String(s)]);
function get(url, out) {
  for (let attempt = 1; ; attempt++) {
    try {
      execFileSync("curl", ["-sSf", "-A", UA, "-o", out, url]);
      return readFileSync(out);
    } catch (e) {
      if (attempt >= 8) throw new Error(`${url}: ${e.message}`);
      sleep(15 * attempt); // OECD answers 429 or 500 to bursts
    }
  }
}
const files = [];
const fetchTo = (name, url, check) => {
  const buf = get(url, join(ARCHIVE, name));
  if (check) check(buf.toString("utf8"));
  files.push({ name, url, bytes: buf.length, sha256: sha(buf) });
};
fetchTo("finmark-rates.csv", `${API}/data/OECD.SDD.STES,DSD_STES@DF_FINMARK/${KEY}?format=csvfilewithlabels`, (t) => {
  if (!t.startsWith("STRUCTURE,")) throw new Error(`not SDMX-CSV: ${t.slice(0, 120)}`);
});
sleep(15);
fetchTo("finmark-structure.xml", `${API}/dataflow/OECD.SDD.STES/DSD_STES@DF_FINMARK/latest?references=all`);
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), userAgent: UA, files }, null, 2) + "\n");
console.log(files.map((f) => `${f.name}: ${f.bytes} bytes`).join("\n"));
