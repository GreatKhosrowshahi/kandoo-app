import mongoose, { Schema, Document } from 'mongoose';

export interface ICharge extends Document {
  buildingId: mongoose.Types.ObjectId;
  unitId: mongoose.Types.ObjectId;
  month: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'paid' | 'pending' | 'overdue';
  description: string;
  paymentMethod?: string;
  transactionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const chargeSchema = new Schema<ICharge>({
  buildingId: {
    type: Schema.Types.ObjectId,
    ref: 'Building',
    required: true
  },
  unitId: {
    type: Schema.Types.ObjectId,
    ref: 'Unit',
    required: true
  },
  month: {
    type: String,
    required: [true, 'ماه الزامی است'],
    trim: true
  },
  amount: {
    type: Number,
    required: [true, 'مبلغ الزامی است'],
    min: 0
  },
  dueDate: {
    type: Date,
    required: [true, 'تاریخ سررسید الزامی است']
  },
  paidDate: Date,
  status: {
    type: String,
    enum: ['paid', 'pending', 'overdue'],
    default: 'pending'
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  paymentMethod: {
    type: String,
    enum: ['online', 'cash', 'cheque', 'transfer']
  },
  transactionId: String
}, {
  timestamps: true
});

// Index for faster queries
chargeSchema.index({ buildingId: 1, unitId: 1, month: 1 });
chargeSchema.index({ status: 1 });

export const Charge = mongoose.model<ICharge>('Charge', chargeSchema);
