const mongoose = require('mongoose');

const ShortLinkSchema = new mongoose.Schema({
  code: { type: String, unique: true, index: true },
  target: String,
  clicks: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ShortLink', ShortLinkSchema);
