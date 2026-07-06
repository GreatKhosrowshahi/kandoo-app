# راهنمای دیپلوی و ساخت APK

این مستند شامل راهنمای کامل برای دیپلوی بک‌اند، فرانت‌اند و ساخت فایل APK برای انتشار است.

## 📋 فهرست

1. [دیپلوی Backend](#دیپلوی-backend)
2. [دیپلوی Frontend](#دیپلوی-frontend)
3. [ساخت APK برای Android](#ساخت-apk-برای-android)
4. [انتشار در Google Play](#انتشار-در-google-play)

---

## 🔧 دیپلوی Backend

### گزینه 1: دیپلوی روی VPS

#### 1. نصب پیش‌نیازها

```bash
# نصب Node.js و npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# نصب MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
sudo apt-get install -y mongodb-org

# نصب PM2 برای مدیریت پروسه
sudo npm install -g pm2
```

#### 2. آپلود کد روی سرور

```bash
# با Git
git clone https://github.com/your-repo/kandoo-app.git
cd kandoo-app/server

# یا با SCP
scp -r server/ user@your-server:/var/www/kandoo-backend/
```

#### 3. تنظیمات محیطی

```bash
cd /var/www/kandoo-backend
cp .env.example .env
nano .env
```

محتوای `.env`:
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/kandoo
JWT_SECRET=YOUR_SUPER_SECRET_KEY_CHANGE_THIS
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://your-domain.com
```

#### 4. نصب و اجرا

```bash
npm install
npm run build
npm run seed  # اختیاری: برای داده‌های اولیه

# اجرا با PM2
pm2 start dist/index.js --name kandoo-api
pm2 save
pm2 startup
```

#### 5. تنظیم Nginx (Reverse Proxy)

```bash
sudo apt install nginx

sudo nano /etc/nginx/sites-available/kandoo-api
```

```nginx
server {
    listen 80;
    server_name api.your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/kandoo-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# نصب SSL با Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d api.your-domain.com
```

### گزینه 2: دیپلوی روی Heroku

```bash
# نصب Heroku CLI
npm install -g heroku

# لاگین
heroku login

# ساخت اپ
cd server
heroku create kandoo-api

# تنظیم متغیرهای محیطی
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret-key
heroku config:set MONGODB_URI=your-mongodb-connection-string

# دیپلوی
git init
git add .
git commit -m "Initial commit"
git push heroku main

# مشاهده لاگ‌ها
heroku logs --tail
```

### گزینه 3: دیپلوی روی Railway

1. ثبت‌نام در [Railway.app](https://railway.app)
2. "New Project" → "Deploy from GitHub repo"
3. انتخاب repository
4. اضافه کردن MongoDB Service
5. تنظیم Environment Variables
6. دیپلوی خودکار انجام می‌شود

---

## 🌐 دیپلوی Frontend

### گزینه 1: دیپلوی روی Vercel

```bash
# نصب Vercel CLI
npm install -g vercel

cd ..  # برگشت به root پروژه

# ایجاد فایل .env
echo "VITE_API_URL=https://api.your-domain.com/api" > .env

# دیپلوی
vercel

# یا برای production
vercel --prod
```

### گزینه 2: دیپلوی روی Netlify

```bash
# نصب Netlify CLI
npm install -g netlify-cli

# Build پروژه
npm run build

# دیپلوی
netlify deploy

# برای production
netlify deploy --prod
```

### گزینه 3: دیپلوی دستی روی VPS

```bash
# Build پروژه
npm run build

# آپلود dist به سرور
scp -r dist/ user@your-server:/var/www/kandoo-app/

# تنظیم Nginx
sudo nano /etc/nginx/sites-available/kandoo-app
```

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/kandoo-app;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

```bash
sudo ln -s /etc/nginx/sites-available/kandoo-app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# SSL
sudo certbot --nginx -d your-domain.com
```

---

## 📱 ساخت APK برای Android

### پیش‌نیازها

1. **نصب Android Studio**: دانلود از [developer.android.com](https://developer.android.com/studio)
2. **نصب Java JDK 17**: دانلود از [oracle.com](https://www.oracle.com/java/technologies/downloads/)
3. **تنظیم متغیرهای محیطی**:
   ```bash
   # در Windows
   JAVA_HOME=C:\Program Files\Java\jdk-17
   ANDROID_HOME=C:\Users\YourUser\AppData\Local\Android\Sdk
   ```

### مراحل ساخت APK

#### 1. نصب Capacitor

```bash
# در root پروژه
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android

# مقداردهی Capacitor
npx cap init
```

پاسخ به سوالات:
- App name: `کندو`
- App ID: `com.kandoo.app`
- Web asset directory: `dist`

#### 2. تنظیم API URL برای Production

```bash
# ویرایش .env
VITE_API_URL=https://api.your-domain.com/api
```

#### 3. Build و اضافه کردن پلتفرم Android

```bash
# Build پروژه
npm run build

# اضافه کردن Android
npx cap add android

# Sync فایل‌ها
npx cap sync android
```

#### 4. ویرایش تنظیمات Android

`android/app/src/main/AndroidManifest.xml`:
```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="کندو"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme"
        android:usesCleartextTraffic="true">
        
        <!-- اضافه کردن direction راست به چپ -->
        <activity
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:layoutDirection="rtl">
        </activity>
    </application>
    
    <!-- دسترسی‌های مورد نیاز -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
</manifest>
```

#### 5. ساخت APK Debug

```bash
# باز کردن در Android Studio
npx cap open android

# یا با Gradle
cd android
./gradlew assembleDebug

# فایل APK در:
# android/app/build/outputs/apk/debug/app-debug.apk
```

#### 6. ساخت APK Release (برای انتشار)

##### الف) ساخت Keystore

```bash
# در پوشه android/app
keytool -genkey -v -keystore kandoo-release-key.keystore -alias kandoo -keyalg RSA -keysize 2048 -validity 10000

# پاسخ به سوالات:
# - رمز keystore (حفظ کنید)
# - نام، سازمان، شهر، کشور
```

##### ب) تنظیم Gradle

`android/app/build.gradle`:
```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file('kandoo-release-key.keystore')
            storePassword 'YOUR_KEYSTORE_PASSWORD'
            keyAlias 'kandoo'
            keyPassword 'YOUR_KEY_PASSWORD'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

##### ج) ساخت APK نهایی

```bash
cd android
./gradlew assembleRelease

# فایل APK در:
# android/app/build/outputs/apk/release/app-release.apk
```

#### 7. تست APK

```bash
# نصب روی دستگاه متصل
adb install app-release.apk

# یا درگ و دراپ فایل APK به emulator
```

### بهینه‌سازی اندازه APK

`android/app/build.gradle`:
```gradle
android {
    ...
    buildTypes {
        release {
            shrinkResources true
            minifyEnabled true
        }
    }
    
    splits {
        abi {
            enable true
            reset()
            include 'armeabi-v7a', 'arm64-v8a', 'x86', 'x86_64'
            universalApk true
        }
    }
}
```

---

## 🚀 انتشار در Google Play

### 1. ساخت حساب Google Play Developer

- هزینه: $25 یکباره
- ثبت‌نام در [play.google.com/console](https://play.google.com/console)

### 2. آماده‌سازی Assets

#### آیکون اپلیکیشن
- **512×512 px** (PNG, حداکثر 1MB)
- **192×192 px** برای Adaptive Icon

#### اسکرین‌شات‌ها
- حداقل 2 عدد
- رزولوشن: 1080×1920 یا 1920×1080
- فرمت: PNG یا JPEG

#### Feature Graphic
- ابعاد: **1024×500 px**
- JPG یا PNG

#### ویدیو پرومو (اختیاری)
- لینک YouTube

### 3. ساخت App Bundle (AAB)

```bash
cd android
./gradlew bundleRelease

# فایل در:
# android/app/build/outputs/bundle/release/app-release.aab
```

### 4. آپلود در Google Play Console

1. ورود به Google Play Console
2. "Create app"
3. پر کردن اطلاعات:
   - نام اپ: **کندو**
   - زبان پیش‌فرض: فارسی
   - دسته‌بندی: Business / Productivity
4. رفتن به "Release" → "Production"
5. آپلود فایل AAB
6. پر کردن Release Notes
7. بررسی و Submit

### 5. اطلاعات Store Listing

```
عنوان: کندو - مدیریت هوشمند ساختمان

توضیحات کوتاه (80 کاراکتر):
مدیریت آسان واحدهای مسکونی، پرداخت شارژ و درخواست تعمیرات

توضیحات کامل:
کندو یک سیستم جامع مدیریت ساختمان است که به مدیران و ساکنین کمک می‌کند تا امور مختلف ساختمان را به صورت هوشمند و دیجیتال مدیریت کنند.

✨ ویژگی‌ها:

🏢 مدیریت واحدها
• ثبت و مدیریت اطلاعات واحدها
• پیگیری وضعیت اشغال واحدها
• مدیریت ساکنین

💰 مدیریت مالی
• ثبت و پیگیری شارژهای ماهانه
• پرداخت آنلاین شارژها
• گزارش‌های مالی تفصیلی
• محاسبه نرخ وصولی

🔧 سیستم تعمیرات
• ثبت درخواست تعمیرات
• پیگیری وضعیت درخواست‌ها
• تخصیص به تکنسین‌ها

📢 اعلان‌ها و اطلاع‌رسانی
• ارسال اعلان‌های فوری
• دسته‌بندی اعلان‌ها
• اعلان‌های هدفمند

👥 دو نوع کاربر
• پنل مدیریت برای مدیران
• پنل کاربری برای ساکنین

🎨 طراحی مدرن
• رابط کاربری زیبا و کاربرپسند
• پشتیبانی کامل از زبان فارسی
• تم روشن و تاریک

کندو را امروز نصب کنید و مدیریت ساختمان خود را آسان کنید!
```

### 6. رده‌بندی محتوا

- Violence: None
- Sexual Content: None
- Language: None
- Controlled Substances: None
- Gambling: None

### 7. قیمت‌گذاری

- Free (رایگان)
- یا In-app purchases برای ویژگی‌های پریمیوم

### 8. کشورها

انتخاب کشورهای هدف (توصیه: ایران، افغانستان، تاجیکستان)

---

## 📊 چک‌لیست نهایی

### Backend
- [ ] دیپلوی بک‌اند روی سرور
- [ ] تنظیم MongoDB
- [ ] تنظیم SSL/HTTPS
- [ ] تست API endpoints
- [ ] تنظیم backup خودکار دیتابیس

### Frontend
- [ ] بیلد پروژه بدون خطا
- [ ] تنظیم API URL production
- [ ] تست روی دستگاه واقعی
- [ ] بهینه‌سازی تصاویر و assets

### APK
- [ ] ساخت keystore
- [ ] ساخت APK release
- [ ] تست APK روی چندین دستگاه
- [ ] بررسی اندازه نهایی APK
- [ ] ساخت AAB برای Play Store

### Google Play
- [ ] آماده‌سازی تمام assets
- [ ] نوشتن توضیحات store
- [ ] آپلود اسکرین‌شات‌ها
- [ ] تنظیم قیمت و کشورها
- [ ] Submit برای بررسی

---

## 🆘 رفع مشکلات متداول

### خطا: "SDK location not found"
```bash
# ساخت فایل local.properties در android/
sdk.dir=C:\\Users\\YourUser\\AppData\\Local\\Android\\Sdk
```

### خطا: "Gradle build failed"
```bash
cd android
./gradlew clean
./gradlew assembleDebug
```

### خطا: "Network request failed"
- چک کردن CORS در بک‌اند
- چک کردن `usesCleartextTraffic="true"` در AndroidManifest
- تست API با Postman

### APK خیلی بزرگ است
- فعال کردن ProGuard
- حذف کتابخانه‌های استفاده نشده
- بهینه‌سازی تصاویر
- استفاده از App Bundle به جای APK

---

## 📞 پشتیبانی

برای مشکلات و سوالات:
- ایمیل: support@kandoo.app
- GitHub Issues: [github.com/your-repo/kandoo-app/issues](https://github.com)
- تلگرام: @kandoo_support

---

## 📝 منابع مفید

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/guide)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)

---

موفق باشید! 🎉
