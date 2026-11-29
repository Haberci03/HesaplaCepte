import type { Metadata } from "next";
import { TAX_YEAR } from "@/lib/constants";
import Link from "next/link";
import Disclaimer from "@/app/components/Disclaimer";
import JsonLd from "@/app/components/JsonLd";
import { buildWebSiteSchema } from "@/lib/jsonLd";
import { CALCULATOR_ICON_BY_HREF, type CalculatorHref } from "@/lib/calculators";

export const metadata: Metadata = {
  title: {
    absolute: "HesaplaCepte - Ücretsiz Maaş, Vergi, Sağlık ve Finans Hesaplama Araçları",
  },
  description:
    "Maaş, KDV, kıdem tazminatı, kredi taksiti, yıllık izin, yıllık izin ücreti, ihbar tazminatı, yüzde, enflasyon, yakıt masrafı, VKİ, bileşik faiz, kira artışı, kredi kartı asgari ödeme, tapu harcı, gecikme zammı, tarih farkı ve altın/döviz çevirme hesaplama araçları. Hızlı, kolay ve güvenilir sonuçlar.",
  alternates: { canonical: "/" },
};

const TOOLS = [
  {
    href: "/maas-hesaplama",
    title: "Maaş Hesaplama",
    description:
      `${TAX_YEAR} vergi dilimleri, SGK ve asgari ücret istisnasına göre net-brüt maaş hesaplayın.`,
  },
  {
    href: "/kdv-hesaplama",
    title: "KDV Hesaplama",
    description:
      "%1, %10 ve %20 oranlarıyla KDV dahil veya hariç tutarı anında hesaplayın.",
  },
  {
    href: "/kidem-tazminati-hesaplama",
    title: "Kıdem Tazminatı Hesaplama",
    description:
      "Brüt maaşınız ve çalışma sürenize göre net kıdem tazminatınızı hesaplayın.",
  },
  {
    href: "/kredi-taksit-hesaplama",
    title: "Kredi Taksit Hesaplama",
    description:
      "Anapara, faiz oranı ve vadeye göre aylık taksitinizi ve toplam faiz maliyetinizi hesaplayın.",
  },
  {
    href: "/yillik-izin-hesaplama",
    title: "Yıllık İzin Hesaplama",
    description:
      "İş Kanunu Madde 53'e göre çalışma sürenize göre yıllık ücretli izin hakkınızı hesaplayın.",
  },
  {
    href: "/yillik-izin-ucreti-hesaplama",
    title: "Yıllık İzin Ücreti Hesaplama",
    description:
      "Brüt ücretiniz ve kullanılmamış izin günlerinize göre brüt yıllık izin ücretinizi hesaplayın.",
  },
  {
    href: "/ihbar-tazminati-hesaplama",
    title: "İhbar Tazminatı Hesaplama",
    description:
      "Brüt maaşınız ve çalışma sürenize göre ihbar süresi ve ihbar tazminatınızı hesaplayın.",
  },
  {
    href: "/yuzde-hesaplama",
    title: "Yüzde Hesaplama",
    description:
      "Bir sayının yüzdesini, yüzde oranını veya zam/indirim yüzdesini kolayca hesaplayın.",
  },
  {
    href: "/enflasyon-hesaplama",
    title: "Enflasyon Hesaplama",
    description:
      "2012-2025 yıl sonu TÜFE endekslerine göre geçmiş bir tutarın bugünkü karşılığını hesaplayın.",
  },
  {
    href: "/yakit-masrafi-hesaplama",
    title: "Yakıt Masrafı Hesaplama",
    description:
      "Mesafe, araç tüketimi ve yakıt fiyatına göre toplam yol masrafınızı hesaplayın.",
  },
  {
    href: "/vki-hesaplama",
    title: "VKİ (BMI) Hesaplama",
    description:
      "Boy ve kilonuza göre vücut kitle indeksinizi ve kategorinizi hesaplayın.",
  },
  {
    href: "/bilesik-faiz-hesaplama",
    title: "Bileşik Faiz Hesaplama",
    description:
      "Anapara, faiz oranı, vade ve aylık ek yatırımınıza göre vade sonu getirinizi hesaplayın.",
  },
  {
    href: "/kira-artis-hesaplama",
    title: "Kira Artış Oranı Hesaplama",
    description:
      "Güncel TÜFE 12 aylık ortalama oranına göre yeni kira tutarınızı hesaplayın.",
  },
  {
    href: "/kredi-karti-asgari-odeme-hesaplama",
    title: "Kredi Kartı Asgari Ödeme Hesaplama",
    description:
      "Kart limitiniz ve dönem borcunuza göre asgari ödeme tutarınızı ve kalan bakiyenizi hesaplayın.",
  },
  {
    href: "/tapu-harci-hesaplama",
    title: "Tapu Harcı Hesaplama",
    description:
      "Satış bedeline göre alıcı ve satıcı tapu harcını, toplam tutarı hesaplayın.",
  },
  {
    href: "/gecikme-zammi-hesaplama",
    title: "Gecikme Zammı Hesaplama",
    description:
      "Borç aslı ve gecikme süresine göre güncel oranla gecikme zammını hesaplayın.",
  },
  {
    href: "/altin-doviz-cevirici",
    title: "Gram Altın / Döviz Çevirici",
    description:
      "Girdiğiniz güncel kur veya fiyata göre miktarınızın TL karşılığını hesaplayın.",
  },
  {
    href: "/tarih-farki-hesaplama",
    title: "Tarih Farkı Hesaplama",
    description:
      "İki tarih arasındaki farkı yıl, ay, gün ve toplam gün olarak hesaplayın.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-4 py-16 dark:bg-black sm:py-24">
      <JsonLd data={buildWebSiteSchema()} />
      <header className="mb-10 flex flex-col items-center text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          HesaplaCepte
        </h1>
        <p className="mt-3 max-w-lg text-balance text-zinc-600 dark:text-zinc-400">
          Güncel oranlarla ücretsiz maaş, vergi, finans ve günlük hesaplama
          araçları
        </p>
      </header>

      <main className="grid w-full max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => {
          const Icon = CALCULATOR_ICON_BY_HREF[tool.href as CalculatorHref];
          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="group rounded-2xl border border-black/10 bg-white/70 p-6 shadow-sm backdrop-blur transition-colors hover:border-black/20 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h2 className="mt-3 font-semibold">{tool.title}</h2>
              <p className="mt-2 text-sm text-black/60 dark:text-white/60">
                {tool.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-black/80 group-hover:gap-1.5 dark:text-white/80">
                Hesapla <span aria-hidden>→</span>
              </span>
            </Link>
          );
        })}
      </main>

      <div className="mt-10 flex w-full justify-center">
        <Disclaimer />
      </div>
    </div>
  );
}
