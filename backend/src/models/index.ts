import { Schema, model } from 'mongoose';

const localized = { en: { type: String, required: true, trim: true, maxlength: 200 }, hi: { type: String, required: true, trim: true, maxlength: 200 } };

export const Admin = model('Admin', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true }));

export const Category = model('Category', new Schema({
  slug: { type: String, required: true, unique: true, match: /^[a-z0-9-]{2,40}$/ },
  title: localized,
  icon: { type: String, default: '📚' },
  published: { type: Boolean, default: false },
}, { timestamps: true }));

export const Content = model('Content', new Schema({
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
  kind: { type: String, enum: ['item', 'rhyme', 'story'], default: 'item' },
  title: localized,
  body: { en: { type: String, default: '', maxlength: 5000 }, hi: { type: String, default: '', maxlength: 5000 } },
  art: { type: String, default: '' },
  imageUrl: { type: String, default: '' },
  audioUrl: { type: String, default: '' },
  minAge: { type: Number, min: 0, max: 3, default: 0 },
  license: { type: String, default: '' },
  published: { type: Boolean, default: false },
}, { timestamps: true }));
