# کندو (Kandoo) - Backend API

Backend API برای سیستم مدیریت هوشمند ساختمان کندو

## 🚀 شروع سریع

### پیش‌نیازها

- Node.js >= 18
- MongoDB >= 6.0
- npm یا yarn

### نصب و راه‌اندازی

```bash
# نصب وابستگی‌ها
npm install

# کپی فایل محیط
copy .env.example .env

# ویرایش فایل .env و تنظیم اطلاعات

# اجرای seed برای داده‌های اولیه
npm run seed

# اجرای سرور در حالت Development
npm run dev

# Build برای Production
npm run build

# اجرای Production
npm start
```

## 📝 ساختار پروژه

```
server/
├── src/
│   ├── config/         # تنظیمات (دیتابیس)
│   ├── controllers/    # کنترلرها
│   ├── models/         # مدل‌های Mongoose
│   ├── routes/         # روت‌های API
│   ├── middleware/     # Middleware ها
│   ├── scripts/        # اسکریپت‌های کمکی
│   └── index.ts        # فایل اصلی
├── .env.example        # نمونه متغیرهای محیطی
├── package.json
└── tsconfig.json
```

## 🔑 Authentication

همه درخواست‌ها (به جز `/api/auth/*`) نیاز به توکن JWT دارند:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - ارسال کد OTP
- `POST /api/auth/verify-otp` - تایید OTP و ورود
- `POST /api/auth/register` - ثبت‌نام کاربر جدید
- `GET /api/auth/me` - دریافت اطلاعات کاربر فعلی

### Users
- `GET /api/users` - لیست کاربران (مدیر)
- `GET /api/users/:id` - دریافت اطلاعات کاربر
- `PUT /api/users/:id` - بروزرسانی کاربر
- `DELETE /api/users/:id` - غیرفعال کردن کاربر (مدیر)

### Buildings
- `GET /api/buildings` - لیست ساختمان‌ها (مدیر)
- `GET /api/buildings/:id` - اطلاعات یک ساختمان
- `POST /api/buildings` - ایجاد ساختمان (مدیر)
- `PUT /api/buildings/:id` - بروزرسانی ساختمان (مدیر)

### Units
- `GET /api/units` - لیست واحدها
- `GET /api/units/:id` - اطلاعات یک واحد
- `POST /api/units` - ایجاد واحد (مدیر)
- `PUT /api/units/:id` - بروزرسانی واحد (مدیر)
- `DELETE /api/units/:id` - حذف واحد (مدیر)

### Charges
- `GET /api/charges` - لیست شارژها
- `GET /api/charges/:id` - اطلاعات یک شارژ
- `POST /api/charges` - ایجاد شارژ (مدیر)
- `PUT /api/charges/:id` - بروزرسانی شارژ (مدیر)
- `PUT /api/charges/:id/pay` - پرداخت شارژ
- `DELETE /api/charges/:id` - حذف شارژ (مدیر)
- `GET /api/charges/stats/financial` - آمار مالی (مدیر)

### Maintenance
- `GET /api/maintenance` - لیست درخواست‌های تعمیرات
- `GET /api/maintenance/:id` - اطلاعات یک درخواست
- `POST /api/maintenance` - ایجاد درخواست تعمیرات
- `PUT /api/maintenance/:id/status` - بروزرسانی وضعیت
- `PUT /api/maintenance/:id/assign` - تخصیص درخواست (مدیر)
- `DELETE /api/maintenance/:id` - حذف درخواست

### Announcements
- `GET /api/announcements` - لیست اعلان‌ها
- `GET /api/announcements/:id` - اطلاعات یک اعلان
- `POST /api/announcements` - ایجاد اعلان (مدیر)
- `PUT /api/announcements/:id` - بروزرسانی اعلان (مدیر)
- `PUT /api/announcements/:id/read` - علامت‌گذاری به عنوان خوانده شده
- `DELETE /api/announcements/:id` - حذف اعلان (مدیر)

## 🧪 داده‌های تست

پس از اجرای `npm run seed`، از این اطلاعات استفاده کنید:

**مدیر:**
- تلفن: `09121234567`
- رمز: `123456`

**ساکن:**
- تلفن: `09351234567`
- رمز: `123456`

## 🔒 امنیت

- پسورد‌ها با bcrypt هش می‌شوند
- JWT برای احراز هویت
- Helmet برای امنیت headers
- CORS فعال برای Origin مشخص
- Validation ورودی‌ها

## 🌍 متغیرهای محیطی

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/kandoo
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

## 📦 تکنولوژی‌ها

- Express.js - Web Framework
- MongoDB + Mongoose - Database
- TypeScript - Type Safety
- JWT - Authentication
- bcryptjs - Password Hashing
- helmet - Security
- cors - CORS Support

## 📄 لایسنس

MIT
