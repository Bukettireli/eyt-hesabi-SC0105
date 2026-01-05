function eytDetaylari(calisanlar) {
    const eytliListesi = [];
    const guncelCalisanListesi = [];
    let toplamMaasGideri = 0;
  
    for (const calisan of calisanlar) {
      const [ad, cinsiyet, girisYili, sigortaYili, primGun, maas] = calisan;
  
      const girisSarti = girisYili <= 1999;
      const primSarti = primGun >= 5000;
  
      let yilSarti = false;
      if (cinsiyet === 'Kadın') {
        yilSarti = sigortaYili >= 20;
      } else if (cinsiyet === 'Erkek') {
        yilSarti = sigortaYili >= 25;
      }
  
      if (girisSarti && primSarti && yilSarti) {
        eytliListesi.push(ad);
      } else {
        guncelCalisanListesi.push(ad);
        toplamMaasGideri += maas;
      }
    }
  
    return [eytliListesi, guncelCalisanListesi, toplamMaasGideri];
  }
  
  let calisanListesi = [];
  
  function calisanEkle() {
    const ad = document.getElementById('ad-input').value.trim();
    const cinsiyet = document.getElementById('cinsiyet-input').value;
    const girisYili = parseInt(document.getElementById('giris-yili-input').value);
    const sigortaYili = parseInt(document.getElementById('sigorta-yili-input').value);
    const primGun = parseInt(document.getElementById('prim-gun-input').value);
    const maas = parseFloat(document.getElementById('maas-input').value);
  
    if (!ad || !cinsiyet || isNaN(girisYili) || isNaN(sigortaYili) || isNaN(primGun) || isNaN(maas)) {
      alert('Lütfen tüm alanları doldurun!');
      return;
    }
  
    calisanListesi.push([ad, cinsiyet, girisYili, sigortaYili, primGun, maas]);
  
   
    document.getElementById('ad-input').value = '';
    document.getElementById('cinsiyet-input').value = 'Erkek';
    document.getElementById('giris-yili-input').value = '';
    document.getElementById('sigorta-yili-input').value = '';
    document.getElementById('prim-gun-input').value = '';
    document.getElementById('maas-input').value = '';
  
    listeGuncelle();
    hesapla();
  }
  
  function listeGuncelle() {
    const liste = document.getElementById('calisan-listesi');
    liste.innerHTML = '';
  
    calisanListesi.forEach((calisan, index) => {
      const [ad, cinsiyet, girisYili, sigortaYili, primGun, maas] = calisan;
  
      const div = document.createElement('div');
      div.className = 'calisan-item';
  
      div.innerHTML = `
        <div class="calisan-bilgi">
          <div class="calisan-baslik">
            <span class="calisan-ad">${ad}</span>
            <span class="cinsiyet-badge ${cinsiyet === 'Kadın' ? 'kadin' : 'erkek'}">${cinsiyet}</span>
          </div>
          <div class="calisan-detay">
            <span>📅 Giriş: ${girisYili}</span>
            <span>📊 Sigorta: ${sigortaYili} yıl</span>
            <span>📝 Prim: ${primGun} gün</span>
            <span>💰 Maaş: ${maas.toLocaleString('tr-TR')} ₺</span>
          </div>
        </div>
        <button onclick="calisanSil(${index})" class="sil-btn">🗑️</button>
      `;
  
      liste.appendChild(div);
    });
  
    document.getElementById('toplam-calisan').textContent = calisanListesi.length;
  }
  
  function hesapla() {
    if (calisanListesi.length === 0) {
      document.getElementById('sonuc-panel').style.display = 'none';
      document.getElementById('eyt-sayisi').textContent = '0';
      document.getElementById('aktif-sayisi').textContent = '0';
      document.getElementById('maas-gideri').textContent = '0';
      return;
    }
  
    const [eytliListesi, guncelCalisanListesi, toplamMaasGideri] = eytDetaylari(calisanListesi);
  
    document.getElementById('eyt-sayisi').textContent = eytliListesi.length;
    document.getElementById('aktif-sayisi').textContent = guncelCalisanListesi.length;
    document.getElementById('maas-gideri').textContent = toplamMaasGideri.toLocaleString('tr-TR');
  
   
    const sonucPanel = document.getElementById('sonuc-panel');
    sonucPanel.style.display = 'block';
  
    
    const eytListeDiv = document.getElementById('eyt-liste');
    eytListeDiv.innerHTML = '<h3>🎉 EYT Kapsamında Olanlar</h3>';
    if (eytliListesi.length > 0) {
      eytliListesi.forEach(ad => {
        const span = document.createElement('span');
        span.className = 'liste-badge eyt-badge';
        span.textContent = ad;
        eytListeDiv.appendChild(span);
      });
    } else {
      eytListeDiv.innerHTML += '<p class="bos-mesaj">Henüz EYT kapsamında çalışan yok</p>';
    }
  
    
    const aktifListeDiv = document.getElementById('aktif-liste');
    aktifListeDiv.innerHTML = '<h3>💼 Aktif Çalışanlar</h3>';
    if (guncelCalisanListesi.length > 0) {
      guncelCalisanListesi.forEach(ad => {
        const span = document.createElement('span');
        span.className = 'liste-badge aktif-badge';
        span.textContent = ad;
        aktifListeDiv.appendChild(span);
      });
    } else {
      aktifListeDiv.innerHTML += '<p class="bos-mesaj">Tüm çalışanlar EYT kapsamında</p>';
    }
  
    grafikGuncelle(eytliListesi.length, guncelCalisanListesi.length);
  }
  
  function grafikGuncelle(eytSayisi, aktifSayisi) {
    const toplam = eytSayisi + aktifSayisi;
    const eytYuzde = toplam > 0 ? (eytSayisi / toplam * 100) : 0;
    const aktifYuzde = toplam > 0 ? (aktifSayisi / toplam * 100) : 0;
  
    document.getElementById('eyt-bar').style.width = eytYuzde + '%';
    document.getElementById('aktif-bar').style.width = aktifYuzde + '%';
  
    document.getElementById('eyt-yuzde').textContent = eytYuzde.toFixed(1) + '%';
    document.getElementById('aktif-yuzde').textContent = aktifYuzde.toFixed(1) + '%';
  }
  
  function calisanSil(index) {
    calisanListesi.splice(index, 1);
    listeGuncelle();
    hesapla();
  }
  
  function sifirla() {
    calisanListesi = [];
    listeGuncelle();
    hesapla();
  }
  
 
  
  document.addEventListener('DOMContentLoaded', function() {
    hesapla();
  });
  

  module.exports = eytDetaylari;