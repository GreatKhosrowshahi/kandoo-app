import mongoose, { Schema, Document } from 'mongoose';

export interface IUnit extends Document {
  buildingId: mongoose.Types.ObjectId;
  number: string;
  floor: number;
  residentId?: mongoose.Types.ObjectId;
  area: number;
  monthlyCharge: number;
  status: 'occupied' | 'vacant';
  createdAt: Date;
  updatedAt: Date;
}

const unitSchema = new Schema<IUnit>({
  buildingId: {
    type: Schema.Types.ObjectId,
    ref: 'Building',
    required: true
  },
  number: {
    type: String,
    required: [true, 'شماره واحد الزامی است'],
    trim: true
  },
  floor: {
    type: Number,
    required: [true, 'طبقه الزامی است'],
    min: 0
  },
  residentId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  area: {
    type: Number,
    required: [true, 'متراژ الزامی است'],
    min: 1
  },
  monthlyCharge: {
    type: Number,
    required: [true, 'شارژ ماهانه الزامی است'],
    min: 0
  },
  status: {
    type: String,
    enum: ['occupied', 'vacant'],
    default: 'vacant'
  }
}, {
  timestamps: true
});

// Compound index for unique unit per building
unitSchema.index({ buildingId: 1, number: 1 }, { unique: true });

export const Unit = mongoose.model<IUnit>('Unit', unitSchema);
