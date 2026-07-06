import mongoose, { Schema, Document } from 'mongoose';

export interface IMaintenance extends Document {
  buildingId: mongoose.Types.ObjectId;
  unitId: mongoose.Types.ObjectId;
  submittedBy: mongoose.Types.ObjectId;
  title: string;
  description: string;
  category: string;
  status: 'new' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  photos: string[];
  assignedTo?: mongoose.Types.ObjectId;
  resolvedAt?: Date;
  resolvedNote?: string;
  createdAt: Date;
  updatedAt: Date;
}

const maintenanceSchema = new Schema<IMaintenance>({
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
  submittedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'عنوان الزامی است'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'توضیحات الزامی است'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'دسته‌بندی الزامی است'],
    enum: ['برق', 'لوله‌کشی', 'مکانیکی', 'مشترک', 'عمومی', 'سایر']
  },
  status: {
    type: String,
    enum: ['new', 'in_progress', 'resolved'],
    default: 'new'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  photos: [String],
  assignedTo: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  resolvedAt: Date,
  resolvedNote: String
}, {
  timestamps: true
});

// Index for faster queries
maintenanceSchema.index({ buildingId: 1, status: 1 });
maintenanceSchema.index({ unitId: 1, status: 1 });

export const Maintenance = mongoose.model<IMaintenance>('Maintenance', maintenanceSchema);
