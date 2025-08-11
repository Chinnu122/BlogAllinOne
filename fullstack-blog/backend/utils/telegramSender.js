const axios = require('axios');

async function sendToTelegram(text){
  if(!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) return;
  const url = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
  try{
    await axios.post(url, { chat_id: process.env.TELEGRAM_CHAT_ID, text, parse_mode: 'HTML' });
  }catch(err){ console.error('Telegram send failed', err.message); }
}

module.exports = { sendToTelegram };
