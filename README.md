# 🌟 Personal Link Hub (Linktree Alternativi)

O‘zbekcha zamonaviy, tezkor va xavfsiz shaxsiy havolalar markazi (Linktree alternativi). Next.js 14 App Router, TypeScript va Tailwind CSS asosida noldan ishlab chiqilgan.

![Link Hub Preview](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80)

## ✨ Asosiy Xususiyatlar

- 📱 **Asosiy Sahifa (`/`)**:
  - **ProfileHeader**: Dumaloq avatar (gradient neon ramka bilan), ism-familiya, qisqa bio va tezkor ijtimoiy tarmoq ikonkalari (Telegram, Instagram, GitHub, LinkedIn, YouTube).
  - **LinkCard**: Minimalist, bosishga qulay (min-height: 56px) va kategoriyalarga ajratilgan kartochkalar. Mikro-animatsiyalar (`hover:scale-[1.02]`, `active:scale-[0.98]`).
  - **Featured Link (Tavsiya havola)**: Mayin nur (glow) animatsiyasi va maxsus badge bilan ajratilgan havola.
  - **Kliklarni hisoblash**: Foydalanuvchi havolaga bosganda fonda `/api/click/[id]` orqali kliklar soni `+1` oshadi va oxirgi bosilgan vaqt saqlanadi.
  - **Dark / Light Mode**: Tizim va foydalanuvchi xohishiga moslashuvchan mavzu almashtirgich.
  - **ShareModal**: Sayt QR-kodi (`qrcode.react`), URL nusxalash va mobil qurilmalarda tezkor ulashish.

- 🛡️ **Mini Admin-Panel (`/admin` va `/admin/login`)**:
  - **Xavfsiz Autentifikatsiya**: Parol bilan himoyalangan (`ADMIN_PASSWORD`), xavfsiz HTTP-only cookie sessiyasi va Chiqish (Logout) imkoniyati.
  - **Analytics Kartochkalari**: Jami havolalar, umumiy kliklar va eng ko‘p bosilgan (Top) havola ko‘rsatkichi.
  - **To‘liq CRUD**: Yangi havola qo‘shish, mavjudlarini tahrirlash, o‘chirish, vaqtincha yashirish (Active/Inactive toggle).
  - **Tartibni o‘zgartirish**: Havolalarni yuqoriga/pastga surish (Reorder).
  - **Statistika va Reset**: Har bir havola statistikasi va hisoblagichni nolga tushirish (Reset) imkoniyati.
  - **Profilni tahrirlash**: Ism, bio, avatar va ijtimoiy tarmoqlarni admin paneldan to‘g‘ridan-to‘g‘ri boshqarish.

- 💾 **Ma'lumotlar bazasi**:
  - Barcha ma'lumotlar `src/data/db.json` fayl bazasida avtomatik saqlanadi.

## 🚀 O‘rnatish va Ishga Tushirish

1. **Repozitoriyani klonlash:**
   ```bash
   git clone git@github.com:bekzodsuleymanov-glitch/personal-link-hub.git
   cd personal-link-hub
   ```

2. **Paketlarni o‘rnatish:**
   ```bash
   npm install
   ```

3. **Muhit o‘zgaruvchilarini sozlash:**
   `.env.local` faylini yarating:
   ```env
   ADMIN_PASSWORD="admin123"
   ```

4. **Lokal serverni ishga tushirish:**
   ```bash
   npm run dev
   ```

Brauzerda oching:
- **Asosiy sahifa:** [http://localhost:3000](http://localhost:3000)
- **Admin panel:** [http://localhost:3000/admin](http://localhost:3000/admin) (Parol: `admin123`)

## 🛠️ Texnologiyalar

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [QRCode.react](https://github.com/zpao/qrcode.react)
