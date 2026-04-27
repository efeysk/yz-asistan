const API = (() => {
  const anaUrl = 'https://addy-chatgpt-api.vercel.app/';
  const zamAsimi_ms = 15_000; // 15 saniye
  const maksDeneme = 2;

  function _zamanAsimi(ms) {
    return new Promise((_, reddet) =>
      setTimeout(() => reddet(new Error('Istek zaman asimina ugradi. Lutfen tekrar deneyin.')), ms)
    );
  }

  function _bekle(ms) {
    return new Promise(coz => setTimeout(coz, ms));
  }

  async function mesajGonder(metin, deneme = 0) {
    const url = `${anaUrl}?text=${encodeURIComponent(metin)}`;

    try {
      const yanit = await Promise.race([
        fetch(url),
        _zamanAsimi(zamAsimi_ms),
      ]);

      if (!yanit.ok) {
        throw new Error(`Sunucu hatası: ${yanit.status} ${yanit.statusText}`);
      }

      const veri = await yanit.json();

      if (!veri.success) {
        throw new Error('API başarıyla döndürülemedi.');
      }

      if (!veri.reply || typeof veri.reply !== 'string') {
        throw new Error('API geçersiz yanıt döndürdü.');
      }

      return veri.reply;

    } catch (hata) {
      const tekrarDenenebilir = !(hata.message.includes('Zaman aşımı'));
      if (tekrarDenenebilir && deneme < maksDeneme) {
        await _bekle(800 * (deneme + 1));
        return mesajGonder(metin, deneme + 1);
      }
      throw hata;
    }
  }

  return { mesajGonder };
})();
