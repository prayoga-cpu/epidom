import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const recipeCostingTemplatePages: LandingPage[] = [
  {
    slug: "fiche-technique-cuisine-excel",
    locale: "fr",
    group: "recipe-costing-template",
    kind: "tool",
    tool: "template",
    template: previews["fiche-technique-cuisine-excel"],
    metaTitle: "Fiche technique cuisine Excel gratuite",
    metaDescription:
      "Fiche technique de cuisine sur Excel, gratuite et sans inscription\u00a0: ingrédients, pertes, coût par portion, prix conseillé et coût matière de 10 plats.",
    eyebrow: "Modèle Excel gratuit",
    h1: "Fiche technique de cuisine\u00a0: modèle Excel gratuit",
    lede: "Tapez vos prix d'achat une seule fois, choisissez les ingrédients dans une liste, et la feuille calcule le coût par portion, le prix conseillé et le coût matière. Le fichier est prêt pour dix plats, avec une quiche lorraine en exemple.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le modèle" },
      {
        type: "p",
        text: "Le fichier a quatre parties. La feuille Ingrédients garde vos prix d'achat, avec le contenu du colis et l'unité. Dix feuilles Fiche accueillent un plat chacune. La Synthèse met tous les plats côte à côte et marque en rouge ceux qui dépassent votre objectif. L'Aide rappelle le mode d'emploi.",
      },
      {
        type: "list",
        items: [
          "Une liste de 300 ingrédients au maximum, avec le fournisseur et la date du dernier prix relevé",
          "Des quantités en grammes, millilitres ou pièces",
          "Une colonne de perte pour l'épluchage et le parage",
          "Le taux de TVA et le prix à la carte, pour comparer hors taxe avec hors taxe",
          "Le prix conseillé, calculé à partir de votre objectif de coût matière",
        ],
      },
      { type: "h2", text: "Remplir une fiche technique, étape par étape" },
      {
        type: "steps",
        items: [
          {
            title: "Notez vos prix d'achat",
            text: "Prenez la dernière facture. Un sac de farine de 25 kg s'écrit 25000 g, un bidon de 5 litres 5000 ml.",
          },
          {
            title: "Pesez, n'estimez pas",
            text: "Préparez le plat une fois avec une balance. C'est souvent là que l'on découvre que la portion réelle dépasse celle de la recette.",
          },
          {
            title: "Ajoutez la perte",
            text: "Si vous jetez 200 g d'épluchures sur un kilo de carottes, la perte est de 20\u00a0%. Il faut donc acheter plus que ce que vous servez.",
          },
          {
            title: "Indiquez les portions et l'emballage",
            text: "Une barquette, un gobelet ou un sac de livraison coûtent de l'argent à chaque vente. Comptez-les.",
          },
          {
            title: "Comparez avec votre carte",
            text: "Saisissez votre prix TTC. La case du coût matière devient verte ou rouge selon votre objectif.",
          },
        ],
      },
      { type: "h2", text: "Le calcul, avec un exemple" },
      {
        type: "callout",
        text: "Une quiche lorraine pour 8 parts\u00a0: 250 g de pâte, 200 g de lardons, 4 œufs et 40 cl de crème coûtent 5,35\u00a0€, soit 0,67\u00a0€ la part. Vendue 4,50\u00a0€ TTC avec 10\u00a0% de TVA, elle rapporte 4,09\u00a0€ hors taxe. Le coût matière est de 0,67 ÷ 4,09, soit environ 16\u00a0%.",
      },
      {
        type: "p",
        text: "Le piège classique est de diviser par le prix TTC. La TVA ne vous appartient pas\u00a0: le coût matière se calcule toujours sur le prix hors taxe. Le modèle le fait pour vous.",
      },
      { type: "h2", text: "Quel objectif de coût matière choisir\u00a0?" },
      {
        type: "p",
        text: "Le fichier part de 30\u00a0%, une valeur que vous pouvez changer sur chaque fiche. Un plat de viande sera souvent au-dessus, une boisson ou un dessert en dessous. Regardez aussi la marge en euros\u00a0: un plat à 35\u00a0% qui laisse 12\u00a0€ par assiette rapporte plus qu'un plat à 20\u00a0% qui en laisse 4.",
      },
      { type: "h2", text: "Quand le tableur ne suffit plus" },
      {
        type: "p",
        text: "Une fiche Excel est juste le jour où vous la remplissez. Ensuite les prix bougent, et la feuille ne sait pas ce que vous avez vendu. Dans Epidom, la recette est reliée à la carte\u00a0: le coût de revient suit le prix des ingrédients, et chaque vente en caisse retire les quantités du stock. La gestion du stock et des recettes fait partie du plan Operations, à 27,99\u00a0€ par mois hors taxe.",
      },
    ],
    faqs: [
      {
        q: "Cette fiche technique est-elle vraiment gratuite\u00a0?",
        a: "Oui. Le fichier se télécharge sans compte et sans adresse e-mail. Vous pouvez le modifier, le copier et le partager avec votre équipe.",
      },
      {
        q: "Fonctionne-t-elle dans Google Sheets ou LibreOffice\u00a0?",
        a: "C'est un fichier .xlsx standard, sans macro. Dans Google Sheets, importez-le depuis Google Drive, puis ouvrez-le. Dans LibreOffice, ouvrez-le directement.",
      },
      {
        q: "Comment ajouter un onzième plat\u00a0?",
        a: "Copiez une feuille Fiche vide\u00a0: clic droit sur l'onglet, puis Déplacer ou copier, et cochez Créer une copie. La Synthèse lit les dix premières fiches\u00a0; ajoutez-y une ligne pour la nouvelle.",
      },
      {
        q: "Fiche technique ou fiche recette, quelle différence\u00a0?",
        a: "La fiche recette explique comment préparer le plat. La fiche technique ajoute les quantités exactes, les pertes et les coûts. On utilise souvent les deux ensemble en cuisine.",
      },
    ],
    cta: {
      title: "Vos fiches techniques, reliées à la caisse",
      text: "Le coût de revient suit vos prix d'achat, et le stock baisse à chaque vente. Comparez les plans et choisissez celui qui vous convient.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "recipe-costing-template",
    locale: "en",
    group: "recipe-costing-template",
    kind: "tool",
    tool: "template",
    template: previews["recipe-costing-template"],
    metaTitle: "Free Recipe Costing Template (Excel)",
    metaDescription:
      "Free recipe costing template for Excel and Google Sheets: ingredient prices, trim loss, cost per portion, suggested price and food cost for 10 dishes.",
    eyebrow: "Free Excel template",
    h1: "Recipe costing template: free Excel download",
    lede: "Type your purchase prices once, pick ingredients from a list, and the sheet works out cost per portion, a suggested menu price and food cost percentage. It is ready for ten dishes, with avocado toast filled in as an example.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the file" },
      {
        type: "p",
        text: "There are four parts. The Ingredients sheet holds what you pay, what the pack contains and the unit. Ten Recipe sheets take one dish each. Summary puts every dish side by side and marks in red the ones above your target. Help explains how to fill it in.",
      },
      {
        type: "list",
        items: [
          "Up to 300 ingredients, with the supplier and the date you last checked the price",
          "Quantities in grams, millilitres or pieces",
          "A trim loss column for peeling and trimming",
          "Your tax rate and menu price, so cost and price are compared excluding tax",
          "A suggested price worked out from your target food cost",
        ],
      },
      { type: "h2", text: "How to cost a recipe, step by step" },
      {
        type: "steps",
        items: [
          {
            title: "Write down what you pay",
            text: "Use the last invoice. A 12.5 kg bag of flour is 12500 g, a 2 litre bottle of milk is 2000 ml.",
          },
          {
            title: "Weigh it, do not guess",
            text: "Make the dish once with a scale on the bench. This is often when an owner finds the real portion is bigger than the recipe.",
          },
          {
            title: "Add trim loss",
            text: "If 100 g of a 1 kg box of avocados ends up in the bin, trim loss is 10%. You have to buy more than you serve.",
          },
          {
            title: "Enter portions and packaging",
            text: "A takeaway cup, lid or box costs money on every sale. Count it.",
          },
          {
            title: "Compare with your menu",
            text: "Type your menu price. The food cost cell turns green or red against your target.",
          },
        ],
      },
      { type: "h2", text: "The maths, with an example" },
      {
        type: "callout",
        text: "Avocado toast with eggs: two slices of sourdough at $0.70, one avocado at $2.00 with 10% trim loss, two eggs at $0.40 and 30 g of feta cost $4.90. On the menu at $19.00 with 10% GST included, you keep $17.27. Food cost is 4.90 ÷ 17.27, or about 28%.",
      },
      {
        type: "p",
        text: "The usual mistake is dividing by the price the customer pays. The tax in that price is not yours, so food cost is always worked out on the price excluding tax. The template does this for you. If your menu prices do not include tax, as in the United States, set the tax rate to 0%.",
      },
      { type: "h2", text: "What food cost should you aim for?" },
      {
        type: "p",
        text: "The file starts at 30%, and you can change it on every recipe. A steak will often sit above it and a coffee below. Look at the margin in dollars too: a dish at 35% that leaves $14 on each plate earns more than a dish at 20% that leaves $6.",
      },
      {
        type: "p",
        text: "A target also depends on the rest of your costs. A small café paying high rent needs more margin on each plate than a kitchen doing takeaway from a cheap unit. Start with one number for the whole menu, look at the Summary sheet after ten dishes, then set a different target for drinks, food and desserts.",
      },
      { type: "h2", text: "When a spreadsheet stops being enough" },
      {
        type: "p",
        text: "A costing sheet is right on the day you fill it in. After that prices move, and the file does not know what you sold. In Epidom the recipe is linked to the menu: cost follows your ingredient prices, and each sale at the till takes the quantities out of stock. Stock and recipes are part of the Operations plan, from $29.99 a month.",
      },
    ],
    faqs: [
      {
        q: "Is this recipe costing template really free?",
        a: "Yes. It downloads without an account or an email address. You can change it, copy it and share it with your team.",
      },
      {
        q: "Does it work in Google Sheets?",
        a: "It is a standard .xlsx file with no macros. Upload it to Google Drive and open it with Google Sheets. It also opens in LibreOffice.",
      },
      {
        q: "How do I cost more than ten dishes?",
        a: "Duplicate an empty Recipe sheet, then add a line for it on Summary. You can also keep one file per menu: breakfast, lunch, drinks.",
      },
      {
        q: "How often should I update the prices?",
        a: "Check your ten most expensive ingredients every month, and the rest when a supplier sends a new price list. Change the price once on the Ingredients sheet and every recipe follows.",
      },
    ],
    cta: {
      title: "Recipe costs that follow your prices",
      text: "In Epidom, cost per dish follows what you pay and stock goes down with every sale. Compare the plans and pick the one that fits.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "template-hpp-excel",
    locale: "id",
    group: "recipe-costing-template",
    kind: "tool",
    tool: "template",
    template: previews["template-hpp-excel"],
    metaTitle: "Template HPP Excel Gratis untuk Kafe dan Resto",
    metaDescription:
      "Template HPP Excel gratis tanpa daftar: harga bahan, susut, HPP per porsi, saran harga jual, dan food cost untuk 10 menu. Contoh es kopi susu gula aren.",
    eyebrow: "Template Excel gratis",
    h1: "Template HPP Excel gratis untuk kafe dan restoran",
    lede: "Ketik harga beli bahan satu kali, pilih bahan dari daftar, dan file ini menghitung HPP per porsi, saran harga jual, serta food cost. Siap untuk sepuluh menu, dengan contoh es kopi susu gula aren.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi file template" },
      {
        type: "p",
        text: "Ada empat bagian. Sheet Bahan menyimpan harga beli, isi kemasan, dan satuannya. Sepuluh sheet Resep masing-masing untuk satu menu. Ringkasan menampilkan semua menu berdampingan dan memberi warna merah pada menu yang melewati target. Bantuan berisi cara pakai.",
      },
      {
        type: "list",
        items: [
          "Sampai 300 bahan, lengkap dengan pemasok dan tanggal harga terakhir dicek",
          "Takaran dalam gram, mililiter, atau pcs",
          "Kolom susut untuk bahan yang dikupas atau terbuang sebagian",
          "Biaya kemasan per porsi: gelas, tutup, sedotan, kotak",
          "Saran harga jual dari target food cost Anda",
        ],
      },
      { type: "h2", text: "Cara menghitung HPP dengan template ini" },
      {
        type: "steps",
        items: [
          {
            title: "Catat harga beli",
            text: "Ambil dari nota terakhir. Kopi 1 kg ditulis 1000 g, susu 1 liter ditulis 1000 ml.",
          },
          {
            title: "Timbang, jangan dikira-kira",
            text: "Buat menunya satu kali dengan timbangan. Di sini sering terlihat takaran sebenarnya lebih banyak dari resep.",
          },
          {
            title: "Isi susut",
            text: "Kalau dari 1 kg wortel terbuang 200 g kulitnya, susutnya 20%. Artinya Anda harus membeli lebih banyak dari yang disajikan.",
          },
          {
            title: "Tambahkan kemasan",
            text: "Gelas, tutup, dan sedotan keluar uang di setiap penjualan. Masukkan ke kolom kemasan per porsi.",
          },
          {
            title: "Bandingkan dengan harga jual",
            text: "Ketik harga di menu. Sel food cost menjadi hijau atau merah sesuai target Anda.",
          },
        ],
      },
      { type: "h2", text: "Contoh hitungan HPP es kopi susu" },
      {
        type: "callout",
        text: "18 g kopi (Rp 280.000 per kg) = Rp 5.040, 150 ml susu (Rp 20.000 per liter) = Rp 3.000, 20 ml sirup gula aren (Rp 50.000 per liter) = Rp 1.000, dan kemasan Rp 1.500. HPP = Rp 10.540. Dijual Rp 28.000, laba kotornya Rp 17.460 dan food cost sekitar 38%.",
      },
      {
        type: "p",
        text: "Dengan target 35%, file ini menyarankan harga sekitar Rp 30.100. Anda tidak harus menaikkan harga: bisa juga mencari pemasok kopi lain, mengurangi takaran susu, atau mengganti gelas. Yang penting, keputusan diambil dari angka.",
      },
      { type: "h2", text: "Harga jual dengan atau tanpa pajak" },
      {
        type: "p",
        text: "Banyak tempat makan menambahkan PB1 di struk, jadi harga di menu belum termasuk pajak. Kalau begitu, biarkan kolom pajak 0%. Kalau harga di menu sudah termasuk pajak, isi tarif daerah Anda supaya food cost dihitung dari uang yang benar-benar Anda terima.",
      },
      { type: "h2", text: "Kapan Excel tidak cukup lagi" },
      {
        type: "p",
        text: "Hitungan di Excel benar pada hari Anda mengisinya. Setelah itu harga bahan berubah, dan file tidak tahu berapa gelas yang terjual. Di Epidom, resep terhubung ke menu: HPP mengikuti harga bahan, dan setiap penjualan di kasir mengurangi stok. Stok dan resep ada di paket Operations, mulai Rp 459.000 per bulan.",
      },
    ],
    faqs: [
      {
        q: "Apakah template HPP ini benar-benar gratis?",
        a: "Ya. Anda bisa langsung mengunduh tanpa membuat akun dan tanpa email. File boleh diubah, disalin, dan dibagikan ke tim.",
      },
      {
        q: "Bisa dibuka di Google Sheets?",
        a: "Bisa. Ini file .xlsx biasa tanpa makro. Unggah ke Google Drive lalu buka dengan Google Sheets. File juga bisa dibuka di LibreOffice.",
      },
      {
        q: "Apakah gaji karyawan dan sewa masuk HPP?",
        a: "Di template ini tidak. HPP per porsi hanya berisi bahan dan kemasan, supaya mudah dibandingkan antar menu. Gaji, sewa, dan listrik dihitung terpisah dan harus tertutup oleh laba kotor semua penjualan.",
      },
      {
        q: "Berapa target food cost yang wajar?",
        a: "File ini mulai dari 35% dan bisa Anda ubah di setiap resep. Makanan berbahan daging biasanya di atas minuman. Lihat juga laba kotor dalam rupiah, bukan hanya persennya.",
      },
    ],
    cta: {
      title: "HPP yang mengikuti harga bahan",
      text: "Di Epidom, HPP setiap menu ikut berubah saat harga beli berubah, dan stok berkurang di setiap penjualan. Bandingkan paketnya.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "recipe-costing-template-th",
    locale: "th",
    group: "recipe-costing-template",
    kind: "tool",
    tool: "template",
    template: previews["recipe-costing-template-th"],
    metaTitle: "เทมเพลตคำนวณต้นทุนอาหาร Excel ฟรี",
    metaDescription:
      "เทมเพลต Excel คำนวณต้นทุนอาหารฟรี ไม่ต้องสมัคร ใส่ราคาวัตถุดิบ ส่วนที่ตัดทิ้ง ได้ต้นทุนต่อที่ ราคาขายแนะนำ และเปอร์เซ็นต์ต้นทุน สำหรับ 10 เมนู",
    eyebrow: "เทมเพลต Excel ฟรี",
    h1: "เทมเพลตคำนวณต้นทุนอาหาร Excel ดาวน์โหลดฟรี",
    lede: "พิมพ์ราคาซื้อเพียงครั้งเดียว เลือกวัตถุดิบจากรายการ แล้วไฟล์จะคำนวณต้นทุนต่อที่ ราคาขายแนะนำ และเปอร์เซ็นต์ต้นทุนอาหารให้ รองรับสิบเมนู พร้อมตัวอย่างข้าวกะเพราหมูไข่ดาว",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "ไฟล์มีสี่ส่วน หน้าวัตถุดิบเก็บราคาที่คุณซื้อ ปริมาณต่อแพ็ก และหน่วย หน้าสูตรสิบหน้าใช้หน้าละหนึ่งเมนู หน้าสรุปนำทุกเมนูมาวางเทียบกันและทำเครื่องหมายสีแดงให้เมนูที่ต้นทุนเกินเป้า ส่วนหน้าวิธีใช้อธิบายการกรอกทีละขั้น",
      },
      {
        type: "list",
        items: [
          "วัตถุดิบได้สูงสุด 300 รายการ พร้อมชื่อผู้ขายและวันที่เช็กราคาล่าสุด",
          "ปริมาณเป็นกรัม มิลลิลิตร หรือชิ้น",
          "ช่องส่วนที่ตัดทิ้ง สำหรับการปอกและตัดแต่ง",
          "ค่าบรรจุภัณฑ์ต่อที่ เช่น กล่อง แก้ว ฝา",
          "ราคาขายแนะนำ คำนวณจากเป้าหมายต้นทุนอาหารของคุณ",
        ],
      },
      { type: "h2", text: "วิธีคำนวณต้นทุนอาหารทีละขั้น" },
      {
        type: "steps",
        items: [
          {
            title: "จดราคาที่ซื้อจริง",
            text: "ดูจากใบเสร็จล่าสุด ข้าวสาร 5 กิโลกรัมให้พิมพ์ 5000 g น้ำมัน 1 ลิตรให้พิมพ์ 1000 ml",
          },
          {
            title: "ชั่งจริง อย่ากะด้วยตา",
            text: "ทำเมนูนั้นหนึ่งครั้งโดยใช้ตาชั่ง หลายร้านพบตรงนี้ว่าปริมาณที่ตักจริงมากกว่าในสูตร",
          },
          {
            title: "ใส่ส่วนที่ตัดทิ้ง",
            text: "ถ้าผัก 1 กิโลกรัมต้องทิ้ง 200 กรัม ส่วนที่ตัดทิ้งคือ 20% แปลว่าคุณต้องซื้อมากกว่าที่เสิร์ฟ",
          },
          {
            title: "ใส่จำนวนที่เสิร์ฟและบรรจุภัณฑ์",
            text: "กล่องและถุงสำหรับเดลิเวอรีเป็นค่าใช้จ่ายทุกครั้งที่ขาย จึงต้องนับด้วย",
          },
          {
            title: "เทียบกับราคาในเมนู",
            text: "พิมพ์ราคาขาย ช่องต้นทุนอาหารจะเป็นสีเขียวหรือสีแดงตามเป้าที่คุณตั้งไว้",
          },
        ],
      },
      { type: "h2", text: "ตัวอย่างการคำนวณ" },
      {
        type: "callout",
        text: "ข้าวกะเพราหมูไข่ดาวหนึ่งจาน ใช้หมูสับ 120 กรัม ข้าวสาร 100 กรัม ใบกะเพรา 15 กรัม ไข่หนึ่งฟอง และน้ำมัน 15 มิลลิลิตร ต้นทุนรวมประมาณ 30.61 บาท ขายจานละ 95 บาทรวมภาษีมูลค่าเพิ่ม 7% ร้านได้รับ 88.79 บาท ต้นทุนอาหารจึงอยู่ที่ประมาณ 34%",
      },
      {
        type: "p",
        text: "ข้อผิดพลาดที่พบบ่อยคือการหารด้วยราคาที่ลูกค้าจ่าย ภาษีในราคานั้นไม่ใช่เงินของร้าน ต้นทุนอาหารจึงต้องคิดจากราคาก่อนภาษีเสมอ ไฟล์นี้คำนวณให้เอง หากร้านของคุณไม่ได้จดทะเบียนภาษีมูลค่าเพิ่ม ให้ใส่อัตราภาษีเป็น 0%",
      },
      { type: "h2", text: "ควรตั้งเป้าต้นทุนอาหารเท่าไร" },
      {
        type: "p",
        text: "ไฟล์ตั้งไว้ที่ 35% และคุณเปลี่ยนได้ในทุกสูตร เมนูเนื้อสัตว์มักสูงกว่านี้ ส่วนเครื่องดื่มมักต่ำกว่า ควรดูกำไรเป็นบาทด้วย เพราะเมนูที่ต้นทุนสูงแต่เหลือกำไรต่อจานมาก อาจดีกว่าเมนูที่ต้นทุนต่ำแต่เหลือเพียงไม่กี่บาท",
      },
      { type: "h2", text: "เมื่อไรที่ Excel ไม่พอแล้ว" },
      {
        type: "p",
        text: "ตัวเลขในไฟล์ถูกต้องในวันที่คุณกรอก หลังจากนั้นราคาวัตถุดิบเปลี่ยน และไฟล์ไม่รู้ว่าคุณขายไปกี่จาน ใน Epidom สูตรเชื่อมกับเมนู ต้นทุนเปลี่ยนตามราคาวัตถุดิบ และทุกครั้งที่ขายผ่าน POS ระบบจะตัดสต็อกตามสูตร สต็อกและสูตรอาหารอยู่ในแพ็กเกจ Operations ราคา $29.99 ต่อเดือน",
      },
    ],
    faqs: [
      {
        q: "เทมเพลตนี้ฟรีจริงหรือไม่",
        a: "ฟรีจริง ดาวน์โหลดได้ทันทีโดยไม่ต้องสร้างบัญชีและไม่ต้องให้อีเมล คุณแก้ไข คัดลอก และแบ่งให้ทีมใช้ได้",
      },
      {
        q: "เปิดใน Google Sheets ได้ไหม",
        a: "ได้ เป็นไฟล์ .xlsx ธรรมดาที่ไม่มีมาโคร อัปโหลดขึ้น Google Drive แล้วเปิดด้วย Google Sheets หรือเปิดด้วย LibreOffice ก็ได้",
      },
      {
        q: "ถ้ามีมากกว่าสิบเมนูต้องทำอย่างไร",
        a: "ทำสำเนาหน้าสูตรที่ยังว่าง แล้วเพิ่มหนึ่งแถวในหน้าสรุป หรือแยกไฟล์ตามหมวด เช่น อาหารจานเดียว เครื่องดื่ม ของหวาน",
      },
      {
        q: "ค่าแรงและค่าเช่ารวมอยู่ในต้นทุนนี้ไหม",
        a: "ไม่รวม ต้นทุนต่อที่ในไฟล์นี้มีเฉพาะวัตถุดิบและบรรจุภัณฑ์ เพื่อให้เทียบแต่ละเมนูได้ง่าย ค่าแรง ค่าเช่า และค่าไฟต้องคิดแยก และต้องครอบคลุมด้วยกำไรขั้นต้นของยอดขายทั้งหมด",
      },
    ],
    cta: {
      title: "ต้นทุนที่เปลี่ยนตามราคาวัตถุดิบ",
      text: "ใน Epidom ต้นทุนของแต่ละเมนูเปลี่ยนตามราคาที่คุณซื้อ และสต็อกลดลงทุกครั้งที่ขาย เปรียบเทียบแพ็กเกจแล้วเลือกที่เหมาะกับร้านของคุณ",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
