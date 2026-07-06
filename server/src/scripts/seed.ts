import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Building } from '../models/Building.js';
import { User } from '../models/User.js';
import { Unit } from '../models/Unit.js';
import { Charge } from '../models/Charge.js';
import { Maintenance } from '../models/Maintenance.js';
import { Announcement } from '../models/Announcement.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/kandoo');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Building.deleteMany({}),
      User.deleteMany({}),
      Unit.deleteMany({}),
      Charge.deleteMany({}),
      Maintenance.deleteMany({}),
      Announcement.deleteMany({})
    ]);
    console.log('🗑️  Cleared existing data');

    // Create Building
    const building = await Building.create({
      name: 'ساختمان الهیه',
      address: 'تهران، الهیه، خیابان شهید قندی، پلاک ۱۵',
      totalUnits: 8,
      totalFloors: 5,
      managerId: new mongoose.Types.ObjectId() // Will be updated
    });
    console.log('✅ Building created');

    // Create Manager
    const manager = await User.create({
      name: 'علی رضایی',
      phone: '09121234567',
      password: '123456',
      role: 'manager',
      buildingId: building._id
    });

    // Update building manager
    building.managerId = manager._id;
    await building.save();
    console.log('✅ Manager created');

    // Create Units
    const units = await Unit.create([
      { buildingId: building._id, number: '۱۰۱', floor: 1, area: 95, monthlyCharge: 4500000, status: 'occupied' },
      { buildingId: building._id, number: '۱۰۲', floor: 1, area: 85, monthlyCharge: 4200000, status: 'occupied' },
      { buildingId: building._id, number: '۲۰۱', floor: 2, area: 95, monthlyCharge: 4200000, status: 'occupied' },
      { buildingId: building._id, number: '۲۰۲', floor: 2, area: 95, monthlyCharge: 4200000, status: 'vacant' },
      { buildingId: building._id, number: '۳۰۱', floor: 3, area: 95, monthlyCharge: 4500000, status: 'occupied' },
      { buildingId: building._id, number: '۳۰۴', floor: 3, area: 110, monthlyCharge: 4500000, status: 'occupied' },
      { buildingId: building._id, number: '۴۰۱', floor: 4, area: 95, monthlyCharge: 4200000, status: 'occupied' },
      { buildingId: building._id, number: '۵۰۲', floor: 5, area: 90, monthlyCharge: 3800000, status: 'occupied' }
    ]);
    console.log(`✅ ${units.length} units created`);

    // Create Residents
    const residents = await User.create([
      { name: 'سارا محمدی', phone: '09351234567', password: '123456', role: 'resident', buildingId: building._id, unitId: units[5]._id },
      { name: 'مهدی کریمی', phone: '09161234567', password: '123456', role: 'resident', buildingId: building._id, unitId: units[7]._id },
      { name: 'نرگس حسینی', phone: '09131234567', password: '123456', role: 'resident', buildingId: building._id, unitId: units[1]._id },
      { name: 'رضا احمدی', phone: '09151234567', password: '123456', role: 'resident', buildingId: building._id, unitId: units[4]._id }
    ]);

    // Update units with residents
    units[5].residentId = residents[0]._id;
    units[7].residentId = residents[1]._id;
    units[1].residentId = residents[2]._id;
    units[4].residentId = residents[3]._id;
    await Promise.all(units.map(u => u.save()));
    console.log(`✅ ${residents.length} residents created`);

    // Create Charges
    const charges = await Charge.create([
      { buildingId: building._id, unitId: units[5]._id, month: 'تیر ۱۴۰۴', amount: 4500000, dueDate: new Date('2025-07-15'), paidDate: new Date('2025-07-10'), status: 'paid', description: 'شارژ ماهانه' },
      { buildingId: building._id, unitId: units[5]._id, month: 'خرداد ۱۴۰۴', amount: 4500000, dueDate: new Date('2025-06-15'), paidDate: new Date('2025-06-14'), status: 'paid', description: 'شارژ ماهانه' },
      { buildingId: building._id, unitId: units[5]._id, month: 'اردیبهشت ۱۴۰۴', amount: 4500000, dueDate: new Date('2025-05-15'), status: 'pending', description: 'شارژ ماهانه' },
      { buildingId: building._id, unitId: units[5]._id, month: 'فروردین ۱۴۰۴', amount: 5200000, dueDate: new Date('2025-04-15'), status: 'overdue', description: 'شارژ ماهانه + نوروز' },
      { buildingId: building._id, unitId: units[7]._id, month: 'تیر ۱۴۰۴', amount: 3800000, dueDate: new Date('2025-07-15'), paidDate: new Date('2025-07-12'), status: 'paid', description: 'شارژ ماهانه' },
      { buildingId: building._id, unitId: units[7]._id, month: 'خرداد ۱۴۰۴', amount: 3800000, dueDate: new Date('2025-06-15'), status: 'overdue', description: 'شارژ ماهانه' }
    ]);
    console.log(`✅ ${charges.length} charges created`);

    // Create Maintenance Requests
    const maintenanceRequests = await Maintenance.create([
      { buildingId: building._id, unitId: units[5]._id, submittedBy: residents[0]._id, title: 'خرابی آسانسور', description: 'آسانسور شماره یک از دیروز کار نمی‌کند و ساکنان طبقات بالا مشکل دارند.', category: 'مشترک', status: 'in_progress', priority: 'high' },
      { buildingId: building._id, unitId: units[7]._id, submittedBy: residents[1]._id, title: 'نشتی لوله‌کشی', description: 'لوله آب سرد آشپزخانه نشتی دارد.', category: 'لوله‌کشی', status: 'new', priority: 'medium' },
      { buildingId: building._id, unitId: units[4]._id, submittedBy: residents[3]._id, title: 'خرابی چراغ راهرو', description: 'چراغ راهرو طبقه سوم خاموش شده است.', category: 'برق', status: 'resolved', priority: 'low', resolvedAt: new Date(), resolvedNote: 'چراغ تعویض شد' }
    ]);
    console.log(`✅ ${maintenanceRequests.length} maintenance requests created`);

    // Create Announcements
    const announcements = await Announcement.create([
      { buildingId: building._id, authorId: manager._id, title: 'قطعی آب گرم', body: 'به اطلاع ساکنین می‌رساند که به دلیل تعمیر دیگ بخار، روز پنج‌شنبه ۱۴ تیر از ساعت ۹ صبح تا ۳ بعد از ظهر آب گرم قطع خواهد بود. از صبر و شکیبایی شما متشکریم.', priority: 'urgent', targetAudience: 'all' },
      { buildingId: building._id, authorId: manager._id, title: 'جلسه هیئت مدیره', body: 'جلسه هیئت مدیره روز جمعه ۱۵ تیر ساعت ۶ بعد از ظهر در سالن اجتماعات طبقه همکف برگزار خواهد شد. حضور نمایندگان واحدها ضروری است.', priority: 'normal', targetAudience: 'all' },
      { buildingId: building._id, authorId: manager._id, title: 'نظافت پشت‌بام', body: 'نظافت و ضدعفونی پشت‌بام و محوطه روز سه‌شنبه انجام خواهد شد. لطفاً از گذاشتن وسایل در پشت‌بام تا اتمام عملیات خودداری فرمایید.', priority: 'normal', targetAudience: 'all' }
    ]);
    console.log(`✅ ${announcements.length} announcements created`);

    console.log('\n🎉 Seed completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`  - Building: ${building.name}`);
    console.log(`  - Manager: ${manager.name} (${manager.phone})`);
    console.log(`  - Residents: ${residents.length}`);
    console.log(`  - Units: ${units.length}`);
    console.log(`  - Charges: ${charges.length}`);
    console.log(`  - Maintenance: ${maintenanceRequests.length}`);
    console.log(`  - Announcements: ${announcements.length}`);
    console.log('\n🔑 Login Credentials:');
    console.log(`  Manager: ${manager.phone} / 123456`);
    console.log(`  Resident: ${residents[0].phone} / 123456`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seedDatabase();
