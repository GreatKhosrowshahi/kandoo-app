# کندو (Kandoo)

سیستم مدیریت هوشمند ساختمان

## 📱 نمای کلی

کندو یک اپلیکیشن وب/موبایل کامل برای مدیریت ساختمان‌های مسکونی است که به مدیران و ساکنین امکان می‌دهد امور مالی، تعمیرات، اعلان‌ها و واحدها را به صورت دیجیتال مدیریت کنند.

## ✨ ویژگی‌ها

### برای مدیران 👨‍💼
- � داشبورد مدیریتی با آمار کامل
- 💰 مدیریت شارژها و امور مالی
- 🏠 مدیریت واحدها و ساکنین
- 🔧 پیگیری و تخصیص درخواست‌های تعمیرات
- 📢 ارسال اعلان‌ها
- 📈 گزارش‌گیری مالی و عملکردی

### برای ساکنین 🏠
- � مشاهده و پرداخت آنلاین شارژها
- � ثبت درخواست تعمیرات
- 📬 دریافت اعلان‌های مهم
- 📱 پروفایل کاربری
- 📊 مشاهده تاریخچه پرداخت‌ها

## 🛠 تکنولوژی‌ها

### Frontend
- ⚛️ React 19 + TypeScript
- ⚡ Vite
- 🎨 Tailwind CSS + shadcn/ui
- 📦 Zustand (State Management)
- 📱 Capacitor (برای ساخت اپ موبایل)

### Backend
- 🟢 Node.js + Express
- 🍃 MongoDB + Mongoose
- 🔐 JWT Authentication
- 🔒 bcryptjs (Password Hashing)
- ✅ Express Validator

## 📂 ساختار پروژه

```
kandoo-app/
├── src/                    # Frontend source
│   ├── components/        # React components
│   ├── screens/          # صفحات اصلی
│   ├── lib/              # utilities و helpers
│   └── store/            # Zustand store
├── server/                # Backend API
│   ├── src/
│   │   ├── models/       # Mongoose models
│   │   ├── controllers/  # API controllers
│   │   ├── routes/       # Express routes
│   │   ├── middleware/   # Custom middleware
│   │   └── config/       # تنظیمات
│   └── README.md
├── docs/                  # مستندات
│   ├── API.md            # مستندات API
│   └── DEPLOYMENT.md     # راهنمای دیپلوی
├── android/              # Android project (بعد از npx cap add android)
└── README.md
```

## 🚀 شروع سریع

### پیش‌نیازها
- Node.js >= 18
- MongoDB >= 6.0
- npm یا yarn

### نصب و اجرا

#### 1. Frontend

```bash
# نصب وابستگی‌ها
npm install

# کپی فایل .env
copy .env.example .env

# اجرای Development Server
npm run dev
```

فرانت‌اند در `http://localhost:5173` اجرا می‌شود.

#### 2. Backend

```bash
cd server

# نصب وابستگی‌ها
npm install

# کپی فایل .env
copy .env.example .env

# ویرایش .env و تنظیم MongoDB

# اجرای seed (داده‌های اولیه)
npm run seed

# اجرای Development Server
npm run dev
```

بک‌اند در `http://localhost:5000` اجرا می‌شود.

### 🔑 اطلاعات ورود (بعد از seed)

**مدیر:**
- تلفن: `09121234567`
- رمز: `123456`

**ساکن:**
- تلفن: `09351234567`
- رمز: `123456`

## 📱 ساخت اپلیکیشن موبایل

### Android

```bash
# نصب Capacitor و Android platform
npm install @capacitor/core @capacitor/cli @capacitor/android

# اضافه کردن پلتفرم Android
npm run android:add

# Build و Sync
npm run android:sync

# باز کردن در Android Studio
npm run android:open
```

مراحل کامل در [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)

## 📚 مستندات

- [مستندات API](./docs/API.md) - راهنمای کامل API
- [راهنمای دیپلوی](./docs/DEPLOYMENT.md) - دیپلوی Backend، Frontend و ساخت APK
- [Backend README](./server/README.md) - مستندات بک‌اند

## 🧪 تست

```bash
# Frontend
npm run build

# Backend
cd server
npm run build
```

## 📦 Build برای Production

### Frontend
```bash
npm run build
# خروجی در dist/
```

### Backend
```bash
cd server
npm run build
# خروجی در server/dist/
```

## 🌐 دیپلوی

مراحل کامل دیپلوی بک‌اند، فرانت‌اند و ساخت APK در فایل [DEPLOYMENT.md](./docs/DEPLOYMENT.md) موجود است.

### دیپلوی سریع

**Backend (Railway/Heroku):**
```bash
cd server
git init
git add .
git commit -m "Initial commit"
# دستورات دیپلوی مخصوص پلتفرم
```

**Frontend (Vercel/Netlify):**
```bash
npm run build
vercel --prod
# یا
netlify deploy --prod
```

## 🔐 امنیت

- 🔒 تمام رمزها با bcrypt هش می‌شوند
- 🎫 احراز هویت با JWT
- 🛡️ استفاده از Helmet برای امنیت headers
- ✅ Validation ورودی‌ها
- 🚫 محدودیت CORS

## 🤝 مشارکت

1. Fork کنید
2. برنچ feature بسازید (`git checkout -b feature/AmazingFeature`)
3. Commit کنید (`git commit -m 'Add some AmazingFeature'`)
4. Push کنید (`git push origin feature/AmazingFeature`)
5. Pull Request باز کنید

## 📄 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است.

## 📞 پشتیبانی

برای گزارش باگ‌ها و درخواست ویژگی‌های جدید، از [GitHub Issues](https://github.com/GreatKhosrowshahi/kandoo-app/issues) استفاده کنید.

**استودیو مهندسی نه (Nine Engineering Studio)**

- 🌐 وبسایت: [www.ninelab.ir](https://www.ninelab.ir)
- 📧 ایمیل: [info@ninelab.ir](mailto:info@ninelab.ir)
- 💼 توسعه‌دهنده: Yazdan Astaraki
- 📱 تلگرام: [@ninelab_support](https://t.me/ninelab_support)

---

ساخته شده با ❤️ برای مدیریت بهتر ساختمان‌ها
