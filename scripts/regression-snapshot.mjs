#!/usr/bin/env node
// Regresyon anlık görüntüsü: lib/ sabitlerini ve hesaplama çıktılarını kaydeder, iki kaydı karşılaştırır.
//
// Kullanım (oran/sabit güncellemesinden önce ve sonra, proje kökünden):
//   node scripts/regression-snapshot.mjs before   -> .regression/before.json
//   node scripts/regression-snapshot.mjs after    -> .regression/after.json
//   node scripts/regression-snapshot.mjs diff     -> before ile after arasındaki farklar
//
// Yalnızca beklenen değerlerin değiştiğini doğrulayın. Bu betik projeye bağımlılık eklemez
// ve build/lint'e girmez (tsconfig exclude ve eslint globalIgnores'da "scripts" dışarıda).
// lib/ dosyaları "./constants" gibi uzantısız import ettiği için, dosyalar geçici bir klasöre
// uzantı düzeltilerek kopyalanır ve node'un TypeScript desteğiyle çalıştırılır; lib/ değişmez.

import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = join(ROOT, ".regression");
const mode = process.argv[2];

if (!["before", "after", "diff"].includes(mode)) {
  console.error('Kullanım: node scripts/regression-snapshot.mjs <before|after|diff>');
  process.exit(2);
}

// Geçici klasörde çalışan TypeScript betiği: tüm sabitleri ve örnek hesapları JSON olarak yazdırır.
const RUNNER = `
import * as C from "./lib/constants.ts";
import { calculateFromGross } from "./lib/salary.ts";
import { AVAILABLE_TAX_YEARS, DEFAULT_TAX_YEAR, getTaxYearData } from "./lib/taxYears.ts";
import { calculateSeverance } from "./lib/severance.ts";
import { calculateNoticePay } from "./lib/noticePay.ts";
import { calculateTitleDeedFee } from "./lib/titleDeedFee.ts";
import { calculateAnnualLeavePay } from "./lib/annualLeavePay.ts";
import { calculateLoan } from "./lib/loan.ts";

const out: Record<string, unknown> = { consts: { ...C } };
// Maaş örnekleri tanımlı her vergi yılı için çalışır; varsayılan yılın anahtarları ek almaz,
// diğer yıllar "@YIL" eki alır.
for (const y of AVAILABLE_TAX_YEARS) {
  const k = y === DEFAULT_TAX_YEAR ? "" : "@" + y;
  const minWage = getTaxYearData(y).minGrossWage;
  out["salary150k" + k] = Array.from({ length: 12 }, (_, i) => calculateFromGross(150000, i + 1, y));
  out["salaryMinWage" + k] = [1, 12].map((m) => calculateFromGross(minWage, m, y));
  out["salary60k" + k] = [1, 6, 12].map((m) => calculateFromGross(60000, m, y));
  out["salary400k" + k] = [1, 6, 12].map((m) => calculateFromGross(400000, m, y));
}
out.severance = [[C.MIN_GROSS_WAGE, 1, 0], [80000, 5, 6], [73729.87, 10, 3], [150000, 2, 11], [40000, 0, 8]]
  .map(([b, y, a]) => calculateSeverance(b, y, a));
out.notice = [[30000, 0.25], [30000, 1], [30000, 3], [30000, 3.01], [75000, 5]]
  .map(([b, y]) => calculateNoticePay(b, y));
out.titleDeed = [300000, 3000000, 5000000].map((b) => calculateTitleDeedFee(b));
out.loan = [[100000, 3.5, 12], [100000, 0, 12], [250000, 40, 36]].map(([p, r, n]) => calculateLoan(p, r, n));
out.annualLeavePay = [[C.MIN_GROSS_WAGE, 10], [90000, 7]].map(([b, d]) => calculateAnnualLeavePay(b, d));
console.log(JSON.stringify(out, (_k, v) => (v === Infinity ? "Infinity" : v), 1));
`;

function takeSnapshot() {
  const tmp = mkdtempSync(join(tmpdir(), "hesaplacepte-snap-"));
  try {
    const libOut = join(tmp, "lib");
    mkdirSync(libOut);
    for (const f of readdirSync(join(ROOT, "lib")).filter((n) => n.endsWith(".ts"))) {
      const src = readFileSync(join(ROOT, "lib", f), "utf8");
      writeFileSync(join(libOut, f), src.replace(/from "(\.\/[A-Za-z0-9_-]+)"/g, 'from "$1.ts"'));
    }
    writeFileSync(join(tmp, "run.ts"), RUNNER);
    const stdout = execFileSync(process.execPath, ["--experimental-strip-types", "--no-warnings", "run.ts"], {
      cwd: tmp,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return stdout;
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

// İki JSON ağacını yaprak düzeyinde karşılaştırır; farklı yolları döndürür.
function diffTrees(a, b, path = "", acc = []) {
  const isObj = (x) => x !== null && typeof x === "object";
  if (isObj(a) && isObj(b)) {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) {
      const p = path ? `${path}.${k}` : k;
      if (!(k in a)) acc.push({ path: p, before: undefined, after: b[k] });
      else if (!(k in b)) acc.push({ path: p, before: a[k], after: undefined });
      else diffTrees(a[k], b[k], p, acc);
    }
  } else if (a !== b) {
    acc.push({ path, before: a, after: b });
  }
  return acc;
}

const fmt = (v) => (v === undefined ? "(yok)" : JSON.stringify(v));

if (mode === "before" || mode === "after") {
  mkdirSync(OUT_DIR, { recursive: true });
  const file = join(OUT_DIR, `${mode}.json`);
  const json = takeSnapshot();
  writeFileSync(file, json);
  console.log(`Anlık görüntü yazıldı: ${file} (${json.length} bayt)`);
} else {
  const beforeFile = join(OUT_DIR, "before.json");
  const afterFile = join(OUT_DIR, "after.json");
  if (!existsSync(beforeFile) || !existsSync(afterFile)) {
    console.error('Önce "before" ve "after" anlık görüntülerini alın.');
    process.exit(2);
  }
  const diffs = diffTrees(JSON.parse(readFileSync(beforeFile, "utf8")), JSON.parse(readFileSync(afterFile, "utf8")));
  if (diffs.length === 0) {
    console.log("FARK YOK: sabitler ve hesap çıktıları birebir aynı.");
  } else {
    console.log(`${diffs.length} değer değişti:`);
    for (const d of diffs) console.log(`  ${d.path}: ${fmt(d.before)} -> ${fmt(d.after)}`);
    console.log("Yalnızca beklenen değerlerin değiştiğini doğrulayın.");
  }
}
