# مستندات API کندو

## 🔐 Authentication

### ارسال کد OTP
```http
POST /api/auth/send-otp
Content-Type: application/json

{
  "phone": "09121234567"
}
```

**پاسخ موفق:**
```json
{
  "success": true,
  "message": "کد تایید ارسال شد",
  "data": {
    "phone": "09121234567",
    "expiresIn": 120
  }
}
```

### تایید OTP و ورود
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "phone": "09121234567",
  "otp": "123456",
  "role": "manager"
}
```

**پاسخ موفق:**
```json
{
  "success": true,
  "message": "ورود موفقیت‌آمیز",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "علی رضایی",
      "phone": "09121234567",
      "role": "manager",
      "building": {...},
      "unit": {...}
    }
  }
}
```

### ثبت‌نام کاربر جدید
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "محمد احمدی",
  "phone": "09123456789",
  "password": "123456",
  "role": "resident",
  "buildingId": "507f1f77bcf86cd799439011",
  "unitId": "507f1f77bcf86cd799439012"
}
```

### دریافت اطلاعات کاربر جاری
```http
GET /api/auth/me
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 👥 Users

### لیست کاربران (فقط مدیر)
```http
GET /api/users?role=resident
Authorization: Bearer YOUR_JWT_TOKEN
```

### اطلاعات یک کاربر
```http
GET /api/users/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

### بروزرسانی کاربر
```http
PUT /api/users/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "نام جدید",
  "avatar": "https://example.com/avatar.jpg"
}
```

### غیرفعال کردن کاربر (فقط مدیر)
```http
DELETE /api/users/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🏢 Buildings

### لیست ساختمان‌ها (فقط مدیر)
```http
GET /api/buildings
Authorization: Bearer YOUR_JWT_TOKEN
```

### اطلاعات یک ساختمان
```http
GET /api/buildings/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

### ایجاد ساختمان (فقط مدیر)
```http
POST /api/buildings
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "ساختمان ولنجک",
  "address": "تهران، ولنجک، خیابان فرشته",
  "totalUnits": 12,
  "totalFloors": 6
}
```

### بروزرسانی ساختمان (فقط مدیر)
```http
PUT /api/buildings/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "نام جدید ساختمان"
}
```

---

## 🏠 Units

### لیست واحدها
```http
GET /api/units?status=occupied
Authorization: Bearer YOUR_JWT_TOKEN
```

**پارامترهای Query:**
- `status`: `occupied` | `vacant`

### اطلاعات یک واحد
```http
GET /api/units/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

### ایجاد واحد (فقط مدیر)
```http
POST /api/units
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "number": "۳۰۵",
  "floor": 3,
  "area": 95,
  "monthlyCharge": 4500000,
  "status": "vacant"
}
```

### بروزرسانی واحد (فقط مدیر)
```http
PUT /api/units/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "monthlyCharge": 4800000,
  "status": "occupied",
  "residentId": "507f1f77bcf86cd799439011"
}
```

### حذف واحد (فقط مدیر)
```http
DELETE /api/units/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 💰 Charges

### لیست شارژها
```http
GET /api/charges?status=pending&unitId=507f1f77bcf86cd799439011
Authorization: Bearer YOUR_JWT_TOKEN
```

**پارامترهای Query:**
- `status`: `paid` | `pending` | `overdue`
- `unitId`: ID واحد
- `month`: ماه (مثلاً "تیر ۱۴۰۴")

### اطلاعات یک شارژ
```http
GET /api/charges/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

### ایجاد شارژ (فقط مدیر)
```http
POST /api/charges
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "unitId": "507f1f77bcf86cd799439011",
  "month": "تیر ۱۴۰۴",
  "amount": 4500000,
  "dueDate": "2025-07-15",
  "description": "شارژ ماهانه",
  "status": "pending"
}
```

### پرداخت شارژ
```http
PUT /api/charges/:id/pay
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "paymentMethod": "online",
  "transactionId": "TXN123456789"
}
```

**روش‌های پرداخت:**
- `online`: پرداخت آنلاین
- `cash`: نقدی
- `cheque`: چک
- `transfer`: کارت به کارت

### بروزرسانی شارژ (فقط مدیر)
```http
PUT /api/charges/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "amount": 5000000,
  "description": "شارژ ماهانه + هزینه تعمیرات"
}
```

### حذف شارژ (فقط مدیر)
```http
DELETE /api/charges/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

### آمار مالی (فقط مدیر)
```http
GET /api/charges/stats/financial
Authorization: Bearer YOUR_JWT_TOKEN
```

**پاسخ:**
```json
{
  "success": true,
  "data": {
    "totalIncome": 42500000,
    "pendingAmount": 18000000,
    "overdueAmount": 5200000,
    "collectionRate": 82,
    "paidCount": 25,
    "pendingCount": 8,
    "overdueCount": 3,
    "totalCount": 36
  }
}
```

---

## 🔧 Maintenance

### لیست درخواست‌های تعمیرات
```http
GET /api/maintenance?status=new&category=برق
Authorization: Bearer YOUR_JWT_TOKEN
```

**پارامترهای Query:**
- `status`: `new` | `in_progress` | `resolved`
- `category`: `برق` | `لوله‌کشی` | `مکانیکی` | `مشترک` | `عمومی` | `سایر`

### اطلاعات یک درخواست
```http
GET /api/maintenance/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

### ایجاد درخواست تعمیرات
```http
POST /api/maintenance
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "خرابی کولر گازی",
  "description": "کولر گازی پذیرایی روشن نمی‌شود",
  "category": "مکانیکی",
  "priority": "medium"
}
```

**سطوح اولویت:**
- `low`: کم
- `medium`: متوسط
- `high`: بالا
- `urgent`: فوری

### بروزرسانی وضعیت درخواست
```http
PUT /api/maintenance/:id/status
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "status": "resolved",
  "resolvedNote": "کولر تعمیر و گاز شارژ شد"
}
```

### تخصیص درخواست (فقط مدیر)
```http
PUT /api/maintenance/:id/assign
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "assignedTo": "507f1f77bcf86cd799439011"
}
```

### حذف درخواست
```http
DELETE /api/maintenance/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📢 Announcements

### لیست اعلان‌ها
```http
GET /api/announcements
Authorization: Bearer YOUR_JWT_TOKEN
```

### اطلاعات یک اعلان
```http
GET /api/announcements/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

### ایجاد اعلان (فقط مدیر)
```http
POST /api/announcements
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "قطعی برق",
  "body": "به اطلاع می‌رساند که روز جمعه از ساعت ۸ صبح تا ۱۲ ظهر برق قطع خواهد بود.",
  "priority": "urgent",
  "targetAudience": "all"
}
```

**اولویت:**
- `normal`: عادی
- `urgent`: فوری

**مخاطبان:**
- `all`: همه
- `managers`: فقط مدیران
- `residents`: فقط ساکنین

### علامت‌گذاری به عنوان خوانده شده
```http
PUT /api/announcements/:id/read
Authorization: Bearer YOUR_JWT_TOKEN
```

### بروزرسانی اعلان (فقط مدیر)
```http
PUT /api/announcements/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "عنوان جدید",
  "body": "متن جدید",
  "isActive": false
}
```

### حذف اعلان (فقط مدیر)
```http
DELETE /api/announcements/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📊 Response Format

### پاسخ موفق
```json
{
  "success": true,
  "message": "عملیات با موفقیت انجام شد",
  "data": { ... },
  "count": 10
}
```

### پاسخ خطا
```json
{
  "success": false,
  "message": "پیغام خطا"
}
```

### کدهای وضعیت HTTP
- `200`: موفق
- `201`: ایجاد شد
- `400`: درخواست نامعتبر
- `401`: احراز هویت نشده
- `403`: عدم دسترسی
- `404`: یافت نشد
- `500`: خطای سرور

---

## 🔑 Authorization Levels

| Endpoint | Manager | Resident |
|----------|---------|----------|
| GET /api/users | ✅ | ❌ |
| POST /api/charges | ✅ | ❌ |
| PUT /api/charges/:id/pay | ✅ | ✅ |
| POST /api/maintenance | ✅ | ✅ |
| PUT /api/maintenance/:id/assign | ✅ | ❌ |
| POST /api/announcements | ✅ | ❌ |
| GET /api/announcements | ✅ | ✅ |

---

## 🧪 مثال‌های استفاده با cURL

### ورود به سیستم
```bash
curl -X POST http://localhost:5000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "09121234567",
    "otp": "123456",
    "role": "manager"
  }'
```

### دریافت لیست شارژها
```bash
curl -X GET http://localhost:5000/api/charges \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### ایجاد درخواست تعمیرات
```bash
curl -X POST http://localhost:5000/api/maintenance \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "خرابی درب",
    "description": "درب ورودی بسته نمی‌شود",
    "category": "عمومی",
    "priority": "high"
  }'
```
