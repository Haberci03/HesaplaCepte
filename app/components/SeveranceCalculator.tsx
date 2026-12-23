"use client";

import { useMemo, useState } from "react";
import { calculateSeverance } from "@/lib/severance";
import {
  MIN_GROSS_WAGE,
  SEVERANCE_CEILING,
  STAMP_TAX_RATE,
} from "@/lib/constants";
import { formatNumber, formatTL, parseAmount } from "@/lib/format";

const stampRatePercentLabel = new Intl.NumberFormat("tr-TR", {
  maximumFractionDigits: 3,
}).format(STAMP_TAX_RATE * 100);

export default function SeveranceCalculator() {
  const [amount, setAmount] = useState(formatNumber(MIN_GROSS_WAGE));
  const [yil, setYil] = useState("5");
  const [ay, setAy] = useState("0");

  const result = useMemo(() => {
    const brut = parseAmount(amount);
    const yilSayisi = Number(yil) || 0;
    const aySayisi = Math.min(11, Number(ay) || 0);
    if (!brut || brut <= 0 || yilSayisi < 0 || aySayisi < 0) return null;
    if (yilSayisi + aySayisi <= 0) return null;
    return calculateSeverance(brut, yilSayisi, aySayisi);
  }, [amount, yil, ay]);

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-black/10 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-black/70 dark:text-white/70">
            Brüt Maaş
          </span>
          <div className="relative">
            <input
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 pr-10 text-lg font-semibold outline-none focus:border-black/30 dark:border-white/15 dark:bg-black/30 dark:focus:border-white/40"
              placeholder="0"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black/40 dark:text-white/40">
              ₺
            </span>
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-black/70 dark:text-white/70">
            Çalışılan Yıl
          </span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={yil}
            onChange={(e) => setYil(e.target.value)}
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30 dark:border-white/15 dark:bg-black/30 dark:focus:border-white/40"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-black/70 dark:text-white/70">
            Ek Ay
          </span>
          <input
            type="number"
            min={0}
            max={11}
            inputMode="numeric"
            value={ay}
            onChange={(e) => setAy(e.target.value)}
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30 dark:border-white/15 dark:bg-black/30 dark:focus:border-white/40"
          />
        </label>
      </div>

      {result && (
        <div className="mt-6 space-y-4">
          <div className="rounded-xl bg-black/[0.03] p-5 text-center dark:bg-white/[0.06]">
            <p className="text-sm text-black/60 dark:text-white/60">
              Net Kıdem Tazminatı
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight">
              {formatTL(result.net)}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
            <Row label="Brüt Maaş" value={formatTL(result.brutMaas)} />
            <Row
              label="Tazminata Esas Maaş"
              value={formatTL(result.esasAlinanMaas)}
            />
            <Row
              label="Çalışma Süresi"
              value={`${result.kidemYili.toLocaleString("tr-TR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })} yıl`}
            />
            <Row
              label="Brüt Kıdem Tazminatı"
              value={formatTL(result.kidemTazminatiBrut)}
            />
            <Row
              label={`Damga Vergisi (%${stampRatePercentLabel})`}
              value={formatTL(result.damgaVergisi)}
            />
            <Row label="Net Kıdem Tazminatı" value={formatTL(result.net)} />
          </dl>

          <p className="text-xs leading-relaxed text-black/50 dark:text-white/50">
            {result.tavanUygulanan
              ? `Brüt maaşınız kıdem tazminatı tavanı olan ${formatTL(
                  SEVERANCE_CEILING
                )}'yi aştığı için hesaplamada tavan tutar esas alınmıştır.`
              : `Hesaplamada kıdem tazminatı tavanı olan ${formatTL(
                  SEVERANCE_CEILING
                )} dikkate alınmıştır.`}{" "}
            Tutardan yalnızca %{stampRatePercentLabel} damga vergisi kesilir;
            kıdem tazminatı gelir vergisinden istisnadır.
          </p>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-black/50 dark:text-white/50">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
