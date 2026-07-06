import mongoose, { Schema, Document } from 'mongoose';

export interface IBuilding extends Document {
  name: string;
  address: string;
  totalUnits: number;
  totalFloors: number;
  managerId: mongoose.Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const buildingSchema = new Schema<IBuilding>({
  name: {
    type: String,
    required: [true, 'نام ساختمان الزامی است'],
    trim: true
  },
  address: {
    type: String,
    required: [true, 'آدرس الزامی است'],
    trim: true
  },
  totalUnits: {
    type: Number,
    required: true,
    min: 1
  },
  totalFloors: {
    type: Number,
    required: true,
    min: 1
  },
  managerId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export const Building = mongoose.model<IBuilding>('Building', buildingSchema);
