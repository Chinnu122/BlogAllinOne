const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { sendToTelegram } = require('../utils/telegramSender');
const nodeCron = require('node-cron');

// immediate send
router.post('/send', auth, async (req,res)=>{
  const { text } = req.body;
  await sendToTelegram(text);
  res.json({ ok: true });
});

// schedule a post at a cron expression
router.post('/schedule', auth, async (req,res)=>{
  const { text, cronExpr } = req.body; // cronExpr e.g. '0 9 * * *' (every day 9:00)
  nodeCron.schedule(cronExpr, ()=> sendToTelegram(text));
  res.json({ ok: true, scheduled: cronExpr });
});

module.exports = router;
