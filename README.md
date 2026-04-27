# 🤖 AI Chat — Yapay Zeka Sohbet Uygulaması

Saf HTML, CSS ve JavaScript ile yazılmış, sıfır bağımlılıklı bir yapay zeka sohbet arayüzü.

![Ekran görüntüsü](https://i.hizliresim.com/noluzeh.PNG)

## ✨ Özellikler

- 💬 **Gerçek zamanlı sohbet** 
- 🌙 **Karanlık / Aydınlık tema** 
- 📂 **Sohbet geçmişi**
- ➕ **Çoklu sohbet**
- 📋 **Mesaj kopyalama**
- 💻 **Kod bloğu desteği**
- ⌨️ **Yazıyor... animasyonu**
- 🔁 **Otomatik yeniden deneme**
- 📱 **Tam responsive**
- ♿ **Erişilebilirlik**

## 📁 Proje Yapısı

```
yapay-zeka-asistan-/
├── index.html          # Ana HTML dosyası
├── css/
│   └── style.css       # Tüm stiller (tema, layout, bileşenler)
└── js/
    ├── storage.js      # localStorage yönetimi
    ├── api.js          # API iletişimi (fetch, retry, timeout)
    ├── ui.js           # DOM render fonksiyonları
    └── app.js          # Genel akış yönetimi
```

## 🚀 Kullanım

### Lokal çalıştırma

```bash
# 1. Repoyu klonla
git clone https://github.com/efeysk/yapay-zeka-asistan-.git
cd yapay-zeka-asistan-

# 2. Herhangi bir statik sunucu ile aç
# Python ile:
python3 -m http.server 3000

# Node.js ile (npx):
npx serve .

# 3. Tarayıcıda aç
open http://localhost:3000
```

Ya da `index.html` dosyasını doğrudan çift tıklayarak açabilirsiniz.

### GitHub Pages ile yayınlama

1. Repoyu GitHub'a push edin
2. **Settings → Pages → Source: Deploy from a branch → main / root** seçin
3. Birkaç dakika içinde `https://kullanici-adi.github.io/yapay-zeka-asistan-` adresinde yayında olur

## 🔌 API

Bu proje [ChatGPT API](https://addy-chatgpt-api.vercel.app)'sini kullanmaktadır.

**Endpoint:**
```
GET https://addy-chatgpt-api.vercel.app/?text=Mesajınız
```

**Örnek yanıt:**
```json
{
  "success": true,
  "input": "Merhaba",
  "reply": "Merhaba! Size nasıl yardımcı olabilirim?"
}
```

Farklı bir API kullanmak istiyorsanız `js/api.js` dosyasındaki `BASE_URL` ve `sendMessage` fonksiyonunu düzenleyin.

## 🛠️ Teknolojiler

| Teknoloji | Kullanım |
|-----------|---------|
| HTML5 | Yapı |
| CSS3 (Custom Properties) | Stil ve tema |
| Vanilla JavaScript (ES6+) | Uygulama mantığı |
| Fetch API | HTTP istekleri |
| localStorage | Veri saklama |
| Google Fonts (DM Sans) | Tipografi |

## 📖 Mimari

Proje dört bağımsız modüle ayrılmıştır:

- **`storage.js`** — localStorage ile veri kaydetme, okuma, güncelleme ve silme işlemlerini yapar. Sadece veri saklama ile ilgilenir.
- **`api.js`** — API ile iletişim kurar. İstek atma, cevap alma ve hata/timeout durumlarını yönetir.
- **`ui.js`** — Ekranı (DOM) günceller. Veriyi kullanıcıya gösterir, iş mantığı içermez.
- **`app.js`** — Tüm modülleri bağlar. Uygulamanın genel akışını yönetir.

## 🤝 Katkıda Bulunma

1. Fork'layın
2. Star'layın
3. Commit'leyin (`git commit -m 'feat: yeni özellik eklendi'`)
4. Push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request açın

## 📄 Lisans

MIT License — dilediğiniz gibi kullanabilirsiniz.

## 💬 İletişim

- Discord: lefenders
- Github: efeysk
