# Arena Strike 3D

Kare kare karakterlerle oynanan, çok oyunculu tarayıcı FPS oyunu. Bilgisayarda, tablette ve telefonda çalışır, kurulum gerekmez.

**Oyna:** https://tanto81pro.github.io/Arena-Strike-3D/

## Nasıl oynanır

- **Botlarla oyna:** tek başına, oda kurmadan.
- **Hemen oyna:** açık bir oda varsa ona girer, yoksa yeni oda açar.
- **Oda kur:** 4 harfli bir kod çıkar. Duraklat ekranındaki davet linkini gönder ya da arkadaşların **Odaya katıl** deyip kodu yazsın.

| Tuş | Ne yapar |
| --- | --- |
| WASD | Yürü |
| Boşluk | Zıpla |
| Shift | Kay |
| Q | Atıl |
| Sağ tık | Nişan al |
| 1 / 2 / 3 | Silah değiştir |
| 4 | Ekipman kullan |
| E | Sandık aç |
| R | Şarjör doldur |
| F | Silahı incele |

Telefonda ve tablette tuşlar ekranda çıkar.

## İçinde neler var

- 5 mod: Serbest Savaş, Takım Savaşı, Silah Yarışı, Son Kalan, Düello
- Seviye sistemi, danslar, öldürme efektleri, isim renkleri
- 5 harita: Liman, Çarşı, Kale, Neon Üs, Vadi
- 13 silah, 5 ekipman, 8 karakter, 12 bıçak görünümü
- 3 bot seviyesi: Kolay, Orta, Zor
- Maçta kazanılan puanlarla alışveriş yapılan mağaza
- Ek puan kazandıran görevler

## Geliştirme

Oyunun düzenlenebilir kaynak kodu `kaynak/` klasöründe durur. `kaynak/game.js` değiştirilir, sonra `kaynak/build.sh` çalıştırılınca `index.html` yeniden oluşur (Node.js gerekir).

## Google'da çıkmak (ücretsiz)

1. https://search.google.com/search-console adresine Google hesabınla gir.
2. "URL ön eki" seçip `https://tanto81pro.github.io/Arena-Strike-3D/` yaz.
3. Doğrulama için "HTML etiketi" yöntemini seç; verilen kodu Claude'a ver, sayfaya ekleyip yayınlar.
4. Doğrulandıktan sonra "Site haritaları" bölümüne `sitemap.xml` yaz ve gönder.

## İsteğe bağlı reklam (reklam izle, SC kazan)

Reklam butonu hazır ama gizli. Google AdSense hesabı açılıp "H5 Games Ads" (oyun reklamları) beta başvurusu onaylanınca, `kaynak/game.js` içindeki `ADC = ""` satırına yayıncı kimliği (`ca-pub-...`) yazılır ve oyun yeniden derlenir. Buton o zaman menüde görünür: bir reklam 2.500 SC verir, 3 dakikada bir izlenebilir. Boş yere çıkan reklam yoktur.
