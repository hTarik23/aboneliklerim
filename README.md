# Aboneliklerim — Abonelik Takip Paneli

Tüm aboneliklerini tek yerden takip eden, masraflarını gösteren panel.

## Düzenlenebilir site (ASIL DOSYALAR)

Geliştirmek/düzenlemek için bunları kullan. Üçü aynı klasörde olmalı:

- **index.html** — sayfanın yapısı (HTML)
- **style.css** — tüm tasarım (renkler, düzen)
- **script.js** — tüm işlevler (abonelik ekleme, grafikler, bütçe, Gmail tarama)

Çalıştırmak için **index.html**'e çift tıkla. Kodu değiştirmek için dosyaları Not Defteri veya VS Code ile aç, kaydet, tarayıcıda sayfayı yenile — değişikliğin anında görünür.

> Verilerin (eklediğin abonelikler) tarayıcının localStorage'ında saklanır; kodu düzenlesen de **silinmez**, aynı kalır. Aynı tarayıcıda aynı konumdan açtığın sürece düzenlediğin gibi durur.

## Yedek / tek dosya sürümler

- **aboneliklerim-canli.html** — her şeyin tek dosyada olduğu hali (yedek).
- **aboneliklerim-bagimsiz.html** — eski bağımsız sürüm.

## Hangi dosyada ne var

- Renk / tasarım değişikliği → `style.css`
- Yeni platform/paket eklemek, fiyat, mantık → `script.js` (içindeki `KNOWN` ve `PLANS` listeleri)
- Sayfa düzeni, başlıklar, butonlar → `index.html`

## Özellikler

- Aylık / yıllık toplam ve kategori dağılım grafiği + abonelik başına maliyet grafiği
- Yaklaşan ödemeler ve hatırlatma rozetleri
- Hazır platform paketleri (Netflix, Spotify, YouTube, Disney+, vb.) — seçince fiyat otomatik
- USD ↔ TL: dolar faturalı abonelikler hem $ hem ₺ gösterir, kur ayarlanabilir
- Aylık bütçe limiti ve aşım uyarısı
- Akıllı öneriler (mükerrer abonelik, yıllık tasarruf, kullanılmayanlar)
- Gmail otomatik tespit + zam / başarısız ödeme / iptal uyarıları (yalnızca Cowork içinde)
- CSV ve PDF dışa aktarma
- Ekle / düzenle / sil — veriler tarayıcıda kalıcı saklanır

## Notlar

- Gmail otomatik taraması sadece Cowork uygulaması içinde çalışır; index.html'i tarayıcıda çift tıklayınca diğer her şey çalışır, Gmail kısmı pasif kalır.
- Veriler yalnızca o tarayıcıda saklanır, hiçbir yere gönderilmez.
- Gerçek ödeme/iptal ilgili servisin sitesinde yapılır; panel yönlendirir.
