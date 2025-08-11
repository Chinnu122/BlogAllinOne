const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: String,
  slug: { type: String, unique: true, index: true },
  content: String,
  excerpt: String,
  category: { type: String, index: true },
  tags: [String],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isPublished: { type: Boolean, default: false },
  publishedAt: Date,
  coverImage: String,
  externalShortlinkId: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Post', PostSchema);
