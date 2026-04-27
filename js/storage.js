const Depolama = (() => {
  const ANAHTAR = {
    SOHBETLER: 'aisohbet_sohbetler',
    AKTIF: 'aisohbet_aktif',
    TEMA: 'aisohbet_tema',
  };

  function _oku(anahtar) {
    try {
      return JSON.parse(localStorage.getItem(anahtar));
    } catch {
      return null;
    }
  }

  function _yaz(anahtar, deger) {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger));
    } catch (hata) {
      console.warn('localStorage yazma hatasi:', hata);
    }
  }

  function temaAl() {
    return _oku(ANAHTAR.TEMA) || 'aydinlik';
  }

  function temaAyarla(tema) {
    _yaz(ANAHTAR.TEMA, tema);
  }

  function tumSohbetleriGetir() {
    return _oku(ANAHTAR.SOHBETLER) || {};
  }

  function sohbetiGetir(id) {
    const sohbetler = tumSohbetleriGetir();
    return sohbetler[id] || null;
  }

  function sohbetOlustur() {
    const id = `sohbet_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const sohbet = {
      id,
      baslik: 'Yeni Sohbet',
      mesajlar: [],
      olusturulmaZamani: Date.now(),
      guncellenmeZamani: Date.now(),
    };
    const sohbetler = tumSohbetleriGetir();
    sohbetler[id] = sohbet;
    _yaz(ANAHTAR.SOHBETLER, sohbetler);
    return sohbet;
  }

  function mesajEkle(sohbetId, mesaj) {
    const sohbetler = tumSohbetleriGetir();
    if (!sohbetler[sohbetId]) return;
    sohbetler[sohbetId].mesajlar.push(mesaj);
    sohbetler[sohbetId].guncellenmeZamani = Date.now();
    if (mesaj.rol === 'kullanici' && sohbetler[sohbetId].baslik === 'Yeni Sohbet') {
      sohbetler[sohbetId].baslik = mesaj.metin.slice(0, 40) + (mesaj.metin.length > 40 ? '...' : '');
    }
    _yaz(ANAHTAR.SOHBETLER, sohbetler);
    return sohbetler[sohbetId];
  }

  function sohbetiSil(sohbetId) {
    const sohbetler = tumSohbetleriGetir();
    delete sohbetler[sohbetId];
    _yaz(ANAHTAR.SOHBETLER, sohbetler);
    if (_oku(ANAHTAR.AKTIF) === sohbetId) {
      _yaz(ANAHTAR.AKTIF, null);
    }
  }

  function tumSohbetleriTemizle() {
    _yaz(ANAHTAR.SOHBETLER, {});
    _yaz(ANAHTAR.AKTIF, null);
  }

  function aktifIdAl() {
    return _oku(ANAHTAR.AKTIF);
  }

  function aktifIdAyarla(id) {
    _yaz(ANAHTAR.AKTIF, id);
  }

  return {
    temaAl,
    temaAyarla,
    tumSohbetleriGetir,
    sohbetiGetir,
    sohbetOlustur,
    mesajEkle,
    sohbetiSil,
    tumSohbetleriTemizle,
    aktifIdAl,
    aktifIdAyarla,
  };
})();
