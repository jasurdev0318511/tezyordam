# TezYordam — Birinchi tibbiy yordam qo'llanmasi

TezYordam — favqulodda holatlarda hayot saqlab qolishga yordam beradigan, bepul va har doim ochiq birinchi tibbiy yordam veb-ilovasi. Loyiha 10 tilni, dark/light rejimni va 4 ta funksional sahifani o'z ichiga oladi.

🇬🇧 *Scroll down for the English version of this README.*

## Nima uchun bu loyiha?

Har yili millionlab o'lim holatlari birinchi tibbiy yordamning kechikishi yoki umuman yo'qligi bilan bog'liq. TezYordam — bu bilimni oddiy, tez va tushunarli qilib yetkazishga qaratilgan loyiha: favqulodda vaziyatda odam nima qilishni bilmay qolmasligi uchun.

## Sahifalar

1. **Bosh sahifa (`/`)** — muammoning qisqacha tavsifi, statistik ma'lumot va boshqa sahifalarga o'tish.
2. **Qo'llanmalar (`/guides`)** — 6 ta hayotiy muhim holat bo'yicha qadam-baqadam ko'rsatmalar: SLR (yurak-o'pka reanimatsiyasi), bo'g'ilib qolish, kuchli qon ketishi, kuyish, suyak sinishi va hushidan ketish.
3. **Test (`/quiz`)** — bilimingizni tekshirish uchun 6 ta interaktiv savol, natija va tushuntirish bilan.
4. **Favqulodda raqamlar (`/contacts`)** — 11 ta davlat bo'yicha politsiya, tez yordam va o't o'chirish xizmati raqamlari (tanlangan raqamga bosib qo'ng'iroq qilish mumkin).

## Funksiyalar

- ✅ **10 til**: o'zbek, rus, ingliz, qozoq, tojik, qirg'iz, turk, arab, xitoy, ispan (til tanlagich sahifaning yuqorisida, tanlov `localStorage`da saqlanadi).
- ✅ **Dark / Light rejim**: tugma orqali almashtiriladi, tizim sozlamasiga moslashadi va tanlov eslab qolinadi.
- ✅ **To'liq ishlaydigan interaktiv test**: savol-javob, ball hisoblash, tushuntirish va qaytadan urinish.
- ✅ **Kengaytiriladigan qo'llanma kartalari**: har bir holat uchun raqamlangan qadamlar.
- ✅ **Davlat bo'yicha favqulodda raqamlar** va to'g'ridan-to'g'ri qo'ng'iroq qilish havolalari (`tel:`).
- ✅ **RTL qo'llab-quvvatlash** — arab tili tanlanganda interfeys avtomatik o'ngdan chapga o'giriladi.
- ✅ Responsiv dizayn — mobil, planshet va desktop uchun moslashtirilgan.

## Loyihani ishga tushirish

Talab qilinadi: [Node.js](https://nodejs.org) (18+ versiyasi tavsiya etiladi).

```bash
# 1. Papkaga kiring
cd tezyordam

# 2. Kerakli paketlarni o'rnating
npm install

# 3. Local serverni ishga tushiring
npm run dev
```

So'ngra brauzerda `http://localhost:5173` manzilini oching.

Production uchun build qilish:

```bash
npm run build
npm run preview
```

`dist/` papkasidagi tayyor fayllarni istalgan statik hosting xizmatiga (Netlify, Vercel, GitHub Pages va h.k.) joylashtirish mumkin.

## Loyiha tuzilmasi

```
tezyordam/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx              # Kirish nuqtasi
    ├── App.jsx                # Marshrutlash (React Router)
    ├── index.css               # Global uslublar, dark/light o'zgaruvchilar
    ├── context/
    │   └── AppContext.jsx      # Til va mavzu (theme) holati
    ├── i18n/
    │   ├── index.js            # Barcha tillarni birlashtiruvchi fayl
    │   └── langs/              # Har bir til uchun alohida fayl (uz, ru, en, kk, tg, ky, tr, ar, zh, es)
    ├── data/
    │   └── countries.js        # Davlatlar bo'yicha favqulodda raqamlar
    ├── components/
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   ├── LanguageSwitcher.jsx
    │   ├── ThemeToggle.jsx
    │   └── GuideCard.jsx
    └── pages/
        ├── Home.jsx
        ├── Guides.jsx
        ├── Quiz.jsx
        └── Contacts.jsx
```

## Yangi til qo'shish

1. `src/i18n/langs/` papkasida yangi fayl yarating (masalan `de.js`) va `en.js` faylidagi tuzilmani nusxa oling.
2. Barcha matnlarni tarjima qiling.
3. `src/i18n/index.js` faylida yangi tilni import qilib, `LANGUAGES` obyektiga qo'shing.

## Muhim eslatma

TezYordam professional tibbiy ta'lim yoki favqulodda xizmatlarning o'rnini bosmaydi. Har qanday real favqulodda holatda darhol mahalliy favqulodda xizmatlarga qo'ng'iroq qiling.

---

# TezYordam — First Aid Guide (English)

TezYordam is a free, always-available first-aid web app designed to help people act correctly in real emergencies. It includes 10 languages, dark/light mode, and 4 fully functional pages.

## Why this project?

Every year, millions of deaths are linked to delayed or missing first aid. TezYordam turns that knowledge into something simple, fast, and clear — so people don't freeze when it matters most.

## Pages

1. **Home (`/`)** — problem overview, key statistic, and entry points to the rest of the app.
2. **Guides (`/guides`)** — step-by-step instructions for 6 critical situations: CPR, choking, severe bleeding, burns, fractures, and fainting.
3. **Quiz (`/quiz`)** — 6 interactive questions with scoring and explanations.
4. **Emergency numbers (`/contacts`)** — police, ambulance, and fire numbers for 11 countries, with tap-to-call links.

## Features

- ✅ **10 languages**: Uzbek, Russian, English, Kazakh, Tajik, Kyrgyz, Turkish, Arabic, Chinese, Spanish — switch anytime, choice is saved in `localStorage`.
- ✅ **Dark / light mode** — toggle button, respects system preference, remembers your choice.
- ✅ **Fully working interactive quiz** — scoring, explanations, and retry.
- ✅ **Expandable guide cards** with numbered steps for each emergency.
- ✅ **Country-based emergency numbers** with direct `tel:` call links.
- ✅ **RTL support** — the interface automatically mirrors when Arabic is selected.
- ✅ Responsive design for mobile, tablet, and desktop.

## Running the project

Requires [Node.js](https://nodejs.org) (18+ recommended).

```bash
cd tezyordam
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

To build for production:

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, etc).

## Adding a new language

1. Create a new file in `src/i18n/langs/` (e.g. `de.js`), copying the shape of `en.js`.
2. Translate every string.
3. Import it in `src/i18n/index.js` and add it to the `LANGUAGES` object.

## Disclaimer

TezYordam does not replace professional medical training or emergency services. In any real emergency, call your local emergency number immediately.
