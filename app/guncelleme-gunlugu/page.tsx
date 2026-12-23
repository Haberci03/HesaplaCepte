import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/app/components/StaticPage";

export const metadata: Metadata = {
  title: "Güncelleme Günlüğü",
  description:
    "HesaplaCepte hesaplayıcılarında kullanılan oran ve tutarlarda yapılan değişikliklerin tarihli listesi.",
  alternates: { canonical: "/guncelleme-gunlugu" },
};

// En yeni kayıt en üstte olacak şekilde ekleyin.
const CHANGELOG: { date: string; items: string[] }[] = [
  {
    date: "23 Aralık 2026",
    items: [
      "Kredi hesaplayıcı: faiz alanı yıllıktan aylık orana çevrildi (bankaların teklif ettiği biçim).",
      "Yakıt, kredi ve bileşik faiz hesaplayıcıları: piyasaya bağlı varsayılan değerler kaldırıldı.",
      "Yeni yazı: Kredi kartı ve ihtiyaç kredisi borç yapılandırma (BDDK 11619, 11618, 11620). 'Asgari ödeme ödenmezse' ve 'borç sarmalı' yazılarına bağlantı eklendi.",
      "Gram altın / döviz çevirici: eski varsayılan fiyat kaldırıldı, fiyat kullanıcı tarafından girilir.",
      "Maaş hesaplayıcıya SGK prim tavanı eklendi; asgari ücretin 9 katını aşan maaşlarda SGK ve işsizlik primi artık tavan üzerinden hesaplanıyor.",
      "2027 asgari ücret yazısı, açıklanan net asgari ücrete göre güncellendi.",
    ],
  },
  {
    date: "4 Aralık 2026",
    items: [
      "Blog yazılarındaki 'Diğer Yazılar' bölümü konuya göre düzenlendi.",
      "Kredi kartı asgari ödeme ve bileşik faiz yazılarında iç bağlantılar, başlık ve açıklamalar düzenlendi.",
      "Kredi kartı asgari ödeme sayfasına ve ilgili yazıya BDDK kararının uygulama başlangıç tarihinin belirtilmediğine dair uyarı eklendi.",
      "Blog yazısı güncellendi: 2027 gelir vergisi dilimleri tahmini; enflasyon hesaplama sayfasına veri dönemi notu eklendi.",
      "Tapu döner sermaye bedeli aralığı TKGM 2026 tarife cetveline göre düzeltildi (2.227 - 6.681 TL); harç ödeme ifadesi tek tipe indirildi.",
      "Blog yazıları güncellendi: Ev alırken tapu masrafları, 2027 asgari ücret ne zaman açıklanır",
      "Blog yazısı genişletildi: Kıdem tazminatı ve yıllık izin ücreti birlikte hesaplama",
      "Gecikme zammı oranı aylık %3,2'ye güncellendi (12028 sayılı CK); kredi kartı asgari ödeme oranları BDDK'nın 11605 sayılı kararına göre 3 kademeli yapıya güncellendi.",
      "Aralık 2026 kira artış oranı güncellendi: yasal üst sınır %31,13 (TÜİK Kasım 2026 TÜFE 12 aylık ortalaması).",
    ],
  },
  {
    date: "13 Kasım 2026",
    items: [
      "Kira artışı varsayılan oranı Kasım 2026 için %31,23'e güncellendi (TÜİK, 3 Kasım 2026).",
    ],
  },
  {
    date: "21 Ekim 2026",
    items: [
      "Kredi kartı asgari ödeme: limit eşiği 50.000 TL'den 100.000 TL'ye çıkarıldı (BDDK, 1 Ekim 2026), oranlar %20 ve %40 aynı.",
      "Gelir vergisi ücret tarifesinde 3. ve 4. dilim sınırları Tebliğ'e göre düzeltildi (1.500.000 ve 5.300.000 TL).",
      "Kira artış varsayılan oranı Ekim 2026 için %31,49 olarak güncellendi.",
      "Tapu döner sermaye bedeli tek rakam yerine aralık olarak gösterilmeye başlandı.",
    ],
  },
];

export default function GuncellemeGunluguPage() {
  return (
    <StaticPage title="Güncelleme Günlüğü">
      <p>
        Sitedeki hesaplayıcılarda kullanılan oran ve tutarlar bu günlükle
        takip edilir; bir değer değiştiğinde değişikliği ve tarihini burada
        bulabilirsiniz. Bir hata fark ederseniz{" "}
        <Link href="/iletisim">İletişim</Link> sayfamızdan bize
        yazabilirsiniz.
      </p>

      {CHANGELOG.map((entry) => (
        <section key={entry.date}>
          <h2>{entry.date}</h2>
          <ul>
            {entry.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </StaticPage>
  );
}
