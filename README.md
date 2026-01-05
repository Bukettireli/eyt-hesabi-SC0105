# 📋 EYT Detayları Sistemi

Çalışanların EYT (Emeklilikte Yaşa Takılanlar) kapsamında olup olmadığını kontrol eden sistem.

## 🎯 Proje Amacı

Bu sistem, çalışanların EYT kriterlerini kontrol ederek:
- EYT kapsamında olanları tespit eder
- Aktif çalışanları listeler
- Toplam maaş giderini hesaplar
- Detaylı analiz ve raporlama yapar

## 📋 EYT Kriterleri

### 1. Giriş Yılı
- ✅ 1999 veya öncesi

### 2. Prim Günü
- ✅ Minimum 5000 gün

### 3. Sigorta Yılı
- ✅ **Kadın:** En az 20 yıl
- ✅ **Erkek:** En az 25 yıl

## 🚀 Özellikler

- ✅ EYT kriteri kontrolü
- ✅ Cinsiyet bazlı sigorta yılı hesabı
- ✅ Otomatik sınıflandırma
- ✅ Maaş gideri hesaplama
- ✅ Görsel dağılım grafiği
- ✅ Detaylı istatistikler
- ✅ Responsive tasarım

## 💻 Kullanım

### Tarayıcıda:
1. `index.html` dosyasını açın
2. Çalışan bilgilerini girin
3. "Çalışan Ekle" butonuna tıklayın
4. Sonuçları görün!

### Node.js'te:
```javascript
const eytDetaylari = require('./script.js');

const calisanlar = [
  ['Ahmet Yılmaz', 'Erkek', 1998, 27, 5400, 45000],
  ['Ayşe Demir', 'Kadın', 1997, 22, 5200, 38000],
  ['Mehmet Kaya', 'Erkek', 2000, 20, 4800, 42000]
];

const [eytliListesi, guncelCalisanListesi, toplamMaasGideri] = eytDetaylari(calisanlar);

console.log('EYT Kapsamında:', eytliListesi);


console.log('Aktif Çalışanlar:', guncelCalisanListesi);


console.log('Toplam Maaş Gideri:', toplamMaasGideri);

```

## 🔧 Fonksiyon: eytDetaylari(calisanlar)

**Parametreler:**
- `calisanlar` (array): Her çalışan için 6 elemanlı array
  - `[ad, cinsiyet, girisYili, sigortaYili, primGun, maas]`

**Dönüş:**
- `[eytliListesi, guncelCalisanListesi, toplamMaasGideri]`

**Örnek:**
```javascript
const input = [
  ['Ahmet', 'Erkek', 1998, 27, 5400, 45000]
];
```

## 📁 Proje Yapısı
```
eyt-hesabi-SC0105/
├── index.html      # Ana HTML dosyası
├── script.js       # JavaScript mantığı
├── style.css       # Stil dosyası
├── README.md       # Proje dokümantasyonu
├── .gitignore      # Git ignore dosyası
└── LICENSE         # Lisans dosyası
```

## 🧪 Test Örnekleri

### Örnek 1: EYT Kapsamında (Erkek)
```javascript
const calisan1 = ['Ahmet Yılmaz', 'Erkek', 1998, 27, 5400, 45000];

```

### Örnek 2: EYT Kapsamında (Kadın)
```javascript
const calisan2 = ['Ayşe Demir', 'Kadın', 1997, 22, 5200, 38000];

```

### Örnek 3: EYT Kapsamında Değil
```javascript
const calisan3 = ['Mehmet Kaya', 'Erkek', 2000, 20, 4800, 42000];

```

## 📊 Hesaplama Mantığı
```javascript

const girisSarti = girisYili <= 1999;
const primSarti = primGun >= 5000;

let yilSarti = false;
if (cinsiyet === 'Kadın') {
  yilSarti = sigortaYili >= 20;
} else if (cinsiyet === 'Erkek') {
  yilSarti = sigortaYili >= 25;
}


if (girisSarti && primSarti && yilSarti) {
  
} else {
  
}
```

## 📈 Örnek Senaryo
```javascript
const sirket = [
  ['Ahmet Yılmaz', 'Erkek', 1998, 27, 5400, 45000],
  ['Ayşe Demir', 'Kadın', 1997, 22, 5200, 38000],
  ['Mehmet Kaya', 'Erkek', 2000, 20, 4800, 42000],
  ['Fatma Şahin', 'Kadın', 1996, 24, 5800, 47000],
  ['Ali Çelik', 'Erkek', 1999, 26, 5100, 43000]
];

const [eyt, aktif, maasGideri] = eytDetaylari(sirket);

```

## 🎨 Ekran Görüntüleri

### Ana Ekran
- EYT kriterleri kartları
- İstatistik paneli (Toplam, EYT, Aktif, Maaş)
- Çalışan ekleme formu
- Dağılım grafiği
- Çalışan listesi
- Sonuç paneli (EYT'li ve Aktif listeler)

## 💡 Kullanım Senaryoları

### 1. Şirket İK Departmanı
```javascript

const tumCalisanlar = [...];
const [eyt, aktif, maas] = eytDetaylari(tumCalisanlar);

console.log(`${eyt.length} çalışan emekli olabilir`);
console.log(`${aktif.length} aktif çalışan`);
console.log(`Aylık maaş gideri: ${maas} TL`);
```

### 2. Emeklilik Planlaması
```javascript

const kadinCalisanlar = calisanlar.filter(c => c[1] === 'Kadın');
const [kadinEyt, , ] = eytDetaylari(kadinCalisanlar);

console.log(`${kadinEyt.length} kadın çalışan emekli olabilir`);
```

### 3. Bütçe Hesaplama
```javascript

const [, , maasGideri] = eytDetaylari(calisanlar);
const yillikGider = maasGideri * 12;

console.log(`Yıllık maaş gideri: ${yillikGider} TL`);
```

## 🔍 Detaylı Kriter Açıklaması

| Kriter | Erkek | Kadın | Ortak |
|--------|-------|-------|-------|
| **Giriş Yılı** | ≤1999 | ≤1999 | ✅ |
| **Sigorta Yılı** | ≥25 yıl | ≥20 yıl | - |
| **Prim Günü** | ≥5000 | ≥5000 | ✅ |

### Giriş Yılı
- 1999 veya öncesinde işe başlayanlar
- 2000 ve sonrası EYT kapsamı dışı

### Sigorta Yılı
- **Kadın:** Minimum 20 yıl sigorta primi
- **Erkek:** Minimum 25 yıl sigorta primi

### Prim Günü
- Minimum 5000 gün prim ödemiş olmalı
- ~13.7 yıl (5000 ÷ 365)

## 🚀 Kurulum
```bash
git clone https://github.com/KULLANICI_ADINIZ/eyt-detaylari.git
cd eyt-detaylari
```

`index.html` dosyasını tarayıcıda açın.



## 🤝 Katkıda Bulunma

1. Fork edin
2. Branch oluşturun (`git checkout -b yeni-ozellik`)
3. Commit edin (`git commit -am 'Yeni özellik'`)
4. Push edin (`git push origin yeni-ozellik`)
5. Pull Request oluşturun

## 📄 Lisans

MIT License

## 👨‍💻 Geliştirici

**İsminiz**
- GitHub: [@kullanici-adiniz](https://github.com/kullanici-adiniz)

## 🌟 Teşekkürler

Bu projeyi beğendiyseniz ⭐ vermeyi unutmayın!

---

**Not:** Bu sistem eğitim amaçlıdır. Resmi EYT işlemleri için SGK'ya başvurun.
```

---

### **5. .gitignore**
```
node_modules/
.DS_Store
Thumbs.db
.vscode/
.idea/
*.log
test/
*.test.js
```

---

### **6. LICENSE**
```
MIT License

Copyright (c) 2025 İsminiz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.