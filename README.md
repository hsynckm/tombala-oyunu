# Tombala Çekiliş Oyunu

Tam ekran PC/TV kullanımı için tasarlanmış, sesli, animasyonlu ve fiziksel kart kontrol destekli 1-90 Tombala Çekiliş uygulaması.

## Klasör Yapısı

- `index.html`: Ana tam ekran çekiliş arayüzü, ses motoru ve kart kontrol ekranı.
- `data/kartlar.json`: 1-20 arası (3 numaralı kart hariç) 19 fiziksel kartın renk ve sayı arşivi.
- `data/konusmalar.json`: Özel numara esprileri (`41 Kocaeli` vb.) ve çinko/tombala sunucu replikleri.
- `api/tts.js`: Vercel üzerinde `GEMINI_API_KEY` tanımlandığında doğal AI sunucu sesi üreten sunucu ucu (anahtar yoksa otomatik olarak tarayıcının Türkçe sesini kullanır).

## GitHub'a Yükleme ve Yayına Alma

1. Bu klasördeki tüm dosya ve klasörleri (`index.html`, `data/`, `api/`, `README.md`) GitHub'daki `tombala-oyunu` deponuza **Add file > Upload files** ile yükleyin.
2. **GitHub Pages** (`Settings > Pages > Branch: main`) veya **Vercel** (`Add New Project > tombala-oyunu`) üzerinden tek tıkla yayına alın.
3. İleride yeni replik veya özel numara eklemek için GitHub üzerinden doğrudan `data/konusmalar.json` dosyasını düzenleyebilirsiniz.

## Klavye Kısayolları

- `Space` (Boşluk): Yeni taş çek
- `K`: Kart Kontrol / Aktif Kartlar penceresini aç
- `1`: 1. Çinko kutlaması
- `2`: 2. Çinko kutlaması
- `3` veya `T`: Tombala kutlaması
- `M`: Sadece sunucu sesini aç/kapat (taş tıkırtısı ve kalp atışı açık kalır)
- `F`: Tam ekran aç/kapat
