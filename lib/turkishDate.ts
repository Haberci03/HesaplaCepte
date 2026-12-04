const TURKISH_MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

// "4 Aralık 2026" biçimindeki metni UTC gece yarısına ayarlı Date'e çevirir.
// Biçim, ay adı veya gün geçersizse hata fırlatır; böylece yanlış yazılmış bir
// sabit sessizce başka bir tarihe dönüşmez, build durur.
export function parseTurkishDate(text: string): Date {
  const match = text.match(/^(\d{1,2}) (\S+) (\d{4})$/);
  const month = match ? TURKISH_MONTHS.indexOf(match[2]) : -1;

  if (match && month !== -1) {
    const day = Number(match[1]);
    const date = new Date(Date.UTC(Number(match[3]), month, day));
    // "31 Şubat" gibi taşan günleri Date sonraki aya kaydırır; onları reddet.
    if (date.getUTCMonth() === month && date.getUTCDate() === day) return date;
  }

  throw new Error(
    `Geçersiz tarih: "${text}". Beklenen biçim: "4 Aralık 2026".`
  );
}
