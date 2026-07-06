import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  phone: string;
  password: string;
  role: 'manager' | 'resident';
  buildingId: mongoose.Types.ObjectId;
  unitId?: mongoose.Types.ObjectId;
  avatar?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
  name: {
    type: String,
    required: [true, 'نام الزامی است'],
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'شماره تلفن الزامی است'],
    unique: true,
    trim: true,
    match: [/^09\d{9}$/, 'فرمت شماره تلفن نامعتبر است']
  },
  password: {
    type: String,
    required: [true, 'رمز عبور الزامی است'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['manager', 'resident'],
    default: 'resident'
  },
  buildingId: {
    type: Schema.Types.ObjectId,
    ref: 'Building',
    required: true
  },
  unitId: {
    type: Schema.Types.ObjectId,
    ref: 'Unit'
  },
  avatar: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model<IUser>('User', userSchema);
