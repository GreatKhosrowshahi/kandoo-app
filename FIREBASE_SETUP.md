# راهنمای تنظیم Firebase Phone Authentication

این مستند شامل مراحل کامل راه‌اندازی Firebase Phone Authentication برای کندو است.

## 📋 مراحل Setup

### مرحله 1: ایجاد پروژه Firebase

1. **ورود به Firebase Console**
   - https://console.firebase.google.com

2. **ایجاد پروژه جدید**
   - کلیک روی "Add project"
   - نام: `kandoo-app`
   - انتخاب Google Analytics (اختیاری)
   - Create project

### مرحله 2: فعال‌سازی Phone Authentication

1. **رفتن به Authentication**
   - از منوی سمت چپ: Authentication
   - کلیک روی "Get started"

2. **فعال کردن Phone**
   - رفتن به تب "Sign-in method"
   - کلیک روی "Phone"
   - Toggle کردن "Enable"
   - Save

### مرحله 3: تنظیم Android App

1. **افزودن اپ Android**
   - در صفحه Project Overview: Add app → Android
   - Android package name: `ir.ninelab.kandoo`
   - App nickname: Kandoo
   - SHA-1 certificate fingerprint (مرحله بعد)
   - Register app

2. **دریافت SHA-1**
   
   **Debug SHA-1:**
   ```bash
   cd android
   ./gradlew signingReport
   ```

   **Release SHA-1:**
   ```bash
   keytool -list -v -keystore kandoo-release-key.keystore -alias kandoo
   ```

   SHA-1 را کپی کنید و در Firebase paste کنید.

3. **دانلود google-services.json**
   - دانلود فایل `google-services.json`
   - قرار دادن در `android/app/google-services.json`

### مرحله 4: تنظیم Backend (Firebase Admin SDK)

1. **ایجاد Service Account**
   - Project settings → Service accounts
   - کلیک روی "Generate new private key"
   - دانلود فایل JSON

2. **استخراج Credentials**
   از فایل JSON دانلود شده:
   - `project_id` → `FIREBASE_PROJECT_ID`
   - `private_key` → `FIREBASE_PRIVATE_KEY`
   - `client_email` → `FIREBASE_CLIENT_EMAIL`

3. **تنظیم .env**
   ```env
   FIREBASE_PROJECT_ID=kandoo-app-xxxxx
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@kandoo-app.iam.gserviceaccount.com
   ```

   **نکته مهم:** در `FIREBASE_PRIVATE_KEY` از `\n` برای خط جدید استفاده کنید.

### مرحله 5: تنظیم Frontend

1. **نصب Firebase SDK**
   ```bash
   npm install firebase
   ```

2. **دریافت Config**
   - Project settings → General
   - Your apps → Web app
   - کپی کردن firebaseConfig

3. **ایجاد firebase.ts**
   ```typescript
   // src/lib/firebase.ts
   import { initializeApp } from 'firebase/app';
   import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';

   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "kandoo-app.firebaseapp.com",
     projectId: "kandoo-app",
     storageBucket: "kandoo-app.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:xxxxx"
   };

   const app = initializeApp(firebaseConfig);
   export const auth = getAuth(app);
   ```

4. **تنظیم Android**
   
   `android/app/build.gradle`:
   ```gradle
   apply plugin: 'com.google.gms.google-services'
   ```

   `android/build.gradle`:
   ```gradle
   buildscript {
     dependencies {
       classpath 'com.google.gms:google-services:4.4.0'
     }
   }
   ```

### مرحله 6: پیاده‌سازی در کد

#### Frontend - Send OTP

```typescript
import { auth } from '@/lib/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';

// Setup reCAPTCHA
const setupRecaptcha = () => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(
      'recaptcha-container',
      {
        size: 'invisible',
        callback: () => {
          // reCAPTCHA solved
        }
      },
      auth
    );
  }
};

// ارسال OTP
const sendOTP = async (phoneNumber: string) => {
  try {
    setupRecaptcha();
    const appVerifier = window.recaptchaVerifier;
    
    // فرمت: +989121234567
    const formattedPhone = '+98' + phoneNumber.substring(1);
    
    const confirmationResult = await signInWithPhoneNumber(
      auth,
      formattedPhone,
      appVerifier
    );
    
    // ذخیره برای verify
    window.confirmationResult = confirmationResult;
    
    return { success: true };
  } catch (error) {
    console.error('Error sending OTP:', error);
    return { success: false, error };
  }
};
```

#### Frontend - Verify OTP

```typescript
const verifyOTP = async (otp: string) => {
  try {
    const result = await window.confirmationResult.confirm(otp);
    const user = result.user;
    
    // دریافت Firebase token
    const firebaseToken = await user.getIdToken();
    
    // ارسال به Backend
    const response = await fetch('/api/auth/firebase-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firebaseToken })
    });
    
    const data = await response.json();
    
    if (data.success) {
      // ذخیره JWT token
      localStorage.setItem('token', data.data.token);
      return { success: true, user: data.data.user };
    }
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return { success: false, error };
  }
};
```

#### Component مثال

```tsx
import { useState } from 'react';

export function PhoneAuth() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');

  const handleSendOTP = async () => {
    const result = await sendOTP(phone);
    if (result.success) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = async () => {
    const result = await verifyOTP(otp);
    if (result.success) {
      // ورود موفق
      window.location.href = '/dashboard';
    }
  };

  return (
    <div>
      <div id="recaptcha-container"></div>
      
      {step === 'phone' && (
        <div>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09121234567"
          />
          <button onClick={handleSendOTP}>ارسال کد</button>
        </div>
      )}

      {step === 'otp' && (
        <div>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="کد 6 رقمی"
          />
          <button onClick={handleVerifyOTP}>تأیید</button>
        </div>
      )}
    </div>
  );
}
```

### مرحله 7: تست

#### تست در Browser
1. اجرای Frontend: `npm run dev`
2. باز کردن Developer Tools → Console
3. ورود شماره تلفن و ارسال OTP
4. دریافت SMS
5. وارد کردن کد و تأیید

#### تست Backend
```bash
# دریافت Firebase token (از Frontend)
FIREBASE_TOKEN="eyJhbGc..."

# ارسال به Backend
curl -X POST http://localhost:5000/api/auth/firebase-login \
  -H "Content-Type: application/json" \
  -d "{\"firebaseToken\":\"$FIREBASE_TOKEN\"}"
```

### مرحله 8: تنظیمات امنیتی

#### 1. تنظیم Authorized Domains
   - Authentication → Settings → Authorized domains
   - افزودن دامین‌های مجاز

#### 2. Rate Limiting
   Firebase خودش rate limiting داره، ولی بهتره سمت Backend هم داشته باشید.

#### 3. App Verification (Android)
   - Play Console → App signing
   - کپی SHA-256 certificate fingerprint
   - افزودن به Firebase

## 🔒 امنیت

### Best Practices

1. **Private Key امن نگه دارید**
   - هرگز در Git قرار ندهید
   - از Environment Variables استفاده کنید
   - در production از Secret Manager استفاده کنید

2. **reCAPTCHA**
   - همیشه فعال باشد
   - نسخه invisible استفاده کنید
   - تست در محیط‌های مختلف

3. **Rate Limiting**
   - محدودیت تعداد OTP در زمان
   - محدودیت تلاش‌های ناموفق
   - بلاک کردن IP های مشکوک

4. **Validation**
   - چک فرمت شماره تلفن
   - تأیید وجود کاربر قبل از ارسال OTP
   - Sanitize ورودی‌ها

## 🐛 رفع مشکلات

### "auth/invalid-phone-number"
- فرمت شماره باید: `+989121234567`
- کد کشور الزامی است

### "auth/too-many-requests"
- Firebase شما را rate limit کرده
- 15 دقیقه صبر کنید
- یا از شماره دیگری تست کنید

### "reCAPTCHA not working"
- چک کنید domain در Authorized domains باشد
- Cache browser را پاک کنید
- از incognito mode تست کنید

### "SMS not received"
- در Test mode هستید؟ (تنظیمات Firebase)
- شماره در لیست Test numbers است؟
- کشور پشتیبانی می‌شود؟

## 💰 هزینه‌ها

Firebase Phone Auth:
- رایگان: 10,000 verification در ماه
- بعد از آن: $0.01 per verification

برای کاهش هزینه:
- استفاده از سیستم OTP سفارشی (SMS API)
- Cache کردن token ها
- محدود کردن تلاش‌های ناموفق

## 📱 تست Phone Numbers

در Firebase Console → Authentication → Settings → Test phone numbers:
- می‌توانید شماره‌های تست اضافه کنید
- این شماره‌ها SMS واقعی دریافت نمی‌کنند
- کد را دستی تنظیم می‌کنید

مثال:
- Phone: `+989123456789`
- Code: `123456`

## 🚀 Production Checklist

- [ ] SHA-1/SHA-256 production app اضافه شده
- [ ] Authorized domains تنظیم شده
- [ ] Rate limiting فعال است
- [ ] Private keys امن نگهداری می‌شوند
- [ ] Error handling کامل است
- [ ] Logging مناسب است
- [ ] Test شده روی دستگاه‌های مختلف
- [ ] SMS delivery تست شده

---

**با Firebase Phone Auth، امنیت و UX اپ شما بهبود می‌یابد! 🔐**
