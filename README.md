# Wordly 2.0 — iPhone PWA

Bu paket, gönderdiğin Wordly PWA dosyasından ayrı ve yeniden kurulmuş bir sürümdür.

## İçerik
- `index.html`: yeni arayüz, kelime arama, seviye filtresi, örnek cümleler, dil bilgisi açıklamaları, favoriler, öğrenilenler, geçmiş ve yedekleme.
- `words.json`: 78 adet düzenlenmiş başlangıç kelimesi. Her kelimede İngilizce örnek, Türkçe çeviri, CEFR seviyesi ve dil bilgisi konusu bulunur.
- `grammar.json`: 29 dil bilgisi konusu (zamanlar, modals, conditionals, passive, reported speech, articles, gerund/infinitive ve diğerleri).
- `manifest.webmanifest`, `sw.js`, ikonlar: ana ekrana ekleme ve çevrimdışı önbellek.

## Önemli veri notu
Bu ilk yeniden kurulumda 5.000–10.000 kelime hedefi henüz tamamlanmış değildir. Pakette doğruluğu daha iyi korunabilsin diye 78 örnek kelime ve 29 kapsamlı dil bilgisi dersi vardır. 5.000–10.000 kelimeyi Türkçe anlam, doğal örnek cümle ve doğru dil bilgisi etiketiyle doldurmak ayrı bir veri hazırlama/audit aşamasıdır. Eksik çeviriler veya otomatik üretilmiş sahte cümlelerle sayı şişirilmemiştir.

## GitHub Pages ile yayınlama
1. ZIP'i aç.
2. İçindeki dosyaların tamamını (klasörün kendisini değil) GitHub deposunun kök dizinine yükle.
3. `index.html`, `words.json`, `grammar.json`, `manifest.webmanifest`, `sw.js` ve ikonlar aynı seviyede olmalı.
4. Repository → Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
5. Oluşan GitHub Pages adresini Safari'de aç.
6. Safari paylaş menüsü → Ana Ekrana Ekle.

## Kullanım
- Günün kelimesi yerel tarihe göre seçilir; yeni güne geçince başka kelime seçilir.
- Kullanılan kelimeler havuz bitene kadar tekrar seçilmez. Havuz tamamen bitince tekrar döngüsü başlar.
- Kelime kütüphanesinde İngilizce/Türkçe arama ve seviye filtresi vardır.
- Ayarlar bölümünden öğrenme verileri JSON olarak dışa aktarılabilir ve geri yüklenebilir.
- Veriler cihazın yerel depolamasında tutulur. Safari web sitesi verilerini silmeden önce yedek al.

## Teknik not
Bu bir web uygulamasıdır (PWA), App Store uygulaması değildir. `WordlyWidget.swift` iOS ana ekran widget'ı olarak bu PWA paketinin parçası değildir; gerçek iOS widget için ayrıca Xcode ile imzalanan bir iOS uygulaması gerekir.
