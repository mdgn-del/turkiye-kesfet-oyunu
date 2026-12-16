# Türkiye'yi Keşfet (Çocuklar İçin Coğrafya Oyunu)

Türkiye haritası üzerinde illeri keşfetmeye ve soru-cevap ile öğrenmeye yarayan, çocuk dostu bir oyun.

## Özellikler
- **Türkiye haritası**: Tıklanabilir 81 il.
- **İl bilgisi kartı**: Bölge, plaka kodu, nesi meşhur, ne yetişir/ne çıkar.
- **Oyun modları**: Haritada Bul, Plaka Bil, Nesi Meşhur?, Ne Yetişir?, Bölge Bil, Karışık.
- **Puan / seri / yıldız** sistemi.
- Mobil uyumlu arayüz.

## APK İndirme (Telefon)
GitHub Actions bu projeyi otomatik olarak APK derler.

1. GitHub deposunda **Actions** sekmesine girin (veya **Releases**).
2. En son başarılı çalıştırmadan / **latest** sürümünden `turkiye-kesfet-debug.apk` dosyasını indirin.
3. Android telefonda APK’yı açıp kurun.
   - "Bilinmeyen uygulama" uyarısı çıkarsa izin verin.

> Not: Bu debug APK’dır (test/kişisel kullanım için uygundur).

## Yerel (Web) Çalıştırma
```bash
python3 -m http.server 8000
```
Sonra `http://localhost:8000` adresini açın.

## Proje Yapısı
- `index.html`, `style.css`, `app.js`, `manifest.json` — web oyunu
- `app/` — Android WebView uygulaması (APK için)
- `.github/workflows/build-apk.yml` — GitHub Actions APK derleme

## Harita Kaynağı
SVG Türkiye haritası: https://github.com/ali-han/Turkey-SVG-Map
