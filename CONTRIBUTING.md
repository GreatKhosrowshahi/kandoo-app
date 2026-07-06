# 🤝 راهنمای مشارکت در کندو

از اینکه می‌خواهید در پروژه کندو مشارکت کنید متشکریم! این سند راهنمای کامل برای شروع مشارکت است.

## 📋 فهرست

1. [کد رفتار](#کد-رفتار)
2. [چگونه مشارکت کنیم](#چگونه-مشارکت-کنیم)
3. [راهنمای توسعه](#راهنمای-توسعه)
4. [استانداردهای کد](#استانداردهای-کد)
5. [فرآیند Pull Request](#فرآیند-pull-request)

---

## 📜 کد رفتار

### تعهدات ما

ما متعهد هستیم که محیطی باز، خوشایند و آزار ندهنده برای همه فراهم کنیم.

### رفتارهای قابل قبول

- ✅ زبان محترمانه و شامل همه
- ✅ احترام به دیدگاه‌های متفاوت
- ✅ پذیرش انتقادات سازنده
- ✅ تمرکز روی بهترین راه حل برای جامعه

### رفتارهای غیرقابل قبول

- ❌ زبان یا تصاویر جنسی
- ❌ حملات شخصی یا سیاسی
- ❌ آزار عمومی یا خصوصی
- ❌ انتشار اطلاعات خصوصی دیگران

---

## 🚀 چگونه مشارکت کنیم

### گزارش باگ

اگر باگی پیدا کردید:

1. چک کنید که قبلاً گزارش نشده باشد
2. Issue جدید ایجاد کنید با:
   - عنوان واضح و توصیفی
   - مراحل بازتولید باگ
   - رفتار مورد انتظار vs واقعی
   - اسکرین‌شات (در صورت امکان)
   - اطلاعات محیط (OS, Browser, نسخه)

**مثال Issue خوب:**
```markdown
## باگ: کرش اپ هنگام پرداخت

### مراحل بازتولید:
1. ورود به اپ
2. رفتن به صفحه شارژها
3. کلیک روی "پرداخت"
4. اپ کرش می‌کند

### رفتار مورد انتظار:
صفحه پرداخت باز شود

### محیط:
- OS: Android 12
- دستگاه: Samsung Galaxy S21
- نسخه اپ: 1.0.0
```

### پیشنهاد ویژگی جدید

برای پیشنهاد ویژگی:

1. Issue با برچسب `feature-request` ایجاد کنید
2. توضیح دهید:
   - مشکلی که حل می‌کند
   - راه حل پیشنهادی
   - جایگزین‌های بررسی شده
   - مثال‌های استفاده

---

## 💻 راهنمای توسعه

### Setup محیط توسعه

```bash
# 1. Fork پروژه روی GitHub

# 2. Clone کردن
git clone https://github.com/YOUR_USERNAME/kandoo-app.git
cd kandoo-app

# 3. اضافه کردن remote اصلی
git remote add upstream https://github.com/original/kandoo-app.git

# 4. نصب Frontend
npm install

# 5. نصب Backend
cd server
npm install
cd ..

# 6. Setup MongoDB
# راه‌اندازی MongoDB local

# 7. کپی فایل‌های .env
copy .env.example .env
cd server
copy .env.example .env
cd ..

# 8. Seed دیتابیس
cd server
npm run seed
cd ..

# 9. اجرای Backend و Frontend
# Terminal 1:
cd server && npm run dev

# Terminal 2:
npm run dev
```

### ساختار Branch

```
main                  # Production branch
├── develop          # Development branch
├── feature/         # ویژگی‌های جدید
│   └── feature/payment-gateway
├── bugfix/          # رفع باگ
│   └── bugfix/login-crash
├── hotfix/          # رفع فوری production
│   └── hotfix/security-patch
└── release/         # آماده‌سازی release
    └── release/v1.1.0
```

### نام‌گذاری Branch

```bash
# ویژگی جدید
feature/add-chat-system
feature/pdf-reports

# رفع باگ
bugfix/fix-payment-error
bugfix/resolve-crash-on-login

# بهبود
improvement/optimize-api-calls
improvement/update-ui-animations

# مستندات
docs/update-readme
docs/add-api-documentation
```

### نام‌گذاری Commit

از [Conventional Commits](https://www.conventionalcommits.org/) استفاده کنید:

```bash
# ویژگی
feat: add payment gateway integration
feat(ui): implement dark mode

# رفع باگ
fix: resolve crash on payment page
fix(api): handle null user response

# مستندات
docs: update installation guide
docs(api): add examples for endpoints

# بهبود عملکرد
perf: optimize image loading
perf(db): add index to charges collection

# Refactor
refactor: restructure auth components
refactor(server): simplify middleware logic

# تست
test: add unit tests for auth
test(e2e): add payment flow tests

# استایل
style: format code with prettier
style: update button colors

# Chore
chore: update dependencies
chore: configure eslint
```

**مثال Commit کامل:**
```bash
git commit -m "feat(payment): add ZarinPal integration

- Add ZarinPal payment provider
- Implement payment verification
- Add error handling
- Update payment UI

Closes #123"
```

---

## 📝 استانداردهای کد

### TypeScript/JavaScript

```typescript
// ✅ خوب
interface UserData {
  id: string;
  name: string;
  phone: string;
}

const fetchUser = async (id: string): Promise<UserData> => {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw error;
  }
};

// ❌ بد
const getUser = (id) => {
  return api.get('/users/' + id).then(r => r.data);
};
```

### Component Structure (React)

```tsx
// ✅ خوب - Component ساختاریافته
import { FC } from 'react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';

interface UserCardProps {
  userId: string;
  onEdit?: () => void;
}

export const UserCard: FC<UserCardProps> = ({ userId, onEdit }) => {
  const user = useAppStore(s => s.users.find(u => u.id === userId));

  if (!user) return null;

  return (
    <div className="rounded-lg border p-4">
      <h3 className="font-bold">{user.name}</h3>
      <p className="text-sm text-muted-foreground">{user.phone}</p>
      {onEdit && (
        <Button onClick={onEdit} variant="outline" size="sm">
          ویرایش
        </Button>
      )}
    </div>
  );
};
```

### Backend API

```typescript
// ✅ خوب - Controller ساختاریافته
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { User } from '../models/User';

export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const { role, search } = req.query;
    
    const query: any = { buildingId: req.user.buildingId };
    if (role) query.role = role;
    if (search) query.name = { $regex: search, $options: 'i' };

    const users = await User.find(query)
      .select('-password')
      .sort({ name: 1 });

    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

### CSS/Styling

```tsx
// ✅ خوب - استفاده از Tailwind classes
<div className="flex items-center gap-3 rounded-lg border bg-card p-4 shadow-sm">
  <Avatar className="h-10 w-10" />
  <div className="flex-1 space-y-1">
    <h3 className="text-sm font-semibold leading-none">{name}</h3>
    <p className="text-xs text-muted-foreground">{role}</p>
  </div>
</div>

// ❌ بد - Inline styles
<div style={{ display: 'flex', padding: '16px', border: '1px solid gray' }}>
  ...
</div>
```

---

## 🔄 فرآیند Pull Request

### قبل از ارسال PR

- [ ] کد روی local اجرا و تست شده
- [ ] تمام تست‌ها پاس می‌شوند
- [ ] بدون خطای TypeScript
- [ ] کد format شده (Prettier)
- [ ] Commit message ها واضح هستند
- [ ] Branch از `develop` به‌روز است

### مراحل ارسال PR

1. **Push کردن Branch:**
```bash
git push origin feature/my-feature
```

2. **ایجاد Pull Request در GitHub**

3. **پر کردن Template PR:**
```markdown
## توضیحات
مختصری از تغییرات

## نوع تغییر
- [ ] ویژگی جدید
- [ ] رفع باگ
- [ ] بهبود
- [ ] Breaking change
- [ ] مستندات

## چک‌لیست
- [ ] تست شده روی local
- [ ] مستندات به‌روز شده
- [ ] بدون خطای TypeScript
- [ ] Screenshots اضافه شده (اگر لازم است)

## Issues مرتبط
Closes #123
Related to #456

## Screenshots (اگر UI تغییر کرده)
```

4. **انتظار برای Review**

### Review Process

- یک یا دو نفر از تیم PR را review می‌کنند
- ممکن است تغییرات درخواست شود
- بعد از تایید، PR merge می‌شود

### بعد از Merge

```bash
# بروزرسانی local repo
git checkout develop
git pull upstream develop

# حذف branch
git branch -d feature/my-feature
git push origin --delete feature/my-feature
```

---

## 🧪 تست

### Frontend Tests (در حال توسعه)

```bash
npm run test
```

### Backend Tests

```bash
cd server
npm run test
```

### Manual Testing

هر تغییری باید این موارد تست شود:

- [ ] اجرا در Chrome
- [ ] اجرا در Firefox
- [ ] اجرا در Safari
- [ ] Responsive روی موبایل
- [ ] Dark mode
- [ ] Right-to-Left (RTL)

---

## 📚 منابع مفید

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [MongoDB Manual](https://www.mongodb.com/docs/manual/)

---

## ❓ سوالات

اگر سوالی دارید:

1. چک کنید [GitHub Discussions](https://github.com/GreatKhosrowshahi/kandoo-app/discussions)
2. Issue با برچسب `question` ایجاد کنید
3. ایمیل: info@ninelab.ir
4. تلگرام: [@ninelab_support](https://t.me/ninelab_support)

---

## 🙏 تشکر

از همه مشارکت‌کنندگان کندو تشکر می‌کنیم! 💚

شما می‌توانید لیست مشارکت‌کنندگان را در [CONTRIBUTORS.md](./CONTRIBUTORS.md) ببینید.

---

**خوش آمدید به تیم کندو! 🐝✨**
