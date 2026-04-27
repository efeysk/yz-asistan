
(function Uygulama() {

  const sohbetAlani     = document.getElementById('chat-area');
  const mesajlarEl      = document.getElementById('messages');
  const karsilamaEl     = document.getElementById('welcome-screen');
  const girdiEl         = document.getElementById('user-input');
  const gonderBtn       = document.getElementById('send-btn');
  const karakterSayaci  = document.getElementById('char-count');
  const ustcubukBaslik  = document.getElementById('topbar-title');
  const kenarCubugu     = document.getElementById('sidebar');
  const ust             = document.getElementById('overlay');

  let aktifSohbetId = null;
  let gonderiyor    = false;


  function temayiUygula(tema) {
    document.documentElement.setAttribute('data-theme', tema);
    Depolama.temaAyarla(tema);
    const ikon = document.getElementById('theme-icon');
    if (tema === 'karanlik') {
      ikon.innerHTML = `
        <path d="M7.5 1.5A6 6 0 1013 9a4.5 4.5 0 01-5.5-7.5z"
          stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      `;
    } else {
      ikon.innerHTML = `
        <circle cx="7.5" cy="7.5" r="3" stroke="currentColor" stroke-width="1.2"/>
        <path d="M7.5 1v1.5M7.5 12.5V14M14 7.5h-1.5M2.5 7.5H1M11.7 3.3l-1.06 1.06M4.36 10.64L3.3 11.7M11.7 11.7l-1.06-1.06M4.36 4.36L3.3 3.3"
          stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      `;
    }
  }

  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    const guncelTema = document.documentElement.getAttribute('data-theme') || 'aydinlik';
    temayiUygula(guncelTema === 'karanlik' ? 'aydinlik' : 'karanlik');
  });

  function kenarCubuguAc() {
    kenarCubugu.classList.add('open');
    ust.classList.add('active');
  }
  function kenarCubuguKapat() {
    kenarCubugu.classList.remove('open');
    ust.classList.remove('active');
  }

  document.getElementById('sidebar-toggle').addEventListener('click', kenarCubuguAc);
  ust.addEventListener('click', kenarCubuguKapat);

  function gecmisiYenile() {
    Arayuz.gecmisiYenile(
      Depolama.tumSohbetleriGetir(),
      aktifSohbetId,
      sohbetiYukle,
      sohbetiIdIleSil
    );
  }

  function sohbetiYukle(sohbetId) {
    const sohbet = Depolama.sohbetiGetir(sohbetId);
    if (!sohbet) return;

    aktifSohbetId = sohbetId;
    Depolama.aktifIdAyarla(sohbetId);
    mesajlarEl.innerHTML = '';

    if (sohbet.mesajlar.length === 0) {
      karsilamaGoster(true);
    } else {
      karsilamaGoster(false);
      sohbet.mesajlar.forEach(mesaj => {
        mesajlarEl.appendChild(Arayuz.mesajElemaniOlustur(mesaj));
      });
      altaKaydır();
    }

    ustcubukBaslik.textContent = sohbet.baslik;
    gecmisiYenile();
    kenarCubuguKapat();
  }

  function yeniSohbetBaslat() {
    const sohbet = Depolama.sohbetOlustur();
    sohbetiYukle(sohbet.id);
    girdiEl.focus();
  }

  function sohbetiIdIleSil(sohbetId) {
    Depolama.sohbetiSil(sohbetId);
    if (aktifSohbetId === sohbetId) {
      yeniSohbetBaslat();
    } else {
      gecmisiYenile();
    }
  }

  document.getElementById('new-chat-btn').addEventListener('click', yeniSohbetBaslat);

  document.getElementById('clear-history-btn').addEventListener('click', () => {
    if (confirm('Tum sohbet gecmisi silinecek. Emin misiniz?')) {
      Depolama.tumSohbetleriTemizle();
      yeniSohbetBaslat();
    }
  });

  function karsilamaGoster(goster) {
    karsilamaEl.classList.toggle('hidden', !goster);
  }

  function altaKaydır() {
    sohbetAlani.scrollTo({ top: sohbetAlani.scrollHeight, behavior: 'smooth' });
  }

  function girdiAktifAyarla(aktif) {
    gonderiyor = !aktif;
    girdiEl.disabled = !aktif;
    gonderBtn.disabled = !aktif;
    gonderBtn.style.opacity = aktif ? '' : '0.35';
    gonderBtn.style.cursor = aktif ? '' : 'not-allowed';
  }

  async function gonderimiisle() {
    const metin = girdiEl.value.trim();
    if (!metin || gonderiyor) return;

    if (!aktifSohbetId) {
      const sohbet = Depolama.sohbetOlustur();
      aktifSohbetId = sohbet.id;
      Depolama.aktifIdAyarla(sohbet.id);
    }

    const kullaniciMesaji = { rol: 'kullanici', metin, zaman: Date.now() };
    Depolama.mesajEkle(aktifSohbetId, kullaniciMesaji);
    karsilamaGoster(false);
    mesajlarEl.appendChild(Arayuz.mesajElemaniOlustur(kullaniciMesaji));
    altaKaydır();
    girdiEl.value = '';
    girdiEl.style.height = 'auto';
    karakterSayaciniGuncelle();
    gecmisiYenile();
    ustcubukBaslik.textContent = Depolama.sohbetiGetir(aktifSohbetId).baslik;

    const yazmaEl = Arayuz.yazmaGostergesiOlustur();
    mesajlarEl.appendChild(yazmaEl);
    altaKaydır();
    girdiAktifAyarla(false);
    Arayuz.durumAyarla('yukleniyor');

    try {
      const yanit = await API.mesajGonder(metin);
      yazmaEl.remove();

      const botMesaji = { rol: 'bot', metin: yanit, zaman: Date.now() };
      Depolama.mesajEkle(aktifSohbetId, botMesaji);
      mesajlarEl.appendChild(Arayuz.mesajElemaniOlustur(botMesaji));
      altaKaydır();
      Arayuz.durumAyarla('cevrimici');

    } catch (hata) {
      yazmaEl.remove();
      mesajlarEl.appendChild(Arayuz.hataElemaniOlustur(hata.message));
      altaKaydır();
      Arayuz.durumAyarla('hata');

    } finally {
      girdiAktifAyarla(true);
      girdiEl.focus();
    }
  }

  gonderBtn.addEventListener('click', gonderimiisle);

  girdiEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      gonderimiisle();
    }
  });


  function karakterSayaciniGuncelle() {
    const uzunluk = girdiEl.value.length;
    karakterSayaci.textContent = `${uzunluk} / 2000`;
    karakterSayaci.classList.toggle('warning', uzunluk > 1800);
    gonderBtn.disabled = uzunluk === 0 || gonderiyor;
  }

  girdiEl.addEventListener('input', () => {
    girdiEl.style.height = 'auto';
    girdiEl.style.height = Math.min(girdiEl.scrollHeight, 180) + 'px';
    karakterSayaciniGuncelle();
  });


  document.querySelectorAll('.suggestion-chip').forEach(kart => {
    kart.addEventListener('click', () => {
      girdiEl.value = kart.dataset.text;
      karakterSayaciniGuncelle();
      gonderimiisle();
    });
  });

  function baslat() {
    temayiUygula(Depolama.temaAl());

    const kayitliId = Depolama.aktifIdAl();
    const sohbet = kayitliId ? Depolama.sohbetiGetir(kayitliId) : null;

    if (sohbet) {
      sohbetiYukle(sohbet.id);
    } else {
      yeniSohbetBaslat();
    }

    girdiEl.focus();
  }

  baslat();

})();
