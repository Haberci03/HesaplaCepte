import {
  TAX_BRACKETS,
  SGK_RATE,
  UNEMPLOYMENT_RATE,
  STAMP_TAX_RATE,
  MIN_GROSS_WAGE,
  SGK_CEILING,
} from "./constants";

const MIN_WAGE_TAX_BASE =
  MIN_GROSS_WAGE * (1 - SGK_RATE - UNEMPLOYMENT_RATE);

// Kümülatif matrah üzerinden dilim usulüyle toplam vergiyi hesaplar.
function progressiveTax(matrah: number): number {
  if (matrah <= 0) return 0;
  let tax = 0;
  let prevLimit = 0;
  for (const bracket of TAX_BRACKETS) {
    if (matrah <= prevLimit) break;
    const taxableInBracket = Math.min(matrah, bracket.limit) - prevLimit;
    tax += taxableInBracket * bracket.rate;
    prevLimit = bracket.limit;
  }
  return tax;
}

// [prevCum, prevCum + delta] aralığına isabet eden vergiyi hesaplar.
function taxOnSlice(prevCum: number, delta: number): number {
  return progressiveTax(prevCum + delta) - progressiveTax(prevCum);
}

// Verilen kümülatif matrahın içinde bulunduğu dilimin oranını döner.
export function getBracketRate(kumulatifMatrah: number): number {
  for (const bracket of TAX_BRACKETS) {
    if (kumulatifMatrah <= bracket.limit) return bracket.rate;
  }
  return TAX_BRACKETS[TAX_BRACKETS.length - 1].rate;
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

// Aynı brüt maaşın yıl boyunca değişmeden alındığı varsayılır; ayIndex (1-12)
// önceki ayların kümülatif matrahını hesaba katar (Ocak = 1).
export function calculateFromGross(
  brut: number,
  ayIndex: number = 1
): SalaryResult {
  // SGK ve işsizlik primi, asgari ücretin 9 katı olan tavana kadar olan kazanç üzerinden hesaplanır.
  const primMatrahi = Math.min(brut, SGK_CEILING);
  const sgkPrimi = primMatrahi * SGK_RATE;
  const issizlikPrimi = primMatrahi * UNEMPLOYMENT_RATE;
  const gelirVergisiMatrahi = brut - sgkPrimi - issizlikPrimi;

  const gecenAy = Math.min(Math.max(ayIndex, 1), 12) - 1;
  const prevCumEmployee = gecenAy * gelirVergisiMatrahi;
  const prevCumMinWage = gecenAy * MIN_WAGE_TAX_BASE;
  const kumulatifMatrah = prevCumEmployee + gelirVergisiMatrahi;
  const dilimOrani = getBracketRate(kumulatifMatrah);

  const gelirVergisiBrut = taxOnSlice(prevCumEmployee, gelirVergisiMatrahi);
  const gelirVergisiIstisnasi = taxOnSlice(prevCumMinWage, MIN_WAGE_TAX_BASE);
  const gelirVergisi = Math.max(0, gelirVergisiBrut - gelirVergisiIstisnasi);

  const damgaVergisiBrut = brut * STAMP_TAX_RATE;
  const damgaVergisiIstisnasi =
    Math.min(brut, MIN_GROSS_WAGE) * STAMP_TAX_RATE;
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
