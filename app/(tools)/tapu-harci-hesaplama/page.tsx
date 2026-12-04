import type { Metadata } from "next";
import TitleDeedFeeCalculator from "@/app/components/TitleDeedFeeCalculator";
import AboutSection from "@/app/components/AboutSection";
import PageHeading from "@/app/components/PageHeading";
import Faq from "@/app/components/Faq";
import Disclaimer from "@/app/components/Disclaimer";
import JsonLd from "@/app/components/JsonLd";
import RelatedContent from "@/app/components/RelatedContent";
import { buildCalculatorPageSchemas } from "@/lib/jsonLd";
import { getRelatedCalculatorItems } from "@/lib/relatedContent";
import { TITLE_DEED_FEE_FAQ_ITEMS } from "@/app/data/faq";
import {
  TITLE_DEED_LOCAL_COEFFICIENT_MAX,
  TITLE_DEED_LOCAL_COEFFICIENT_MIN,
  TITLE_DEED_REVOLVING_FUND_BASE_FEE,
  TITLE_DEED_REVOLVING_FUND_FEE_MAX,
  TITLE_DEED_REVOLVING_FUND_FEE_MIN,
} from "@/lib/constants";
import { formatRate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Tapu Harcı Hesaplama - Alıcı ve Satıcı Harcı Hesaplayıcı",
  description:
    "Satış bedeline göre tapu harcını (alıcı %2, satıcı %2, toplam %4) ücretsiz hesaplayın, döner sermaye bedelinin tahmini aralığını görün.",
  alternates: { canonical: "/tapu-harci-hesaplama" },
};

export default function TapuHarciHesaplamaPage() {
  return (
    <>
      <JsonLd
        data={buildCalculatorPageSchemas(
          "/tapu-harci-hesaplama",
          TITLE_DEED_FEE_FAQ_ITEMS
        )}
      />
      <PageHeading>Tapu Harcı Hesaplama</PageHeading>
      <TitleDeedFeeCalculator />
      <Disclaimer />
      <AboutSection
        sources={["492 sayılı Harçlar Kanunu"]}
      >
        Bir gayrimenkul alım satımında tapu devri sırasında, 492 sayılı
        Harçlar Kanunu&apos;na bağlı 4 sayılı tarife uyarınca tapu harcı
        ödenir. Harç, alıcı için %2 ve satıcı için %2 olarak ayrı ayrı
        hesaplanır. Ödemeyi kimin yapacağı konusunda taraflar aralarında
        anlaşabilir; tutarın tamamını tek bir tarafa yüklemek de mümkündür.
        Bu hesaplayıcı, satış bedelini girerek alıcı harcını, satıcı harcını
        ve bu ikisinin toplamı olan %4&apos;lük toplam tapu harcı tutarını
        hesaplar. Ayrıca tapu işlemleri sırasında ödenmesi gereken döner
        sermaye bedelinin aralığını da gösterir: tek taşınmaz satışında bu
        bedel {formatRate(TITLE_DEED_REVOLVING_FUND_BASE_FEE)} TL × tapu
        müdürlüğünün yöresel katsayısıdır ({TITLE_DEED_LOCAL_COEFFICIENT_MIN}{" "}
        ile {TITLE_DEED_LOCAL_COEFFICIENT_MAX} arası; İstanbul&apos;da{" "}
        {TITLE_DEED_LOCAL_COEFFICIENT_MAX}, yani{" "}
        {formatRate(TITLE_DEED_REVOLVING_FUND_FEE_MAX)} TL). Aralık{" "}
        {formatRate(TITLE_DEED_REVOLVING_FUND_FEE_MIN)} TL –{" "}
        {formatRate(TITLE_DEED_REVOLVING_FUND_FEE_MAX)} TL&apos;dir ve tutar
        KDV dahildir. Böylece toplam işlem maliyetine dair daha gerçekçi bir
        fikir edinebilirsiniz. Ev almayı veya satmayı
        planlayan, işlem öncesi bütçesini netleştirmek isteyen alıcı ve
        satıcılar, ya da bir emlak danışmanı adına hızlı bir ön hesap
        yapmak isteyenler bu aracı kullanabilir. Önemli bir nokta: tapu
        harcı, resmi senette beyan edilen ve emlak vergisi değerinden
        düşük olamayacak gerçek satış bedeli üzerinden hesaplanır;
        bedelin düşük gösterilmesi cezai yaptırımlara yol açabilir.
        Döner sermaye bedelinin kesin tutarını öğrenmek için işlemi
        yapacağınız tapu müdürlüğüne başvurmanızı öneririz.
      </AboutSection>
      <Faq items={TITLE_DEED_FEE_FAQ_ITEMS} />
      <RelatedContent
        title="İlgili Hesaplayıcılar"
        items={getRelatedCalculatorItems("/tapu-harci-hesaplama")}
      />
    </>
  );
}
