export interface LoanResult {
  anaPara: number;
  vade: number;
  aylikTaksit: number;
  toplamOdeme: number;
  toplamFaiz: number;
}

// aylikFaizOrani yüzde olarak (ör. 3.5 = aylık %3,5), vade ay cinsinden gönderilir.
export function calculateLoan(
  anaPara: number,
  aylikFaizOrani: number,
  vade: number
): LoanResult {
  const r = aylikFaizOrani / 100;

  const aylikTaksit =
    r === 0
      ? anaPara / vade
      : (anaPara * r) / (1 - Math.pow(1 + r, -vade));

  const toplamOdeme = aylikTaksit * vade;
  const toplamFaiz = toplamOdeme - anaPara;

  return { anaPara, vade, aylikTaksit, toplamOdeme, toplamFaiz };
}
