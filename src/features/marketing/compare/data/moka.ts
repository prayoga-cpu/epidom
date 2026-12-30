import type { Locale } from "@/components/lang/i18n-provider";
import type { CompetitorComparisonData } from "../types";

// Facts re-read 2026-12-30 on mokapos.com/harga: Basic Rp 299.000, Pro
// Rp 499.000, Enterprise Rp 799.000 per outlet per month, 14-day free trial.
// The entry plan was called Premium in 2026-08. GoStore (free storefront
// product) as read then. Do not add claims beyond what's confirmed there.
// Epidom column corrected 2026-10-14: only the storefront page is free; online
// ordering is a POS-plan feature (14-day trial). No setup-time claims.
export const mokaComparison: Partial<Record<Locale, CompetitorComparisonData>> = {
  id: {
    slug: "moka",
    eyebrow: "Epidom vs. Moka POS",
    titleParts: ["Moka bagus buat kasir.", "Epidom gratis dari hari pertama."],
    lede: "Moka POS punya nama besar dan fitur lengkap — termasuk GoStore, toko online mereka sendiri. Bedanya paling kelihatan di mana kamu mulai: Moka mulai dari uji coba gratis lalu bayar, Epidom mulai dari halaman toko yang gratis selamanya, lalu kasir dan pesan online di paket POS (Rp 229.000/bulan, uji coba 14 hari).",
    colCompetitor: "Moka POS",
    rows: [
      {
        feature: "Toko online / storefront",
        epidom: "Halaman toko (menu + QR) gratis selamanya; pesan online di paket POS",
        competitor: "Ada (GoStore), bagian dari paket berbayar",
      },
      {
        feature: "Harga awal",
        epidom: "Rp 0 untuk halaman toko; kasir POS Rp 229.000/bulan (uji coba 14 hari)",
        competitor: "Coba gratis, lalu Rp 299.000/bulan per outlet (Basic)",
      },
      {
        feature: "Transparansi harga",
        epidom: "Harga publik di halaman pricing",
        competitor: "Harga publik untuk paket Basic, Pro, dan Enterprise",
      },
      {
        feature: "Fokus utama",
        epidom: "Warung/kafe kecil-menengah, self-serve",
        competitor: "Bisnis dari kecil sampai enterprise, termasuk integrasi GoFood/GoTo",
      },
      {
        feature: "Setup",
        epidom: "Self-serve, tanpa sales call",
        competitor: "Self-serve untuk uji coba, upgrade lewat aplikasi",
      },
    ],
    note: "Data Moka POS diambil dari mokapos.com per 30 Desember 2026 (Basic Rp 299.000, Pro Rp 499.000, Enterprise Rp 799.000 per outlet/bulan). Fitur dan harga bisa berubah — cek langsung ke situs resmi mereka buat info terbaru.",
    faqEyebrow: "Pertanyaan",
    faqTitle: "Epidom vs Moka POS",
    faqs: [
      {
        q: "Apa Moka POS juga punya toko online gratis?",
        a: "Moka punya GoStore sebagai bagian dari produk mereka, tapi berdasarkan info di situs mereka, itu bagian dari paket yang butuh langganan berbayar. Di Epidom, halaman toko gratis selamanya, dan pesan online termasuk di paket POS (Rp 229.000/bulan, uji coba 14 hari).",
      },
      {
        q: "Kenapa harga Epidom POS beda sama Moka?",
        a: "Paket dan fitur di antara keduanya nggak sama persis — Moka include integrasi GoFood/GoTo yang lebih luas. Bandingkan fitur yang kamu butuhin, bukan cuma angka harganya.",
      },
      {
        q: "Bisa pindah dari Moka ke Epidom?",
        a: "Bisa, tapi kamu perlu masukin ulang menu dan data secara manual — belum ada tool migrasi otomatis dari Moka saat ini.",
      },
    ],
    ctaTitle: "Mulai gratis, tanpa batas waktu.",
    ctaButton: "Mulai gratis →",
  },
  en: {
    slug: "moka",
    eyebrow: "Epidom vs. Moka POS",
    titleParts: ["Moka is a solid cashier system.", "Epidom is free from day one."],
    lede: "Moka POS is a well-known Indonesian POS with a full feature set — including GoStore, their own online storefront product. The clearest difference is where you start: Moka begins with a free trial that leads to payment, Epidom starts with a storefront page that's free forever, then the cashier and online ordering on the POS plan (Rp 229,000/month, 14-day trial).",
    colCompetitor: "Moka POS",
    rows: [
      {
        feature: "Online storefront",
        epidom: "Storefront page (menu + QR) free forever; online ordering on the POS plan",
        competitor: "Available (GoStore), part of a paid plan",
      },
      {
        feature: "Starting price",
        epidom: "Rp 0 for the storefront; POS Rp 229,000/month (14-day trial)",
        competitor: "Free trial, then Rp 299,000/month per outlet (Basic)",
      },
      {
        feature: "Pricing transparency",
        epidom: "Public pricing page",
        competitor: "Public pricing for the Basic, Pro and Enterprise plans",
      },
      {
        feature: "Primary focus",
        epidom: "Small-to-mid F&B, self-serve",
        competitor: "Small business through enterprise, incl. GoFood/GoTo integration",
      },
      {
        feature: "Setup",
        epidom: "Self-serve, no sales call",
        competitor: "Self-serve trial, upgrade in-app",
      },
    ],
    note: "Moka POS facts sourced from mokapos.com as of December 30, 2026 (Basic Rp 299,000, Pro Rp 499,000, Enterprise Rp 799,000 per outlet/month). Features and pricing can change — check their official site for the latest.",
    faqEyebrow: "Questions",
    faqTitle: "Epidom vs Moka POS",
    faqs: [
      {
        q: "Does Moka POS also have a free online storefront?",
        a: "Moka offers GoStore as part of their product line, but per their own site it's part of a paid subscription plan. At Epidom the storefront page is free forever, and online ordering is included in the POS plan (Rp 229,000/month, 14-day trial).",
      },
      {
        q: "Why is Epidom POS priced differently from Moka?",
        a: "The plans aren't feature-matched — Moka includes broader GoFood/GoTo integration. Compare based on the features you actually need, not just the price tag.",
      },
      {
        q: "Can I switch from Moka to Epidom?",
        a: "Yes, though you'll need to re-enter your menu and data manually — there's no automated migration tool from Moka today.",
      },
    ],
    ctaTitle: "Start free, no time limit.",
    ctaButton: "Start free →",
  },
  th: {
    slug: "moka",
    eyebrow: "Epidom เทียบกับ Moka POS",
    titleParts: ["Moka เป็นระบบแคชเชียร์ที่แข็งแกร่ง", "Epidom ฟรีตั้งแต่วันแรก"],
    lede: "Moka POS เป็น POS ที่เป็นที่รู้จักของอินโดนีเซียและมีชุดฟีเจอร์ครบถ้วน รวมถึง GoStore ผลิตภัณฑ์หน้าร้านออนไลน์ของเขาเอง ความต่างที่ชัดที่สุดคือจุดเริ่มต้น Moka เริ่มจากทดลองใช้ฟรีแล้วนำไปสู่การชำระเงิน ส่วน Epidom เริ่มจากหน้าร้านออนไลน์ที่ฟรีตลอดไป แล้วต่อด้วยระบบแคชเชียร์และการสั่งออนไลน์ในแพ็กเกจ POS (Rp 229,000/เดือน ทดลองใช้ 14 วัน)",
    colCompetitor: "Moka POS",
    rows: [
      {
        feature: "หน้าร้านออนไลน์",
        epidom: "หน้าร้านออนไลน์ (เมนู + QR) ฟรีตลอดไป การสั่งออนไลน์อยู่ในแพ็กเกจ POS",
        competitor: "มี (GoStore) เป็นส่วนหนึ่งของแพ็กเกจแบบชำระเงิน",
      },
      {
        feature: "ราคาเริ่มต้น",
        epidom: "Rp 0 สำหรับหน้าร้านออนไลน์ POS Rp 229,000/เดือน (ทดลองใช้ 14 วัน)",
        competitor: "ทดลองใช้ฟรี จากนั้น Rp 299,000/เดือน ต่อสาขา (Basic)",
      },
      {
        feature: "ความโปร่งใสด้านราคา",
        epidom: "มีหน้าราคาที่เปิดเผยต่อสาธารณะ",
        competitor: "เปิดเผยราคาแพ็กเกจ Basic, Pro และ Enterprise ต่อสาธารณะ",
      },
      {
        feature: "จุดเน้นหลัก",
        epidom: "ธุรกิจอาหารและเครื่องดื่มขนาดเล็กถึงกลาง ตั้งค่าเองได้",
        competitor: "ธุรกิจตั้งแต่ขนาดเล็กจนถึง Enterprise รวมถึงการเชื่อมต่อ GoFood/GoTo",
      },
      {
        feature: "การตั้งค่า",
        epidom: "ตั้งค่าเองได้ ไม่ต้องคุยกับฝ่ายขาย",
        competitor: "ทดลองใช้แบบตั้งค่าเองได้ อัปเกรดในแอป",
      },
    ],
    note: "ข้อมูลของ Moka POS มาจาก mokapos.com ณ วันที่ 30 ธันวาคม 2026 (Basic Rp 299,000 Pro Rp 499,000 Enterprise Rp 799,000 ต่อสาขา/เดือน) ฟีเจอร์และราคาอาจเปลี่ยนแปลง โปรดตรวจสอบข้อมูลล่าสุดจากเว็บไซต์ทางการของเขา",
    faqEyebrow: "คำถาม",
    faqTitle: "Epidom เทียบกับ Moka POS",
    faqs: [
      {
        q: "Moka POS มีหน้าร้านออนไลน์ฟรีด้วยหรือไม่",
        a: "Moka มี GoStore เป็นส่วนหนึ่งของไลน์ผลิตภัณฑ์ แต่ตามเว็บไซต์ของเขาเอง เป็นส่วนหนึ่งของแพ็กเกจสมาชิกแบบชำระเงิน ส่วนที่ Epidom หน้าร้านออนไลน์ฟรีตลอดไป และการสั่งออนไลน์รวมอยู่ในแพ็กเกจ POS (Rp 229,000/เดือน ทดลองใช้ 14 วัน)",
      },
      {
        q: "ทำไมราคา Epidom POS จึงต่างจาก Moka",
        a: "แพ็กเกจทั้งสองไม่ได้มีฟีเจอร์เทียบเท่ากัน Moka รวมการเชื่อมต่อ GoFood/GoTo ที่กว้างกว่า ให้เปรียบเทียบจากฟีเจอร์ที่คุณต้องใช้จริง ไม่ใช่แค่ตัวเลขราคา",
      },
      {
        q: "ย้ายจาก Moka มา Epidom ได้หรือไม่",
        a: "ได้ แต่คุณต้องกรอกเมนูและข้อมูลใหม่ด้วยตัวเอง ปัจจุบันยังไม่มีเครื่องมือย้ายข้อมูลอัตโนมัติจาก Moka",
      },
    ],
    ctaTitle: "เริ่มต้นฟรี ไม่จำกัดเวลา",
    ctaButton: "เริ่มต้นฟรี →",
  },
};
