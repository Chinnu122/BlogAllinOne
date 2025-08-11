const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const auth = require('../middlewares/auth');
const slugify = require('slugify');

router.get('/', async (req,res)=>{
  const { category, q, page = 1, limit = 10 } = req.query;
  const filter = { isPublished: true };
  if(category) filter.category = category;
  if(q) filter.$text = { $search: q };
  const posts = await Post.find(filter).sort({ publishedAt: -1 }).skip((page-1)*limit).limit(parseInt(limit));
  res.json(posts);
});

router.get('/:slug', async (req,res)=>{
  const post = await Post.findOne({ slug: req.params.slug });
  if(!post) return res.status(404).json({ message: 'Not found' });
  res.json(post);
});

router.post('/', auth, async (req,res)=>{
  const { title, content, excerpt, category, tags, isPublished, coverImage } = req.body;
  const slug = slugify(title, { lower: true, strict: true });
  const post = new Post({ title, content, excerpt, category, tags, isPublished, coverImage, slug, author: req.user._id });
  if(isPublished) post.publishedAt = new Date();
  await post.save();
  res.json(post);
});

module.exports = router;
