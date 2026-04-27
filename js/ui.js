const Arayuz = (() => {

  function _zamanBicimlendir(zaman) {
    return new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit' }).format(new Date(zaman));
  }

  function _htmlKacis(metin) {
    return metin
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function _metniIsle(ham) {
    let html = _htmlKacis(ham);
    html = html.replace(/```([^\n]*)\n([\s\S]*?)```/g, (_, dil, kod) => {
      return `<pre><code class="lang-${dil.trim() || 'metin'}">${kod.trimEnd()}</code></pre>`;
    });
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/\n/g, '<br>');

    return html;
  }
  function mesajElemaniOlustur(mesaj) {
    const sargı = document.createElement('div');
    sargı.className = `message ${mesaj.rol}`;
    sargı.dataset.zaman = mesaj.zaman;

    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = mesaj.rol === 'bot' ? 'YZ' : 'Sen';

    const govde = document.createElement('div');
    govde.className = 'msg-body';

    const balon = document.createElement('div');
    balon.className = 'msg-bubble';
    balon.innerHTML = _metniIsle(mesaj.metin);

    const meta = document.createElement('div');
    meta.className = 'msg-meta';

    const zamanEl = document.createElement('span');
    zamanEl.className = 'msg-time';
    zamanEl.textContent = _zamanBicimlendir(mesaj.zaman);

    const kopyalaBtn = document.createElement('button');
    kopyalaBtn.className = 'copy-btn';
    kopyalaBtn.innerHTML = `
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.1"/>
        <path d="M2 8V2h6" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
      </svg>
      Kopyala
    `;
    kopyalaBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(mesaj.metin).then(() => {
        kopyalaBtn.textContent = 'Kopyalandi!';
        kopyalaBtn.classList.add('copied');
        setTimeout(() => {
          kopyalaBtn.innerHTML = `
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.1"/>
              <path d="M2 8V2h6" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
            </svg>
            Kopyala
          `;
          kopyalaBtn.classList.remove('copied');
        }, 2000);
      });
    });

    meta.appendChild(zamanEl);
    meta.appendChild(kopyalaBtn);
    govde.appendChild(balon);
    govde.appendChild(meta);
    sargı.appendChild(avatar);
    sargı.appendChild(govde);
    return sargı;
  }
  function yazmaGostergesiOlustur() {
    const sargı = document.createElement('div');
    sargı.className = 'message bot';
    sargı.id = 'yazma-gostergesi';

    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = 'YZ';

    const govde = document.createElement('div');
    govde.className = 'msg-body';

    const balon = document.createElement('div');
    balon.className = 'msg-bubble';
    balon.innerHTML = `
      <div class="typing-indicator">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;

    govde.appendChild(balon);
    sargı.appendChild(avatar);
    sargı.appendChild(govde);
    return sargı;
  }
  function hataElemaniOlustur(mesaj) {
    const el = document.createElement('div');
    el.className = 'error-msg';
    el.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" stroke-width="1.2"/>
        <path d="M7.5 4.5v3.5M7.5 10.5h.01" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
      <span>${_htmlKacis(mesaj)}</span>
    `;
    return el;
  }
  function gecmisiYenile(sohbetler, aktifId, secilince, silinince) {
    const kap = document.getElementById('chat-history');
    kap.innerHTML = '';

    const sirali = Object.values(sohbetler).sort((a, b) => b.guncellenmeZamani - a.guncellenmeZamani);

    if (sirali.length === 0) {
      const bos = document.createElement('div');
      bos.className = 'empty-history';
      bos.textContent = 'Henuz sohbet yok.\nYeni bir sohbet baslatin.';
      kap.appendChild(bos);
      return;
    }

    sirali.forEach(sohbet => {
      const ogeTaslak = document.createElement('div');
      ogeTaslak.className = `history-item${sohbet.id === aktifId ? ' active' : ''}`;
      ogeTaslak.dataset.id = sohbet.id;

      const ikon = document.createElement('div');
      ikon.className = 'history-item-icon';
      ikon.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1.5 7C1.5 3.96 3.96 1.5 7 1.5s5.5 2.46 5.5 5.5c0 1.4-.52 2.67-1.37 3.64L12.5 12.5l-2.36-.63A5.48 5.48 0 017 12.5C3.96 12.5 1.5 10.04 1.5 7z" stroke="currentColor" stroke-width="1.1"/>
        </svg>
      `;

      const yazi = document.createElement('span');
      yazi.className = 'history-item-text';
      yazi.textContent = sohbet.baslik;

      const silBtn = document.createElement('button');
      silBtn.className = 'history-item-delete';
      silBtn.title = 'Sil';
      silBtn.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        </svg>
      `;
      silBtn.addEventListener('click', e => {
        e.stopPropagation();
        silinince(sohbet.id);
      });

      ogeTaslak.appendChild(ikon);
      ogeTaslak.appendChild(yazi);
      ogeTaslak.appendChild(silBtn);
      ogeTaslak.addEventListener('click', () => secilince(sohbet.id));
      kap.appendChild(ogeTaslak);
    });
  }
  function durumAyarla(durum) {
    const nokta = document.getElementById('status-dot');
    const yazi = document.getElementById('status-text');
    nokta.className = 'status-dot';
    if (durum === 'yukleniyor') {
      nokta.classList.add('loading');
      yazi.textContent = 'Yanit bekleniyor...';
    } else if (durum === 'hata') {
      nokta.classList.add('error');
      yazi.textContent = 'Hata olustu';
      setTimeout(() => durumAyarla('cevrimici'), 3000);
    } else {
      yazi.textContent = 'Cevrimici';
    }
  }
  return {
    mesajElemaniOlustur,
    yazmaGostergesiOlustur,
    hataElemaniOlustur,
    gecmisiYenile,
    durumAyarla,
  };
})();
