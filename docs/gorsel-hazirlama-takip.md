# 3A Hijyen — Ürün Görselleri Hazırlık Takibi

Son güncelleme: 28 Kasım 2026

## Katalog envanteri
- Web kataloğu: 164 kayıt
- Nilco: 98 kayıt; bunlardan RINSE ULTRA, üç PDF'nin dışında üretici web sayfasından geliyor
- Tork: 50 kayıt
- 3A / Kiehl / karma ürün grupları: 16 kayıt

## PDF görsel eşleştirme — ilk çalışma
- Nilco: 97 ürün fotoğrafı ayrıştırıldı ve ürün başlıklarıyla eşleştirildi
- Tork: 50 ürün/ürün ailesi görseli ayrıştırıldı; bazı renk/ambalaj varyantlarında son doğrulama gerekiyor
- 3A WC Sarf: 16 kayıt için ürün veya ürün grubu görseli hazırlandı
- Toplam: 163 adet 16:9 JPEG aday görsel
- RINSE ULTRA: kaynak PDF'lerde bulunmadığı için PDF fotoğrafı eşleştirilmedi

## Görsel kuralları
- 1600x900 piksel, 16:9
- Kaynak PDF'deki ambalaj/ürün üzerindeki yazı ve marka pikselleri korunur
- Katalog açıklama metinleri ve başlıkları ürün fotoğrafına eklenmez
- Ürün grubu kayıtları için sayfadaki ilgili görsellerden grup kolajı hazırlanır
- Ürün varyantı kesin değilse eşleştirme CSV'sinde uyarı bulunur

## Çıktı
- ZIP: `3A_Hijyen_Eslestirilmis_Urun_Gorselleri.zip`
- CSV: `urun_gorsel_eslestirme.csv`
- Görseller şu anda ZIP paketinde; henüz GitHub deposundaki `assets/` klasörüne yüklenmedi.
- Web kataloğunun `imageUrl` alanları bu dosyalar yüklenmeden yeni asset yollarına çevrilmedi; böylece bozuk görsel bağlantısı oluşturulmadı.

## Sonraki adımlar
1. Tork görsellerindeki renk ve ambalaj varyantlarını kontrol et.
2. RINSE ULTRA için üretici sayfasından ayrı bir ürün görseli edin.
3. ZIP içindeki görselleri `assets/` klasörüne yükle.
4. `data/products.json` ve `data/catalog-expansion.json` içindeki görsel yollarını yeni dosya adlarıyla eşleştir.
5. Canlı sayfada kart, detay ve teklif listesi görsellerini kontrol et.

Bu dosya yalnızca yapılan işleri kaydeder; arka planda otomatik ilerleme sağlamaz.
