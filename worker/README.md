# 3A Hijyen teklif sunucusu (Cloudflare Worker)

Katalogdan gelen teklif taleplerini **gizli** bir GitHub deposuna (`3achijyen/teklifler`) kaydeder, yönetici panelinin (`admin.html`) girişini ve fiyatlandırmasını yönetir. Şifre ve GitHub anahtarı bu kodda değil, Cloudflare'in gizli değişkenlerinde durur.

## Kurulum

1. **Gizli depo:** GitHub'da `teklifler` adında **Private** bir depo açın (README ile başlatın).
2. **GitHub anahtarı:** GitHub › Settings › Developer settings › Fine-grained tokens › Generate new token
   - Repository access: *Only select repositories* → `teklifler`
   - Permissions › Repository › **Contents: Read and write** (başka yetki gerekmez)
3. **Worker:** Cloudflare › Workers & Pages › Create › Worker → adı `3a-teklif` → Deploy → Edit code → `worker.js` içeriğini yapıştırın → Deploy.
4. **Gizli değişkenler:** Worker › Settings › Variables and Secrets › Add (Type: **Secret**)
   - `GITHUB_TOKEN` = 2. adımdaki anahtar
   - `ADMIN_USER` = yönetici kullanıcı adı
   - `ADMIN_PASS` = yönetici şifresi
5. **Sitenin bağlanması:** Worker adresini (`https://3a-teklif.<hesap>.workers.dev`) `assets/config.js` içindeki `API_URL` değerine yazın.

## Uç noktalar

| Yol | Erişim | Görev |
| --- | --- | --- |
| `POST /api/quote` | herkese açık (yalnız katalog sitesinden) | Yeni talep kaydı |
| `POST /api/login` | herkese açık | Yönetici girişi, 12 saatlik oturum |
| `GET /api/quotes` | yönetici | Talep listesi |
| `GET /api/quotes/:id` | yönetici | Talep ayrıntısı |
| `PUT /api/quotes/:id` | yönetici | Fiyat ve durum güncelleme |

Güvenlik: yalnız `https://3achijyen.github.io` kaynağından gelen istekler kabul edilir; giriş denemeleri ve talepler IP başına sınırlıdır; şifre değişince açık oturumlar geçersiz olur.
