import { DEFAULT_TAX_YEAR, getTaxYearData } from "./taxYears";

// HesaplaCepte vergi ve SGK sabitleri
// Yıla bağlı değerler (asgari ücret, tarife, oranlar) lib/taxYears.ts içindeki TAX_YEAR_DATA'dadır;
// aşağıdaki aynı adlı dışa aktarımlar DEFAULT_TAX_YEAR satırından türetilen takma adlardır.
// Tüm hesaplayıcılar (maaş, KDV, kıdem tazminatı) değerlerini bu dosyadan alır.
// Bir değer güncellendiğinde ilgili yorum satırındaki dönemi ve LAST_UPDATED'ı da güncelleyin.

// Bu sabitlerin en son kontrol edildiği/güncellendiği tarih (hesaplayıcı sayfalarındaki "Son kontrol" satırları).
export const LAST_UPDATED = "23 Aralık 2026";

// Gizlilik Politikası, KVKK Aydınlatma Metni ve Kullanım Şartları sayfalarının son güncelleme tarihi.
// Oran/tutar güncellemelerinde değil, yalnızca bu metinler değiştiğinde güncellenir.
export const LEGAL_LAST_UPDATED = "13 Kasım 2026";

// Vergi ve asgari ücret sabitlerinin geçerli olduğu yıl. Sayfa title/description metinleri bu değerden üretilir.
// Yıl değiştiğinde TAX_BRACKETS, MIN_GROSS_WAGE ve SEVERANCE_CEILING ile birlikte güncelleyin.
export const TAX_YEAR = DEFAULT_TAX_YEAR;

const DEFAULT_YEAR_DATA = getTaxYearData(DEFAULT_TAX_YEAR);

// Gelir vergisi dilimleri, ücret gelirleri tarifesi (yıllık kümülatif matrah üzerinden)
// Dönem: 2026 tam yılı, 01.01.2026 - 31.12.2026
export const TAX_BRACKETS = DEFAULT_YEAR_DATA.brackets;

// SGK primi oranı (çalışan payı)
// Dönem: 2026 tam yılı, 01.01.2026 - 31.12.2026
export const SGK_RATE = DEFAULT_YEAR_DATA.sgkRate;

// SGK ve işsizlik primi tavanı: asgari ücretin 9 katı (2026'da 297.270 TL). Prim matrahı min(brüt, tavan).
// Dönem: tavan MIN_GROSS_WAGE'den türetilir, asgari ücret değişince kendiliğinden güncellenir.
export const SGK_CEILING_MULTIPLIER = DEFAULT_YEAR_DATA.sgkCeilingMultiplier;

// İşsizlik sigortası primi oranı (çalışan payı)
// Dönem: 2026 tam yılı, 01.01.2026 - 31.12.2026
export const UNEMPLOYMENT_RATE = DEFAULT_YEAR_DATA.unemploymentRate;

// Damga vergisi oranı (binde 7,59)
// Dönem: 2026 tam yılı, 01.01.2026 - 31.12.2026
export const STAMP_TAX_RATE = DEFAULT_YEAR_DATA.stampTaxRate;

// Brüt asgari ücret
// Dönem: 2026 tüm yıl geçerli (Temmuz'da ara zam yapılmadı), 01.01.2026 - 31.12.2026
export const MIN_GROSS_WAGE = DEFAULT_YEAR_DATA.minGrossWage;

// SGK ve işsizlik primi hesabında esas alınan brüt kazanç tavanı (TL)
export const SGK_CEILING = MIN_GROSS_WAGE * SGK_CEILING_MULTIPLIER;

// Kıdem tazminatı tavanı (brüt)
// Dönem: 2026 2. dönem, 01.07.2026 - 31.12.2026
export const SEVERANCE_CEILING = 73_729.87;

// KDV oranları
// Dönem: 2026 tam yılı, 01.01.2026 - 31.12.2026
export const VAT_RATES = [1, 10, 20] as const;

// Yıllık ücretli izin süreleri (4857 sayılı İş Kanunu, Madde 53)
// Dönem: yasa maddesi, yıllık dönemsel güncelleme yok
// Not: 2. dilimin üst sınırı (15 yıl) haric, 3. dilim 15 yıldan itibaren (15 dahil) başlar.
export const ANNUAL_LEAVE_TIER_1_MAX_YEARS = 5; // 1 - 5 yıl (5 dahil)
export const ANNUAL_LEAVE_TIER_1_DAYS = 14;
export const ANNUAL_LEAVE_TIER_2_MAX_YEARS = 15; // 5 yıldan fazla, 15 yıldan az (15 hariç)
export const ANNUAL_LEAVE_TIER_2_DAYS = 20;
export const ANNUAL_LEAVE_TIER_3_DAYS = 26; // 15 yıl (dahil) ve üzeri

// 18 yaşından küçük ve 50 yaşından büyük çalışanlar için asgari yıllık izin (İş Kanunu Madde 53)
// Dönem: yasa maddesi, yıllık dönemsel güncelleme yok
export const ANNUAL_LEAVE_MIN_DAYS_SPECIAL_AGE = 20;

// İhbar süreleri (4857 sayılı İş Kanunu, Madde 17)
// Dönem: yasa maddesi, yıllık dönemsel güncelleme yok
export const NOTICE_PERIOD_TIERS = [
  { maxYears: 0.5, weeks: 2 }, // 6 aya kadar
  { maxYears: 1.5, weeks: 4 }, // 6 ay - 1,5 yıl arası
  { maxYears: 3, weeks: 6 }, // 1,5 - 3 yıl arası
  { maxYears: Infinity, weeks: 8 }, // 3 yıldan fazla
] as const;

// Yıl sonu (Aralık) TÜFE endeksi, 2012 Aralık = 100 baz alınarak zincirleme hesaplanmıştır
// Dönem: 2012-2025 arası yıl sonu değerleri, TÜİK'in resmi yıllık değişim oranlarından türetilmiştir
// Kaynak: TÜİK yıllık TÜFE değişim oranları (yaklaşık, yıl sonu bazlı)
export const TUFE_YEAR_END_INDEX: Record<number, number> = {
  2012: 100,
  2013: 107.4,
  2014: 116.18,
  2015: 126.42,
  2016: 137.2,
  2017: 153.55,
  2018: 184.72,
  2019: 206.6,
  2020: 236.76,
  2021: 322.19,
  2022: 529.29,
  2023: 872.14,
  2024: 1259.1,
  2025: 1647.9,
};

// Vücut kitle indeksi (BMI) kategorileri (Dünya Sağlık Örgütü standardı)
// Dönem: uluslararası standart, dönemsel güncelleme yok
export const BMI_CATEGORIES = [
  { max: 18.5, label: "Zayıf" }, // 18.5 altı
  { max: 25, label: "Normal" }, // 18.5 - 24.9
  { max: 30, label: "Fazla Kilolu" }, // 25 - 29.9
  { max: Infinity, label: "Obez" }, // 30 ve üzeri
] as const;

// Kira artışında uygulanabilecek TÜFE 12 aylık ortalama değişim oranı (%)
// Dönem: Kasım 2026 TÜİK verisi, Aralık 2026 yenilemeleri
export const RENT_INCREASE_TUFE_RATE_DEFAULT = 31.13;

// Kredi kartı asgari ödeme tutarı için kart toplam limitine göre 3 kademeli eşikler ve oranlar
// Kaynak: BDDK 19 Kasım 2026 tarihli 11605 sayılı karar (duyuru: 20 Kasım 2026)
export const MINIMUM_PAYMENT_LIMIT_THRESHOLD_LOW = 100_000; // TL
export const MINIMUM_PAYMENT_LIMIT_THRESHOLD_HIGH = 200_000; // TL
export const MINIMUM_PAYMENT_RATE_LOW = 0.2; // Limit 100.000 TL ve altı (100.000 dahil)
export const MINIMUM_PAYMENT_RATE_MID = 0.3; // Limit 100.000 TL üzeri, 200.000 TL dahil
export const MINIMUM_PAYMENT_RATE_HIGH = 0.4; // Limit 200.000 TL üzeri

// Tapu harcı oranı (satış bedeli üzerinden, alıcı ve satıcı payı ayrı ayrı)
// Kaynak: 492 sayılı Harçlar Kanunu'na bağlı 4 sayılı tarife
// Dönem: 2026 yılı, güncel oran
export const TITLE_DEED_FEE_RATE_BUYER = 0.02; // Alıcı payı
export const TITLE_DEED_FEE_RATE_SELLER = 0.02; // Satıcı payı

// Tapu döner sermaye bedeli (tek taşınmaz satışında 1 işlem ücreti = gösterge tutarı × yöresel katsayı, KDV dahil)
// Kaynak: TKGM 2026 döner sermaye tarife cetveli
// Dönem: 2026 yılı
export const TITLE_DEED_REVOLVING_FUND_BASE_FEE = 2_227; // TL, gösterge tutarı
// Kaynak: TKGM 2026 yöresel katsayılar listesi, yurt içi tapu işlemleri
export const TITLE_DEED_LOCAL_COEFFICIENT_MIN = 1;
export const TITLE_DEED_LOCAL_COEFFICIENT_MAX = 3; // İstanbul'un tüm ilçelerinde 3
export const TITLE_DEED_REVOLVING_FUND_FEE_MIN = Math.round(
  TITLE_DEED_REVOLVING_FUND_BASE_FEE * TITLE_DEED_LOCAL_COEFFICIENT_MIN
); // TL
export const TITLE_DEED_REVOLVING_FUND_FEE_MAX = Math.round(
  TITLE_DEED_REVOLVING_FUND_BASE_FEE * TITLE_DEED_LOCAL_COEFFICIENT_MAX
); // TL

// Gecikme zammı aylık oranı (tam aylar için; ay kesirleri/artık günler için günlük oran = aylık oran / 30)
// Kaynak: 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun, Cumhurbaşkanı kararı
// Dönem: 27.11.2026'dan itibaren (12028 sayılı CK), önceki oran %3,7
export const LATE_PAYMENT_SURCHARGE_MONTHLY_RATE = 0.032;
