@AGENTS.md

# HesaplaCepte çalışma kuralları

## 1. Takvim hatırlatması (her oturumun başında)
Oturumun ilk mesajında `date` komutuyla bugünün tarihine bak. Aşağıdaki takvime göre yapılması gereken bir güncelleme yaklaşmış veya geçmişse, cevabın en başında "Takvim hatırlatması:" başlığıyla 1-3 satırda söyle. Rakam bilmiyorsan uydurma, sadece hatırlat ve hangi dosyaların değişeceğini yaz; yeni rakamı kullanıcı verene kadar değerleri değiştirme.
- Her ayın 3'ünden sonra (TÜİK TÜFE açıklaması; hafta sonuna denk gelirse sonraki iş günü): kira artışı oranı. Değişecek yerler: lib/constants.ts varsayılan oran, kira hesaplayıcı metni ve SSS, content/blog/kira-artis-orani-ev-sahibi-kiraci.md tablosu, /guncelleme-gunlugu.
- Aralık sonu: 2027 asgari ücret (MIN_GROSS_WAGE), gelir vergisi tarifesi (TAX_BRACKETS), asgari ücret gelir ve damga vergisi istisnaları, tapu döner sermaye gösterge tutarı (TITLE_DEED_REVOLVING_FUND_BASE_FEE); yıl değişince TAX_YEAR da güncellenir (maaş, kıdem, ihbar title/description ve ana sayfa kartı buradan üretilir); "2026" geçen sayfa title/description/H1 metinleri, blog başlıkları, content/blog/2026-asgari-ucret.md ve 2027 yazıları. 2027 asgari ücret açıklanınca 2027-asgari-ucret-ne-zaman-aciklanir yazısını gerçek rakamlarla yeniden yaz ve 2026-asgari-ucret yazısını güncelle. Yıl sonu güncellemesinde ev-alirken-tapu-masraflari.md içindeki harç, döner sermaye rakamları ve tablolar da güncellenmeli. 2027-gelir-vergisi-dilimleri-tahmini.md yazısını yeni tarife tebliği çıkınca gerçek dilimlerle yeniden yaz.
- Aralık sonu/Ocak, tapu döner sermaye: TKGM yeni yıl tarife cetvelinde gösterge ve ilave gösterge tutarlarını, yöresel katsayılar listesinde tapu işlemleri için en düşük ve en yüksek değeri (2026: 1 ve 3) kontrol et; ev-alirken-tapu-masraflari.md içindeki rakamları da güncelle. ev-alirken-tapu-masraflari.md içindeki yabancı alıcı ek ücreti (2026: 20.868 ₺, TKGM tarife cetveli) elle yazılıdır, yeni yıl tarifesine göre güncelle.
- Ocak başı: kıdem tazminatı tavanı (yeni dönem), yıl bağlı diğer sabitler. 4 Ocak 2027: TÜİK aralık TÜFE açıklanınca kira artış oranı varsayılanını (RENT_INCREASE_TUFE_RATE_DEFAULT) ve kira yazılarını güncelle. Kredi kartı yazılarında TCMB azami faiz oranı veya dönem borcu dilimi (30.000/180.000 TL, 1 Ocak 2027'den itibaren 40.000/200.000 TL) geçen cümleler varsa güncelle; BDDK yapılandırma yazısındaki 17 Mart 2027 son başvuru tarihi geçince yazıyı güncelle. Tavanla birlikte content/blog/kidem-tazminati-ve-yillik-izin-ucreti-hesaplama.md içindeki sabit metin tavan rakamı, dönemi ve örnek senaryo tablosundaki tutarlar da güncellenir. Aralık TÜFE'si açıklanınca (Ocak ayı başı) lib/constants.ts TUFE_YEAR_END_INDEX'e 2026 yıl sonu endeksini ekle; enflasyon sayfasındaki elle yazılmış '2012-2025' ifadelerini (sayfa description, Hakkında, ana sayfa kartı, constants.ts yorumu) ve sayfadaki veri notunu güncelle.
- Mart 2027: Gecikme zammı hesaplayıcısının varsayılan tarihleri (01.12.2026 - 01.03.2027) geçmişte kalır, güncelle.
- Temmuz başı: kıdem tazminatı tavanı (ikinci dönem); asgari ücrette ara zam olup olmadığını kontrol et. Tavanla birlikte content/blog/kidem-tazminati-ve-yillik-izin-ucreti-hesaplama.md içindeki tavan rakamı, dönemi ve örnek senaryo tablosundaki tutarlar da güncellenir.
- Olay bazlı: BDDK asgari ödeme kararları, gecikme zammı oranı, KDV oranları (değiştiğini kullanıcı bildirirse).

Hatırlatma vermeden önce lib/constants.ts'deki ilgili sabitin dönem yorumuna bak ve güncel olanı tekrar hatırlatma.
- Kira oranı: RENT_INCREASE_TUFE_RATE_DEFAULT yorumundaki yenileme ayı bugünün ayıyla aynıysa (ör. bugün Aralık ve yorum "Aralık 2026 yenilemeleri" diyorsa) hatırlatma verme. Yorumdaki ay geçmişteyse ve bugün ayın 3'ünü geçtiyse "kira oranı güncellemesi bekliyor" diye hatırlat.
- Kıdem tavanı: SEVERANCE_CEILING yorumundaki dönem bugünün dönemini (Ocak-Haziran veya Temmuz-Aralık) kapsıyorsa hatırlatma verme.
- Yıllık sabitler (asgari ücret, vergi dilimleri): yorumundaki yıl bugünün yılından küçükse ve tarih Aralık 20'den sonra veya Ocak ayındaysa hatırlat.
Hiçbir güncelleme gerekmiyorsa hatırlatma bölümünü hiç yazma, cevabı doğrudan ver.

## 2. Değişiklik yaparken
- Tüm oranların tek kaynağı lib/constants.ts. Değiştirince LAST_UPDATED'ı güncelle ve /guncelleme-gunlugu sayfasına tarihli bir kayıt ekle.
- Eski değeri lib/, app/ ve content/ içinde grep ile ara, geçtiği her yeri tutarlı güncelle (hesaplayıcı metni, "Bu Hesaplayıcı Hakkında", SSS, blog).
- Bir hesaplayıcı sayfasının metni, SSS'si veya hesaplama mantığı (oran değişmese bile) güncellendiğinde lib/constants.ts'teki LAST_UPDATED de güncellenmeli; sitemap lastmod değeri buradan geliyor. Hukuki sayfalar (gizlilik, KVKK, kullanım şartları) değişirse LEGAL_LAST_UPDATED güncellenmeli.
- Bir blog yazısının içeriği (rakam, mevzuat, metin) güncellendiğinde frontmatter'a updated: YYYY-MM-DD ekle/güncelle. Sadece yazım hatası düzeltmesi için gerekmez.
- Hesaplayıcılarda piyasaya bağlı (fiyat, kur, faiz, getiri) varsayılan değer konmaz; alan boş başlar, kullanıcı kendi güncel değerini girer. Örnek tutar ve süre gibi piyasadan bağımsız değerler varsayılan olabilir.
- Yeni vergi yılı: yeni yılın gelir vergisi tarifesini ilan eden tebliğ Resmî Gazete'de yayımlanıp asgari ücret de kesinleşince TAX_YEAR_DATA'ya (lib/taxYears.ts) yeni yıl satırı eklenir (asgari ücret, tarife, oranlar) ve DEFAULT_TAX_YEAR aynı değişiklikte yeni yıla çevrilir; 1 Ocak beklenmez. Tebliğ çıkmadan veya tahmini rakamlarla yeni yıl satırı eklenmez. Yıl seçimi kutusu iki yıl olunca kendiliğinden görünür. Varsayılan yıl çevrilince şunlar da aynı işte güncellenir: sayfa başlıkları ve açıklamaları, SSS (faq.ts), maaş sayfasındaki tebliğ künyesi, 'hesaplayıcı 2026 rakamlarıyla çalışır' diyen blog cümleleri, LAST_UPDATED ve güncelleme günlüğü.
- Yeni blog yazısı eklenirken frontmatter'a related alanı (3 slug, en az biri farklı konu grubundan) eklenmeli ve en az 2 mevcut yazının related listesine yeni yazı eklenmeli.
- Blog yazılarındaki sayısal örnekleri sitenin kendi hesaplama fonksiyonundan hesapla, elle yazma.
- Kaynak göstermediğin yasal veya finansal iddia yazma; "bilgilendirme amaçlıdır" notunu koru.
- Oran güncellemesinden önce `node scripts/regression-snapshot.mjs before`, sonra `after` ve `diff` çalıştır; yalnızca beklenen değerlerin değiştiğini doğrula.
- Her işin sonunda npm run lint ve npm run build çalıştır, değişen dosyaları özetle, GitHub'a push et.

## 3. Yapısal istikrar
Kullanıcı açıkça istemedikçe sayfa URL'lerini, menüyü (CalculatorNav) ve sayfa yapısını değiştirme. Google'ın değerlendirmesi için yapı sabit kalmalı.

## 4. Siteyi tanıyan bilgiler
Hesaplayıcılar, blog (content/blog/*.md, frontmatter: title, description, date, slug, relatedCalculator; isteğe bağlı updated: YYYY-MM-DD ve related: [slug, slug, slug]) ve oran sabitleri bu yapıdadır. Yeni yazıda relatedCalculator değerinin lib/calculators.ts'deki gerçek href ile eşleştiğini kontrol et.
