import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const priceLabelPages: LandingPage[] = [
  {
    slug: "etiquettes-prix-a-imprimer",
    locale: "fr",
    group: "price-labels",
    kind: "tool",
    tool: "template",
    template: previews["etiquettes-prix-a-imprimer"],
    metaTitle: "Étiquettes de prix à imprimer\u00a0: Excel et PDF",
    metaDescription:
      "Étiquettes de prix à imprimer, gratuites\u00a0: tapez vos produits sur Excel, prix au kilo calculé, 24 étiquettes par page A4. Version PDF à remplir à la main.",
    eyebrow: "Modèle gratuit, Excel et PDF",
    h1: "Étiquettes de prix à imprimer pour boulangerie et vitrine",
    lede: "Tapez le nom, le prix et le poids de chaque produit. Les étiquettes se remplissent seules, avec le prix au kilo et les allergènes, 24 par page. Un prix change\u00a0? Corrigez une case et réimprimez.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le modèle" },
      {
        type: "p",
        text: "La feuille Produits accueille 200 produits. La feuille Étiquettes en montre 24 à la fois, prêtes à couper. Une page PDF avec des étiquettes vides sert pour les produits du jour écrits à la main.",
      },
      {
        type: "list",
        items: [
          "Le nom du produit en gras, lisible derrière une vitre",
          "Le prix en grand, avec l'unité\u00a0: la pièce, la part, le lot",
          "Le prix au kilo, calculé à partir du poids",
          "Une ligne pour les allergènes ou une note",
          "Des traits fins pour couper droit",
        ],
      },
      { type: "h2", text: "Imprimer vos étiquettes, étape par étape" },
      {
        type: "steps",
        items: [
          {
            title: "Remplissez la feuille Produits",
            text: "Une ligne par produit. Écrivez le nom comme le client le demande.",
          },
          {
            title: "Ajoutez le poids en grammes",
            text: "Le prix au kilo apparaît. Laissez la case vide si vous n'en avez pas besoin.",
          },
          {
            title: "Vérifiez l'aperçu avant impression",
            text: "La feuille Étiquettes tient sur une page A4 en hauteur.",
          },
          {
            title: "Imprimez sur du papier épais",
            text: "Un papier de 200 g ou plus tient droit dans un porte-étiquette. Au-dessous, plastifiez.",
          },
          {
            title: "Passez aux 24 produits suivants",
            text: "Tapez 25 dans la case B3 de la feuille Produits, puis imprimez de nouveau.",
          },
        ],
      },
      { type: "h2", text: "Le calcul du prix au kilo" },
      {
        type: "callout",
        text: "Un pain de campagne de 500 g vendu 4,20\u00a0€ revient à 8,40\u00a0€ le kilo\u00a0: 4,20 ÷ 500 × 1 000. La feuille fait ce calcul pour chaque ligne et arrondit au centime.",
      },
      {
        type: "p",
        text: "Ce chiffre aide aussi à fixer vos prix. Mettez côte à côte une baguette, un pain spécial et une brioche\u00a0: un écart que rien n'explique saute aux yeux.",
      },
      { type: "h2", text: "Que faut-il écrire sur une étiquette\u00a0?" },
      {
        type: "p",
        text: "Le prix doit être lisible et compris sans avoir à demander. Pour beaucoup de produits alimentaires préemballés, le prix par unité de mesure, au kilo ou au litre, est obligatoire à côté du prix de vente. Le pain a ses propres règles, fixées par un arrêté du 9 août 1978\u00a0: le nom, le poids et le prix, et le prix au kilo pour les pièces de plus de 200 g. Vérifiez votre cas sur Service Public ou auprès de votre fédération avant d'imprimer toute la vitrine.",
      },
      {
        type: "p",
        text: "Les allergènes doivent aussi être connus du client pour les produits vendus sans emballage. L'étiquette est un bon endroit, à condition de la changer quand la recette change.",
      },
      { type: "h2", text: "Une vitrine qui se lit bien" },
      {
        type: "list",
        items: [
          "Une étiquette par produit, toujours placée du même côté",
          "Le même format partout\u00a0: un seul prix écrit au feutre fait douter des autres",
          "Pas plus de deux lignes pour le nom",
          "Un contrôle chaque matin\u00a0: un produit sans prix est un produit que l'on n'ose pas demander",
        ],
      },
      { type: "h2", text: "Quand les prix changent souvent" },
      {
        type: "p",
        text: "Le risque est d'avoir un prix en vitrine et un autre en caisse. Dans Epidom, vous changez le prix une fois\u00a0: la caisse et la page de menu suivent. La page de menu avec QR code est gratuite, et la caisse coûte 13,99\u00a0€ par mois hors taxe. Il reste à réimprimer l'étiquette, et ce fichier est là pour cela.",
      },
    ],
    faqs: [
      {
        q: "Quelle est la taille des étiquettes\u00a0?",
        a: "La page A4 contient trois colonnes et huit rangées, soit des étiquettes d'environ 6 cm sur 3,5 cm. La taille exacte dépend des marges de votre imprimante.",
      },
      {
        q: "Peut-on changer la police ou la couleur\u00a0?",
        a: "Oui. Sélectionnez toute la feuille Étiquettes et changez la police ou la couleur, comme dans n'importe quel fichier Excel.",
      },
      {
        q: "Peut-on utiliser des planches autocollantes\u00a0?",
        a: "Les planches du commerce ont des mesures précises. Faites un essai sur du papier ordinaire, posez-le sur la planche, puis ajustez la hauteur des lignes et la largeur des colonnes.",
      },
      {
        q: "Le modèle est-il gratuit\u00a0?",
        a: "Oui, sans compte et sans adresse e-mail, en Excel et en PDF.",
      },
    ],
    cta: {
      title: "Un seul prix, en caisse et sur le menu",
      text: "Changez un prix une fois\u00a0: la caisse et la page de menu suivent.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "printable-price-labels",
    locale: "en",
    group: "price-labels",
    kind: "tool",
    tool: "template",
    template: previews["printable-price-labels"],
    metaTitle: "Printable Price Labels: Free Excel and PDF",
    metaDescription:
      "Free printable price labels for a bakery, cafe or shop: type products in Excel, get 24 labels per A4 page with price per kilo, plus a blank PDF to fill in.",
    eyebrow: "Free template, Excel and PDF",
    h1: "Printable price labels for bakeries, cafes and shops",
    lede: "Type the name, price and weight of each product. The labels fill themselves in, with the price per kilo and the allergens, 24 to a page. When a price changes, correct one cell and print again.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the file" },
      {
        type: "p",
        text: "The Products sheet takes 200 products. The Labels sheet shows 24 at a time, ready to cut. A separate PDF page has blank labels for the specials you write by hand.",
      },
      {
        type: "list",
        items: [
          "The product name in bold, readable through glass",
          "A large price, with the unit: each, slice, pack",
          "The price per kilo, worked out from the weight",
          "One line for allergens or a note",
          "Thin lines so you can cut straight",
        ],
      },
      { type: "h2", text: "How to print your labels, step by step" },
      {
        type: "steps",
        items: [
          {
            title: "Fill in the Products sheet",
            text: "One line for each product. Write the name the way a customer asks for it.",
          },
          {
            title: "Add the weight in grams",
            text: "The price per kilo appears. Leave the cell empty if you do not need it.",
          },
          { title: "Check the print preview", text: "The Labels sheet fits one portrait A4 page." },
          {
            title: "Print on thick paper",
            text: "Paper of 200 gsm or more stands up in a holder. Laminate anything thinner.",
          },
          {
            title: "Move on to the next 24",
            text: "Type 25 in cell B3 on the Products sheet, then print again.",
          },
        ],
      },
      { type: "h2", text: "How the price per kilo is worked out" },
      {
        type: "callout",
        text: "A 750 g sourdough loaf sold at $9.50 works out at $12.67 a kilo: 9.50 ÷ 750 × 1,000. The sheet does this on every line and rounds to the cent.",
      },
      {
        type: "p",
        text: "The figure helps you set prices too. Put a sourdough, a fruit loaf and a brioche side by side, and a gap that nothing explains is easy to see.",
      },
      { type: "h2", text: "What should a price label say?" },
      {
        type: "p",
        text: "A customer should be able to read the price without asking, and it should be the price they pay at the till, tax included where your country asks for it. Some countries also ask for a price per kilo or per litre on certain packaged food, often depending on the size of the shop. Check the rule where you trade before you print the whole counter.",
      },
      {
        type: "p",
        text: "For food sold without packaging, customers with an allergy need to be able to find out what is in it. The label is a good place, as long as you change it when the recipe changes. Keep the full allergen chart behind the counter as well.",
      },
      { type: "h2", text: "A counter that is easy to read" },
      {
        type: "list",
        items: [
          "One label for each product, always on the same side",
          "The same format everywhere: one price in marker pen makes people doubt the others",
          "No more than two lines for the name",
          "A check every morning: many people will not ask about a product with no price",
        ],
      },
      {
        type: "p",
        text: "Stand where your customer stands and read the counter from left to right. If you have to lean in, the name is too long or the label is too far back. Labels in the second row need a small stand so that the tray in front does not hide them.",
      },
      { type: "h2", text: "When prices change often" },
      {
        type: "p",
        text: "The risk is one price in the window and another at the till. In Epidom you change the price once, and the till and the menu page both follow. The menu page with its QR code is free, and the till is $14.99 a month. You still print the new label, and that is what this file is for.",
      },
    ],
    faqs: [
      {
        q: "What size are the labels?",
        a: "The A4 page has three columns and eight rows, so each label is about 6 cm by 3.5 cm. The exact size depends on your printer's margins.",
      },
      {
        q: "Can I change the font or the colour?",
        a: "Yes. Select the whole Labels sheet and change the font or colour, as in any Excel file.",
      },
      {
        q: "Can I use sticker sheets?",
        a: "Shop-bought sheets have exact measurements. Print a test on plain paper, hold it against the sheet, then adjust the row heights and column widths.",
      },
      { q: "Is it free?", a: "Yes, with no account and no email address, in Excel and PDF." },
    ],
    cta: {
      title: "One price, at the till and on the menu",
      text: "Change a price once and the till and the menu page both follow.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "label-harga-siap-cetak",
    locale: "id",
    group: "price-labels",
    kind: "tool",
    tool: "template",
    template: previews["label-harga-siap-cetak"],
    metaTitle: "Label Harga Siap Cetak: Excel dan PDF Gratis",
    metaDescription:
      "Template label harga gratis untuk toko roti, cafe, dan warung: isi produk di Excel, dapat 24 label per lembar A4 dengan harga per kg. Ada PDF kosong juga.",
    eyebrow: "Template gratis, Excel dan PDF",
    h1: "Template label harga siap cetak",
    lede: "Isi nama, harga, dan berat setiap produk. Labelnya terisi sendiri, lengkap dengan harga per kg dan alergen, 24 label per lembar. Harga berubah? Ubah satu sel, lalu cetak ulang.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi file" },
      {
        type: "p",
        text: "Sheet Produk menampung 200 produk. Sheet Label menampilkan 24 label sekaligus, siap dipotong. Ada juga satu halaman PDF berisi label kosong untuk produk harian yang ditulis tangan.",
      },
      {
        type: "list",
        items: [
          "Nama produk tebal, terbaca dari balik kaca etalase",
          "Harga berukuran besar, dengan satuannya: per buah, per loyang, per bungkus",
          "Harga per kg yang dihitung dari berat",
          "Satu baris untuk alergen atau catatan",
          "Garis tipis supaya mudah dipotong lurus",
        ],
      },
      { type: "h2", text: "Cara mencetak label, langkah demi langkah" },
      {
        type: "steps",
        items: [
          {
            title: "Isi sheet Produk",
            text: "Satu baris untuk satu produk. Tulis nama seperti yang biasa disebut pembeli.",
          },
          {
            title: "Tambahkan berat dalam gram",
            text: "Harga per kg langsung muncul. Kosongkan kalau tidak perlu.",
          },
          { title: "Periksa pratinjau cetak", text: "Sheet Label muat di satu lembar A4 tegak." },
          {
            title: "Cetak di kertas tebal",
            text: "Kertas 200 gram atau lebih bisa berdiri di tempat label. Kalau lebih tipis, laminasi dulu.",
          },
          {
            title: "Lanjut ke 24 produk berikutnya",
            text: "Ketik 25 di sel B3 pada sheet Produk, lalu cetak lagi.",
          },
        ],
      },
      { type: "h2", text: "Cara menghitung harga per kg" },
      {
        type: "callout",
        text: "Roti sobek 300 gram dijual Rp 28.000. Harga per kg adalah 28.000 ÷ 300 × 1.000, atau sekitar Rp 93.333. File ini menghitungnya di setiap baris.",
      },
      {
        type: "p",
        text: "Angka ini juga membantu menentukan harga. Bandingkan roti sobek, donat, dan bolu dalam satuan yang sama. Kalau ada selisih besar tanpa alasan, Anda langsung melihatnya.",
      },
      { type: "h2", text: "Apa yang harus tertulis di label?" },
      {
        type: "p",
        text: "Harga ditulis dalam rupiah, jelas, dan mudah dibaca. Kalau ada pajak atau biaya lain yang belum termasuk, tulis juga. Usaha mikro mendapat pengecualian dalam aturan pencantuman harga, tetapi label yang jelas tetap membantu penjualan: banyak pembeli memilih pergi daripada bertanya harga.",
      },
      {
        type: "p",
        text: "Untuk makanan tanpa kemasan, tulis bahan yang sering menimbulkan alergi seperti susu, telur, kacang, atau udang. Ganti labelnya kalau resepnya berubah.",
      },
      { type: "h2", text: "Etalase yang enak dibaca" },
      {
        type: "list",
        items: [
          "Satu label untuk satu produk, selalu di sisi yang sama",
          "Format yang sama di semua label, jangan campur dengan tulisan spidol",
          "Nama produk paling banyak dua baris",
          "Periksa setiap pagi supaya tidak ada produk tanpa harga",
        ],
      },
      {
        type: "p",
        text: "Berdirilah di posisi pembeli dan baca dari kiri ke kanan. Kalau Anda harus membungkuk, namanya terlalu panjang atau labelnya terlalu jauh. Untuk baris belakang, pakai penyangga kecil supaya label tidak tertutup nampan di depannya.",
      },
      {
        type: "p",
        text: "Simpan file ini di komputer kasir. Orang yang membuka toko bisa mencetak label baru tanpa menunggu pemilik datang, dan tampilannya tetap sama setiap hari.",
      },
      { type: "h2", text: "Kalau harga sering berubah" },
      {
        type: "p",
        text: "Masalah yang sering terjadi adalah harga di etalase berbeda dengan harga di kasir. Di Epidom, Anda mengubah harga sekali saja, lalu kasir dan halaman menu ikut berubah. Halaman menu dengan QR gratis, dan kasir Rp 229.000 per bulan. Label kertasnya tinggal dicetak ulang dari file ini.",
      },
    ],
    faqs: [
      {
        q: "Berapa ukuran labelnya?",
        a: "Satu lembar A4 berisi tiga kolom dan delapan baris, jadi setiap label sekitar 6 x 3,5 cm. Ukuran pastinya tergantung margin printer.",
      },
      {
        q: "Bisa ganti font atau warna?",
        a: "Bisa. Pilih seluruh sheet Label, lalu ganti font atau warnanya seperti file Excel biasa.",
      },
      {
        q: "Bisa untuk kertas stiker?",
        a: "Bisa, tetapi kertas stiker punya ukuran tertentu. Cetak dulu di kertas biasa, cocokkan dengan stikernya, lalu atur tinggi baris dan lebar kolom.",
      },
      { q: "Apakah gratis?", a: "Ya, tanpa daftar dan tanpa email, dalam format Excel dan PDF." },
    ],
    cta: {
      title: "Satu harga, di kasir dan di menu",
      text: "Ubah harga sekali, lalu kasir dan halaman menu ikut berubah.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "printable-price-labels-th",
    locale: "th",
    group: "price-labels",
    kind: "tool",
    tool: "template",
    template: previews["printable-price-labels-th"],
    metaTitle: "ป้ายราคาสินค้า พร้อมพิมพ์ Excel และ PDF ฟรี",
    metaDescription:
      "เทมเพลตป้ายราคาฟรีสำหรับร้านเบเกอรี่ คาเฟ่ และร้านค้า ใส่สินค้าใน Excel ได้ 24 ป้ายต่อหน้า A4 พร้อมราคาต่อกิโลกรัม และมี PDF เปล่าให้เขียนเอง",
    eyebrow: "เทมเพลตฟรี Excel และ PDF",
    h1: "ป้ายราคาสินค้าพร้อมพิมพ์",
    lede: "ใส่ชื่อ ราคา และน้ำหนักของสินค้า ป้ายจะกรอกให้เอง พร้อมราคาต่อกิโลกรัมและสารก่อภูมิแพ้ หน้าละ 24 ป้าย เมื่อราคาเปลี่ยน แก้ช่องเดียวแล้วพิมพ์ใหม่",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้าสินค้าใส่ได้ 200 รายการ หน้าป้ายราคาแสดงครั้งละ 24 ป้าย พร้อมตัด และมีไฟล์ PDF หนึ่งหน้าเป็นป้ายเปล่าสำหรับสินค้าประจำวันที่เขียนด้วยมือ",
      },
      {
        type: "list",
        items: [
          "ชื่อสินค้าตัวหนา อ่านผ่านกระจกตู้ได้",
          "ราคาตัวใหญ่ พร้อมหน่วยขาย เช่น ต่อชิ้น ต่อก้อน",
          "ราคาต่อกิโลกรัมที่คำนวณจากน้ำหนัก",
          "หนึ่งบรรทัดสำหรับสารก่อภูมิแพ้หรือหมายเหตุ",
          "เส้นบาง ๆ ช่วยให้ตัดได้ตรง",
        ],
      },
      { type: "h2", text: "วิธีพิมพ์ป้ายทีละขั้น" },
      {
        type: "steps",
        items: [
          { title: "กรอกหน้าสินค้า", text: "หนึ่งแถวต่อหนึ่งสินค้า เขียนชื่อแบบที่ลูกค้าเรียก" },
          {
            title: "ใส่น้ำหนักเป็นกรัม",
            text: "ราคาต่อกิโลกรัมจะขึ้นมาเอง ถ้าไม่ต้องการให้เว้นว่าง",
          },
          { title: "ดูตัวอย่างก่อนพิมพ์", text: "หน้าป้ายราคาพอดีกับกระดาษ A4 แนวตั้งหนึ่งแผ่น" },
          {
            title: "พิมพ์ลงกระดาษหนา",
            text: "กระดาษ 200 แกรมขึ้นไปตั้งในที่เสียบป้ายได้ ถ้าบางกว่านั้นให้เคลือบพลาสติก",
          },
          {
            title: "พิมพ์อีก 24 รายการถัดไป",
            text: "พิมพ์ 25 ในช่อง B3 ของหน้าสินค้า แล้วสั่งพิมพ์อีกครั้ง",
          },
        ],
      },
      { type: "h2", text: "คำนวณราคาต่อกิโลกรัมอย่างไร" },
      {
        type: "callout",
        text: "เค้กกล้วยหอมชิ้นละ 110 กรัม ขาย 60 บาท ราคาต่อกิโลกรัมคือ 60 ÷ 110 × 1,000 หรือประมาณ 545 บาท ไฟล์คำนวณให้ทุกแถว",
      },
      {
        type: "p",
        text: "ตัวเลขนี้ช่วยตั้งราคาได้ด้วย ลองวางขนมปัง ครัวซองต์ และเค้กไว้ข้างกัน ถ้ามีราคาที่ต่างกันมากโดยไม่มีเหตุผล คุณจะเห็นทันที",
      },
      { type: "h2", text: "ป้ายราคาต้องบอกอะไร" },
      {
        type: "p",
        text: "ลูกค้าต้องอ่านราคาได้ชัดโดยไม่ต้องถาม กฎหมายว่าด้วยราคาสินค้าและบริการกำหนดให้แสดงราคา และถ้ามีค่าใช้จ่ายเพิ่มก็ต้องแจ้งด้วย ราคาที่ป้ายควรตรงกับราคาที่จ่ายจริงเสมอ",
      },
      {
        type: "p",
        text: "สำหรับอาหารที่ไม่ได้บรรจุห่อ ควรเขียนส่วนผสมที่คนมักแพ้ เช่น นม ไข่ ถั่ว หรือแป้งสาลี และเปลี่ยนป้ายเมื่อเปลี่ยนสูตร เก็บตารางสารก่อภูมิแพ้ฉบับเต็มไว้ที่เคาน์เตอร์ด้วย",
      },
      { type: "h2", text: "จัดตู้ให้อ่านง่าย" },
      {
        type: "list",
        items: [
          "หนึ่งป้ายต่อหนึ่งสินค้า วางด้านเดียวกันเสมอ",
          "ใช้รูปแบบเดียวกันทุกป้าย อย่าปนกับป้ายเขียนปากกา",
          "ชื่อสินค้าไม่เกินสองบรรทัด",
          "ตรวจทุกเช้าว่าไม่มีสินค้าที่ไม่มีราคา เพราะลูกค้าหลายคนไม่กล้าถาม",
        ],
      },
      {
        type: "p",
        text: "ลองยืนในจุดที่ลูกค้ายืนแล้วอ่านจากซ้ายไปขวา ถ้าต้องก้มดู แปลว่าชื่อยาวไปหรือป้ายอยู่ไกลเกินไป ป้ายแถวหลังควรมีขาตั้งเล็ก ๆ เพื่อไม่ให้ถาดด้านหน้าบัง",
      },
      {
        type: "p",
        text: "เก็บไฟล์นี้ไว้ในคอมพิวเตอร์ของร้าน พนักงานที่เปิดร้านตอนเช้าจะพิมพ์ป้ายใหม่ได้เอง ไม่ต้องรอเจ้าของร้าน และป้ายทุกใบจะมีหน้าตาเหมือนกันทุกวัน",
      },
      { type: "h2", text: "เมื่อราคาเปลี่ยนบ่อย" },
      {
        type: "p",
        text: "ปัญหาที่พบบ่อยคือราคาในตู้กับราคาที่เครื่องคิดเงินไม่ตรงกัน ใน Epidom คุณแก้ราคาครั้งเดียว ระบบขายหน้าร้านและหน้าเมนูจะเปลี่ยนตาม หน้าเมนูพร้อม QR ใช้ฟรี ส่วนระบบขายหน้าร้านราคา $14.99 ต่อเดือน ที่เหลือก็แค่พิมพ์ป้ายใหม่จากไฟล์นี้",
      },
    ],
    faqs: [
      {
        q: "ป้ายมีขนาดเท่าไร",
        a: "กระดาษ A4 หนึ่งแผ่นมีสามคอลัมน์แปดแถว ป้ายละประมาณ 6 x 3.5 ซม. ขนาดจริงขึ้นอยู่กับขอบกระดาษของเครื่องพิมพ์",
      },
      {
        q: "เปลี่ยนแบบอักษรหรือสีได้ไหม",
        a: "ได้ เลือกทั้งหน้าป้ายราคา แล้วเปลี่ยนแบบอักษรหรือสีเหมือนไฟล์ Excel ทั่วไป",
      },
      {
        q: "ใช้กับกระดาษสติกเกอร์ได้ไหม",
        a: "ได้ แต่กระดาษสติกเกอร์มีขนาดเฉพาะ ให้พิมพ์ลงกระดาษธรรมดาก่อน นำไปเทียบ แล้วปรับความสูงแถวและความกว้างคอลัมน์",
      },
      { q: "ไฟล์นี้ฟรีหรือไม่", a: "ฟรี ไม่ต้องสมัครและไม่ต้องใส่อีเมล มีทั้ง Excel และ PDF" },
    ],
    cta: {
      title: "ราคาเดียวกัน ทั้งที่เครื่องคิดเงินและในเมนู",
      text: "แก้ราคาครั้งเดียว ระบบขายหน้าร้านและหน้าเมนูเปลี่ยนตาม",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
