import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const stockCountPages: LandingPage[] = [
  {
    slug: "inventaire-restaurant-excel",
    locale: "fr",
    group: "stock-count",
    kind: "tool",
    tool: "template",
    template: previews["inventaire-restaurant-excel"],
    metaTitle: "Inventaire restaurant Excel\u00a0: modèle gratuit",
    metaDescription:
      "Modèle d'inventaire restaurant sur Excel, gratuit\u00a0: 400 produits, consommation, valeur du stock, quantités à commander et coût matière réel de la période.",
    eyebrow: "Modèle Excel gratuit",
    h1: "Inventaire restaurant\u00a0: modèle Excel gratuit",
    lede: "Comptez votre réserve, saisissez vos achats, et le fichier vous dit ce qui a été consommé, ce que vaut votre stock, ce qu'il faut commander et votre coût matière réel sur la période.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le modèle" },
      {
        type: "p",
        text: "La feuille Inventaire accueille 400 produits. Pour chacun, vous indiquez la catégorie, l'unité et le prix d'achat, puis trois quantités\u00a0: le stock de départ, les achats et le stock compté. La Synthèse regroupe le tout par catégorie et calcule votre coût matière.",
      },
      {
        type: "list",
        items: [
          "La quantité consommée et sa valeur, produit par produit",
          "La valeur du stock restant, utile à votre comptable en fin d'exercice",
          "La quantité à commander pour revenir au stock minimum",
          "Une alerte rouge quand une consommation est négative, signe d'une erreur de saisie",
        ],
      },
      { type: "h2", text: "Faire l'inventaire, étape par étape" },
      {
        type: "steps",
        items: [
          {
            title: "Choisissez un moment fixe",
            text: "Le dimanche soir après la fermeture, ou le lundi avant l'ouverture. Toujours le même, sinon les périodes ne se comparent pas.",
          },
          {
            title: "Rangez avant de compter",
            text: "Regroupez les produits identiques. Un sac ouvert au fond d'une étagère compte aussi.",
          },
          {
            title: "Comptez à deux",
            text: "Une personne compte, l'autre écrit. Suivez l'ordre des étagères, pas l'ordre alphabétique.",
          },
          {
            title: "Ajoutez les achats",
            text: "Reprenez les bons de livraison de la période, pas les commandes\u00a0: c'est ce qui est arrivé qui compte.",
          },
          {
            title: "Saisissez vos ventes hors taxe",
            text: "La Synthèse affiche alors votre coût matière réel.",
          },
        ],
      },
      { type: "h2", text: "Le calcul du coût matière réel" },
      {
        type: "callout",
        text: "Stock de départ + achats − stock compté = consommation. Exemple\u00a0: 6 kg de poulet au départ, 20 kg achetés et 5 kg comptés donnent 21 kg consommés. À 8,50\u00a0€ le kilo, cela fait 178,50\u00a0€.",
      },
      {
        type: "p",
        text: "Additionnez tous les produits, divisez par les ventes hors taxe de la même période, et vous avez votre coût matière réel. Comparez-le à celui de vos fiches techniques. Si les fiches annoncent 28\u00a0% et l'inventaire 34\u00a0%, six points partent en portions trop généreuses, en pertes, en repas du personnel ou en produits offerts.",
      },
      { type: "h2", text: "Chaque semaine ou chaque mois\u00a0?" },
      {
        type: "p",
        text: "Un inventaire complet par mois suffit à beaucoup de petites cuisines. Comptez en plus, chaque semaine, les dix produits qui pèsent le plus lourd dans vos achats, souvent la viande, le poisson, le fromage et l'alcool. Vous verrez un écart en sept jours au lieu de trente.",
      },
      {
        type: "p",
        text: "En France, une entreprise commerciale doit aussi faire un inventaire au moins une fois par an, à la clôture de l'exercice. Demandez à votre comptable le format qu'il attend.",
      },
      { type: "h2", text: "Quand passer à un stock qui se met à jour seul" },
      {
        type: "p",
        text: "Le tableur dit ce qui a disparu, mais pas quand ni pourquoi. Dans Epidom, chaque vente retire les ingrédients de la recette, les livraisons ajoutent leurs quantités et les pertes se notent avec un motif. L'inventaire sert alors à vérifier, plus à découvrir. Cette partie est dans le plan Operations, à 27,99\u00a0€ par mois hors taxe.",
      },
    ],
    faqs: [
      {
        q: "Ce modèle d'inventaire est-il gratuit\u00a0?",
        a: "Oui. Il se télécharge sans compte et sans adresse e-mail, et vous pouvez le modifier comme vous voulez.",
      },
      {
        q: "Comment commencer si je n'ai jamais fait d'inventaire\u00a0?",
        a: "Faites un premier comptage et inscrivez-le comme stock de départ. La consommation apparaîtra au deuxième comptage, une semaine ou un mois plus tard.",
      },
      {
        q: "Faut-il compter les produits entamés\u00a0?",
        a: "Oui, en estimant la quantité restante\u00a0: une demi-bouteille d'huile de 5 litres compte pour 2,5. L'important est de faire la même estimation à chaque fois.",
      },
      {
        q: "Comment passer à la période suivante\u00a0?",
        a: "Enregistrez une copie du fichier. Recopiez le stock compté dans le stock de départ avec un collage de valeurs, puis videz les achats et le stock compté.",
      },
    ],
    cta: {
      title: "Un stock qui baisse à chaque vente",
      text: "Recettes, livraisons et pertes dans le même outil que la caisse. Comparez les plans et choisissez celui qui vous convient.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-inventory-template",
    locale: "en",
    group: "stock-count",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-inventory-template"],
    metaTitle: "Free Restaurant Inventory Template (Excel)",
    metaDescription:
      "Free restaurant inventory template for Excel and Google Sheets: 400 items, usage, stock value, what to reorder and your real food cost for the period.",
    eyebrow: "Free Excel template",
    h1: "Restaurant inventory template: free Excel stocktake",
    lede: "Count your shelves, type in your purchases, and the file tells you what was used, what your stock is worth, what to order and your real food cost for the period.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the file" },
      {
        type: "p",
        text: "The Stock count sheet takes 400 items. For each one you give the category, unit and cost, then three quantities: opening stock, purchases and closing count. Summary groups everything by category and works out your food cost.",
      },
      {
        type: "list",
        items: [
          "Quantity used and its value, item by item",
          "The value of the stock you still hold, which your accountant asks for at year end",
          "The quantity to order to get back to your minimum stock",
          "A red alert when usage is negative, the sign of a typing mistake",
        ],
      },
      { type: "h2", text: "How to do a restaurant stocktake, step by step" },
      {
        type: "steps",
        items: [
          {
            title: "Pick a fixed moment",
            text: "Sunday night after closing, or Monday before opening. Always the same one, or periods cannot be compared.",
          },
          {
            title: "Tidy before you count",
            text: "Put identical items together. The open bag at the back of the shelf counts too.",
          },
          {
            title: "Count in pairs",
            text: "One person counts, the other writes. Follow the order of the shelves, not the alphabet.",
          },
          {
            title: "Add the purchases",
            text: "Use delivery notes, not orders. What arrived is what matters.",
          },
          {
            title: "Type your sales excluding tax",
            text: "Summary then shows your real food cost.",
          },
        ],
      },
      { type: "h2", text: "How real food cost is worked out" },
      {
        type: "callout",
        text: "Opening stock + purchases − closing count = usage. Example: 6 kg of chicken at the start, 20 kg bought and 5 kg left means 21 kg used. At $12.00 a kilo, that is $252.00.",
      },
      {
        type: "p",
        text: "Add up every item, divide by sales excluding tax for the same period, and you have your real food cost. Compare it with the one on your recipe sheets. If the recipes say 28% and the stocktake says 34%, six points are leaving as big portions, waste, staff meals or free food.",
      },
      { type: "h2", text: "Weekly or monthly?" },
      {
        type: "p",
        text: "A full count once a month is enough for many small kitchens. On top of that, count the ten items that cost you most every week, often meat, fish, cheese, coffee and alcohol. You will see a problem in seven days instead of thirty.",
      },
      {
        type: "p",
        text: "Keep one unit per item and never change it halfway. If milk is bought in cartons of 2 litres, count litres, not cartons. Most strange results in a stocktake come from a box counted as a bottle.",
      },
      { type: "h2", text: "When to move to stock that updates itself" },
      {
        type: "p",
        text: "A spreadsheet tells you what disappeared, but not when or why. In Epidom each sale takes the recipe's ingredients out of stock, deliveries add theirs, and waste is recorded with a reason. The stocktake then checks your numbers instead of discovering them. This is part of the Operations plan, from $29.99 a month.",
      },
    ],
    faqs: [
      {
        q: "Is this restaurant inventory template free?",
        a: "Yes. It downloads without an account or an email address, and you can change it as you like. It opens in Excel, Google Sheets and LibreOffice.",
      },
      {
        q: "How do I start if I have never done a stocktake?",
        a: "Count once and write the result as opening stock. Usage appears after your second count, a week or a month later.",
      },
      {
        q: "Should I count opened items?",
        a: "Yes, by estimating what is left. Half of a 5 litre bottle of oil counts as 2.5. What matters is estimating the same way every time.",
      },
      {
        q: "How do I start the next period?",
        a: "Save a copy of the file. Copy the closing count into opening stock with paste values, then clear the purchases and the closing count.",
      },
    ],
    cta: {
      title: "Stock that goes down with every sale",
      text: "Recipes, deliveries and waste in the same tool as the till. Compare the plans and pick the one that fits.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "template-stock-opname-cafe",
    locale: "id",
    group: "stock-count",
    kind: "tool",
    tool: "template",
    template: previews["template-stock-opname-cafe"],
    metaTitle: "Template Stock Opname Cafe Excel Gratis",
    metaDescription:
      "Template stock opname cafe dan restoran Excel gratis: 400 barang, pemakaian, nilai stok, jumlah yang perlu dipesan, dan food cost sebenarnya per periode.",
    eyebrow: "Template Excel gratis",
    h1: "Template stock opname cafe dan restoran: Excel gratis",
    lede: "Hitung isi gudang, ketik pembelian, dan file ini menunjukkan berapa yang terpakai, berapa nilai stok, apa yang perlu dipesan, dan food cost sebenarnya selama periode itu.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi file template" },
      {
        type: "p",
        text: "Sheet Stock opname menampung 400 barang. Untuk setiap barang Anda menulis kategori, satuan, dan harga beli, lalu tiga jumlah: stok awal, pembelian, dan stok fisik. Ringkasan mengelompokkan semuanya per kategori dan menghitung food cost.",
      },
      {
        type: "list",
        items: [
          "Jumlah dan nilai yang terpakai untuk setiap barang",
          "Nilai stok yang masih ada, berguna untuk laporan keuangan akhir bulan",
          "Jumlah yang perlu dipesan untuk kembali ke stok minimum",
          "Tanda merah saat pemakaian negatif, tanda ada yang salah hitung atau lupa dicatat",
        ],
      },
      { type: "h2", text: "Cara stock opname di cafe" },
      {
        type: "steps",
        items: [
          {
            title: "Pilih waktu yang tetap",
            text: "Minggu malam setelah tutup, atau Senin sebelum buka. Selalu sama, supaya periode bisa dibandingkan.",
          },
          {
            title: "Rapikan sebelum menghitung",
            text: "Kumpulkan barang yang sama. Kantong terbuka di belakang rak juga dihitung.",
          },
          {
            title: "Hitung berdua",
            text: "Satu orang menghitung, satu orang menulis. Ikuti urutan rak, bukan urutan abjad.",
          },
          {
            title: "Masukkan pembelian",
            text: "Pakai nota barang yang datang, bukan daftar pesanan. Yang dihitung adalah barang yang benar-benar diterima.",
          },
          {
            title: "Ketik omzet sebelum pajak",
            text: "Ringkasan langsung menampilkan food cost sebenarnya.",
          },
        ],
      },
      { type: "h2", text: "Rumus pemakaian bahan" },
      {
        type: "callout",
        text: "Stok awal + pembelian − stok fisik = pemakaian. Contoh: biji kopi 5 kg di awal, beli 14 kg, sisa 3 kg, berarti terpakai 16 kg. Dengan harga Rp 280.000 per kg, nilainya Rp 4.480.000.",
      },
      {
        type: "p",
        text: "Jumlahkan semua barang, bagi dengan omzet sebelum pajak di periode yang sama, dan Anda mendapat food cost sebenarnya. Bandingkan dengan HPP resep. Kalau resep bilang 35% tetapi stock opname bilang 41%, enam persen hilang di takaran yang berlebih, bahan terbuang, makan karyawan, atau minuman gratis yang tidak dicatat.",
      },
      { type: "h2", text: "Mingguan atau bulanan?" },
      {
        type: "p",
        text: "Untuk banyak kafe kecil, hitungan lengkap sebulan sekali sudah cukup. Selain itu, hitung setiap minggu sepuluh barang yang paling banyak memakan biaya, biasanya kopi, susu, daging, dan sirup. Selisihnya terlihat dalam tujuh hari, bukan tiga puluh hari.",
      },
      {
        type: "p",
        text: "Pakai satu satuan untuk setiap barang dan jangan diganti di tengah jalan. Kalau susu dibeli per karton isi 12, hitung dalam liter, bukan karton. Kebanyakan angka aneh di stock opname berasal dari dus yang dihitung sebagai botol.",
      },
      { type: "h2", text: "Kapan pindah ke stok otomatis" },
      {
        type: "p",
        text: "Excel menunjukkan apa yang hilang, tetapi tidak menunjukkan kapan dan kenapa. Di Epidom, setiap penjualan mengurangi bahan sesuai resep, barang datang menambah stok, dan bahan terbuang dicatat beserta alasannya. Stock opname jadi alat untuk memeriksa, bukan untuk menebak. Fitur ini ada di paket Operations, mulai Rp 459.000 per bulan.",
      },
    ],
    faqs: [
      {
        q: "Apakah template stock opname ini gratis?",
        a: "Ya. Bisa langsung diunduh tanpa akun dan tanpa email, dan boleh Anda ubah sesuka hati. File terbuka di Excel, Google Sheets, dan LibreOffice.",
      },
      {
        q: "Bagaimana memulai kalau belum pernah stock opname?",
        a: "Hitung satu kali dan tulis hasilnya sebagai stok awal. Angka pemakaian baru muncul setelah hitungan kedua, seminggu atau sebulan kemudian.",
      },
      {
        q: "Barang yang sudah dibuka ikut dihitung?",
        a: "Ikut, dengan memperkirakan sisanya. Setengah botol sirup 1 liter ditulis 0,5. Yang penting cara memperkirakannya selalu sama.",
      },
      {
        q: "Bagaimana memulai periode berikutnya?",
        a: "Simpan salinan file. Salin stok fisik ke stok awal dengan tempel nilai (paste values), lalu kosongkan pembelian dan stok fisik.",
      },
    ],
    cta: {
      title: "Stok berkurang di setiap penjualan",
      text: "Resep, barang datang, dan bahan terbuang di alat yang sama dengan kasir. Bandingkan paketnya dan pilih yang cocok.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-inventory-template-th",
    locale: "th",
    group: "stock-count",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-inventory-template-th"],
    metaTitle: "เทมเพลตนับสต็อกร้านอาหาร Excel ฟรี",
    metaDescription:
      "เทมเพลตนับสต็อกร้านอาหารและคาเฟ่ Excel ฟรี รองรับ 400 รายการ คำนวณของที่ใช้ไป มูลค่าสต็อก จำนวนที่ต้องสั่ง และต้นทุนอาหารจริงของงวด",
    eyebrow: "เทมเพลต Excel ฟรี",
    h1: "เทมเพลตนับสต็อกร้านอาหาร: Excel ฟรี",
    lede: "นับของในร้าน พิมพ์ยอดซื้อเข้า แล้วไฟล์จะบอกว่าใช้ไปเท่าไร สต็อกที่เหลือมีมูลค่าเท่าไร ต้องสั่งอะไรเพิ่ม และต้นทุนอาหารจริงของงวดนั้นเป็นเท่าไร",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้านับสต็อกใส่ได้ 400 รายการ แต่ละรายการให้ระบุหมวด หน่วย และราคาซื้อ แล้วใส่จำนวนสามช่อง คือ สต็อกต้นงวด ซื้อเข้า และนับได้จริง หน้าสรุปจะรวมตามหมวดและคำนวณต้นทุนอาหารให้",
      },
      {
        type: "list",
        items: [
          "จำนวนและมูลค่าที่ใช้ไปของแต่ละรายการ",
          "มูลค่าสต็อกที่ยังเหลืออยู่ ซึ่งนักบัญชีมักขอตอนสิ้นปี",
          "จำนวนที่ต้องสั่งเพื่อให้กลับมาถึงสต็อกขั้นต่ำ",
          "สีแดงเตือนเมื่อจำนวนที่ใช้ติดลบ แปลว่านับผิดหรือลืมบันทึกของเข้า",
        ],
      },
      { type: "h2", text: "วิธีนับสต็อกทีละขั้น" },
      {
        type: "steps",
        items: [
          {
            title: "เลือกเวลาที่แน่นอน",
            text: "คืนวันอาทิตย์หลังปิดร้าน หรือเช้าวันจันทร์ก่อนเปิดร้าน ใช้เวลาเดิมเสมอเพื่อให้เทียบแต่ละงวดได้",
          },
          {
            title: "จัดของก่อนนับ",
            text: "นำของชนิดเดียวกันมารวมกัน ถุงที่เปิดแล้วหลังชั้นก็ต้องนับ",
          },
          { title: "นับสองคน", text: "คนหนึ่งนับ อีกคนจด เดินตามลำดับชั้นวาง ไม่ใช่ตามตัวอักษร" },
          {
            title: "ใส่ยอดซื้อเข้า",
            text: "ดูจากใบส่งของ ไม่ใช่ใบสั่งซื้อ เพราะสิ่งที่นับคือของที่มาถึงจริง",
          },
          { title: "พิมพ์ยอดขายก่อนภาษี", text: "หน้าสรุปจะแสดงต้นทุนอาหารจริงทันที" },
        ],
      },
      { type: "h2", text: "สูตรคำนวณของที่ใช้ไป" },
      {
        type: "callout",
        text: "สต็อกต้นงวด + ซื้อเข้า − นับได้จริง = ใช้ไป ตัวอย่าง: อกไก่ต้นงวด 6 กิโลกรัม ซื้อเข้า 20 กิโลกรัม เหลือ 5 กิโลกรัม แปลว่าใช้ไป 21 กิโลกรัม ราคากิโลกรัมละ 90 บาท คิดเป็น 1,890 บาท",
      },
      {
        type: "p",
        text: "รวมทุกรายการแล้วหารด้วยยอดขายก่อนภาษีของงวดเดียวกัน จะได้ต้นทุนอาหารจริง นำไปเทียบกับตัวเลขในใบสูตร ถ้าสูตรบอก 35% แต่การนับสต็อกบอก 41% แปลว่าหกเปอร์เซ็นต์หายไปกับปริมาณที่ตักเกิน ของเสีย อาหารพนักงาน หรือของที่ให้ฟรีโดยไม่ได้จด",
      },
      { type: "h2", text: "นับทุกสัปดาห์หรือทุกเดือน" },
      {
        type: "p",
        text: "ครัวเล็กหลายแห่งนับเต็มเดือนละครั้งก็พอ แต่ควรนับสิบรายการที่มีมูลค่าสูงที่สุดทุกสัปดาห์ เช่น เนื้อสัตว์ อาหารทะเล กาแฟ นม และเครื่องดื่มแอลกอฮอล์ คุณจะเห็นปัญหาภายในเจ็ดวันแทนที่จะเป็นสามสิบวัน",
      },
      {
        type: "p",
        text: "ใช้หน่วยเดียวสำหรับแต่ละรายการและอย่าเปลี่ยนกลางทาง ถ้าซื้อนมเป็นลัง ให้นับเป็นลิตร ตัวเลขแปลก ๆ ส่วนใหญ่มาจากการนับลังเป็นขวด",
      },
      { type: "h2", text: "เมื่อไรควรใช้สต็อกที่ตัดให้เอง" },
      {
        type: "p",
        text: "Excel บอกได้ว่าอะไรหายไป แต่บอกไม่ได้ว่าหายเมื่อไรและเพราะอะไร ใน Epidom ทุกการขายจะตัดวัตถุดิบตามสูตร ของที่รับเข้าจะเพิ่มสต็อก และของเสียบันทึกพร้อมเหตุผล การนับสต็อกจึงเป็นการตรวจสอบ ไม่ใช่การเดา ส่วนนี้อยู่ในแพ็กเกจ Operations ราคา $29.99 ต่อเดือน",
      },
    ],
    faqs: [
      {
        q: "เทมเพลตนับสต็อกนี้ฟรีไหม",
        a: "ฟรี ดาวน์โหลดได้โดยไม่ต้องมีบัญชีและไม่ต้องให้อีเมล แก้ไขได้ตามต้องการ เปิดได้ทั้งใน Excel, Google Sheets และ LibreOffice",
      },
      {
        q: "ถ้าไม่เคยนับสต็อกมาก่อนต้องเริ่มอย่างไร",
        a: "นับหนึ่งครั้งแล้วใส่เป็นสต็อกต้นงวด ตัวเลขที่ใช้ไปจะปรากฏหลังการนับครั้งที่สอง อีกหนึ่งสัปดาห์หรือหนึ่งเดือนต่อมา",
      },
      {
        q: "ของที่เปิดใช้แล้วต้องนับไหม",
        a: "ต้องนับ โดยประมาณส่วนที่เหลือ น้ำมันขวด 5 ลิตรที่เหลือครึ่งขวดให้ใส่ 2.5 สิ่งสำคัญคือประมาณด้วยวิธีเดิมทุกครั้ง",
      },
      {
        q: "เริ่มงวดใหม่อย่างไร",
        a: "บันทึกสำเนาไฟล์ไว้ คัดลอกจำนวนที่นับได้จริงไปวางเป็นค่าในสต็อกต้นงวด แล้วลบช่องซื้อเข้าและช่องนับได้จริง",
      },
    ],
    cta: {
      title: "สต็อกที่ลดลงทุกครั้งที่ขาย",
      text: "สูตร ของเข้า และของเสียอยู่ในเครื่องมือเดียวกับ POS เปรียบเทียบแพ็กเกจแล้วเลือกที่เหมาะกับร้านของคุณ",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
