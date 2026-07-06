import type {
  User, Charge, MaintenanceRequest, Announcement, Unit, Facility, Reservation
} from './types'

export const mockUsers: User[] = [
  { id: '1', name: 'علی رضایی', phone: '09121234567', role: 'manager', unit: '101' },
  { id: '2', name: 'سارا محمدی', phone: '09351234567', role: 'resident', unit: '304' },
  { id: '3', name: 'مهدی کریمی', phone: '09161234567', role: 'resident', unit: '502' },
]

export const mockCharges: Charge[] = [
  { id: 'c1', month: 'تیر ۱۴۰۴', amount: 4500000, dueDate: '1404/04/15', paidDate: '1404/04/10', status: 'paid', description: 'شارژ ماهانه', unitId: 'u304', unitLabel: 'واحد ۳۰۴' },
  { id: 'c2', month: 'خرداد ۱۴۰۴', amount: 4500000, dueDate: '1404/03/15', paidDate: '1404/03/14', status: 'paid', description: 'شارژ ماهانه', unitId: 'u304', unitLabel: 'واحد ۳۰۴' },
  { id: 'c3', month: 'اردیبهشت ۱۴۰۴', amount: 4500000, dueDate: '1404/02/15', status: 'pending', description: 'شارژ ماهانه', unitId: 'u304', unitLabel: 'واحد ۳۰۴' },
  { id: 'c4', month: 'فروردین ۱۴۰۴', amount: 5200000, dueDate: '1404/01/15', status: 'overdue', description: 'شارژ ماهانه + نوروز', unitId: 'u304', unitLabel: 'واحد ۳۰۴' },
  { id: 'c5', month: 'تیر ۱۴۰۴', amount: 3800000, dueDate: '1404/04/15', paidDate: '1404/04/12', status: 'paid', description: 'شارژ ماهانه', unitId: 'u502', unitLabel: 'واحد ۵۰۲' },
  { id: 'c6', month: 'خرداد ۱۴۰۴', amount: 3800000, dueDate: '1404/03/15', status: 'overdue', description: 'شارژ ماهانه', unitId: 'u502', unitLabel: 'واحد ۵۰۲' },
  { id: 'c7', month: 'تیر ۱۴۰۴', amount: 4200000, dueDate: '1404/04/15', status: 'pending', description: 'شارژ ماهانه', unitId: 'u201', unitLabel: 'واحد ۲۰۱' },
  { id: 'c8', month: 'تیر ۱۴۰۴', amount: 4200000, dueDate: '1404/04/15', paidDate: '1404/04/08', status: 'paid', description: 'شارژ ماهانه', unitId: 'u401', unitLabel: 'واحد ۴۰۱' },
]

export const mockMaintenance: MaintenanceRequest[] = [
  { id: 'm1', title: 'خرابی آسانسور', description: 'آسانسور شماره یک از دیروز کار نمی‌کند و ساکنان طبقات بالا مشکل دارند.', category: 'مشترک', status: 'in_progress', submittedBy: 'سارا محمدی', unit: '۳۰۴', createdAt: '۱۴۰۴/۰۴/۰۸', updatedAt: '۱۴۰۴/۰۴/۰۹', hasPhoto: false },
  { id: 'm2', title: 'نشتی لوله‌کشی', description: 'لوله آب سرد آشپزخانه نشتی دارد.', category: 'لوله‌کشی', status: 'new', submittedBy: 'مهدی کریمی', unit: '۵۰۲', createdAt: '۱۴۰۴/۰۴/۱۰', updatedAt: '۱۴۰۴/۰۴/۱۰', hasPhoto: true },
  { id: 'm3', title: 'خرابی چراغ راهرو', description: 'چراغ راهرو طبقه سوم خاموش شده است.', category: 'برق', status: 'resolved', submittedBy: 'رضا احمدی', unit: '۳۰۱', createdAt: '۱۴۰۴/۰۳/۲۸', updatedAt: '۱۴۰۴/۰۴/۰۱', hasPhoto: false },
  { id: 'm4', title: 'مشکل هواساز پارکینگ', description: 'سیستم تهویه پارکینگ خوب کار نمی‌کند.', category: 'مکانیکی', status: 'new', submittedBy: 'فاطمه نجفی', unit: '۲۰۵', createdAt: '۱۴۰۴/۰۴/۱۱', updatedAt: '۱۴۰۴/۰۴/۱۱', hasPhoto: false },
  { id: 'm5', title: 'درب ورودی آسیب دیده', description: 'لولای درب ورودی ساختمان شل شده و درست بسته نمی‌شود.', category: 'عمومی', status: 'in_progress', submittedBy: 'علی رضایی', unit: '۱۰۱', createdAt: '۱۴۰۴/۰۴/۰۵', updatedAt: '۱۴۰۴/۰۴/۰۷', hasPhoto: true },
]

export const mockAnnouncements: Announcement[] = [
  { id: 'a1', title: 'قطعی آب گرم', body: 'به اطلاع ساکنین می‌رساند که به دلیل تعمیر دیگ بخار، روز پنج‌شنبه ۱۴ تیر از ساعت ۹ صبح تا ۳ بعد از ظهر آب گرم قطع خواهد بود. از صبر و شکیبایی شما متشکریم.', author: 'مدیریت ساختمان', createdAt: '۱۴۰۴/۰۴/۱۱', priority: 'urgent', isRead: false },
  { id: 'a2', title: 'جلسه هیئت مدیره', body: 'جلسه هیئت مدیره روز جمعه ۱۵ تیر ساعت ۶ بعد از ظهر در سالن اجتماعات طبقه همکف برگزار خواهد شد. حضور نمایندگان واحدها ضروری است.', author: 'مدیریت ساختمان', createdAt: '۱۴۰۴/۰۴/۱۰', priority: 'normal', isRead: false },
  { id: 'a3', title: 'نظافت پشت‌بام', body: 'نظافت و ضدعفونی پشت‌بام و محوطه روز سه‌شنبه انجام خواهد شد. لطفاً از گذاشتن وسایل در پشت‌بام تا اتمام عملیات خودداری فرمایید.', author: 'مدیریت ساختمان', createdAt: '۱۴۰۴/۰۴/۰۸', priority: 'normal', isRead: true },
  { id: 'a4', title: 'تمدید بیمه ساختمان', body: 'بیمه آتش‌سوزی ساختمان تا پایان مردادماه تمدید شد. هزینه هر واحد ۳۵۰,۰۰۰ تومان در قبض بعدی لحاظ خواهد شد.', author: 'مدیریت ساختمان', createdAt: '۱۴۰۴/۰۴/۰۵', priority: 'normal', isRead: true },
  { id: 'a5', title: 'خوش‌آمد به ساکن جدید', body: 'ضمن خیرمقدم به خانواده محترم آقای صادقی در واحد ۲۰۲، امیدواریم اقامت ایشان در مجتمع ما خوشایند باشد.', author: 'مدیریت ساختمان', createdAt: '۱۴۰۴/۰۴/۰۲', priority: 'normal', isRead: true },
]

export const mockUnits: Unit[] = [
  { id: 'u101', number: '۱۰۱', floor: 1, resident: 'علی رضایی', phone: '09121234567', area: 95, monthlyCharge: 4500000, status: 'occupied' },
  { id: 'u102', number: '۱۰۲', floor: 1, resident: 'نرگس حسینی', phone: '09131234567', area: 85, monthlyCharge: 4200000, status: 'occupied' },
  { id: 'u201', number: '۲۰۱', floor: 2, resident: 'حمید صادقی', phone: '09141234567', area: 95, monthlyCharge: 4200000, status: 'occupied' },
  { id: 'u202', number: '۲۰۲', floor: 2, area: 95, monthlyCharge: 4200000, status: 'vacant' },
  { id: 'u301', number: '۳۰۱', floor: 3, resident: 'رضا احمدی', phone: '09151234567', area: 95, monthlyCharge: 4500000, status: 'occupied' },
  { id: 'u304', number: '۳۰۴', floor: 3, resident: 'سارا محمدی', phone: '09351234567', area: 110, monthlyCharge: 4500000, status: 'occupied' },
  { id: 'u401', number: '۴۰۱', floor: 4, resident: 'زهرا قاسمی', phone: '09161234567', area: 95, monthlyCharge: 4200000, status: 'occupied' },
  { id: 'u502', number: '۵۰۲', floor: 5, resident: 'مهدی کریمی', phone: '09171234567', area: 90, monthlyCharge: 3800000, status: 'occupied' },
]

export const mockFacilities: Facility[] = [
  { id: 'f1', name: 'سالن اجتماعات', icon: 'Users', available: true },
  { id: 'f2', name: 'پارکینگ مهمان', icon: 'Car', available: false, nextAvailable: '۱۴۰۴/۰۴/۱۵' },
  { id: 'f3', name: 'سالن ورزشی', icon: 'Dumbbell', available: true },
  { id: 'f4', name: 'روف‌گاردن', icon: 'Leaf', available: true },
]

export const mockReservations: Reservation[] = [
  { id: 'r1', facilityId: 'f1', facilityName: 'سالن اجتماعات', date: '۱۴۰۴/۰۴/۱۸', timeSlot: '۱۸:۰۰ - ۲۱:۰۰', status: 'confirmed' },
  { id: 'r2', facilityId: 'f3', facilityName: 'سالن ورزشی', date: '۱۴۰۴/۰۴/۱۳', timeSlot: '۰۷:۰۰ - ۰۸:۰۰', status: 'confirmed' },
]

export const mockFinancialData = {
  monthlyIncome: 42500000,
  monthlyExpenses: 18300000,
  balance: 87600000,
  collectionRate: 82,
  monthlyData: [
    { month: 'فروردین', income: 38000000, expense: 15000000 },
    { month: 'اردیبهشت', income: 40000000, expense: 17500000 },
    { month: 'خرداد', income: 39500000, expense: 16000000 },
    { month: 'تیر', income: 42500000, expense: 18300000 },
  ],
  expenseBreakdown: [
    { name: 'تنظیف', value: 6000000, color: 'var(--chart-1)' },
    { name: 'تعمیرات', value: 5500000, color: 'var(--chart-2)' },
    { name: 'گاز', value: 3200000, color: 'var(--chart-3)' },
    { name: 'برق', value: 2100000, color: 'var(--chart-4)' },
    { name: 'سایر', value: 1500000, color: 'var(--chart-5)' },
  ]
}
