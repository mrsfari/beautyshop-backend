const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const products = [
  // آرایش لب
  { name:"رژ لب مات شماره ۱", slug:"lip-matte-1", category:"آرایش لب", price:180000, description:"رژ لب مات با ماندگاری بالا", images:{main:"https://picsum.photos/seed/lip1/400/300"}, stock:50 },
  { name:"رژ لب براق شماره ۲", slug:"lip-gloss-2", category:"آرایش لب", price:150000, description:"رژ لب براق با رطوبت رسانی", images:{main:"https://picsum.photos/seed/lip2/400/300"}, stock:40 },
  { name:"مداد لب صورتی", slug:"lip-pencil-3", category:"آرایش لب", price:90000, description:"مداد لب نرم و خوش‌رنگ", images:{main:"https://picsum.photos/seed/lip3/400/300"}, stock:70 },

  // آرایش چشم
  { name:"ریمل حجم‌دهنده", slug:"mascara-1", category:"آرایش چشم", price:200000, description:"ریمل مشکی ضدآب", images:{main:"https://picsum.photos/seed/eye1/400/300"}, stock:60 },
  { name:"مداد چشم مشکی", slug:"eyeliner-2", category:"آرایش چشم", price:85000, description:"مداد چشم ضدحساسیت", images:{main:"https://picsum.photos/seed/eye2/400/300"}, stock:90 },
  { name:"سایه چشم ۶ رنگ", slug:"eyeshadow-3", category:"آرایش چشم", price:250000, description:"پالت سایه چشم با رنگ‌های متنوع", images:{main:"https://picsum.photos/seed/eye3/400/300"}, stock:30 },

  // مراقبت پوست
  { name:"کرم مرطوب‌کننده", slug:"cream-1", category:"مراقبت پوست", price:220000, description:"مناسب پوست خشک و حساس", images:{main:"https://picsum.photos/seed/skin1/400/300"}, stock:40 },
  { name:"ضدآفتاب SPF50", slug:"sunscreen-2", category:"مراقبت پوست", price:300000, description:"محافظت در برابر اشعه UV", images:{main:"https://picsum.photos/seed/skin2/400/300"}, stock:55 },
  { name:"ژل شستشو صورت", slug:"facewash-3", category:"مراقبت پوست", price:180000, description:"پاک‌کننده عمیق پوست", images:{main:"https://picsum.photos/seed/skin3/400/300"}, stock:75 },

  // عطر
  { name:"عطر زنانه رز", slug:"perfume-women-1", category:"عطر", price:650000, description:"رایحه گلی و شیرین", images:{main:"https://picsum.photos/seed/perf1/400/300"}, stock:20 },
  { name:"عطر مردانه کلاسیک", slug:"perfume-men-2", category:"عطر", price:700000, description:"رایحه گرم و تند", images:{main:"https://picsum.photos/seed/perf2/400/300"}, stock:25 },
  { name:"بادی اسپلش وانیل", slug:"body-splash-3", category:"عطر", price:280000, description:"مناسب استفاده روزانه", images:{main:"https://picsum.photos/seed/perf3/400/300"}, stock:45 },

  // پکیج
  { name:"پکیج آرایشی کامل", slug:"package-1", category:"پکیج", price:1200000, description:"ست کامل آرایش لب و چشم", images:{main:"https://picsum.photos/seed/pack1/400/300"}, stock:15 },
  { name:"پکیج مراقبت پوست", slug:"package-2", category:"پکیج", price:950000, description:"ست کرم و ضدآفتاب", images:{main:"https://picsum.photos/seed/pack2/400/300"}, stock:18 },
  { name:"پکیج لاک ناخن", slug:"package-3", category:"پکیج", price:400000, description:"۶ رنگ لاک متنوع", images:{main:"https://picsum.photos/seed/pack3/400/300"}, stock:30 },

  // اکسسوری
  { name:"آینه جیبی", slug:"accessory-1", category:"اکسسوری", price:70000, description:"آینه کوچک و سبک", images:{main:"https://picsum.photos/seed/acc1/400/300"}, stock:100 },
  { name:"براش آرایشی", slug:"accessory-2", category:"اکسسوری", price:120000, description:"براش حرفه‌ای", images:{main:"https://picsum.photos/seed/acc2/400/300"}, stock:60 },
  { name:"ست ناخن‌گیر", slug:"accessory-3", category:"اکسسوری", price:95000, description:"شامل ۳ سایز ناخن‌گیر", images:{main:"https://picsum.photos/seed/acc3/400/300"}, stock:50 },

  // پیرسینگ
  { name:"پیرسینگ بینی", slug:"piercing-1", category:"پیرسینگ", price:50000, description:"استیل ضدزنگ", images:{main:"https://picsum.photos/seed/pierce1/400/300"}, stock:80 },
  { name:"پیرسینگ گوش", slug:"piercing-2", category:"پیرسینگ", price:65000, description:"طرح نگین‌دار", images:{main:"https://picsum.photos/seed/pierce2/400/300"}, stock:90 },
  { name:"پیرسینگ لب", slug:"piercing-3", category:"پیرسینگ", price:75000, description:"طلایی ضدحساسیت", images:{main:"https://picsum.photos/seed/pierce3/400/300"}, stock:70 },

  // ناخن
  { name:"لاک ناخن قرمز", slug:"nail-1", category:"ناخن", price:55000, description:"رنگ براق و ماندگار", images:{main:"https://picsum.photos/seed/nail1/400/300"}, stock:100 },
  { name:"لاک ناخن مشکی", slug:"nail-2", category:"ناخن", price:60000, description:"رنگ خاص و مات", images:{main:"https://picsum.photos/seed/nail2/400/300"}, stock:90 },
  { name:"چسب ناخن مصنوعی", slug:"nail-3", category:"ناخن", price:40000, description:"مناسب کاشت ناخن", images:{main:"https://picsum.photos/seed/nail3/400/300"}, stock:120 }
];

(async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("✅ محصولات نمونه وارد شدند");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
