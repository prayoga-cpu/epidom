import type { Locale } from "@/components/lang/i18n-provider";
import type { LandingGroup } from "../registry";

/**
 * What a free file or tool cannot do, beside what Epidom does instead and the
 * plan that includes it. Every line is a feature the pricing page lists: change
 * it here when a feature moves to another plan. Groups where Epidom does not do
 * the job (permits) are left out on purpose.
 */
export type LimitPlan = "free" | "POS" | "Operations";
export interface FreeLimit {
  cannot: string;
  epidom: string;
  plan: LimitPlan;
}

type Row = { plan: LimitPlan } & Record<Locale, readonly [cannot: string, epidom: string]>;

const ROWS = {
  priceFollow: {
    plan: "Operations",
    en: [
      "Update the cost when a supplier raises a price",
      "The recipe cost follows the latest price you paid",
    ],
    fr: [
      "Suivre le prix quand un fournisseur augmente",
      "Le coût de la recette suit le dernier prix payé",
    ],
    id: [
      "Ikut berubah saat harga dari pemasok naik",
      "HPP resep mengikuti harga beli terakhir Anda",
    ],
    th: ["ปรับต้นทุนเองเมื่อซัพพลายเออร์ขึ้นราคา", "ต้นทุนสูตรเปลี่ยนตามราคาล่าสุดที่คุณซื้อ"],
  },
  stockSale: {
    plan: "Operations",
    en: [
      "Take ingredients out of stock when you sell a dish",
      "Each sale takes the recipe's quantities out of stock",
    ],
    fr: [
      "Retirer les ingrédients du stock à chaque vente",
      "Chaque vente déduit du stock les quantités de la recette",
    ],
    id: [
      "Mengurangi stok bahan saat menu terjual",
      "Setiap penjualan mengurangi stok sesuai resep",
    ],
    th: ["ตัดสต็อกวัตถุดิบเมื่อขายเมนูได้", "ทุกการขายตัดสต็อกตามปริมาณในสูตร"],
  },
  lowStock: {
    plan: "Operations",
    en: ["Warn you before an ingredient runs out", "You get an alert when stock runs low"],
    fr: ["Vous prévenir avant une rupture", "Une alerte s'affiche quand le stock est bas"],
    id: ["Memberi tahu sebelum bahan habis", "Ada peringatan saat stok menipis"],
    th: ["เตือนก่อนวัตถุดิบหมด", "มีการแจ้งเตือนเมื่อสต็อกเหลือน้อย"],
  },
  salesCount: {
    plan: "POS",
    en: ["Count what you sold: you type it in", "The till counts every dish sold"],
    fr: ["Compter vos ventes\u00a0: vous les tapez", "La caisse compte chaque plat vendu"],
    id: [
      "Menghitung penjualan: Anda mengetiknya sendiri",
      "Kasir menghitung setiap menu yang terjual",
    ],
    th: ["นับยอดขายให้ คุณต้องพิมพ์เอง", "ระบบขายนับทุกเมนูที่ขายได้"],
  },
  waste: {
    plan: "Operations",
    en: [
      "Show when and why stock disappeared",
      "Waste is recorded with a reason, next to sales and deliveries",
    ],
    fr: [
      "Dire quand et pourquoi le stock a disparu",
      "Les pertes sont notées avec un motif, à côté des ventes et des livraisons",
    ],
    id: [
      "Menunjukkan kapan dan kenapa stok hilang",
      "Bahan terbuang dicatat dengan alasannya, di samping penjualan dan kiriman",
    ],
    th: [
      "บอกว่าสต็อกหายไปเมื่อไรและเพราะอะไร",
      "บันทึกของเสียพร้อมเหตุผล คู่กับยอดขายและของที่รับเข้า",
    ],
  },
  clock: {
    plan: "Operations",
    en: [
      "Know who really worked, and when",
      "Staff clock in with a PIN, and you compare worked and planned hours",
    ],
    fr: [
      "Savoir qui a vraiment travaillé, et quand",
      "L'équipe pointe avec un code PIN, et vous comparez les heures faites et prévues",
    ],
    id: [
      "Tahu siapa yang benar-benar masuk, dan kapan",
      "Karyawan absen dengan PIN, lalu jam kerja dibandingkan dengan jadwal",
    ],
    th: [
      "รู้ว่าใครมาทำงานจริง และกี่โมง",
      "พนักงานลงเวลาด้วย PIN แล้วคุณเทียบชั่วโมงจริงกับตารางได้",
    ],
  },
  rosterShare: {
    plan: "Operations",
    en: ["Show the whole team the latest version", "The team sees the week you published"],
    fr: [
      "Montrer à toute l'équipe la dernière version",
      "L'équipe voit la semaine que vous avez publiée",
    ],
    id: [
      "Menampilkan versi terbaru ke seluruh tim",
      "Tim melihat jadwal minggu yang sudah Anda terbitkan",
    ],
    th: ["ให้ทั้งทีมเห็นเวอร์ชันล่าสุด", "ทีมเห็นตารางสัปดาห์ที่คุณเผยแพร่แล้ว"],
  },
  cash: {
    plan: "POS",
    en: [
      "Know how much cash should be in the drawer",
      "The till shows the expected amount at closing and saves the difference",
    ],
    fr: [
      "Savoir combien il devrait y avoir en caisse",
      "La caisse affiche le montant attendu à la fermeture et garde l'écart",
    ],
    id: [
      "Tahu berapa uang yang seharusnya ada di laci",
      "Kasir menampilkan jumlah seharusnya saat tutup dan menyimpan selisihnya",
    ],
    th: ["รู้ว่าเงินสดในลิ้นชักควรมีเท่าไร", "ระบบแสดงยอดที่ควรมีตอนปิดกะ และบันทึกส่วนต่างไว้"],
  },
  pnl: {
    plan: "Operations",
    en: ["Fill itself in from your sales", "Sales, expenses and recipe costs go into one report"],
    fr: [
      "Se remplir avec vos ventes",
      "Ventes, dépenses et coût matière arrivent dans un seul rapport",
    ],
    id: [
      "Terisi sendiri dari penjualan Anda",
      "Penjualan, pengeluaran, dan HPP masuk ke satu laporan",
    ],
    th: ["เติมตัวเลขเองจากยอดขาย", "ยอดขาย ค่าใช้จ่าย และต้นทุนสูตรอยู่ในรายงานเดียว"],
  },
  multi: {
    plan: "Operations",
    en: ["Add up several venues", "Up to three venues in one view"],
    fr: ["Additionner plusieurs adresses", "Jusqu'à trois établissements dans une seule vue"],
    id: ["Menjumlahkan beberapa outlet", "Sampai tiga outlet dalam satu tampilan"],
    th: ["รวมยอดหลายสาขา", "ดูได้สูงสุดสามสาขาในหน้าจอเดียว"],
  },
  menuLive: {
    plan: "free",
    en: [
      "Change after it is printed",
      "Change a price or hide a dish from your phone, and the QR menu follows",
    ],
    fr: [
      "Changer une fois imprimé",
      "Changez un prix ou masquez un plat depuis votre téléphone\u00a0: le menu QR suit",
    ],
    id: [
      "Berubah setelah dicetak",
      "Ubah harga atau sembunyikan menu dari HP, menu QR langsung ikut",
    ],
    th: ["เปลี่ยนได้หลังพิมพ์แล้ว", "แก้ราคาหรือซ่อนเมนูจากมือถือ เมนู QR เปลี่ยนตาม"],
  },
  menuLang: {
    plan: "free",
    en: ["Speak your guests' language", "Your menu page can show several languages"],
    fr: ["Parler la langue de vos clients", "Votre page menu peut s'afficher en plusieurs langues"],
    id: ["Memakai bahasa tamu Anda", "Halaman menu bisa tampil dalam beberapa bahasa"],
    th: ["พูดภาษาของลูกค้า", "หน้าเมนูแสดงได้หลายภาษา"],
  },
  order: {
    plan: "POS",
    en: ["Take an order", "Guests order at the table or online, and the kitchen sees it"],
    fr: [
      "Prendre une commande",
      "Vos clients commandent à table ou en ligne, et la cuisine le voit",
    ],
    id: ["Menerima pesanan", "Tamu memesan dari meja atau online, dan dapur melihatnya"],
    th: ["รับออเดอร์", "ลูกค้าสั่งจากโต๊ะหรือออนไลน์ แล้วครัวเห็นทันที"],
  },
  priceTill: {
    plan: "POS",
    en: [
      "Change the price at the till too",
      "Change a price once: the till and the menu page follow",
    ],
    fr: [
      "Changer aussi le prix en caisse",
      "Changez un prix une fois\u00a0: la caisse et la page menu suivent",
    ],
    id: ["Mengubah harga di kasir juga", "Ubah harga sekali: kasir dan halaman menu ikut berubah"],
    th: ["เปลี่ยนราคาที่ระบบขายด้วย", "แก้ราคาครั้งเดียว ทั้งระบบขายและหน้าเมนูเปลี่ยนตาม"],
  },
  ownLink: {
    plan: "POS",
    en: [
      "Give regulars another way to order",
      "Your own ordering link, with no commission per order",
    ],
    fr: [
      "Offrir à vos habitués un autre moyen de commander",
      "Votre propre lien de commande, sans commission par commande",
    ],
    id: [
      "Memberi pelanggan tetap cara lain untuk memesan",
      "Link pemesanan milik Anda sendiri, tanpa komisi per pesanan",
    ],
    th: ["ให้ลูกค้าประจำสั่งทางอื่นได้", "ลิงก์สั่งอาหารของร้านคุณเอง ไม่มีค่าคอมมิชชันต่อออเดอร์"],
  },
  channel: {
    plan: "Operations",
    en: [
      "Show what each sales channel really brought in",
      "Enter each platform as its own channel and compare them in the reports",
    ],
    fr: [
      "Montrer ce que chaque canal a vraiment rapporté",
      "Saisissez chaque plateforme comme un canal et comparez-les dans les rapports",
    ],
    id: [
      "Menunjukkan hasil nyata dari tiap kanal",
      "Catat tiap aplikasi sebagai kanal sendiri, lalu bandingkan di laporan",
    ],
    th: [
      "บอกว่าแต่ละช่องทางทำเงินจริงเท่าไร",
      "บันทึกแต่ละแพลตฟอร์มเป็นช่องทางของมันเอง แล้วเทียบกันในรายงาน",
    ],
  },
  allergenNote: {
    plan: "free",
    en: [
      "Show the information to a guest at the table",
      "Write the allergens in each dish's description on your QR menu",
    ],
    fr: [
      "Montrer l'information au client à table",
      "Écrivez les allergènes dans la description de chaque plat de votre menu QR",
    ],
    id: [
      "Menampilkan informasinya ke tamu di meja",
      "Tulis alergen di deskripsi tiap menu pada menu QR Anda",
    ],
    th: ["แสดงข้อมูลให้ลูกค้าที่โต๊ะเห็น", "เขียนสารก่อภูมิแพ้ไว้ในคำอธิบายเมนูบนเมนู QR ของคุณ"],
  },
  startData: {
    plan: "Operations",
    en: ["Compare the plan with what really happens", "Your real sales and expenses, day by day"],
    fr: [
      "Comparer la prévision à la réalité",
      "Vos ventes et vos dépenses réelles, jour après jour",
    ],
    id: [
      "Membandingkan rencana dengan kenyataan",
      "Penjualan dan pengeluaran nyata Anda, hari demi hari",
    ],
    th: ["เทียบแผนกับสิ่งที่เกิดขึ้นจริง", "ยอดขายและค่าใช้จ่ายจริงของคุณ วันต่อวัน"],
  },
  batch: {
    plan: "Operations",
    en: [
      "Take the ingredients out of stock when you cook the batch",
      "Log a production batch: its ingredients leave the stock",
    ],
    fr: [
      "Retirer les ingrédients du stock quand vous produisez",
      "Notez une production\u00a0: ses ingrédients sortent du stock",
    ],
    id: [
      "Mengurangi stok bahan saat Anda memproduksi",
      "Catat satu produksi: bahannya langsung berkurang dari stok",
    ],
    th: ["ตัดสต็อกวัตถุดิบเมื่อผลิต", "บันทึกการผลิตหนึ่งครั้ง วัตถุดิบจะถูกตัดจากสต็อก"],
  },
  serviceTotal: {
    plan: "Operations",
    en: [
      "Add up the month's service charge: you type it in",
      "The finance report shows the service charge billed over the period",
    ],
    fr: [
      "Additionner le service du mois\u00a0: vous le tapez",
      "Le rapport financier affiche le service facturé sur la période",
    ],
    id: [
      "Menjumlahkan service charge sebulan: Anda mengetiknya",
      "Laporan keuangan menampilkan service charge yang ditagih selama periode itu",
    ],
    th: [
      "รวมเซอร์วิสชาร์จทั้งเดือนให้ คุณต้องพิมพ์เอง",
      "รายงานการเงินแสดงเซอร์วิสชาร์จที่เรียกเก็บในช่วงนั้น",
    ],
  },
} as const satisfies Record<string, Row>;

const BY_GROUP: Partial<Record<LandingGroup, ReadonlyArray<keyof typeof ROWS>>> = {
  "recipe-cost": ["priceFollow", "stockSale", "salesCount"],
  "recipe-costing-template": ["priceFollow", "stockSale", "salesCount"],
  "drink-costing": ["priceFollow", "stockSale", "lowStock"],
  "stock-count": ["stockSale", "lowStock", "waste"],
  commission: ["ownLink", "channel", "order"],
  "staff-roster": ["rosterShare", "clock", "multi"],
  "profit-loss": ["pnl", "channel", "multi"],
  "opening-budget": ["startData", "salesCount", "cash"],
  "opening-checklist": ["cash", "rosterShare", "clock"],
  "cleaning-schedule": ["rosterShare", "clock"],
  "temperature-log": ["rosterShare", "waste"],
  "allergen-chart": ["allergenNote", "menuLive", "menuLang"],
  "menu-template": ["menuLive", "menuLang", "order"],
  "price-labels": ["priceTill", "menuLive", "salesCount"],
  "menu-engineering": ["salesCount", "priceFollow", "multi"],
  "break-even": ["startData", "channel", "multi"],
  "recipe-scaler": ["batch", "priceFollow", "stockSale"],
  "tip-split": ["clock", "serviceTotal", "rosterShare"],
};

export function freeLimits(group: LandingGroup, locale: Locale): FreeLimit[] {
  return (BY_GROUP[group] ?? []).map((id) => {
    const [cannot, epidom] = ROWS[id][locale];
    return { cannot, epidom, plan: ROWS[id].plan };
  });
}
