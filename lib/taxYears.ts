// Vergi yılına bağlı sabitler. Maaş hesaplayıcı değerlerini buradan okur.
// Yeni vergi yılı: tebliğler ve asgari ücret kesinleşince TAX_YEAR_DATA'ya yeni satır eklenir;
// DEFAULT_TAX_YEAR yalnızca 1 Ocak'ta değiştirilir. Birden fazla yıl olunca maaş
// hesaplayıcıda yıl seçimi kutusu kendiliğinden görünür.

export interface TaxBracket {
  limit: number;
  rate: number;
}

export interface TaxYearData {
  // Brüt asgari ücret (TL)
  minGrossWage: number;
  // Gelir vergisi dilimleri, ücret gelirleri tarifesi (yıllık kümülatif matrah üzerinden)
  brackets: readonly TaxBracket[];
  // SGK primi oranı (çalışan payı)
  sgkRate: number;
  // İşsizlik sigortası primi oranı (çalışan payı)
  unemploymentRate: number;
  // Damga vergisi oranı
  stampTaxRate: number;
  // SGK ve işsizlik primi tavanı = asgari ücret × bu çarpan
  sgkCeilingMultiplier: number;
}

export const TAX_YEAR_DATA: Record<number, TaxYearData> = {
  // 2026 tam yılı, 01.01.2026 - 31.12.2026 (Gelir Vergisi Genel Tebliği Seri No: 332)
  2026: {
    minGrossWage: 33_030,
    brackets: [
      { limit: 190_000, rate: 0.15 },
      { limit: 400_000, rate: 0.2 },
      { limit: 1_500_000, rate: 0.27 },
      { limit: 5_300_000, rate: 0.35 },
      { limit: Infinity, rate: 0.4 },
    ],
    sgkRate: 0.14,
    unemploymentRate: 0.01,
    stampTaxRate: 0.00759,
    sgkCeilingMultiplier: 9,
  },
};

export const AVAILABLE_TAX_YEARS: number[] = Object.keys(TAX_YEAR_DATA)
  .map(Number)
  .sort((a, b) => a - b);

// Sayfa metinleri, başlıklar ve varsayılan hesap bu yıla göre üretilir.
export const DEFAULT_TAX_YEAR = 2026;

export function getTaxYearData(year: number): TaxYearData {
  const data = TAX_YEAR_DATA[year];
  if (!data) throw new Error(`TAX_YEAR_DATA içinde ${year} yılı tanımlı değil.`);
  return data;
}

// Tablo ile varsayılan yıl uyumsuzsa build/çalışma sırasında hemen hata ver.
getTaxYearData(DEFAULT_TAX_YEAR);
