import mongoose, { Schema, Document } from 'mongoose';

export interface IAnnouncement extends Document {
  buildingId: mongoose.Types.ObjectId;
  authorId: mongoose.Types.ObjectId;
  title: string;
  body: string;
  priority: 'normal' | 'urgent';
  targetAudience: 'all' | 'managers' | 'residents';
  isActive: boolean;
  readBy: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const announcementSchema = new Schema<IAnnouncement>({
  buildingId: {
    type: Schema.Types.ObjectId,
    ref: 'Building',
    required: true
  },
  authorId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'عنوان الزامی است'],
    trim: true
  },
  body: {
    type: String,
    required: [true, 'متن الزامی است'],
    trim: true
  },
  priority: {
    type: String,
    enum: ['normal', 'urgent'],
    default: 'normal'
  },
  targetAudience: {
    type: String,
    enum: ['all', 'managers', 'residents'],
    default: 'all'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  readBy: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

// Index for faster queries
announcementSchema.index({ buildingId: 1, isActive: 1, createdAt: -1 });

export const Announcement = mongoose.model<IAnnouncement>('Announcement', announcementSchema);
