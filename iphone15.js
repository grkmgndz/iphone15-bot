const axios = require("axios");
const cheerio = require("cheerio");
const cron = require("node-cron");

const BOT_TOKEN = process.env.8218021274:AAGs96jcp5Lv-iNr46C0dFMFVi3YL8quyvM;
const CHAT_ID = process.env.5852441809;
const TARGET_PRICE = Number(process.env.47000);

const URL = "https://www.akakce.com/cep-telefonu/en-ucuz-iphone-15-fiyati,1745758198.html";

let notified = false;

async function sendTelegram(msg) {
  await axios.get(
    `https://api.telegram.org/bot${8218021274:AAGs96jcp5Lv-iNr46C0dFMFVi3YL8quyvM}/sendMessage`,
    { params: { chat_id: 5852441809, text: msg } }
  );
}

async function checkPrice() {
  try {
    const { data } = await axios.get(URL);
    const $ = cheerio.load(data);

    const priceText = $(".pt_v8").first().text().replace(/\D/g, "");
    const price = Number(priceText);

    console.log("Güncel fiyat:", price);

    if (price && price <= TARGET_PRICE && !notified) {
      await sendTelegram(`📉 iPhone 15 indirime girdi!\n💰 ${price} TL`);
      notified = true;
    }
  } catch (e) {
    console.log("Hata:", e.message);
  }
}

// 30 dakikada bir
cron.schedule("*/30 * * * *", checkPrice);

// başlangıç mesajı
sendTelegram("🤖 iPhone 15 fiyat takip botu Railway'de çalışıyor");
