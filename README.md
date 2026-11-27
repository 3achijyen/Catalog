# 3A Hijyen — Profesyonel Web Katalog Demo

Bu paket, gönderdiğiniz 3A tasarım referansına uygun koyu antrasit / turuncu görsel dilde hazırlanmış, masaüstü ve mobil uyumlu statik web arayüzüdür.

## Hızlı başlatma
**Windows:** `start-local.bat` dosyasına çift tıklayın.

**Mac / Linux:** Terminalde bu klasöre girip `./start-local.sh` çalıştırın.

Alternatif: `python -m http.server 8000` komutunu çalıştırıp `http://localhost:8000` adresini açın. `index.html` dosyasını doğrudan açmak yerine yerel sunucu kullanın; ürün kataloğu JSON dosyasından yüklenir.

## Demo özellikleri
- 3A turuncu ve antrasit tasarım dili; masaüstü ve mobil uyum
- 164 ürün / ürün grubu kaydı; ürün arama, marka ve kategori filtreleri
- Ürün detay penceresi; katalog sayfa referansı, ürün açıklaması, kod ve ambalaj bilgileri
- Teklif listesine ürün ekleme ve çıkarma
- Teklif talebini TXT dosyası olarak indirme
- Kaynak PDF katalogları ve kataloglardan çıkarılmış fotoğraflar pakete dahildir

## Kaynaklar ve içerik
1. **Nilco Profesyonel Temizlik Kimyasalları Ürün Kataloğu** — Şubat 2022, 40 sayfa. Mutfak hijyeni, kişisel hijyen, genel alan hijyeni ve tekstil hijyeni ürünleri.
2. **Tork Ürün Kataloğu** — 24 sayfa. Kağıt havlular, tuvalet kağıtları, sabunlar, peçeteler, endüstriyel havlular, nonwoven temizlik bezleri, çöp kovaları ve dispenser sistemleri.
3. **3A Hijyen WC Sarf ve Genel Temizlik Ürün Tanıtımı** — 30 sayfa. Dispenser avantajları, sarf grubu, kat arabaları, atık taşıma konteynerleri ve buklet grubu.

Ürün görselleri PDF katalog sayfalarından çıkarılmıştır. Bazı ürün kartlarında, katalogda tekil ürün fotoğrafı bulunmadığında ilgili ürün grubundan temsilî bir görsel kullanılmıştır. Ürün adı, açıklama, ambalaj, kod ve teknik bilgi bulunabildiği ölçüde kaynak PDF'deki ifadelerle aktarılmıştır. Her ürünün detayında kaynak dosya ve sayfa numarası belirtilir.

**3A iletişim bilgisi:** 0 (322) 999 46 22 (Pbx), info@3ahijyen.com. Bu bilgiler 3A tanıtım PDF'i, sayfa 30'dan alınmıştır.

## Önemli notlar
- Fiyat ve stok bilgisi kataloglarda yer almadığı için gösterilmez.
- Teklif listesi tarayıcıda bir TXT dosyası üretir; talep henüz e-posta veya sunucuya gönderilmez.
- Katalogda tek tek ürün adı verilmeden yalnızca ürün grubu olarak tanıtılan içerikler grup kaydı olarak gösterilir.
- Canlıya almadan önce gerçek logo/kurumsal kimlik dosyaları, fiyat-stok yönetimi, yönetim paneli, teklif formu sunucu entegrasyonu, KVKK ve ürün görsel kullanım izinleri eklenmelidir.
