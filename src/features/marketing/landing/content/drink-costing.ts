import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const drinkCostingPages: LandingPage[] = [
  {
    slug: "fiche-technique-cocktail-excel",
    locale: "fr",
    group: "drink-costing",
    kind: "tool",
    tool: "template",
    template: previews["fiche-technique-cocktail-excel"],
    metaTitle: "Fiche technique cocktail\u00a0: Excel gratuit",
    metaDescription:
      "Fiche technique cocktail sur Excel, gratuite\u00a0: coût de chaque boisson, coefficient multiplicateur, prix conseillé, et nombre de verres par bouteille de vin.",
    eyebrow: "Modèle Excel gratuit",
    h1: "Fiche technique cocktail et boissons\u00a0: modèle Excel gratuit",
    lede: "Entrez vos bouteilles une fois, tapez les millilitres versés, et le fichier donne le coût du verre, le coefficient, la marge et un prix conseillé. Une feuille séparée s'occupe du vin et de la bière au verre.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le fichier" },
      {
        type: "p",
        text: "La feuille Produits liste vos bouteilles et vos jus\u00a0: prix d'achat hors taxe, contenu en ml et perte éventuelle. La feuille Boissons tient une recette par ligne, avec six produits, la déco, la paille et la glace. La feuille Au verre calcule combien de verres sortent d'une bouteille ou d'un fût.",
      },
      {
        type: "p",
        text: "Quarante boissons tiennent sur une seule page, ce qui permet de les comparer d'un coup d'œil. Pour un plat cuisiné avec épluchage et portions, prenez plutôt notre fiche technique cuisine.",
      },
      { type: "h2", text: "Calculer le coût d'un cocktail" },
      {
        type: "callout",
        text: "Un mojito avec 50 ml de rhum à 16\u00a0€ les 70 cl, 25 ml de citron vert, 20 ml de sirop, 60 ml d'eau gazeuse et 0,35\u00a0€ de menthe et de glace coûte 1,76\u00a0€. Vendu 9\u00a0€ avec 20\u00a0% de TVA, il rapporte 7,50\u00a0€ hors taxe. Le coût pèse 23,5\u00a0% et le coefficient est de 4,3.",
      },
      {
        type: "p",
        text: "Pour ramener ce coût à 22\u00a0%, il faudrait le vendre environ 9,60\u00a0€, ou verser 45 ml de rhum au lieu de 50. Le fichier affiche le prix conseillé dès que vous changez l'objectif.",
      },
      { type: "h2", text: "Le coefficient multiplicateur, sans se tromper" },
      {
        type: "list",
        items: [
          "Coefficient = prix de vente hors taxe ÷ coût d'achat hors taxe",
          "Un coefficient de 4 correspond à un coût de 25\u00a0% du prix",
          "Un coefficient de 5 correspond à 20\u00a0%",
          "Calculé sur le prix toutes taxes comprises, il paraît plus élevé qu'il ne l'est\u00a0: c'est l'erreur la plus fréquente",
        ],
      },
      {
        type: "p",
        text: "Un coefficient unique pour toute la carte n'a pas beaucoup de sens. Appliqué à une bouteille à 30\u00a0€, il la rend invendable\u00a0; appliqué à un café, il laisse trop peu d'argent. Regardez aussi la marge en euros\u00a0: une bouteille à coefficient 2,5 peut rapporter plus qu'un verre à coefficient 5.",
      },
      { type: "h2", text: "Le vin au verre" },
      {
        type: "p",
        text: "Une bouteille de 75 cl donne six verres de 12,5 cl. Achetée 6,50\u00a0€, elle met le verre à 1,08\u00a0€. Vendu 5\u00a0€ avec 20\u00a0% de TVA, ce verre a un coût de 26\u00a0%. Si vous jetez le dernier verre d'une bouteille sur trois, le vrai coût monte\u00a0: notez une perte ou proposez moins de références au verre.",
      },
      { type: "h2", text: "Remplir la fiche" },
      {
        type: "steps",
        items: [
          {
            title: "Entrez vos produits",
            text: "70 cl s'écrivent 700, un litre 1000. Pour la mousse de bière ou les fonds de bouteille, indiquez une perte.",
          },
          {
            title: "Mesurez ce que vous servez vraiment",
            text: "Versez trois fois sans doseur, puis mesurez. L'écart surprend souvent.",
          },
          { title: "Ajoutez les petits coûts", text: "Glace, paille, rondelle, verre à emporter." },
          {
            title: "Réglez la TVA et l'objectif",
            text: "Ils se trouvent à droite du tableau. L'alcool est à 20\u00a0%\u00a0; d'autres boissons ont un taux réduit\u00a0: gardez deux fichiers si vous vendez les deux.",
          },
          {
            title: "Triez votre carte",
            text: "Mettez en avant les boissons qui plaisent et laissent la meilleure marge en euros.",
          },
        ],
      },
      { type: "h2", text: "Garder les coûts à jour" },
      {
        type: "p",
        text: "Le prix d'une bouteille change plusieurs fois par an, et la fiche ne vaut que si quelqu'un la corrige. Dans Epidom, une recette liée à vos achats suit le dernier prix payé, et chaque vente déduit les millilitres du stock. C'est inclus dans le forfait Operations, à 27,99\u00a0€ par mois hors taxe.",
      },
    ],
    faqs: [
      {
        q: "La fiche technique est-elle gratuite\u00a0?",
        a: "Oui, sans compte et sans adresse e-mail. Elle s'ouvre dans Excel, Google Sheets et LibreOffice.",
      },
      {
        q: "Quel coefficient appliquer aux boissons\u00a0?",
        a: "Il n'y a pas de règle unique. Fixez un objectif par famille, puis vérifiez la marge en euros et le prix que vos clients acceptent.",
      },
      {
        q: "Peut-on l'utiliser pour des cocktails sans alcool\u00a0?",
        a: "Oui. Changez le taux de TVA si nécessaire et utilisez les mêmes feuilles.",
      },
      {
        q: "Comment compter une bouteille entamée\u00a0?",
        a: "Le coût se calcule au ml, la bouteille entamée n'y change rien. Comptez-la dans votre inventaire, au dixième près.",
      },
    ],
    cta: {
      title: "Un stock de bar qui suit vos ventes",
      text: "Chaque verre vendu déduit ses millilitres. Regardez le forfait Operations.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "drink-costing-template",
    locale: "en",
    group: "drink-costing",
    kind: "tool",
    tool: "template",
    template: previews["drink-costing-template"],
    metaTitle: "Drink & Cocktail Costing Template (Excel)",
    metaDescription:
      "Free drink and cocktail costing template in Excel: cost per drink, pour cost, suggested price, and glasses per bottle or keg for wine and beer.",
    eyebrow: "Free Excel template",
    h1: "Drink and cocktail costing template: free Excel calculator",
    lede: "Enter each bottle once, type the millilitres you pour, and the file gives you the cost of the drink, pour cost, margin and a suggested price. A separate sheet covers wine and beer by the glass.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the file" },
      {
        type: "p",
        text: "Products lists your bottles, milk, syrups and coffee: price excluding tax, contents in ml and any loss. Drinks holds one recipe per line, with six products plus garnish, ice or cup. By the glass works out how many glasses come from a bottle or a keg.",
      },
      {
        type: "p",
        text: "Forty drinks fit on one page, so you can compare them at a glance. For a cooked dish with trim loss and portions, use our recipe costing template instead.",
      },
      { type: "h2", text: "How to calculate the cost of a cocktail" },
      {
        type: "callout",
        text: "An espresso martini with 40 ml of vodka at $42 a 700 ml bottle, 20 ml of coffee liqueur, a 30 ml shot, 10 ml of syrup and $0.15 of garnish costs $4.25. Sold at $21 including 10% GST, it brings in $19.09. The pour cost is 22.2% and the multiplier is 4.5.",
      },
      { type: "h2", text: "Pour cost, in one line" },
      {
        type: "p",
        text: "Pour cost is the cost of the drink divided by its price excluding tax. If you divide by the price on the menu, tax included, the number looks better than it is. The file takes the tax out for you, using the rate you set to the right of the table.",
      },
      {
        type: "list",
        items: [
          "Pour cost of 20%: every $1 of product is sold for $5",
          "Pour cost of 25%: every $1 is sold for $4",
          "Pour cost of 33%: every $1 is sold for about $3",
          "The higher the price of the bottle, the higher the pour cost you can accept, because the margin in dollars is larger",
        ],
      },
      { type: "h2", text: "Coffee drinks need costing too" },
      {
        type: "p",
        text: "In the example, a flat white costs $1.63: espresso, 130 ml of milk, and 22 cents for a cup and lid. At $5.50 that is a pour cost of 32.6%, much higher than the cocktail, and a margin of $3.37. Milk is the cost that creeps up, because steamed milk left in the jug goes down the sink. Type a loss next to it on Products and every milk drink updates.",
      },
      { type: "h2", text: "Wine and beer by the glass" },
      {
        type: "p",
        text: "A 750 ml bottle gives five glasses of 150 ml. Bought at $11, each glass costs $2.20. Sold at $12 including GST, pour cost is 20.2%. If the last glass of every third bottle is thrown out, the real cost is higher, so either add it to your costs or pour fewer wines by the glass. A 50-litre keg gives 117 glasses of 425 ml on paper; line cleaning and foam take some of them.",
      },
      { type: "h2", text: "How to use the template" },
      {
        type: "steps",
        items: [
          {
            title: "Enter your products",
            text: "700 ml, 1000 ml, 50000 ml for a keg. For coffee, type the cost of one double shot and its volume.",
          },
          {
            title: "Measure what you really pour",
            text: "Free-pour three times, then measure. The gap is often a surprise.",
          },
          { title: "Add the small things", text: "Ice, garnish, straw, takeaway cup." },
          {
            title: "Set tax and target",
            text: "Both sit to the right of the table. Drinks above your target turn red.",
          },
          {
            title: "Read the margin in dollars",
            text: "Promote drinks people like that also leave good money, not only those with the lowest percentage.",
          },
        ],
      },
      { type: "h2", text: "Keeping costs current" },
      {
        type: "p",
        text: "Bottle prices move several times a year, and a costing sheet is only as good as its last update. In Epidom, a recipe linked to your purchases follows the latest price you paid, and each sale takes the millilitres out of stock. It is part of the Operations plan, at $29.99 a month.",
      },
    ],
    faqs: [
      {
        q: "Is the drink costing template free?",
        a: "Yes, with no account and no email address. It opens in Excel, Google Sheets and LibreOffice.",
      },
      {
        q: "What is a good pour cost?",
        a: "There is no single answer. Set a target for each family of drinks, then check the margin in dollars and the price your customers accept.",
      },
      {
        q: "Can I use ounces?",
        a: "Yes, as long as you use ounces everywhere: bottle contents, pours and glass sizes. The headings say ml, but the maths does not depend on the unit.",
      },
      {
        q: "Does it work for mocktails and smoothies?",
        a: "Yes. Add juices and fruit purées as products. For whole fruit, work out the cost per 100 ml of juice first.",
      },
    ],
    cta: {
      title: "Bar stock that follows your sales",
      text: "Every drink sold takes its millilitres out of stock. See the Operations plan.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "template-hpp-minuman",
    locale: "id",
    group: "drink-costing",
    kind: "tool",
    tool: "template",
    template: previews["template-hpp-minuman"],
    metaTitle: "Template HPP Minuman Excel Gratis",
    metaDescription:
      "Hitung HPP minuman dengan template Excel gratis: HPP kopi susu, es teh jumbo, dan jus per gelas, termasuk cup dan es batu, plus saran harga jual.",
    eyebrow: "Template Excel gratis",
    h1: "HPP minuman: template Excel untuk kopi susu, es teh, dan jus",
    lede: "Isi harga setiap bahan satu kali, ketik takaran per gelas, dan file ini menghitung HPP, laba kotor, serta saran harga jual. Contoh es kopi susu gula aren dan es teh jumbo sudah terisi.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi template HPP minuman" },
      {
        type: "p",
        text: "Sheet Bahan memuat harga beli, isi kemasan, dan bagian yang terbuang. Sheet Minuman memuat satu resep per baris, dengan enam bahan ditambah cup, sedotan, dan es batu. Sheet Per gelas menghitung berapa gelas yang keluar dari satu botol, galon, atau teko.",
      },
      {
        type: "p",
        text: "Empat puluh minuman muat di satu halaman, jadi mudah dibandingkan. Untuk makanan dengan banyak bahan dan porsi, pakai template HPP Excel kami yang lain.",
      },
      { type: "h2", text: "Contoh HPP kopi susu gula aren" },
      {
        type: "callout",
        text: "40 ml espresso Rp 5.600, 120 ml susu Rp 2.400, 25 ml gula aren Rp 1.125, serta cup, es, dan sedotan Rp 1.700. HPP per gelas Rp 10.825. Dijual Rp 22.000, laba kotornya Rp 11.175 dan HPP-nya 49,2% dari harga jual.",
      },
      {
        type: "p",
        text: "Angka itu jauh di atas target 35% di dalam file, jadi selnya merah. Saran harga jualnya sekitar Rp 31.000. Kalau pasar di sekitar Anda tidak menerima harga itu, pilihannya adalah mengurangi espresso, mencari harga biji kopi yang lebih baik, atau menerima laba yang lebih tipis dengan sadar.",
      },
      { type: "h2", text: "Contoh HPP es teh jumbo" },
      {
        type: "p",
        text: "400 ml teh seduh Rp 800, 40 ml gula cair Rp 720, serta cup jumbo, es, dan sedotan Rp 1.200. HPP Rp 2.720 per gelas. Dijual Rp 6.000, sisanya Rp 3.280. Perhatikan bahwa cup, es, dan sedotan lebih mahal daripada tehnya. Untuk minuman murah, kemasanlah yang menentukan untung atau rugi.",
      },
      { type: "h2", text: "Rumus HPP minuman" },
      {
        type: "list",
        items: [
          "Biaya bahan = harga beli ÷ isi kemasan × takaran",
          "HPP per gelas = jumlah biaya bahan + cup, es, dan sedotan",
          "Laba kotor = harga jual − HPP",
          "Persentase HPP = HPP ÷ harga jual",
          "Saran harga jual = HPP ÷ target HPP",
        ],
      },
      {
        type: "p",
        text: "Laba kotor belum dikurangi gaji, sewa, listrik, dan komisi aplikasi. Kalau minuman dijual lewat GoFood atau GrabFood, hitung lagi dengan harga setelah komisi.",
      },
      { type: "h2", text: "Cara memakai template" },
      {
        type: "steps",
        items: [
          {
            title: "Isi bahan dengan satuan yang sama",
            text: "Susu 1 liter ditulis 1000. Bubuk matcha atau cokelat ditulis dalam gram, dan takarannya juga dalam gram.",
          },
          {
            title: "Hitung espresso sekali saja",
            text: "Harga biji per gram dikali gram per shot. Contoh: Rp 280 per gram × 20 gram = Rp 5.600.",
          },
          {
            title: "Timbang dan ukur takaran asli",
            text: "Minta barista membuat tiga gelas seperti biasa, lalu ukur. Susu biasanya lebih banyak dari resep.",
          },
          {
            title: "Tambahkan kemasan",
            text: "Cup, tutup, sedotan, plastik, stiker, dan es batu.",
          },
          {
            title: "Cek warna merah",
            text: "Minuman di atas target perlu harga baru, takaran baru, atau pemasok baru.",
          },
        ],
      },
      { type: "h2", text: "Menjaga HPP tetap benar" },
      {
        type: "p",
        text: "Harga susu dan gula berubah beberapa kali setahun. Kalau file tidak diperbarui, laba yang Anda lihat sudah tidak benar. Di Epidom, resep mengikuti harga beli terakhir dan stok berkurang setiap kali minuman terjual. Fitur ini ada di paket Operations, Rp 459.000 per bulan.",
      },
    ],
    faqs: [
      {
        q: "Apakah template HPP minuman ini gratis?",
        a: "Ya, tanpa akun dan tanpa email. Bisa dibuka di Excel, Google Sheets, dan LibreOffice.",
      },
      {
        q: "Berapa persen HPP minuman yang baik?",
        a: "Tidak ada angka yang berlaku untuk semua. Tentukan target per jenis minuman, lalu lihat juga laba dalam rupiah dan harga pesaing di sekitar Anda.",
      },
      {
        q: "Bagaimana menghitung es batu?",
        a: "Bagi harga satu kantong dengan jumlah gelas yang bisa dibuat, lalu masukkan ke kolom Cup, es, sedotan.",
      },
      {
        q: "Bisa untuk jus buah segar?",
        a: "Bisa. Peras satu kilo buah, ukur hasilnya dalam ml, lalu pakai angka itu sebagai isi kemasan.",
      },
    ],
    cta: {
      title: "Stok yang berkurang di setiap gelas",
      text: "Resep mengikuti harga beli, stok mengikuti penjualan. Lihat paket Operations.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "drink-costing-template-th",
    locale: "th",
    group: "drink-costing",
    kind: "tool",
    tool: "template",
    template: previews["drink-costing-template-th"],
    metaTitle: "คำนวณต้นทุนเครื่องดื่ม กาแฟ 1 แก้ว: Excel",
    metaDescription:
      "คำนวณต้นทุนกาแฟ 1 แก้วและเครื่องดื่มทุกเมนูด้วย Excel ฟรี รวมค่าแก้ว น้ำแข็ง และหลอด ได้กำไรขั้นต้นและราคาขายแนะนำ ไม่ต้องสมัคร",
    eyebrow: "เทมเพลต Excel ฟรี",
    h1: "คำนวณต้นทุนเครื่องดื่มและกาแฟ 1 แก้ว: Excel ฟรี",
    lede: "ใส่ราคาวัตถุดิบครั้งเดียว พิมพ์ปริมาณต่อแก้ว แล้วไฟล์จะบอกต้นทุน กำไรขั้นต้น และราคาขายที่แนะนำ มีตัวอย่างลาเต้เย็นและชาไทยเย็นให้แล้ว",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้าวัตถุดิบเก็บราคาซื้อ ปริมาณต่อแพ็ก และส่วนที่เสีย หน้าเครื่องดื่มใส่หนึ่งสูตรต่อหนึ่งบรรทัด เลือกได้หกวัตถุดิบ บวกค่าแก้ว หลอด และน้ำแข็ง หน้าขายเป็นแก้วบอกว่าหนึ่งขวดหรือหนึ่งถังได้กี่แก้ว",
      },
      {
        type: "p",
        text: "สี่สิบเมนูอยู่ในหน้าเดียว จึงเปรียบเทียบกันได้ง่าย ถ้าเป็นอาหารที่มีส่วนตัดทิ้งและหลายที่ ให้ใช้เทมเพลตคำนวณต้นทุนอาหารของเราแทน",
      },
      { type: "h2", text: "ตัวอย่าง: ต้นทุนลาเต้เย็น 1 แก้ว" },
      {
        type: "callout",
        text: "เอสเปรสโซ 45 ml 9 บาท นมสด 120 ml 6 บาท นมข้นหวาน 20 ml ประมาณ 1.50 บาท แก้ว น้ำแข็ง และหลอด 6 บาท รวมต้นทุน 22.47 บาท ขาย 65 บาทรวมภาษีมูลค่าเพิ่ม 7% เหลือกำไรขั้นต้น 38.27 บาท ต้นทุนคิดเป็น 37.0% ของราคาก่อนภาษี",
      },
      {
        type: "p",
        text: "ไฟล์ตั้งเป้าไว้ 30% ช่องนี้จึงเป็นสีแดง และแนะนำราคาประมาณ 80 บาท ถ้าลูกค้าแถวร้านไม่รับราคานี้ คุณอาจปรับสูตร หาผู้ขายใหม่ หรือยอมรับกำไรที่น้อยลงโดยรู้ตัว",
      },
      { type: "h2", text: "ตัวอย่าง: ชาไทยเย็น" },
      {
        type: "p",
        text: "ชาไทยเย็นในตัวอย่างต้นทุน 14.03 บาท ขาย 45 บาท เหลือกำไร 28.03 บาท ค่าแก้ว น้ำแข็ง และหลอดคิดเป็นเกือบครึ่งของต้นทุน เครื่องดื่มราคาถูกจึงขึ้นอยู่กับบรรจุภัณฑ์มากกว่าที่หลายคนคิด",
      },
      { type: "h2", text: "สูตรคำนวณต้นทุนเครื่องดื่ม" },
      {
        type: "list",
        items: [
          "ค่าวัตถุดิบ = ราคาซื้อ ÷ ปริมาณต่อแพ็ก × ปริมาณที่ใช้",
          "ต้นทุนต่อแก้ว = ค่าวัตถุดิบรวม + แก้ว น้ำแข็ง หลอด",
          "กำไรขั้นต้น = ราคาขายก่อนภาษี − ต้นทุน",
          "เปอร์เซ็นต์ต้นทุน = ต้นทุน ÷ ราคาขายก่อนภาษี",
          "ราคาแนะนำ = ต้นทุน ÷ เป้าหมาย แล้วบวกภาษี",
        ],
      },
      {
        type: "p",
        text: "กำไรขั้นต้นยังไม่ได้หักค่าแรง ค่าเช่า ค่าไฟ และค่าคอมมิชชันของแอป ถ้าขายผ่านเดลิเวอรี ให้คำนวณอีกครั้งด้วยราคาหลังหักค่าคอมมิชชัน",
      },
      { type: "h2", text: "วิธีใช้ทีละขั้น" },
      {
        type: "steps",
        items: [
          {
            title: "ใส่วัตถุดิบด้วยหน่วยเดียวกัน",
            text: "นมหนึ่งลิตรพิมพ์ 1000 ผงชาหรือโกโก้ใช้กรัม และปริมาณในสูตรก็ใช้กรัม",
          },
          {
            title: "คำนวณเอสเปรสโซครั้งเดียว",
            text: "ราคาเมล็ดต่อกรัม คูณจำนวนกรัมต่อช็อต เช่น 0.50 บาท × 18 กรัม = 9 บาท",
          },
          { title: "วัดปริมาณจริง", text: "ให้บาริสต้าชงสามแก้วตามปกติแล้ววัด นมมักเกินสูตรเสมอ" },
          { title: "เพิ่มค่าบรรจุภัณฑ์", text: "แก้ว ฝา หลอด ถุง สติกเกอร์ และน้ำแข็ง" },
          {
            title: "ตั้งภาษีและเป้าหมาย",
            text: "อยู่ด้านขวาของตาราง ถ้าไม่ได้จดทะเบียนภาษีมูลค่าเพิ่มให้ใส่ 0%",
          },
        ],
      },
      { type: "h2", text: "ดูแลให้ต้นทุนถูกต้องเสมอ" },
      {
        type: "p",
        text: "ราคานมและเมล็ดกาแฟเปลี่ยนหลายครั้งต่อปี ถ้าไม่แก้ไฟล์ กำไรที่เห็นก็ไม่จริง ใน Epidom สูตรใช้ราคาซื้อล่าสุดและสต็อกลดลงทุกครั้งที่ขาย ฟีเจอร์นี้อยู่ในแพ็กเกจ Operations ราคา $29.99 ต่อเดือน",
      },
    ],
    faqs: [
      {
        q: "เทมเพลตนี้ฟรีไหม",
        a: "ฟรี ไม่ต้องมีบัญชีและไม่ต้องให้อีเมล เปิดใน Excel, Google Sheets และ LibreOffice ได้",
      },
      {
        q: "ต้นทุนกาแฟควรเป็นกี่เปอร์เซ็นต์",
        a: "ไม่มีตัวเลขเดียวที่ใช้ได้ทุกร้าน ตั้งเป้าแยกตามประเภท แล้วดูกำไรเป็นบาทและราคาของร้านใกล้เคียงด้วย",
      },
      {
        q: "คิดค่าน้ำแข็งอย่างไร",
        a: "หารราคาน้ำแข็งหนึ่งถุงด้วยจำนวนแก้วที่ทำได้ แล้วใส่ในช่องแก้ว น้ำแข็ง หลอด",
      },
      {
        q: "ใช้กับค็อกเทลและไวน์ได้ไหม",
        a: "ได้ ใส่ขวดในหน้าวัตถุดิบ และใช้หน้าขายเป็นแก้วเพื่อดูว่าหนึ่งขวดรินได้กี่แก้ว",
      },
    ],
    cta: {
      title: "สต็อกที่ลดลงตามแก้วที่ขาย",
      text: "สูตรตามราคาซื้อ สต็อกตามยอดขาย ดูแพ็กเกจ Operations",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
