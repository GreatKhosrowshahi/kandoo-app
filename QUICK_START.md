# 🚀 راهنمای شروع سریع کندو

این راهنما شامل مراحل سریع برای اجرا، توسعه و انتشار اپلیکیشن کندو است.

## 📋 چک‌لیست پیش‌نیازها

- [ ] Node.js نسخه 18 یا بالاتر
- [ ] MongoDB نسخه 6.0 یا بالاتر
- [ ] Android Studio (برای ساخت APK)
- [ ] Git

## ⚡ اجرای سریع (5 دقیقه)

### مرحله 1: دانلود و نصب

```bash
# کلون پروژه
git clone https://github.com/your-repo/kandoo-app.git
cd kandoo-app

# نصب Frontend
npm install

# نصب Backend
cd server
npm install
cd ..
```

### مرحله 2: تنظیم Backend

```bash
cd server

# کپی فایل محیطی
copy .env.example .env

# اجرای MongoDB (در ترمینال جدید)
mongod

# ساخت داده‌های اولیه
npm run seed

# اجرای بک‌اند
npm run dev
```

بک‌اند روی `http://localhost:5000` اجرا می‌شود ✅

### مرحله 3: تنظیم Frontend

```bash
# برگشت به root پروژه
cd ..

# کپی فایل محیطی
copy .env.example .env

# اجرای فرانت‌اند
npm run dev
```

فرانت‌اند روی `http://localhost:5173` اجرا می‌شود ✅

### مرحله 4: ورود به سیستم

**مدیر:**
- شماره: `09121234567`
- رمز: هر عددی (برای demo)

**ساکن:**
- شماره: `09351234567`
- رمز: هر عددی (برای demo)

---

## 🏗️ ساخت APK (10 دقیقه)

### پیش‌نیاز: نصب ابزارها

1. دانلود و نصب [Android Studio](https://developer.android.com/studio)
2. دانلود و نصب [Java JDK 17](https://www.oracle.com/java/technologies/downloads/)

### مراحل ساخت

```bash
# 1. Build پروژه
npm run build

# 2. نصب Capacitor (اولین بار)
npm install @capacitor/core @capacitor/cli @capacitor/android

# 3. اضافه کردن Android
npx cap add android

# 4. Sync فایل‌ها
npx cap sync android

# 5. باز کردن در Android Studio
npx cap open android
```

### در Android Studio:

1. منتظر بمانید تا Gradle build تمام شود
2. `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
3. فایل APK در: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 🎯 دیپلوی سریع

### Backend (Railway - رایگان)

1. ثبت‌نام در [Railway.app](https://railway.app)
2. "New Project" → "Deploy from GitHub repo"
3. انتخاب repository
4. اضافه کردن MongoDB service
5. تنظیم Environment Variables:
   ```
   NODE_ENV=production
   JWT_SECRET=your-secret-key-here
   MONGODB_URI=(اتوماتیک از MongoDB service)
   CORS_ORIGIN=https://your-frontend-url.com
   ```
6. دیپلوی خودکار ✅

### Frontend (Vercel - رایگان)

```bash
# نصب Vercel CLI
npm install -g vercel

# تنظیم API URL
echo "VITE_API_URL=https://your-backend-url.railway.app/api" > .env

# دیپلوی
vercel

# برای production
vercel --prod
```

یا:
1. ثبت‌نام در [Vercel.com](https://vercel.com)
2. "Add New Project" → Import from GitHub
3. تنظیم Environment Variable: `VITE_API_URL`
4. Deploy ✅

---

## 📱 انتشار در Google Play (30 دقیقه)

### آماده‌سازی

1. **ساخت حساب Google Play Developer** ($25)
   - [play.google.com/console](https://play.google.com/console)

2. **آماده کردن Assets:**
   - آیکون 512×512 px
   - حداقل 2 اسکرین‌شات
   - Feature Graphic 1024×500 px

### ساخت App Bundle

```bash
# 1. ساخت Keystore (فقط یکبار)
cd android/app
keytool -genkey -v -keystore kandoo-release-key.keystore -alias kandoo -keyalg RSA -keysize 2048 -validity 10000

# 2. تنظیم gradle (ویرایش android/app/build.gradle)
# (مشاهده جزئیات در DEPLOYMENT.md)

# 3. ساخت AAB
cd android
./gradlew bundleRelease

# فایل: android/app/build/outputs/bundle/release/app-release.aab
```

### آپلود در Google Play

1. Google Play Console → "Create app"
2. پر کردن اطلاعات اپ
3. "Release" → "Production" → "Create new release"
4. آپلود فایل AAB
5. پر کردن Release Notes
6. "Review release" → "Start rollout to Production"
7. منتظر تایید Google (1-7 روز)

---

## 🐛 رفع مشکلات

### MongoDB وصل نمی‌شود
```bash
# چک کردن اجرای MongoDB
mongosh

# اگر خطا داد، راه‌اندازی مجدد
net stop MongoDB
net start MongoDB
```

### Backend اجرا نمی‌شود
```bash
cd server
# حذف node_modules و نصب مجدد
rmdir /s /q node_modules
npm install
npm run dev
```

### Frontend خطای CORS می‌دهد
- چک کنید Backend اجرا شده باشد
- چک کنید `CORS_ORIGIN` در `.env` بک‌اند درست باشد

### APK build نمی‌شود
```bash
cd android
# Clean کردن
./gradlew clean

# Build مجدد
./gradlew assembleDebug
```

### Gradle error در Android Studio
1. `File` → `Invalidate Caches` → `Invalidate and Restart`
2. `Tools` → `SDK Manager` → چک کردن نصب Android SDK
3. ساخت فایل `android/local.properties`:
   ```
   sdk.dir=C:\\Users\\YourUser\\AppData\\Local\\Android\\Sdk
   ```

---

## 📞 کمک و پشتیبانی

- 📖 مستندات کامل: [docs/](./docs/)
- 🐛 گزارش باگ: [GitHub Issues](https://github.com/GreatKhosrowshahi/kandoo-app/issues)
- ❓ سوالات: [GitHub Discussions](https://github.com/GreatKhosrowshahi/kandoo-app/discussions)
- 🌐 وبسایت: [www.ninelab.ir](https://www.ninelab.ir)
- 📧 ایمیل: [info@ninelab.ir](mailto:info@ninelab.ir)

---

## ✅ چک‌لیست قبل از انتشار

### کدنویسی
- [ ] تمام خطاهای TypeScript برطرف شده
- [ ] Build بدون خطا انجام می‌شود
- [ ] تست روی مرورگرهای مختلف
- [ ] تست روی اندازه‌های صفحه مختلف

### Backend
- [ ] دیپلوی بک‌اند موفق
- [ ] تست تمام API endpoints
- [ ] تنظیم Backup دیتابیس
- [ ] تنظیم SSL/HTTPS

### Mobile
- [ ] تست روی دستگاه واقعی
- [ ] تست روی Android نسخه‌های مختلف (7.0+)
- [ ] بررسی اندازه APK (< 50MB)
- [ ] تست پرداخت‌ها
- [ ] تست اعلان‌ها (Push Notifications)

### Google Play
- [ ] آماده‌سازی تمام Assets
- [ ] نوشتن توضیحات فارسی/انگلیسی
- [ ] تنظیم Privacy Policy
- [ ] انتخاب دسته‌بندی مناسب
- [ ] تنظیم قیمت (رایگان/پولی)

---

## 🎉 موفق باشید!

اگر موفق به اجرا شدید، می‌توانید شروع به توسعه ویژگی‌های جدید کنید:

- افزودن پرداخت واقعی (Stripe, ZarinPal)
- پوش نوتیفیکیشن
- چت ساکنین و مدیر
- رزرو امکانات مشترک
- گزارش‌های PDF
- نسخه iOS

راهنماهای بیشتر در پوشه `docs/` ✨
