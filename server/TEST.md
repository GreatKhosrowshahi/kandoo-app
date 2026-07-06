# راهنمای تست کامل Backend

این مستند شامل تست‌های کامل برای بررسی عملکرد، امنیت و بهینگی Backend است.

## 🚀 راه‌اندازی برای تست

```bash
# نصب dependencies
npm install

# کپی .env
copy .env.example .env

# ویرایش .env و تنظیم MongoDB

# اجرای seed
npm run seed

# اجرای سرور
npm run dev
```

## ✅ چک‌لیست تست

### 1. تست اتصال دیتابیس
- [ ] MongoDB متصل می‌شود
- [ ] Collections ایجاد می‌شوند
- [ ] Indexes درست هستند

### 2. تست Authentication

#### 2.1 ارسال OTP
```bash
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"09121234567"}'
```

**انتظار:**
- ✅ Status: 200
- ✅ OTP در console نمایش داده شود (development mode)
- ✅ پیام موفقیت

#### 2.2 تأیید OTP
```bash
curl -X POST http://localhost:5000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"09121234567","otp":"123456"}'
```

**انتظار:**
- ✅ Status: 200
- ✅ دریافت JWT token
- ✅ اطلاعات کاربر

#### 2.3 تست Rate Limiting
ارسال 5 درخواست متوالی OTP:
```bash
for i in {1..5}; do
  curl -X POST http://localhost:5000/api/auth/send-otp \
    -H "Content-Type: application/json" \
    -d '{"phone":"09121234567"}'
  echo "\nRequest $i"
done
```

**انتظار:**
- ✅ درخواست 4 و 5 باید rejected شوند
- ✅ پیام خطا: "تعداد درخواست‌های ارسال کد تأیید از حد مجاز گذشته است"

### 3. تست Authorization

#### 3.1 دسترسی بدون Token
```bash
curl http://localhost:5000/api/users
```

**انتظار:**
- ✅ Status: 401
- ✅ پیام: "لطفاً وارد شوید"

#### 3.2 دسترسی با Token نامعتبر
```bash
curl http://localhost:5000/api/users \
  -H "Authorization: Bearer invalid_token"
```

**انتظار:**
- ✅ Status: 401
- ✅ پیام: "احراز هویت ناموفق"

#### 3.3 دسترسی با Token معتبر
```bash
# ابتدا لاگین کنید و token بگیرید
TOKEN="YOUR_JWT_TOKEN"

curl http://localhost:5000/api/users \
  -H "Authorization: Bearer $TOKEN"
```

**انتظار:**
- ✅ Status: 200
- ✅ لیست کاربران (برای مدیر)

### 4. تست CRUD Operations

#### 4.1 Buildings
```bash
# Get buildings (مدیر)
curl http://localhost:5000/api/buildings \
  -H "Authorization: Bearer $MANAGER_TOKEN"

# Create building
curl -X POST http://localhost:5000/api/buildings \
  -H "Authorization: Bearer $MANAGER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ساختمان تست",
    "address": "تهران، تست",
    "totalUnits": 10,
    "totalFloors": 5
  }'
```

#### 4.2 Units
```bash
# Get units
curl http://localhost:5000/api/units \
  -H "Authorization: Bearer $TOKEN"

# Create unit (مدیر)
curl -X POST http://localhost:5000/api/units \
  -H "Authorization: Bearer $MANAGER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "number": "۱۰۱",
    "floor": 1,
    "area": 95,
    "monthlyCharge": 4500000,
    "status": "vacant"
  }'
```

#### 4.3 Charges
```bash
# Get charges
curl http://localhost:5000/api/charges \
  -H "Authorization: Bearer $TOKEN"

# Create charge (مدیر)
curl -X POST http://localhost:5000/api/charges \
  -H "Authorization: Bearer $MANAGER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "unitId": "UNIT_ID",
    "month": "دی ۱۴۰۴",
    "amount": 4500000,
    "dueDate": "2026-01-20",
    "description": "شارژ ماهانه",
    "status": "pending"
  }'

# Pay charge
curl -X PUT http://localhost:5000/api/charges/CHARGE_ID/pay \
  -H "Authorization: Bearer $RESIDENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "paymentMethod": "online",
    "transactionId": "TXN123456"
  }'
```

#### 4.4 Maintenance
```bash
# Create maintenance request
curl -X POST http://localhost:5000/api/maintenance \
  -H "Authorization: Bearer $RESIDENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "خرابی آسانسور",
    "description": "آسانسور کار نمی‌کند",
    "category": "مشترک",
    "priority": "high"
  }'

# Get maintenance requests
curl http://localhost:5000/api/maintenance \
  -H "Authorization: Bearer $TOKEN"

# Update status (مدیر)
curl -X PUT http://localhost:5000/api/maintenance/MAINTENANCE_ID/status \
  -H "Authorization: Bearer $MANAGER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress"
  }'
```

#### 4.5 Announcements
```bash
# Get announcements
curl http://localhost:5000/api/announcements \
  -H "Authorization: Bearer $TOKEN"

# Create announcement (مدیر)
curl -X POST http://localhost:5000/api/announcements \
  -H "Authorization: Bearer $MANAGER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "قطعی برق",
    "body": "روز جمعه برق قطع می‌شود",
    "priority": "urgent",
    "targetAudience": "all"
  }'

# Mark as read
curl -X PUT http://localhost:5000/api/announcements/ANNOUNCEMENT_ID/read \
  -H "Authorization: Bearer $TOKEN"
```

### 5. تست امنیت

#### 5.1 SQL Injection
```bash
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"09121234567; DROP TABLE users--"}'
```

**انتظار:**
- ✅ درخواست reject شود
- ✅ خطای validation

#### 5.2 XSS
```bash
curl -X POST http://localhost:5000/api/maintenance \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "<script>alert(\"XSS\")</script>",
    "description": "Test",
    "category": "برق",
    "priority": "low"
  }'
```

**انتظار:**
- ✅ محتوا sanitize شود
- ✅ Script اجرا نشود

#### 5.3 NoSQL Injection
```bash
curl -X POST http://localhost:5000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":{"$ne":""},"otp":{"$ne":""}}'
```

**انتظار:**
- ✅ درخواست reject شود
- ✅ Type validation

### 6. تست Performance

#### 6.1 Response Time
همه endpoint ها باید زیر 500ms پاسخ دهند (local):

```bash
time curl http://localhost:5000/api/charges \
  -H "Authorization: Bearer $TOKEN"
```

#### 6.2 Concurrent Requests
```bash
# نصب ab (Apache Bench)
# 100 درخواست همزمان، 10 تا در هر لحظه
ab -n 100 -c 10 -H "Authorization: Bearer $TOKEN" \
   http://localhost:5000/api/announcements
```

**انتظار:**
- ✅ همه درخواست‌ها موفق
- ✅ بدون crash
- ✅ میانگین زمان پاسخ معقول

### 7. تست Validation

#### 7.1 Missing Fields
```bash
curl -X POST http://localhost:5000/api/maintenance \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

**انتظار:**
- ✅ Status: 400
- ✅ پیام خطای واضح

#### 7.2 Invalid Format
```bash
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"123"}'
```

**انتظار:**
- ✅ Status: 400
- ✅ پیام: "فرمت شماره تلفن نامعتبر است"

### 8. تست Error Handling

#### 8.1 Invalid ID
```bash
curl http://localhost:5000/api/charges/invalid_id \
  -H "Authorization: Bearer $TOKEN"
```

**انتظار:**
- ✅ Status: 400 یا 404
- ✅ پیام خطای مناسب

#### 8.2 Database Error
متوقف کردن MongoDB و ارسال درخواست:

**انتظار:**
- ✅ Status: 500
- ✅ پیام: "خطای سرور"
- ✅ بدون افشای اطلاعات حساس

### 9. تست CORS

```bash
curl -X OPTIONS http://localhost:5000/api/users \
  -H "Origin: http://localhost:5173" \
  -H "Access-Control-Request-Method: GET"
```

**انتظار:**
- ✅ Headers مناسب CORS
- ✅ Status: 200

### 10. تست Health Check

```bash
curl http://localhost:5000/health
```

**انتظار:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-06T...",
  "uptime": 123.45,
  "environment": "development"
}
```

## 🔍 ابزارهای تست

### Postman Collection
یک collection کامل در Postman بسازید با:
- Environment variables (BASE_URL, TOKEN)
- تمام endpoints
- Pre-request scripts برای token
- Tests برای validation

### Newman (CLI for Postman)
```bash
npm install -g newman
newman run kandoo-api-tests.json --environment dev.json
```

## 📊 معیارهای موفقیت

### عملکرد
- [ ] تمام endpoints کار می‌کنند
- [ ] Response time < 500ms
- [ ] قابلیت handle کردن 100 concurrent request
- [ ] بدون memory leak

### امنیت
- [ ] JWT صحیح کار می‌کند
- [ ] Rate limiting فعال است
- [ ] Validation کامل است
- [ ] XSS/SQL Injection محافظت شده
- [ ] CORS تنظیم شده
- [ ] Sensitive data در لاگ‌ها نیست

### کیفیت کد
- [ ] بدون TypeScript error
- [ ] Error handling مناسب
- [ ] Code readable و maintainable
- [ ] Comments مناسب

## 🐛 رفع مشکلات

### پورت در حال استفاده
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### MongoDB متصل نمی‌شود
```bash
# چک کردن وضعیت
mongosh

# راه‌اندازی مجدد
net stop MongoDB
net start MongoDB
```

### خطای CORS
در `.env`:
```
CORS_ORIGIN=http://localhost:5173
```

## 📝 گزارش تست

پس از تست، یک گزارش با این فرمت بسازید:

```markdown
# گزارش تست Backend - تاریخ

## خلاصه
- ✅ موفق: XX تست
- ❌ ناموفق: YY تست
- ⚠️  نیاز به بررسی: ZZ تست

## جزئیات

### Authentication
- ✅ Send OTP
- ✅ Verify OTP
- ✅ Rate limiting
...

### مشکلات یافت شده
1. مشکل XYZ در endpoint ABC
   - شدت: متوسط
   - راه حل: ...

## توصیه‌ها
- بهینه‌سازی query در endpoint X
- افزودن index برای field Y
```

---

**همه تست‌ها باید قبل از production اجرا شوند! ✅**
