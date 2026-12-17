# Tombala — Hibrit Canlı Çok Oyunculu Sürüm (v3)

Fiziksel 19 kartınızla (1–20 arası, 3 numara hariç) yanınızdaki oyuncuların telefondan canlı kart seçip otomatik takip etmesini sağlayan tam ekran Tombala sistemi.

## Dosya Yapısı

- `index.html` — **Oyuncu (Telefon) Ekranı:** Sadece kart seçimi ve canlı otomatik işaretleme görünür. Yönetici butonları, ayarlar ve API anahtarı alanı yoktur.
- `mod.html` — **Moderatör (PC / TV) Ekranı:** Tam ekran 1–90 pano, `ÇEK` animasyonları, **41 Kocaelispor (Yeşil-Siyah + Konfeti)**, 6 doğal sesli sunucu, **QR Kod**, **Kenara Ayrılacak Kartlar** onay listesi ve canlı çinko bildirimleri.
- `firebase-config.js` — Firebase proje bilgileriniz (oyuncular moderatör e-postasını görmez; yetkili e-posta yalnızca `mod.html` ve `database.rules.json` içindedir).
- `database.rules.json` — Firebase Realtime Database güvenlik kuralları (oyun başladıktan sonra kart seçimini sunucu tarafında kilitler).
- `data/kartlar.json` — Onayladığınız 19 fiziksel kart arşivi.
- `data/konusmalar.json` — Özel numara replikleri ve çinko/tombala anonsları.
- `api/tts.js` — İsteğe bağlı Vercel serverless TTS ucu.

## Firebase Canlı Bağlantı Kurulumu

1. **Firebase Console** (`console.firebase.google.com`) üzerinde yeni bir proje oluşturun.
2. **Build > Authentication > Sign-in method** bölümünden **Google** ve **Anonymous** giriş yöntemlerini aktif edin.
3. **Build > Realtime Database** oluşturun (konum: `europe-west1`), ardından **Rules** sekmesine `database.rules.json` dosyasının içeriğini yapıştırıp **Publish** deyin.
4. **Project Settings > General > Your apps > Web (`</>`)** adımıyla web uygulaması ekleyin ve çıkan config bilgilerini `firebase-config.js` dosyasına yapıştırın.
5. Tüm klasörü GitHub deponuza yükleyip **Vercel** üzerinden yayınlayın (isteğe bağlı olarak Firebase Console > Authentication > Settings > **Authorized domains** kısmına Vercel alan adınızı eklemeyi unutmayın).

## Hibrit Oyun Akışı

- Siz bilgisayardan **`/mod.html`** adresini açıp Google hesabınızla giriş yapın.
- **`📲 Link / QR`** butonuna basıp QR kodu ekrana verin; yanınızdakiler telefonla **`/index.html`** ekranına girip boş kartlardan istedikleri kadarını seçsin.
- **`🃏 Kartlar & Kontrol > 📦 Kenara Ayrılacaklar`** sekmesinde telefondan alınan kartlar listelenir; fiziksel desteden çekip kenara ayırdığınızda **"Kenara Ayırdım"** kutusunu işaretleyin.
- Fiziksel olarak elden verdiğiniz kartları **`Fiziksel / Tüm Kartlar`** sekmesinden tıklayın; telefonlarda **"Fiziksel"** olarak kilitlenir.
- İlk taşı çektiğinizde (`Space` / `ÇEK`) veya **`🔓 Lobi Açık`** butonuna bastığınızda seçim tüm telefonlarda ve veritabanında kilitlenir.
