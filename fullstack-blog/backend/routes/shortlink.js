const express = require('express');
const router = express.Router();
const ShortLink = require('../models/ShortLink');
const shortid = require('shortid');
const auth = require('../middlewares/auth');

// create shortlink
router.post('/create', auth, async (req,res)=>{
  const { target } = req.body;
  const code = shortid.generate();
  const doc = new ShortLink({ code, target, createdBy: req.user._id });
  await doc.save();
  res.json({ code, url: `${process.env.FRONTEND_URL}/r/${code}` });
});

// redirect handler (public route)
router.get('/:code', async (req,res)=>{
  const doc = await ShortLink.findOne({ code: req.params.code });
  if(!doc) return res.status(404).send('Not found');
  doc.clicks += 1;
  await doc.save();
  // Optionally: implement interstitial page for ads/monetization before redirect
  res.redirect(doc.target);
});

module.exports = router;
