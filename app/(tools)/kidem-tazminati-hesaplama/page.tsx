import type { Metadata } from "next";
import { TAX_YEAR } from "@/lib/constants";
import SeveranceCalculator from "@/app/components/SeveranceCalculator";
import AboutSection from "@/app/components/AboutSection";
import PageHeading from "@/app/components/PageHeading";
import Faq from "@/app/components/Faq";
import Disclaimer from "@/app/components/Disclaimer";
import JsonLd from "@/app/components/JsonLd";
import RelatedContent from "@/app/components/RelatedContent";
import { buildCalculatorPageSchemas } from "@/lib/jsonLd";
import { getRelatedCalculatorItems } from "@/lib/relatedContent";
import { SEVERANCE_FAQ_ITEMS } from "@/app/data/faq";

export const metadata: Metadata = {
  title: `Kıdem Tazminatı Hesaplama - ${TAX_YEAR} Güncel Tavan ile Hesaplayıcı`,
  description:
    `Brüt maaşınız ve çalışma sürenize göre ${TAX_YEAR} kıdem tazminatı tavanı ve damga vergisi dahil net kıdem tazminatınızı ücretsiz hesaplayın.`,
  alternates: { canonical: "/kidem-tazminati-hesaplama" },
};

export default function KidemTazminatiHesaplamaPage() {
  return (
    <>
      <JsonLd
        data={buildCalculatorPageSchemas(
          "/kidem-tazminati-hesaplama",
          SEVERANCE_FAQ_ITEMS
        )}
      />
      <PageHeading>Kıdem Tazminatı Hesaplama</PageHeading>
      <SeveranceCalculator />
      <Disclaimer />
      <AboutSection
        sources={["1475 sayılı İş Kanunu m.14"]}
      >
        Kıdem tazminatı için genel olarak en az 1 yıl çalışmış olmak ve iş
        sözleşmesinin şu hâllerden biriyle sona ermesi gerekir: işveren
        tarafından haklı bir neden olmaksızın feshedilmesi; işçinin
        kendisinin haklı bir nedenle feshetmesi; askerlik hizmeti;
        emeklilik için gereken şartların sağlanması; kadın işçinin evlilik
        tarihinden itibaren bir yıl içinde sözleşmeyi feshetmesi; işçinin
        ölümü (tazminat mirasçılara ödenir). İşçinin haklı neden
        olmaksızın kendi isteğiyle ayrılması ve işverenin işçiyi haklı
        nedenle (ahlak ve iyi niyet kurallarına aykırı davranış gibi)
        çıkarması durumunda genellikle hak doğmaz. Her durumun şartları
        farklıdır; kendi durumunuz için bir iş hukuku uzmanına danışın. Bu
        hesaplayıcı, brüt maaşınız ve çalışma sürenize (yıl ve ay) göre
        kıdem tazminatı tutarınızı hesaplar. Hesaplamada, 2026
        yılının ikinci döneminde (01.07.2026-31.12.2026) geçerli olan
        73.729,87 TL&apos;lik kıdem tazminatı tavanı dikkate alınır; brüt
        maaşınız bu tavanı aşıyorsa hesaplama tavan tutar üzerinden
        yapılır, aşmıyorsa doğrudan brüt maaşınız esas alınır. Bulunan
        brüt kıdem tazminatı tutarından yalnızca binde 7,59 oranındaki
        damga vergisi kesilir; gelir vergisi kesintisi uygulanmaz, bu da
        kıdem tazminatını net maaş hesaplamasından ayıran önemli bir
        noktadır. İşten ayrılan veya ayrılmayı planlayan çalışanlar, alacakları
        tutarı önceden tahmin etmek için; işverenler ise fesih maliyetini
        planlamak için bu aracı kullanabilir. Kıdem tazminatı tavanı
        yılda iki kez (Ocak ve Temmuz aylarında) memur maaş
        katsayısındaki artışa paralel olarak güncellenir, bu nedenle
        hesaplayıcıdaki tavan tutarının döneme uygun olduğunu sayfa
        altındaki güncelleme tarihinden kontrol etmenizi öneririz.
      </AboutSection>
      <Faq items={SEVERANCE_FAQ_ITEMS} />
      <RelatedContent
        title="İlgili Hesaplayıcılar"
        items={getRelatedCalculatorItems("/kidem-tazminati-hesaplama")}
      />
    </>
  );
}
