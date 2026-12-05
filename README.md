
# PLC Connect

React ve TypeScript kullanılarak geliştirilen bir PLC bağlantı simülasyonu uygulamasıdır.

## Projenin Amacı

Kullanıcının girdiği IP adresine göre PLC bağlantısını simüle etmek ve cihazın bağlantı durumunu görüntülemek.

Simüle edilen PLC adresi: 192.168.1.166

## Özellikler

- IP adresi üzerinden bağlantı simülasyonu
- Çevrimiçi ve çevrimdışı durum göstergesi
- IPv4 adresi doğrulama
- Anlaşılır hata mesajları
- Bağlantıyı kesme
- Simüle edilen gecikme (Latency)
- Döngü sayacı (Cycle Count)
- Saat bilgisiyle bağlantı geçmişi

## Kullanılan Teknolojiler

- React
- TypeScript
- CSS
- Vite

## Gereksinimler

- Node.js (22.12 veya üzeri desteklenen sürüm)
- npm
- Web tarayıcısı

Node.js indirme adresi:
https://nodejs.org/

## Kurulum ve Çalıştırma

1. GitHub üzerinden projeyi Code > Download ZIP seçeneğiyle indirin.
2. ZIP dosyasını çıkartın.
3. Terminali açarak proje klasörüne gidin.
4. Gerekli paketleri yükleyin:

   ```bash
   npm install
   ```

5. Uygulamayı başlatın:

   ```bash
   npm run dev
   ```

6. Terminalde gösterilen localhost adresini tarayıcıda açın.

   Varsayılan adres: http://localhost:5173/

## Test Senaryoları

| IP Adresi | Beklenen Sonuç |
| --- | --- |
| 192.168.1.166 | Bağlantı başarılı |
| 192.168.1.20 | Bağlantı başarısız |
| 192.168.1.999 | Geçersiz IP adresi |
| Boş giriş | IP adresi girme uyarısı |

## Simülasyon Hakkında

Uygulama gerçek bir PLC cihazına bağlanmaz.
Gecikme değerleri rastgele üretilir.
Döngü sayacı bağlantı aktifken saniyede bir artar.
Bağlantı geçmişi sayfa yenilendiğinde sıfırlanır.
