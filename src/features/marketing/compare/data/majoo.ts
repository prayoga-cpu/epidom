import type { Locale } from "@/components/lang/i18n-provider";
import type { CompetitorComparisonData } from "../types";

// Facts re-read 2026-12-30 on majoo.id only: 14-day free trial ("Coba Gratis
// 14 Hari", home page); majoo.id/harga now publishes Starter Rp 249.000, Advance
// Rp 499.000 and Prime Rp 999.000 per outlet per month, Prime+ on request, and
// "Diskon hingga 50%". Before that (2026-08) no price was published. Do not add
// claims beyond what's confirmed there.
// Epidom column corrected 2026-10-14: only the storefront page is free; online
// ordering is a POS-plan feature (14-day trial). No setup-time claims.
export const majooComparison: Partial<Record<Locale, CompetitorComparisonData>> = {
  id: {
    slug: "majoo",
    eyebrow: "Epidom vs. Majoo",
    titleParts: ["Majoo: coba 14 hari.", "Epidom: gratis, nggak ada batas waktu."],
    lede: "Majoo nawarin fitur lengkap buat berbagai jenis usaha, dengan uji coba gratis 14 hari. Bedanya sama Epidom: setelah 14 hari, paket Majoo mulai dari Rp 249.000 per outlet per bulan. Di Epidom, halaman menu tetap gratis tanpa batas waktu, dan kasir mulai dari Rp 229.000 per bulan.",
    colCompetitor: "Majoo",
    rows: [
      {
        feature: "Akses gratis",
        epidom: "Selamanya, tanpa batas waktu",
        competitor: "Uji coba 14 hari",
      },
      {
        feature: "Harga paket",
        epidom: "POS Rp 229.000/bulan, Operations Rp 459.000/bulan",
        competitor: "Starter Rp 249.000, Advance Rp 499.000, Prime Rp 999.000 per outlet/bulan",
      },
      {
        feature: "Toko online / storefront",
        epidom: "Halaman toko gratis selamanya; pesan online di paket POS",
        competitor: "Ada (Toko Online / Omnichannel), bagian dari paket",
      },
      {
        feature: "Setup awal",
        epidom: "Self-serve, tanpa perlu ngobrol sama sales",
        competitor: "Self-serve buat trial; paket bisa dipilih di situs mereka",
      },
    ],
    note: "Data Majoo diambil dari majoo.id dan majoo.id/harga pada 30 Desember 2026. Situs mereka juga menampilkan promo, jadi harga yang dibayar bisa lebih rendah — cek langsung di sana.",
    faqEyebrow: "Pertanyaan",
    faqTitle: "Epidom vs Majoo",
    faqs: [
      {
        q: "Kenapa Epidom bisa gratis kalau Majoo cuma trial 14 hari?",
        a: "Model bisnisnya beda: tier gratis Epidom (halaman toko + menu) memang dirancang gratis selamanya buat jadi titik masuk, baru upgrade kalau butuh fitur operasional. Majoo lebih fokus jual paket lengkap dari awal.",
      },
      {
        q: "Apa Majoo juga punya toko online?",
        a: "Ya, lewat fitur Omnichannel/Toko Online mereka — tapi itu bagian dari paket berbayar. Di Epidom, halaman toko gratis, dan pesan online ada di paket POS (Rp 229.000/bulan, uji coba 14 hari).",
      },
    ],
    ctaTitle: "Nggak perlu nunggu 14 hari.",
    ctaButton: "Mulai gratis →",
  },
  en: {
    slug: "majoo",
    eyebrow: "Epidom vs. Majoo",
    titleParts: ["Majoo: a 14-day trial.", "Epidom: free, no time limit."],
    lede: "Majoo offers a full feature set for various business types, with a 14-day free trial. The difference from Epidom: after 14 days, Majoo's plans start at Rp 249,000 per outlet per month. At Epidom the menu page stays free with no time limit, and the till starts at Rp 229,000 a month.",
    colCompetitor: "Majoo",
    rows: [
      { feature: "Free access", epidom: "Forever, no time limit", competitor: "14-day trial" },
      {
        feature: "Plan prices",
        epidom: "POS Rp 229,000/month, Operations Rp 459,000/month",
        competitor: "Starter Rp 249,000, Advance Rp 499,000, Prime Rp 999,000 per outlet/month",
      },
      {
        feature: "Online storefront",
        epidom: "Storefront page free forever; online ordering on the POS plan",
        competitor: "Available (Toko Online / Omnichannel), part of a paid plan",
      },
      {
        feature: "Initial setup",
        epidom: "Self-serve, no sales call needed",
        competitor: "Self-serve trial; plans can be chosen on their site",
      },
    ],
    note: "Majoo facts read on majoo.id and majoo.id/harga on December 30, 2026. Their site also shows discounts, so the price you pay may be lower — check there.",
    faqEyebrow: "Questions",
    faqTitle: "Epidom vs Majoo",
    faqs: [
      {
        q: "How can Epidom be free when Majoo only offers a 14-day trial?",
        a: "Different business models: Epidom's free tier (storefront page + menu) is deliberately free forever as an entry point, with upgrades for operational features later. Majoo's model leans toward selling the full package from the start.",
      },
      {
        q: "Does Majoo also have an online storefront?",
        a: "Yes, through their Omnichannel/Toko Online feature — but it's part of a paid plan. At Epidom the storefront page is free, and online ordering is on the POS plan (Rp 229,000/month, 14-day trial).",
      },
    ],
    ctaTitle: "No need to wait 14 days.",
    ctaButton: "Start free →",
  },
  th: {
    slug: "majoo",
    eyebrow: "Epidom เทียบกับ Majoo",
    titleParts: ["Majoo: ทดลองใช้ 14 วัน", "Epidom: ฟรี ไม่จำกัดเวลา"],
    lede: "Majoo มีชุดฟีเจอร์ครบถ้วนสำหรับธุรกิจหลายประเภท พร้อมทดลองใช้ฟรี 14 วัน ความต่างจาก Epidom คือ หลัง 14 วัน แพ็กเกจของ Majoo เริ่มต้นที่ Rp 249,000 ต่อสาขาต่อเดือน ส่วน Epidom หน้าเมนูใช้ฟรีไม่จำกัดเวลา และระบบแคชเชียร์เริ่มต้นที่ Rp 229,000 ต่อเดือน",
    colCompetitor: "Majoo",
    rows: [
      { feature: "การใช้งานฟรี", epidom: "ตลอดไป ไม่จำกัดเวลา", competitor: "ทดลองใช้ 14 วัน" },
      {
        feature: "ราคาแพ็กเกจ",
        epidom: "POS Rp 229,000/เดือน Operations Rp 459,000/เดือน",
        competitor: "Starter Rp 249,000 Advance Rp 499,000 Prime Rp 999,000 ต่อสาขา/เดือน",
      },
      {
        feature: "หน้าร้านออนไลน์",
        epidom: "หน้าร้านออนไลน์ฟรีตลอดไป การสั่งออนไลน์อยู่ในแพ็กเกจ POS",
        competitor: "มี (Toko Online / Omnichannel) เป็นส่วนหนึ่งของแพ็กเกจแบบชำระเงิน",
      },
      {
        feature: "การตั้งค่าเริ่มต้น",
        epidom: "ตั้งค่าเองได้ ไม่ต้องคุยกับฝ่ายขาย",
        competitor: "ทดลองใช้แบบตั้งค่าเองได้ และเลือกแพ็กเกจบนเว็บไซต์ได้",
      },
    ],
    note: "ข้อมูลของ Majoo มาจาก majoo.id และ majoo.id/harga เมื่อวันที่ 30 ธันวาคม 2026 เว็บไซต์ของเขามีส่วนลดด้วย ราคาที่จ่ายจริงจึงอาจต่ำกว่านี้ โปรดตรวจสอบที่นั่น",
    faqEyebrow: "คำถาม",
    faqTitle: "Epidom เทียบกับ Majoo",
    faqs: [
      {
        q: "ทำไม Epidom ฟรีได้ ในขณะที่ Majoo ให้ทดลองใช้แค่ 14 วัน",
        a: "โมเดลธุรกิจต่างกัน แพ็กเกจฟรีของ Epidom (หน้าร้านออนไลน์ + เมนู) ตั้งใจให้ฟรีตลอดไปเพื่อเป็นจุดเริ่มต้น แล้วค่อยอัปเกรดเมื่อต้องการฟีเจอร์ด้านการดำเนินงาน ส่วนโมเดลของ Majoo เน้นขายแพ็กเกจเต็มตั้งแต่แรก",
      },
      {
        q: "Majoo มีหน้าร้านออนไลน์ด้วยหรือไม่",
        a: "มี ผ่านฟีเจอร์ Omnichannel/Toko Online ของเขา แต่เป็นส่วนหนึ่งของแพ็กเกจแบบชำระเงิน ส่วนที่ Epidom หน้าร้านออนไลน์ฟรี และการสั่งออนไลน์อยู่ในแพ็กเกจ POS (Rp 229,000/เดือน ทดลองใช้ 14 วัน)",
      },
    ],
    ctaTitle: "ไม่ต้องรอ 14 วัน",
    ctaButton: "เริ่มต้นฟรี →",
  },
};
