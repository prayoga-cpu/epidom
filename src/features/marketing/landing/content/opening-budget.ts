import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const openingBudgetPages: LandingPage[] = [
  {
    slug: "business-plan-restaurant-excel",
    locale: "fr",
    group: "opening-budget",
    kind: "tool",
    tool: "template",
    template: previews["business-plan-restaurant-excel"],
    metaTitle: "Business plan restaurant Excel gratuit",
    metaDescription:
      "Business plan restaurant sur Excel, gratuit\u00a0: budget d'ouverture, prévisionnel sur 12 mois, seuil de rentabilité et plan de financement, prêt à adapter.",
    eyebrow: "Modèle Excel gratuit",
    h1: "Business plan restaurant\u00a0: modèle Excel gratuit",
    lede: "Listez ce que vous devez payer avant d'ouvrir, estimez vos clients par jour, et le fichier calcule le total à financer, vos douze premiers mois et le nombre de clients qu'il vous faut pour ne rien perdre.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le modèle" },
      {
        type: "p",
        text: "Budget réunit seize dépenses d'ouverture déjà nommées, du dépôt de garantie au stock de départ, avec une colonne pour l'estimation, une pour le devis signé et une pour ce qui est déjà payé. Prévisionnel couvre douze mois. Synthèse donne les chiffres qu'une banque regarde en premier.",
      },
      {
        type: "list",
        items: [
          "Le total à financer, votre apport, le prêt, et ce qu'il manque encore",
          "Les ventes mensuelles à atteindre pour couvrir toutes vos charges",
          "Le même seuil en clients par jour, bien plus parlant",
          "Le premier mois où il reste de l'argent",
          "Les mois rouges, quand la trésorerie passe sous zéro",
        ],
      },
      {
        type: "p",
        text: "Les montants déjà inscrits sont des exemples pour montrer le calcul. Ce ne sont pas des moyennes du marché\u00a0: un local à Paris et un food truck en Bretagne n'ont rien en commun.",
      },
      { type: "h2", text: "Remplir votre prévisionnel de restaurant" },
      {
        type: "steps",
        items: [
          {
            title: "Demandez trois devis pour les gros postes",
            text: "Travaux, extraction et matériel de cuisson font souvent déraper un budget. Tapez le devis signé dans sa colonne\u00a0: il remplace l'estimation.",
          },
          {
            title: "Comptez des clients, pas du chiffre d'affaires",
            text: "Asseyez-vous en face du local un mardi et un samedi, et comptez qui passe et qui entre chez les voisins.",
          },
          {
            title: "Fixez un ticket moyen hors taxe",
            text: "Prenez votre carte et composez trois additions réalistes. La TVA encaissée ne vous appartient pas.",
          },
          {
            title: "Ajoutez toutes les charges",
            text: "Loyer, salaires avec cotisations, énergie, assurances, logiciels, remboursement du prêt. N'oubliez pas de vous payer.",
          },
          {
            title: "Testez un mauvais scénario",
            text: "Copiez le fichier et retirez 30\u00a0% de clients. Regardez combien de mois votre trésorerie tient.",
          },
        ],
      },
      { type: "h2", text: "Le seuil de rentabilité, avec un exemple" },
      {
        type: "callout",
        text: "Avec 8 900\u00a0€ de charges fixes par mois et 30\u00a0% de matières premières, chaque euro vendu laisse 0,70\u00a0€ pour payer les charges. Il faut donc 8 900 ÷ 0,70, soit environ 12 700\u00a0€ de ventes hors taxe. À 9\u00a0€ par client et 26 jours d'ouverture, cela fait 55 clients par jour.",
      },
      { type: "h2", text: "Ce qu'il faut ajouter pour une banque" },
      {
        type: "p",
        text: "Les tableaux ne suffisent pas. Joignez deux ou trois pages qui expliquent qui vous êtes, ce que vous vendez, à qui, face à quels concurrents, et pourquoi ce local. Ajoutez le bail ou son projet, vos devis et votre carte avec les prix. Un banquier vérifie surtout que les chiffres du texte et ceux du tableau sont les mêmes. Faites relire le tout par un expert-comptable avant de signer quoi que ce soit.",
      },
      {
        type: "p",
        text: "Pensez aussi aux démarches qui prennent du temps\u00a0: la formation à l'hygiène alimentaire, le permis d'exploitation et la licence si vous vendez de l'alcool, la déclaration auprès des services de l'État et l'autorisation de terrasse à la mairie.",
      },
      { type: "h2", text: "Le jour où vous ouvrez" },
      {
        type: "p",
        text: "Le prévisionnel sert encore après l'ouverture\u00a0: chaque lundi, comparez vos clients réels à la ligne prévue. Epidom vous donne ces chiffres sans les recopier. La page menu avec QR code est gratuite, et la caisse fonctionne sur la tablette ou le téléphone que vous avez déjà, à partir de 13,99\u00a0€ par mois hors taxe, avec 14 jours d'essai.",
      },
    ],
    faqs: [
      {
        q: "Ce business plan est-il gratuit\u00a0?",
        a: "Oui. Le fichier Excel se télécharge sans compte et sans adresse e-mail. Il s'ouvre aussi dans Google Sheets et LibreOffice.",
      },
      {
        q: "Convient-il à un café, une boulangerie ou un food truck\u00a0?",
        a: "Oui. Changez les lignes de la feuille Budget\u00a0: un pétrin pour une boulangerie, un véhicule pour un food truck. Le calcul reste le même.",
      },
      {
        q: "Combien faut-il d'apport pour ouvrir un restaurant\u00a0?",
        a: "Cela dépend de la banque et du projet. Dans l'exemple, l'apport couvre 40\u00a0% du total, mais ce n'est pas une règle. Posez la question à votre banque avant de signer un bail.",
      },
      {
        q: "Les montants d'exemple sont-ils réalistes\u00a0?",
        a: "Ils servent à montrer le calcul, rien de plus. Remplacez chaque ligne par un devis ou une facture avant de prendre une décision.",
      },
    ],
    cta: {
      title: "Ouvrez avec une caisse déjà prête",
      text: "Créez votre page menu gratuitement pendant les travaux, puis ajoutez la caisse le jour de l'ouverture.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "cafe-start-up-costs",
    locale: "en",
    group: "opening-budget",
    kind: "tool",
    tool: "template",
    template: previews["cafe-start-up-costs"],
    metaTitle: "Cafe Start-Up Costs: Free Excel Template",
    metaDescription:
      "Free cafe start-up costs template in Excel: opening budget, 12-month forecast, break-even customers per day and funding summary for a cafe or restaurant.",
    eyebrow: "Free Excel template",
    h1: "Cafe start-up costs: free Excel budget and forecast",
    lede: "List what you must pay before you open, estimate your customers per day, and the file works out the total to finance, your first twelve months and how many customers you need to break even.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the file" },
      {
        type: "p",
        text: "The Start-up costs sheet has sixteen costs already named, from the rental bond to opening stock, with a column for your estimate, one for the signed quote and one for what you have paid. Forecast covers twelve months. Summary shows the numbers a lender looks at first.",
      },
      {
        type: "list",
        items: [
          "The total to finance, your own money, the loan, and what is still missing",
          "The monthly sales you need to cover all your costs",
          "The same break-even point in customers per day, which is easier to picture",
          "The first month with money left over",
          "Red months, when your cash goes below zero",
        ],
      },
      {
        type: "p",
        text: "The amounts already in the file are examples that show how the maths works. They are not market averages: a corner shop in Melbourne and a coffee van in Cairns have little in common.",
      },
      { type: "h2", text: "What it costs to open a café: the list" },
      {
        type: "p",
        text: "Most budgets miss the same lines. Premises means bond, legal advice and sometimes the purchase of an existing business. Fit-out means power, plumbing, extraction and signage. Equipment is more than the coffee machine: count the grinder, fridges, dishwasher, furniture and the till. Opening means registration, council approvals, insurance, training, first stock and marketing. Then keep cash aside, because rent and wages start before the customers do.",
      },
      { type: "h2", text: "How to fill in your café budget" },
      {
        type: "steps",
        items: [
          {
            title: "Get three quotes for the big items",
            text: "Fit-out, extraction and kitchen equipment are where budgets slip. Type the signed quote in its column and it replaces the estimate.",
          },
          {
            title: "Count customers, not revenue",
            text: "Sit across the road on a Tuesday and a Saturday. Count who walks past and who goes in next door.",
          },
          {
            title: "Set an average spend excluding tax",
            text: "Take your menu and write three realistic orders. If GST is in your prices, take it out first.",
          },
          {
            title: "Add every monthly cost",
            text: "Rent, wages and super, power, insurance, software, loan repayments. Remember to pay yourself.",
          },
          {
            title: "Test a bad year",
            text: "Copy the file and remove 30% of the customers. See how many months your cash lasts.",
          },
        ],
      },
      { type: "h2", text: "Break-even, with an example" },
      {
        type: "callout",
        text: "Fixed costs of $14,400 a month and food and drink at 30% of sales mean every dollar sold leaves $0.70 to pay the bills. You need 14,400 ÷ 0.70, or about $20,600 of sales. At $12 a customer and 26 days open, that is 66 customers a day.",
      },
      { type: "h2", text: "Turning it into a café business plan" },
      {
        type: "p",
        text: "A spreadsheet is half of a business plan. Add two or three pages that say who you are, what you sell, to whom, who you compete with and why this site. Attach the lease, the quotes and your menu with prices. Then have an accountant read it before you sign anything.",
      },
      {
        type: "p",
        text: "In Australia, check early with your local council how to register a food business and which approvals the site needs. These take longer than most people plan for.",
      },
      { type: "h2", text: "On opening day" },
      {
        type: "p",
        text: "Keep using the forecast after you open: each Monday, compare your real customers with the line you planned. Epidom gives you those numbers without copying them. The menu page with a QR code is free, and the till runs on the tablet or phone you already have, from $14.99 a month with a 14-day trial.",
      },
    ],
    faqs: [
      {
        q: "Is this café start-up costs template free?",
        a: "Yes. The Excel file downloads without an account or an email address. It also opens in Google Sheets and LibreOffice.",
      },
      {
        q: "How much does it cost to open a café?",
        a: "It depends on the site, the state of the premises and whether you buy equipment new or used, so we do not give an average. The template lists what to ask quotes for, and adds them up.",
      },
      {
        q: "Can I use it for a restaurant, bakery or food truck?",
        a: "Yes. Change the lines on the first sheet: a dough mixer for a bakery, a vehicle for a food truck. The maths stays the same.",
      },
      {
        q: "How much cash should I keep in reserve?",
        a: "Look at the red months on Forecast. Your reserve should cover the lowest point of the last line, with some room for a late opening.",
      },
    ],
    cta: {
      title: "Open with the till ready",
      text: "Make your free menu page during the fit-out, then add the till on opening day.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "modal-buka-cafe",
    locale: "id",
    group: "opening-budget",
    kind: "tool",
    tool: "template",
    template: previews["modal-buka-cafe"],
    metaTitle: "Modal Buka Cafe: Template Excel Gratis",
    metaDescription:
      "Hitung modal buka cafe dengan template Excel gratis: rincian biaya awal, proyeksi 12 bulan, titik impas (BEP) per hari, dan ringkasan modal serta pinjaman.",
    eyebrow: "Template Excel gratis",
    h1: "Modal buka cafe: template Excel gratis untuk menghitungnya",
    lede: "Tulis semua yang harus dibayar sebelum buka, perkirakan pelanggan per hari, dan file ini menghitung total modal, dua belas bulan pertama, dan jumlah pelanggan yang dibutuhkan supaya tidak rugi.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi file template" },
      {
        type: "p",
        text: "Sheet Modal awal berisi enam belas pengeluaran yang sudah diberi nama, dari sewa tempat sampai stok awal, dengan kolom perkiraan, penawaran final, dan yang sudah dibayar. Proyeksi mencakup dua belas bulan. Ringkasan menampilkan angka yang biasanya ditanya pemodal atau bank.",
      },
      {
        type: "list",
        items: [
          "Total modal, modal sendiri, pinjaman, dan yang masih kurang",
          "Omzet titik impas (BEP) per bulan",
          "BEP dalam jumlah pelanggan per hari, supaya mudah dibayangkan",
          "Bulan pertama saat ada sisa uang",
          "Bulan merah, saat kas turun di bawah nol",
        ],
      },
      {
        type: "p",
        text: "Angka yang sudah terisi hanya contoh untuk menunjukkan cara hitungnya. Itu bukan rata-rata pasar: kafe di Canggu dan kedai kopi di kota kecil sangat berbeda.",
      },
      { type: "h2", text: "Rincian biaya buka cafe yang sering terlupa" },
      {
        type: "p",
        text: "Banyak orang hanya menghitung mesin kopi dan sewa. Padahal ada notaris, tambah daya listrik, saluran air, exhaust, papan nama, meja kursi, izin, printer struk, dan stok awal. Setelah buka, gaji dan listrik tetap jalan walaupun tempatnya masih sepi. Karena itu ada kelompok Kas cadangan.",
      },
      { type: "h2", text: "Cara menghitung modal usaha cafe" },
      {
        type: "steps",
        items: [
          {
            title: "Minta tiga penawaran untuk biaya besar",
            text: "Renovasi, listrik, dan mesin kopi paling sering melewati anggaran. Ketik penawaran final di kolomnya, dan angka itu menggantikan perkiraan.",
          },
          {
            title: "Hitung orang, bukan omzet",
            text: "Duduk di seberang lokasi pada hari Selasa dan Sabtu. Hitung yang lewat dan yang masuk ke tempat sebelah.",
          },
          {
            title: "Tentukan rata-rata belanja",
            text: "Ambil menu Anda dan tulis tiga pesanan yang masuk akal, lalu ambil tengahnya.",
          },
          {
            title: "Masukkan semua biaya bulanan",
            text: "Sewa dibagi per bulan, gaji, listrik, internet, aplikasi, cicilan. Jangan lupa gaji untuk Anda sendiri.",
          },
          {
            title: "Coba skenario buruk",
            text: "Salin file dan kurangi pelanggan 30%. Lihat berapa bulan kas Anda bertahan.",
          },
        ],
      },
      { type: "h2", text: "Contoh menghitung BEP cafe" },
      {
        type: "callout",
        text: "Biaya tetap Rp 20.000.000 per bulan dan bahan baku 35% dari omzet. Setiap Rp 1.000 penjualan menyisakan Rp 650 untuk membayar biaya tetap. Jadi omzet yang dibutuhkan 20.000.000 ÷ 0,65, sekitar Rp 30.800.000. Dengan belanja rata-rata Rp 35.000 dan 26 hari buka, itu 34 pelanggan per hari.",
      },
      { type: "h2", text: "Izin yang perlu disiapkan" },
      {
        type: "p",
        text: "Mulai dari Nomor Induk Berusaha (NIB) melalui sistem OSS. Setelah itu tanyakan ke dinas kesehatan setempat tentang Sertifikat Laik Higiene Sanitasi, dan ke pemerintah daerah tentang pajak restoran. Aturannya berbeda di setiap daerah, dan prosesnya sering lebih lama dari perkiraan, jadi mulai sebelum renovasi selesai.",
      },
      { type: "h2", text: "Setelah buka" },
      {
        type: "p",
        text: "Proyeksi tetap berguna setelah buka: setiap Senin, bandingkan jumlah pelanggan sebenarnya dengan angka rencana. Epidom memberi angka itu tanpa perlu disalin. Halaman menu dengan QR code gratis, dan kasirnya berjalan di tablet atau HP yang sudah Anda punya, mulai Rp 229.000 per bulan dengan uji coba 14 hari.",
      },
    ],
    faqs: [
      {
        q: "Apakah template ini gratis?",
        a: "Ya. File Excel bisa diunduh tanpa akun dan tanpa email, dan bisa dibuka juga di Google Sheets dan LibreOffice.",
      },
      {
        q: "Berapa modal buka cafe kecil?",
        a: "Tergantung lokasi, kondisi tempat, dan apakah peralatannya baru atau bekas, jadi kami tidak memberi angka rata-rata. Template ini mendaftar biaya yang perlu Anda tanyakan harganya, lalu menjumlahkannya.",
      },
      {
        q: "Bisa dipakai untuk restoran, toko roti, atau warung?",
        a: "Bisa. Ubah baris di sheet pertama, misalnya mixer adonan untuk toko roti. Cara hitungnya tetap sama.",
      },
      {
        q: "Apa bedanya BEP dan balik modal?",
        a: "BEP adalah titik saat penjualan bulan itu menutup semua biaya bulan itu. Balik modal lebih lama: saat total sisa uang setiap bulan sudah sama dengan modal awal yang Anda keluarkan.",
      },
    ],
    cta: {
      title: "Buka dengan kasir yang sudah siap",
      text: "Buat halaman menu gratis selama renovasi, lalu tambahkan kasir saat hari pembukaan.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "cafe-start-up-costs-th",
    locale: "th",
    group: "opening-budget",
    kind: "tool",
    tool: "template",
    template: previews["cafe-start-up-costs-th"],
    metaTitle: "งบเปิดร้านกาแฟ: เทมเพลต Excel ฟรี",
    metaDescription:
      "เทมเพลต Excel ฟรีสำหรับคำนวณเงินลงทุนเปิดร้านกาแฟและร้านอาหาร มีงบก่อนเปิดร้าน ประมาณการ 12 เดือน จุดคุ้มทุนต่อวัน และสรุปเงินกู้",
    eyebrow: "เทมเพลต Excel ฟรี",
    h1: "งบเปิดร้านกาแฟและร้านอาหาร: เทมเพลต Excel ฟรี",
    lede: "ใส่รายการที่ต้องจ่ายก่อนเปิดร้าน ประมาณจำนวนลูกค้าต่อวัน แล้วไฟล์จะคำนวณเงินลงทุนรวม ผลของสิบสองเดือนแรก และจำนวนลูกค้าที่ต้องมีเพื่อไม่ให้ขาดทุน",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้าเงินลงทุนมีรายการที่ตั้งชื่อไว้ให้แล้วสิบหกรายการ ตั้งแต่เงินประกันค่าเช่าจนถึงสต็อกแรกเข้า มีช่องสำหรับประมาณการ ราคาที่ตกลงแล้ว และที่จ่ายไปแล้ว หน้าประมาณการครอบคลุมสิบสองเดือน ส่วนหน้าสรุปแสดงตัวเลขที่ผู้ให้กู้มักถามเป็นอย่างแรก",
      },
      {
        type: "list",
        items: [
          "เงินที่ต้องใช้ทั้งหมด เงินของคุณเอง เงินกู้ และส่วนที่ยังขาด",
          "ยอดขายต่อเดือนที่ต้องได้เพื่อครอบคลุมค่าใช้จ่าย",
          "จุดคุ้มทุนเป็นจำนวนลูกค้าต่อวัน ซึ่งนึกภาพได้ง่ายกว่า",
          "เดือนแรกที่มีเงินเหลือ",
          "เดือนสีแดง เมื่อเงินสดต่ำกว่าศูนย์",
        ],
      },
      {
        type: "p",
        text: "ตัวเลขที่ใส่ไว้เป็นเพียงตัวอย่างเพื่อแสดงวิธีคำนวณ ไม่ใช่ค่าเฉลี่ยของตลาด ร้านในห้างกรุงเทพฯ กับรถกาแฟในต่างจังหวัดใช้เงินต่างกันมาก",
      },
      { type: "h2", text: "ค่าใช้จ่ายที่คนมักลืม" },
      {
        type: "p",
        text: "หลายคนนับแค่เครื่องชงกาแฟกับค่าเช่า แต่ยังมีระบบไฟฟ้า ประปา ระบบดูดควัน ป้ายร้าน โต๊ะเก้าอี้ ใบอนุญาต ประกันภัย เครื่องพิมพ์ใบเสร็จ และสต็อกแรกเข้า หลังเปิดร้านค่าแรงและค่าไฟเริ่มทันทีแม้ลูกค้ายังน้อย จึงต้องมีเงินสำรอง",
      },
      { type: "h2", text: "วิธีคำนวณเงินลงทุนทีละขั้น" },
      {
        type: "steps",
        items: [
          {
            title: "ขอใบเสนอราคาสามเจ้าสำหรับรายการใหญ่",
            text: "งานตกแต่ง ระบบไฟ และเครื่องครัวมักเกินงบ เมื่อตกลงราคาแล้วให้พิมพ์ในช่องของมัน ไฟล์จะใช้ตัวเลขนั้นแทนประมาณการ",
          },
          {
            title: "นับลูกค้า ไม่ใช่นับยอดขาย",
            text: "นั่งตรงข้ามทำเลในวันอังคารและวันเสาร์ นับคนที่เดินผ่านและคนที่เข้าร้านข้างเคียง",
          },
          {
            title: "กำหนดยอดเฉลี่ยต่อคน",
            text: "นำเมนูของคุณมาลองเขียนออเดอร์ที่เป็นไปได้สามแบบ แล้วหาค่ากลาง",
          },
          {
            title: "ใส่ค่าใช้จ่ายรายเดือนให้ครบ",
            text: "ค่าเช่า ค่าแรง ค่าไฟ อินเทอร์เน็ต โปรแกรม ค่างวดเงินกู้ และอย่าลืมเงินเดือนของตัวเอง",
          },
          {
            title: "ลองกรณีที่แย่",
            text: "ทำสำเนาไฟล์แล้วลดลูกค้าลง 30% ดูว่าเงินสดอยู่ได้กี่เดือน",
          },
        ],
      },
      { type: "h2", text: "ตัวอย่างการหาจุดคุ้มทุน" },
      {
        type: "callout",
        text: "ค่าใช้จ่ายคงที่เดือนละ 92,000 บาท และค่าวัตถุดิบ 35% ของยอดขาย ทุก 100 บาทที่ขายได้จะเหลือ 65 บาทไว้จ่ายค่าใช้จ่ายคงที่ จึงต้องขายให้ได้ 92,000 ÷ 0.65 หรือประมาณ 141,500 บาท ถ้าลูกค้าใช้จ่ายเฉลี่ยคนละ 120 บาทและเปิด 26 วัน เท่ากับ 46 คนต่อวัน",
      },
      { type: "h2", text: "เรื่องใบอนุญาต" },
      {
        type: "p",
        text: "สอบถามสำนักงานเขตหรือเทศบาลในพื้นที่ตั้งแต่เนิ่น ๆ ว่าร้านของคุณต้องแจ้งหรือขออนุญาตอะไรบ้าง ทั้งเรื่องสถานที่จำหน่ายอาหาร ป้าย และการขายเครื่องดื่มแอลกอฮอล์ ขั้นตอนมักนานกว่าที่คิด จึงควรเริ่มก่อนตกแต่งร้านเสร็จ",
      },
      { type: "h2", text: "หลังเปิดร้านแล้ว" },
      {
        type: "p",
        text: "ประมาณการยังมีประโยชน์หลังเปิดร้าน ทุกวันจันทร์ให้เทียบจำนวนลูกค้าจริงกับที่วางแผนไว้ Epidom ให้ตัวเลขเหล่านี้โดยไม่ต้องคัดลอกเอง หน้าเมนูพร้อม QR ใช้ฟรี และ POS ทำงานบนแท็บเล็ตหรือมือถือที่คุณมีอยู่แล้ว เริ่มต้น $14.99 ต่อเดือน ทดลองใช้ 14 วัน",
      },
    ],
    faqs: [
      {
        q: "เทมเพลตนี้ฟรีไหม",
        a: "ฟรี ดาวน์โหลดไฟล์ Excel ได้โดยไม่ต้องมีบัญชีและไม่ต้องให้อีเมล เปิดใน Google Sheets และ LibreOffice ได้ด้วย",
      },
      {
        q: "เปิดร้านกาแฟใช้เงินเท่าไร",
        a: "ขึ้นอยู่กับทำเล สภาพของสถานที่ และการซื้ออุปกรณ์ใหม่หรือมือสอง เราจึงไม่ให้ตัวเลขเฉลี่ย เทมเพลตนี้บอกว่าต้องขอราคาอะไรบ้าง แล้วรวมยอดให้",
      },
      {
        q: "ใช้กับร้านอาหาร ร้านเบเกอรี หรือฟู้ดทรักได้ไหม",
        a: "ได้ เปลี่ยนรายการในหน้าแรก เช่น เครื่องนวดแป้งสำหรับร้านเบเกอรี หรือรถสำหรับฟู้ดทรัก วิธีคำนวณเหมือนเดิม",
      },
      {
        q: "ควรมีเงินสำรองเท่าไร",
        a: "ดูเดือนสีแดงในหน้าประมาณการ เงินสำรองควรครอบคลุมจุดที่ต่ำที่สุดของแถวสุดท้าย และเผื่อกรณีเปิดร้านช้ากว่ากำหนด",
      },
    ],
    cta: {
      title: "เปิดร้านพร้อม POS ที่ใช้ได้เลย",
      text: "สร้างหน้าเมนูฟรีระหว่างตกแต่งร้าน แล้วเพิ่ม POS ในวันเปิดร้าน",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
