import {
  DEFAULT_TAX_YEAR,
  getTaxYearData,
  type TaxBracket,
} from "./taxYears";

// Kümülatif matrah üzerinden dilim usulüyle toplam vergiyi hesaplar.
function progressiveTax(
  matrah: number,
  brackets: readonly TaxBracket[]
): number {
  if (matrah <= 0) return 0;
  let tax = 0;
  let prevLimit = 0;
  for (const bracket of brackets) {
    if (matrah <= prevLimit) break;
    const taxableInBracket = Math.min(matrah, bracket.limit) - prevLimit;
    tax += taxableInBracket * bracket.rate;
    prevLimit = bracket.limit;
  }
  return tax;
}

// [prevCum, prevCum + delta] aralığına isabet eden vergiyi hesaplar.
function taxOnSlice(
  prevCum: number,
  delta: number,
  brackets: readonly TaxBracket[]
): number {
  return (
    progressiveTax(prevCum + delta, brackets) - progressiveTax(prevCum, brackets)
  );
}

// Verilen kümülatif matrahın içinde bulunduğu dilimin oranını döner.
export function getBracketRate(
  kumulatifMatrah: number,
  year: number = DEFAULT_TAX_YEAR
): number {
  const { brackets } = getTaxYearData(year);
  for (const bracket of brackets) {
    if (kumulatifMatrah <= bracket.limit) return bracket.rate;
  }
  return brackets[brackets.length - 1].rate;
}

export interface SalaryResult {
  ay: number;
  brut: number;
  sgkPrimi: number;
  issizlikPrimi: number;
  gelirVergisiMatrahi: number;
  kumulatifMatrah: number;
  dilimOrani: number;
  gelirVergisiBrut: number;
  gelirVergisiIstisnasi: number;
  gelirVergisi: number;
  damgaVergisiBrut: number;
  damgaVergisiIstisnasi: number;
  damgaVergisi: number;
  toplamKesinti: number;
  net: number;
}

// year verilmezse DEFAULT_TAX_YEAR kullanılır.
// Aynı brüt maaşın yıl boyunca değişmeden alındığı varsayılır; ayIndex (1-12)
// önceki ayların kümülatif matrahını hesaba katar (Ocak = 1).
export function calculateFromGross(
  brut: number,
  ayIndex: number = 1,
  year: number = DEFAULT_TAX_YEAR
): SalaryResult {
  const {
    minGrossWage,
    brackets,
    sgkRate,
    unemploymentRate,
    stampTaxRate,
    sgkCeilingMultiplier,
  } = getTaxYearData(year);
  const sgkCeiling = minGrossWage * sgkCeilingMultiplier;
  const minWageTaxBase = minGrossWage * (1 - sgkRate - unemploymentRate);

  // SGK ve işsizlik primi, asgari ücretin 9 katı olan tavana kadar olan kazanç üzerinden hesaplanır.
  const primMatrahi = Math.min(brut, sgkCeiling);
  const sgkPrimi = primMatrahi * sgkRate;
  const issizlikPrimi = primMatrahi * unemploymentRate;
  const gelirVergisiMatrahi = brut - sgkPrimi - issizlikPrimi;

  const gecenAy = Math.min(Math.max(ayIndex, 1), 12) - 1;
  const prevCumEmployee = gecenAy * gelirVergisiMatrahi;
  const prevCumMinWage = gecenAy * minWageTaxBase;
  const kumulatifMatrah = prevCumEmployee + gelirVergisiMatrahi;
  const dilimOrani = getBracketRate(kumulatifMatrah, year);

  const gelirVergisiBrut = taxOnSlice(
    prevCumEmployee,
    gelirVergisiMatrahi,
    brackets
  );
  const gelirVergisiIstisnasi = taxOnSlice(
    prevCumMinWage,
    minWageTaxBase,
    brackets
  );
  const gelirVergisi = Math.max(0, gelirVergisiBrut - gelirVergisiIstisnasi);

  const damgaVergisiBrut = brut * stampTaxRate;
  const damgaVergisiIstisnasi =
    Math.min(brut, minGrossWage) * stampTaxRate;
  const damgaVergisi = Math.max(0, damgaVergisiBrut - damgaVergisiIstisnasi);

  const toplamKesinti =
    sgkPrimi + issizlikPrimi + gelirVergisi + damgaVergisi;
  const net = brut - toplamKesinti;

  return {
    ay: ayIndex,
    brut,
    sgkPrimi,
    issizlikPrimi,
    gelirVergisiMatrahi,
    kumulatifMatrah,
    dilimOrani,
    gelirVergisiBrut,
    gelirVergisiIstisnasi,
    gelirVergisi,
    damgaVergisiBrut,
    damgaVergisiIstisnasi,
    damgaVergisi,
    toplamKesinti,
    net,
  };
}
