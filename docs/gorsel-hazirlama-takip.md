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

## Görsel düzeltmeleri — 28 Kasım 2026
- Nilco: 97 ürün görselinin tamamı katalog PDF'indeki kendi ürün fotoğrafından (gömülü görsel + saydamlık maskesi) yeniden çıkarıldı. Komşu ürün kırıntıları temizlendi.
  - Yanlış ürün gösteren görseller düzeltildi: SANITIZER, CORVET, BANEX, FAKIR HALI MATİK, NONFOAM CLEANER, INDIGOMAT, CLEANMAT, INDIGOMAT PLUS, STRIP, RIGHT, LEFT, KRİSTALİZATÖR, POLİMER SHINE, POWER GEL, SILICA REMOVER.
  - Çok küçük görünen HANDFORTE PLUS 725 ve SANİSEPT-H 711 görselleri katalogdaki ürün grubu fotoğrafıyla değiştirildi.
- Tork: ürün koduna göre doğru fotoğraf kullanıldı.
  - Çift Rulo Tuvalet Kağıdı Dispenseri (557500), Çift Rulo Tuvalet Kağıdı (127520), OptiServe Kartonsuz Tuvalet Kağıdı (472630), Sabun Dispenseri Mini S5 (565200), Nonwoven Temizlik Bezi (500137), Mini Çöp Kovası 5 L (564000).
  - Matic Hareketli Havlu Dispenseri (551000) ve Sabun ve Dezenfektan Dispenseri S4 (564500): açık iç görünüm / katalog açıklama yazıları içeren görseller temiz ürün fotoğrafıyla değiştirildi.
  - Xpressnap Fit Masaüstü Peçete Dispenseri ve Xpressnap Dispenser Peçete: kenardaki kırıntı ve çizgiler temizlendi.
- Otel: Misafir Sabunu (turuncu daire parçası) ve Duş Bonesi (sağ kenardaki parça) görselleri temizlendi.
- Kullanılmayan 9 eski görsel dosyası silindi.

## Katalog karşılaştırması ve e-katalog görselleri — 28 Kasım 2026
Kaynaklar: `docs/nilco-kimyasal-katalog.pdf`, `docs/tork-urun-katalogu.pdf`, `docs/3a-wc-sarf-tanitim.pdf`.

### Bilgi düzeltmeleri
- Nilco: 97 ürünün pH, ambalaj, ürün kodu, dozaj ve sayfa bilgileri katalogla eşitlendi. Her ürüne teknik tablo (`specs`) ve katalog açıklaması (`features`) eklendi.
  - Yanlış sayfa numaraları düzeltildi (ör. LUNA/RELAX/SANİSEPT 18→17, GREEN MIX 21→20, ACTIVE/WC CLEANER/SANIPUR 26→24, Tekstil ürünleri 29/33/34→31/35/36).
  - Eksik kodlar eklendi: CORVET 32001158, BANEX 32001452/32001647, GLASS 32001628/32001629, WOOD CLEAN 32000104, MIN KREM 32001693/32000103, DRY FOAM 32000100, LUNA 32001831, RELAX 32001836, IVI, SANİSEPT-H 711 (8 kod), GREEN MIX 10–50, HANDFORTE PLUS 725 (32002183).
- Tork: 50 ürünün kod, ölçü, renk, kalite, koli adedi ve sistem kodları katalog tablolarından yeniden yazıldı; sayfa özellik maddeleri eklendi.
  - Ad düzeltmeleri: Xpressnap N4 dispenser "Tezgahüstü", W1 dispenserler "Endüstriyel Havlu Dispenseri", S4 "Sabun Dispenseri", Nonwoven "Düşük Hav".
- Katalogun kendisinde görülen tutarsızlıklar (değiştirilmedi): LIME ve BLEACH aynı kodu (32001651) taşıyor; MUPO ve LS 408 iki ambalaja tek kod veriyor; Masaüstü Z katlı dispenser siyah (552208) ölçüsü beyazdan farklı yazılmış.

### Eklenen ürünler (26)
- Nilco kimyasal: FOAMIX HEAVY 206, GALA, Fakir STEEL, Fakir CLIMAX, Fakir OXY POWER, PARADISE.
- Nilco ekipman: Konsantre Elde Bulaşık Deterjanı Dispenseri, Foam Sprey Ünitesi, Düşük Basınç Mobil Köpük Jeneratörü, İletkenlik Kontrol Transmitter ve Sensörü, Yüksek Kapasiteli Dozaj Pompaları, Kartuşlu El Dezenfektanı / Sıvı Sabun / Köpük Sabun / Sensörlü / Şampuan Dispenserleri, Konsantre Seyreltme Sistemi, Dozaj Kapağı, Sıvı Sistem Dozaj Üniteleri. Yeni kategori: "Dozaj Sistemleri" (Dispenser Sistemleri filtresinde).
- Tork: Xpressnap Yüksek Kapasiteli Peçete Dispenseri (272211), Xpressnap Fit Tezgah Peçete Dispenseri (272901), Reflex Havlu Başlangıç Paketi (473186), Bez Dispenseri W4 (654008).
- Kiehl: Parketto-clean Konzentrat, SanEco Konzentrat, Econa-Konzentrat.

### Görseller
- Temsili görsel kullanan 15 Tork ürünü katalogdaki gerçek ürün fotoğrafıyla değiştirildi (Peakserve, Mini Jumbo, Katlamalı, İçten Çekmeli, Silme Kağıdı Plus, Reflex Havlu, 50 L çöp kovası, klozet örtüsü ve 7 sabun/şampuan kartuşu).
- Tüm ürün görselleri e-katalog standardına getirildi: 1500×1500 kare, beyaz zemin, ürün ortalı (~%86 doluluk), yumuşak zemin gölgesi; küçük kaynaklar Real-ESRGAN x2 ile büyütüldü, rembg (isnet) ile arka plan ayıklandı, hafif renk/netlik düzeltmesi yapıldı. Dosya adları korunduğu için JSON yolları değişmedi.
