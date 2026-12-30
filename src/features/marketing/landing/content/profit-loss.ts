import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const profitLossPages: LandingPage[] = [
  {
    slug: "tableau-de-bord-restaurant-excel",
    locale: "fr",
    group: "profit-loss",
    kind: "tool",
    tool: "template",
    template: previews["tableau-de-bord-restaurant-excel"],
    metaTitle: "Tableau de bord restaurant Excel gratuit",
    metaDescription:
      "Tableau de bord restaurant sur Excel, gratuit\u00a0: ventes, achats, personnel et charges sur 12 mois, ratios en\u00a0% des ventes et résultat du mois. Sans compte.",
    eyebrow: "Modèle Excel gratuit",
    h1: "Tableau de bord de restaurant\u00a0: modèle Excel gratuit",
    lede: "Tapez vos ventes et vos charges une fois par mois. Le fichier calcule la marge brute, le poids des achats et du personnel, et le résultat, puis signale ce qui dépasse vos objectifs.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le tableau de bord" },
      {
        type: "p",
        text: "La feuille Mois par mois est un compte de résultat simplifié\u00a0: trois lignes de ventes, trois d'achats, trois de personnel et huit de charges, avec le total de l'année et la part de chaque ligne dans les ventes. La feuille Tableau de bord résume le mois que vous choisissez, le compare au mois précédent et à vos objectifs.",
      },
      { type: "h2", text: "Les ratios à suivre dans un restaurant" },
      {
        type: "list",
        items: [
          "Achats ÷ ventes\u00a0: ce que coûtent les produits pour 100\u00a0€ vendus",
          "Personnel ÷ ventes\u00a0: salaires, cotisations et extras réunis",
          "Achats + personnel\u00a0: les deux postes sur lesquels vous agissez chaque semaine",
          "Autres charges ÷ ventes\u00a0: loyer, énergie, commissions, assurances",
          "Résultat ÷ ventes\u00a0: ce qui reste avant impôt et avant remboursement du capital emprunté",
        ],
      },
      {
        type: "p",
        text: "Les objectifs déjà inscrits dans la colonne E sont des exemples. Une pizzeria, une brasserie et un salon de thé n'ont pas les mêmes équilibres. Partez de vos propres trois derniers mois, puis visez un progrès réaliste.",
      },
      { type: "h2", text: "Lire le mois d'exemple" },
      {
        type: "callout",
        text: "En mars, l'exemple affiche 24 840\u00a0€ de ventes hors taxe. Les achats pèsent 29,8\u00a0%, le personnel 32,6\u00a0%, les autres charges 20,9\u00a0%. Il reste 4 130\u00a0€, soit 16,6\u00a0%. Si les achats montaient à 34\u00a0% sans que rien d'autre ne bouge, le résultat perdrait environ 1 000\u00a0€ sur ce seul mois.",
      },
      { type: "h2", text: "Remplir le fichier chaque mois" },
      {
        type: "steps",
        items: [
          {
            title: "Prenez les ventes dans la caisse",
            text: "Hors taxe, en séparant repas, boissons et vente à emporter. La TVA encaissée n'est pas un revenu.",
          },
          {
            title: "Calculez les achats consommés",
            text: "Stock au début du mois, plus factures d'achat, moins stock à la fin. Notre modèle d'inventaire donne les deux stocks.",
          },
          {
            title: "Ajoutez tout le coût du personnel",
            text: "Salaires bruts, charges patronales et extras. Demandez le total à votre cabinet de paie.",
          },
          {
            title: "Répartissez les charges annuelles",
            text: "Divisez l'assurance par douze, sinon le mois du paiement semblera catastrophique.",
          },
          {
            title: "Choisissez le mois et regardez le rouge",
            text: "Une seule case rouge suffit pour décider de l'action du mois.",
          },
        ],
      },
      { type: "h2", text: "Que faire quand un ratio dépasse" },
      {
        type: "p",
        text: "Des achats trop hauts viennent rarement d'un seul endroit. Vérifiez dans l'ordre les portions servies, les pertes, les prix fournisseurs, puis les prix de la carte. Pour le personnel, regardez les heures creuses avant de toucher à l'équipe\u00a0: deux heures de trop chaque mardi font plus de cent heures par an. Pour l'énergie, comparez à la même saison de l'année précédente.",
      },
      { type: "h2", text: "Un outil de pilotage, pas une comptabilité" },
      {
        type: "p",
        text: "Ce tableau vous aide à décider vite. Il ne remplace pas les comptes annuels ni les déclarations, qui restent le travail de votre expert-comptable. Les chiffres différeront un peu, à cause des amortissements et des dates de facture.",
      },
      {
        type: "p",
        text: "Avec Epidom, les ventes du mois se lisent directement dans la caisse. Le forfait Operations, à 27,99\u00a0€ par mois hors taxe, ajoute les dépenses, le coût matière et un rapport de résultat.",
      },
    ],
    faqs: [
      {
        q: "Le tableau de bord est-il gratuit\u00a0?",
        a: "Oui, sans compte et sans adresse e-mail. Il s'ouvre dans Excel, Google Sheets et LibreOffice.",
      },
      {
        q: "Faut-il saisir hors taxe ou toutes taxes comprises\u00a0?",
        a: "Hors taxe, pour les ventes comme pour les achats. Mélanger les deux fausse tous les ratios.",
      },
      {
        q: "Quel est un bon ratio de personnel\u00a0?",
        a: "Il dépend du type de service et du loyer. Comparez-vous d'abord à vous-même, puis demandez à votre expert-comptable les chiffres d'établissements proches du vôtre.",
      },
      {
        q: "Puis-je ajouter des lignes\u00a0?",
        a: "Renommez d'abord celles que vous n'utilisez pas. Si vous insérez une ligne, faites-le au milieu d'un groupe\u00a0: le total s'étend tout seul.",
      },
    ],
    cta: {
      title: "Vos chiffres du mois, sans recopier la caisse",
      text: "Ventes, dépenses et coût matière au même endroit. Comparez les forfaits.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-profit-and-loss-template",
    locale: "en",
    group: "profit-loss",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-profit-and-loss-template"],
    metaTitle: "Restaurant Profit & Loss Template (Excel)",
    metaDescription:
      "Free restaurant and cafe profit and loss template in Excel: 12 months of sales, cost of goods, labour and overheads, with prime cost and a dashboard.",
    eyebrow: "Free Excel template",
    h1: "Restaurant profit and loss template: free Excel",
    lede: "Type your sales and costs once a month. The file works out gross profit, prime cost and profit, then flags anything above your targets.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the P&L template" },
      {
        type: "p",
        text: "Month by month is a simple profit and loss statement: three lines of sales, three of cost of goods, three of labour and eight of overheads, with a yearly total and each line as a percentage of sales. Dashboard sums up the month you choose and compares it with the month before and with your targets.",
      },
      { type: "h2", text: "The numbers worth watching in a café or restaurant" },
      {
        type: "list",
        items: [
          "Cost of goods ÷ sales: what the food and drink cost for every $100 sold",
          "Labour ÷ sales: wages, super, leave and casual staff together",
          "Prime cost: goods plus labour, the two costs you can change every week",
          "Other costs ÷ sales: rent, power, commissions, insurance",
          "Profit ÷ sales: what is left before income tax and loan principal",
        ],
      },
      {
        type: "p",
        text: "The targets already typed in column E are examples. A pizza shop, a fine dining room and an espresso bar work with different balances. Start from your own last three months, then aim for a realistic improvement.",
      },
      { type: "h2", text: "Reading the example month" },
      {
        type: "callout",
        text: "In March, the example shows sales of $44,710 excluding tax. Cost of goods is 29.8%, labour 32.6%, prime cost 62.5% and other costs 20.9%. Profit is $7,420, or 16.6%. If cost of goods rose to 34% and nothing else moved, that month alone would lose about $1,860 of profit.",
      },
      { type: "h2", text: "How to fill it in each month" },
      {
        type: "steps",
        items: [
          {
            title: "Take sales from your till",
            text: "Excluding GST or VAT, split between food, drinks and takeaway. Tax you collect is not income.",
          },
          {
            title: "Work out cost of goods sold",
            text: "Stock at the start of the month, plus purchases, minus stock at the end. Our inventory template gives you both counts.",
          },
          {
            title: "Add the full cost of labour",
            text: "Wages, superannuation or pension, leave and casual shifts. Your payroll report has the total.",
          },
          {
            title: "Spread yearly bills",
            text: "Divide insurance by twelve. Otherwise the month you pay it looks like a disaster.",
          },
          {
            title: "Choose the month and look for red",
            text: "One red cell is enough to decide what to work on next.",
          },
        ],
      },
      { type: "h2", text: "What to do when a number is too high" },
      {
        type: "p",
        text: "High cost of goods rarely has a single cause. Check portion sizes first, then waste, then supplier prices, then menu prices. For labour, look at quiet hours before you look at people: two extra hours every Tuesday is more than a hundred hours a year. For power, compare with the same season last year, not with last month.",
      },
      { type: "h2", text: "A management tool, not your books" },
      {
        type: "p",
        text: "This sheet helps you decide quickly. It does not replace your accountant's financial statements or tax returns. The totals will differ a little because of depreciation and the dates on invoices.",
      },
      {
        type: "p",
        text: "With Epidom, the month's sales come straight from the till. The Operations plan, at $29.99 a month, adds expenses, recipe costs and a profit and loss report.",
      },
    ],
    faqs: [
      {
        q: "Is this profit and loss template free?",
        a: "Yes, with no account and no email address. It opens in Excel, Google Sheets and LibreOffice.",
      },
      {
        q: "What is prime cost?",
        a: "Cost of goods sold plus all labour costs. It is the part of your spending you can influence from one week to the next.",
      },
      {
        q: "Should I include GST or VAT?",
        a: "No. Use amounts excluding tax for both sales and purchases, or every percentage will be wrong.",
      },
      {
        q: "Can I add lines?",
        a: "Rename the ones you do not use first. If you insert a row, do it in the middle of a group so the total picks it up.",
      },
    ],
    cta: {
      title: "Your month, without copying the till",
      text: "Sales, expenses and recipe costs in one place. Compare the plans.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "laporan-keuangan-cafe-excel",
    locale: "id",
    group: "profit-loss",
    kind: "tool",
    tool: "template",
    template: previews["laporan-keuangan-cafe-excel"],
    metaTitle: "Laporan Keuangan Cafe Excel Gratis",
    metaDescription:
      "Template laporan keuangan cafe dan restoran Excel gratis: pendapatan, HPP, gaji, dan biaya operasional 12 bulan, lengkap dengan laba bersih dan dashboard.",
    eyebrow: "Template Excel gratis",
    h1: "Laporan keuangan cafe: template Excel gratis",
    lede: "Isi pendapatan dan biaya sekali sebulan. File ini menghitung laba kotor, persentase HPP dan gaji, serta laba bersih, lalu menandai angka yang melewati target Anda.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi template laporan keuangan" },
      {
        type: "p",
        text: "Sheet Per bulan adalah laporan laba rugi sederhana: tiga baris pendapatan, tiga baris HPP, tiga baris karyawan, dan delapan baris biaya operasional, dengan total setahun dan persentase setiap baris dari omzet. Sheet Dashboard meringkas bulan yang Anda pilih, lalu membandingkannya dengan bulan sebelumnya dan dengan target.",
      },
      { type: "h2", text: "Angka yang perlu dipantau" },
      {
        type: "list",
        items: [
          "HPP ÷ omzet: biaya bahan untuk setiap Rp 100.000 yang terjual",
          "Karyawan ÷ omzet: gaji, THR, BPJS, dan tenaga harian",
          "Prime cost: HPP ditambah karyawan, dua biaya yang bisa Anda ubah setiap minggu",
          "Biaya operasional ÷ omzet: sewa, listrik, komisi aplikasi, promosi",
          "Laba bersih ÷ omzet: yang tersisa sebelum pajak penghasilan dan cicilan pokok",
        ],
      },
      {
        type: "p",
        text: "Target di kolom E hanya contoh. Kedai kopi kecil, restoran keluarga, dan beach club punya hitungan yang berbeda. Mulailah dari tiga bulan terakhir Anda sendiri, lalu tentukan perbaikan yang masuk akal.",
      },
      { type: "h2", text: "Contoh laporan keuangan cafe satu bulan" },
      {
        type: "callout",
        text: "Di bulan Maret, contoh ini mencatat pendapatan Rp 99.360.000. HPP 29,8%, karyawan 32,6%, biaya operasional 20,9%. Laba bersihnya Rp 16.530.000 atau 16,6%. Kalau HPP naik menjadi 34% dan yang lain tetap, laba bulan itu berkurang sekitar Rp 4.150.000.",
      },
      { type: "h2", text: "Cara mengisi laporan setiap bulan" },
      {
        type: "steps",
        items: [
          {
            title: "Ambil pendapatan dari kasir",
            text: "Pisahkan makanan, minuman, dan ojek online. Untuk GoFood, GrabFood, dan ShopeeFood, catat harga jual penuh, lalu tulis komisinya di baris Komisi.",
          },
          {
            title: "Hitung HPP",
            text: "Stok awal bulan, tambah belanja bahan, kurangi stok akhir. Template stock opname kami memberi kedua angka stok itu.",
          },
          {
            title: "Masukkan semua biaya karyawan",
            text: "Termasuk THR: sisihkan seperdua belas setiap bulan supaya bulan Lebaran tidak mengejutkan.",
          },
          {
            title: "Bagi biaya tahunan",
            text: "Sewa yang dibayar setahun di muka dibagi dua belas, supaya setiap bulan mendapat bagian yang adil.",
          },
          {
            title: "Pilih bulan dan cari warna merah",
            text: "Satu sel merah sudah cukup untuk menentukan pekerjaan bulan depan.",
          },
        ],
      },
      { type: "h2", text: "Pisahkan uang usaha dan uang pribadi" },
      {
        type: "p",
        text: "Laporan ini hanya benar kalau semua uang usaha tercatat. Buka rekening terpisah, beri diri Anda gaji tetap di baris Gaji, dan jangan mengambil uang dari laci tanpa mencatat. Banyak kafe terlihat untung di kertas, padahal pemiliknya memakai uang kas untuk belanja rumah.",
      },
      { type: "h2", text: "Alat untuk mengelola, bukan pembukuan resmi" },
      {
        type: "p",
        text: "File ini membantu Anda mengambil keputusan dengan cepat. File ini bukan pengganti laporan pajak atau pembukuan resmi dari akuntan. Angkanya bisa sedikit berbeda karena penyusutan alat dan tanggal nota.",
      },
      {
        type: "p",
        text: "Di Epidom, penjualan bulan ini langsung terbaca dari kasir. Paket Operations, Rp 459.000 per bulan, menambahkan catatan pengeluaran, HPP, dan laporan laba rugi.",
      },
    ],
    faqs: [
      {
        q: "Apakah template ini gratis?",
        a: "Ya, tanpa akun dan tanpa email. Bisa dibuka di Excel, Google Sheets, dan LibreOffice.",
      },
      {
        q: "Bagaimana mencatat komisi GoFood?",
        a: "Tulis harga jual penuh di pendapatan, lalu komisinya di biaya operasional. Dengan begitu Anda melihat berapa sebenarnya biaya aplikasi itu.",
      },
      {
        q: "Bisa untuk laporan harian?",
        a: "File ini per bulan. Untuk harian, pakai laporan kasir, lalu pindahkan totalnya ke sini di akhir bulan.",
      },
      {
        q: "Apakah cocok untuk pengajuan pinjaman?",
        a: "Laporan ini membantu Anda menyiapkan angka. Bank biasanya meminta dokumen tambahan, jadi tanyakan syaratnya lebih dulu.",
      },
    ],
    cta: {
      title: "Angka bulanan tanpa menyalin kasir",
      text: "Penjualan, pengeluaran, dan HPP di satu tempat. Bandingkan paketnya.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-profit-and-loss-template-th",
    locale: "th",
    group: "profit-loss",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-profit-and-loss-template-th"],
    metaTitle: "บัญชีร้านอาหาร ร้านกาแฟ Excel ฟรี",
    metaDescription:
      "เทมเพลตบัญชีร้านกาแฟและร้านอาหาร Excel ฟรี งบกำไรขาดทุน 12 เดือน รายได้ ต้นทุนขาย ค่าแรง ค่าใช้จ่าย และแดชบอร์ดรายเดือน ไม่ต้องสมัคร",
    eyebrow: "เทมเพลต Excel ฟรี",
    h1: "บัญชีร้านกาแฟและร้านอาหาร: งบกำไรขาดทุน Excel ฟรี",
    lede: "กรอกรายได้และค่าใช้จ่ายเดือนละครั้ง ไฟล์จะคำนวณกำไรขั้นต้น สัดส่วนต้นทุนวัตถุดิบและค่าแรง และกำไรสุทธิ แล้วบอกว่าตัวเลขไหนเกินเป้า",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้ารายเดือนคืองบกำไรขาดทุนแบบง่าย มีรายได้สามบรรทัด ต้นทุนขายสามบรรทัด พนักงานสามบรรทัด และค่าใช้จ่ายอื่นแปดบรรทัด พร้อมยอดทั้งปีและสัดส่วนต่อยอดขายของทุกบรรทัด หน้าแดชบอร์ดสรุปเดือนที่คุณเลือก เทียบกับเดือนก่อนและกับเป้าหมาย",
      },
      { type: "h2", text: "ตัวเลขที่ร้านควรดูทุกเดือน" },
      {
        type: "list",
        items: [
          "ต้นทุนขาย ÷ ยอดขาย คือค่าวัตถุดิบต่อยอดขายทุก 100 บาท",
          "พนักงาน ÷ ยอดขาย รวมเงินเดือน ประกันสังคม และรายวัน",
          "ต้นทุนหลัก คือวัตถุดิบบวกพนักงาน สองอย่างที่คุณปรับได้ทุกสัปดาห์",
          "ค่าใช้จ่ายอื่น ÷ ยอดขาย เช่น ค่าเช่า ค่าไฟ ค่าคอมมิชชัน",
          "กำไรสุทธิ ÷ ยอดขาย คือเงินที่เหลือก่อนภาษีเงินได้และเงินต้นของเงินกู้",
        ],
      },
      {
        type: "p",
        text: "เป้าหมายในคอลัมน์ E เป็นเพียงตัวอย่าง ร้านกาแฟเล็ก ร้านอาหารครอบครัว และบาร์มีสัดส่วนไม่เหมือนกัน เริ่มจากสามเดือนล่าสุดของคุณเอง แล้วตั้งเป้าที่ทำได้จริง",
      },
      { type: "h2", text: "อ่านตัวอย่างหนึ่งเดือน" },
      {
        type: "callout",
        text: "เดือนมีนาคมในตัวอย่างมียอดขาย 621,000 บาทก่อนภาษี ต้นทุนขาย 29.8% พนักงาน 32.6% ค่าใช้จ่ายอื่น 21.0% เหลือกำไร 103,200 บาท หรือ 16.6% ถ้าต้นทุนขายขึ้นเป็น 34% โดยอย่างอื่นไม่เปลี่ยน กำไรเดือนนั้นจะลดลงประมาณ 26,000 บาท",
      },
      { type: "h2", text: "วิธีกรอกทุกเดือน" },
      {
        type: "steps",
        items: [
          {
            title: "เอายอดขายจากระบบขาย",
            text: "แยกอาหาร เครื่องดื่ม และเดลิเวอรี สำหรับแอปเดลิเวอรี ให้ใส่ราคาขายเต็ม แล้วใส่ค่าคอมมิชชันในบรรทัดค่าคอมมิชชัน",
          },
          {
            title: "คำนวณต้นทุนขาย",
            text: "สต็อกต้นเดือน บวกยอดซื้อ ลบสต็อกปลายเดือน เทมเพลตนับสต็อกของเราให้ตัวเลขทั้งสอง",
          },
          {
            title: "ใส่ค่าพนักงานให้ครบ",
            text: "เงินเดือน เงินสมทบประกันสังคม พนักงานรายวัน และเงินเดือนของเจ้าของร้านด้วย",
          },
          {
            title: "เฉลี่ยค่าใช้จ่ายรายปี",
            text: "หารค่าประกันภัยด้วยสิบสอง ไม่อย่างนั้นเดือนที่จ่ายจะดูแย่เกินจริง",
          },
          {
            title: "เลือกเดือนแล้วมองหาสีแดง",
            text: "ช่องสีแดงช่องเดียวก็พอสำหรับตัดสินใจว่าจะแก้อะไรก่อน",
          },
        ],
      },
      { type: "h2", text: "เมื่อตัวเลขสูงเกินไปควรทำอย่างไร" },
      {
        type: "p",
        text: "ถ้าต้นทุนขายสูง ให้ตรวจตามลำดับ คือปริมาณต่อจาน ของเสีย ราคาจากผู้ขาย แล้วจึงดูราคาบนเมนู ถ้าค่าแรงสูง ให้ดูช่วงที่ลูกค้าน้อยก่อนดูตัวคน สองชั่วโมงเกินทุกวันอังคารรวมเป็นมากกว่าร้อยชั่วโมงต่อปี ส่วนค่าไฟให้เทียบกับฤดูเดียวกันของปีก่อน",
      },
      { type: "h2", text: "แยกเงินร้านกับเงินส่วนตัว" },
      {
        type: "p",
        text: "บัญชีจะถูกต้องก็ต่อเมื่อเงินทุกบาทของร้านถูกบันทึก เปิดบัญชีธนาคารแยก จ่ายเงินเดือนให้ตัวเอง และอย่าหยิบเงินจากลิ้นชักโดยไม่จด ไฟล์นี้ใช้บริหารร้าน ไม่ได้แทนงบการเงินหรือการยื่นภาษีของผู้ทำบัญชี",
      },
      {
        type: "p",
        text: "ใน Epidom ยอดขายของเดือนอ่านได้จาก POS โดยตรง แพ็กเกจ Operations ราคา $29.99 ต่อเดือน เพิ่มการบันทึกค่าใช้จ่าย ต้นทุนสูตร และรายงานกำไรขาดทุน",
      },
    ],
    faqs: [
      {
        q: "เทมเพลตนี้ฟรีไหม",
        a: "ฟรี ไม่ต้องมีบัญชีและไม่ต้องให้อีเมล เปิดใน Excel, Google Sheets และ LibreOffice ได้",
      },
      {
        q: "ใช้ยอดก่อนหรือหลังภาษีมูลค่าเพิ่ม",
        a: "ถ้าจดทะเบียนภาษีมูลค่าเพิ่ม ให้ใช้ยอดก่อนภาษีทั้งยอดขายและยอดซื้อ ถ้าไม่ได้จด ให้ใช้ยอดที่จ่ายจริง",
      },
      {
        q: "ใส่ยอดรายวันได้ไหม",
        a: "ไฟล์นี้เป็นรายเดือน ใช้รายงานรายวันจาก POS แล้วนำยอดรวมมาใส่ตอนสิ้นเดือน",
      },
      {
        q: "เพิ่มบรรทัดได้ไหม",
        a: "เปลี่ยนชื่อบรรทัดที่ไม่ได้ใช้ก่อน ถ้าจะแทรกแถว ให้แทรกกลางกลุ่ม ยอดรวมจะนับให้เอง",
      },
    ],
    cta: {
      title: "ตัวเลขประจำเดือนโดยไม่ต้องคัดลอก",
      text: "ยอดขาย ค่าใช้จ่าย และต้นทุนสูตรในที่เดียว เปรียบเทียบแพ็กเกจ",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
