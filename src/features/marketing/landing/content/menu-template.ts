import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const menuTemplatePages: LandingPage[] = [
  {
    slug: "modele-menu-restaurant-excel",
    locale: "fr",
    group: "menu-template",
    kind: "tool",
    tool: "template",
    template: previews["modele-menu-restaurant-excel"],
    metaTitle: "Modèle de menu restaurant à imprimer (Excel)",
    metaDescription:
      "Modèle de menu de restaurant gratuit sur Excel\u00a0: tapez vos plats une fois, cochez ceux du jour, et la page A4 à imprimer se met en forme toute seule.",
    eyebrow: "Modèle Excel gratuit",
    h1: "Modèle de menu de restaurant à imprimer",
    lede: "Gardez tous vos plats dans une liste et tapez « oui » devant ceux que vous servez. La page à imprimer se compose seule, avec les rubriques, les prix et les allergènes. Un plat en rupture\u00a0? Effacez le « oui » et réimprimez.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le modèle" },
      {
        type: "p",
        text: "La feuille Plats garde votre carte complète, jusqu'à 120 plats, y compris ceux que vous ne servez pas en ce moment. La feuille Menu à imprimer ne montre que les plats retenus, sur une page A4. L'Aide rappelle le mode d'emploi.",
      },
      {
        type: "list",
        items: [
          "Une rubrique par groupe de plats\u00a0: entrées, plats, desserts, boissons",
          "Une description courte sous le regard du client",
          "Le prix et les allergènes sur la même ligne",
          "Un « oui » pour montrer un plat, une case vide pour le cacher",
          "48 lignes sur la page, titres des rubriques compris",
        ],
      },
      { type: "h2", text: "Composer votre menu, étape par étape" },
      {
        type: "steps",
        items: [
          {
            title: "Listez les plats dans l'ordre de lecture",
            text: "Commencez par les entrées. Gardez ensemble les plats d'une même rubrique\u00a0: le titre apparaît à chaque changement.",
          },
          {
            title: "Écrivez une description utile",
            text: "Deux ou trois ingrédients suffisent. « Carottes, purée maison » aide plus que « délicieux plat mijoté ».",
          },
          {
            title: "Ajoutez les prix et les allergènes",
            text: "Écrivez les allergènes en toutes lettres. Un code oblige le client à chercher une légende.",
          },
          {
            title: "Tapez oui devant les plats du jour",
            text: "La page à imprimer se resserre, sans ligne vide.",
          },
          {
            title: "Mettez votre nom en haut",
            text: "Tapez-le en A1 de la feuille Menu à imprimer, puis imprimez ou enregistrez.",
          },
        ],
      },
      { type: "h2", text: "Combien de plats faut-il proposer\u00a0?" },
      {
        type: "p",
        text: "Une carte courte se lit plus vite, demande moins de stock et se cuisine mieux. Beaucoup de petites équipes travaillent bien avec quatre ou cinq choix par rubrique. Si un plat se vend peu et oblige à acheter un ingrédient que rien d'autre n'utilise, posez-vous la question de le retirer.",
      },
      {
        type: "callout",
        text: "Exemple\u00a0: une carte de 6 entrées, 7 plats et 5 desserts prend 21 lignes avec ses trois titres. Il reste de la place pour une rubrique de boissons sur la même page.",
      },
      { type: "h2", text: "Des prix justes avant d'être beaux" },
      {
        type: "p",
        text: "Le prix se calcule avant de choisir la police. Partez du coût de la portion, puis regardez la marge en euros. Notre fiche technique gratuite fait ce calcul pour dix plats. Évitez aussi d'aligner les prix en une longue colonne détachée des plats\u00a0: le client compare alors les chiffres, pas les assiettes.",
      },
      { type: "h2", text: "Ce qu'un menu doit indiquer en France" },
      {
        type: "p",
        text: "Les prix affichés comprennent les taxes et le service. Les menus et les prix sont visibles de l'extérieur pendant le service. Le client doit pouvoir connaître l'origine des viandes et les allergènes présents. Une bonne partie de ces informations tient sur la page, le reste peut figurer sur un document à disposition dans la salle.",
      },
      { type: "h2", text: "Quand le papier ne suffit plus" },
      {
        type: "p",
        text: "Un menu imprimé est faux dès qu'un plat manque. Avec Epidom, vous changez la carte depuis votre téléphone et le QR code de la table montre la nouvelle version. La page de menu et le QR code sont gratuits. Beaucoup de lieux gardent les deux\u00a0: le papier pour l'accueil, le QR code pour les plats du jour et les langues.",
      },
    ],
    faqs: [
      {
        q: "Peut-on ajouter un logo\u00a0?",
        a: "Oui. Dans la feuille Menu à imprimer, choisissez Insertion, puis Image, et placez le logo en haut. Vérifiez l'aperçu avant d'imprimer.",
      },
      {
        q: "Peut-on faire un menu sur deux pages\u00a0?",
        a: "La page est prévue pour une feuille A4. Pour une carte plus longue, copiez le fichier\u00a0: un pour les plats, un pour les boissons.",
      },
      {
        q: "Le modèle fonctionne-t-il dans Google Sheets\u00a0?",
        a: "Oui, c'est un fichier .xlsx sans macro. Importez-le dans Google Drive, puis ouvrez-le.",
      },
      {
        q: "Comment afficher « selon arrivage » à la place d'un prix\u00a0?",
        a: "Laissez le prix vide et écrivez-le dans la description.",
      },
    ],
    cta: {
      title: "La même carte, à jour sur chaque table",
      text: "Changez un prix ou retirez un plat depuis votre téléphone. La page de menu et le QR code sont gratuits.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-menu-template",
    locale: "en",
    group: "menu-template",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-menu-template"],
    metaTitle: "Free Restaurant Menu Template (Excel, A4)",
    metaDescription:
      "Free restaurant menu template for Excel and Google Sheets: type dishes once, mark what is on today, and a one-page A4 menu lays itself out ready to print.",
    eyebrow: "Free Excel template",
    h1: "Restaurant menu template that lays itself out",
    lede: "Keep every dish in one list and type yes next to the ones you serve today. The page to print builds itself, with sections, prices and allergens. Run out of the fish? Clear the yes and print again.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the file" },
      {
        type: "p",
        text: "The Dishes sheet holds your whole menu, up to 120 dishes, including the ones that are resting this season. Menu to print shows only the dishes you picked, on one A4 page. Help explains each step.",
      },
      {
        type: "list",
        items: [
          "A section for each group: breakfast, lunch, drinks",
          "A short description next to each dish",
          "Price and allergens on the same line",
          "Type yes to show a dish, clear it to hide it",
          "48 lines on the page, section headings included",
        ],
      },
      { type: "h2", text: "How to build the menu, step by step" },
      {
        type: "steps",
        items: [
          {
            title: "List dishes in reading order",
            text: "Keep the dishes of one section together. A heading appears each time the section changes.",
          },
          {
            title: "Write a useful description",
            text: "Two or three ingredients are enough. 'Slaw, chips' helps more than 'our famous delicious burger'.",
          },
          {
            title: "Add prices and allergens",
            text: "Write allergens as words. Codes send the guest looking for a key.",
          },
          {
            title: "Type yes next to today's dishes",
            text: "The page closes up, with no empty lines.",
          },
          {
            title: "Put your name at the top",
            text: "Type it in A1 on Menu to print, then print the page or save it.",
          },
        ],
      },
      { type: "h2", text: "How many dishes should a menu have?" },
      {
        type: "p",
        text: "A short menu is quicker to read, needs less stock and is easier to cook well. Many small teams do well with four or five choices in each section. If a dish sells rarely and needs an ingredient nothing else uses, ask whether it should stay.",
      },
      {
        type: "callout",
        text: "Example: 6 breakfast plates, 7 lunch dishes and 5 drinks take 21 lines with their three headings. There is still room for desserts on the same page.",
      },
      { type: "h2", text: "Get the price right before the font" },
      {
        type: "p",
        text: "Work out what a portion costs, then look at the margin in dollars and not only the percentage. Our free recipe costing template does this for ten dishes. When you lay out the page, keep each price close to its dish. A long column of figures on its own makes guests compare numbers instead of plates.",
      },
      {
        type: "p",
        text: "Look at the order as well. Guests notice the first and the last dish in a section, so put a plate you are proud of, with a healthy margin, in one of those places.",
      },
      { type: "h2", text: "What to say about allergens and surcharges" },
      {
        type: "p",
        text: "Ask guests to tell you about an allergy before they order: a printed menu cannot know that a supplier changed a recipe. Keep a full allergen chart behind the counter and check it when a product changes. If you add a surcharge on weekends, public holidays or cards, say so on the menu, near the prices. The line at the bottom of the page is there for that. Rules on how surcharges are shown depend on your country, so check them before you print.",
      },
      { type: "h2", text: "When paper stops being enough" },
      {
        type: "p",
        text: "A printed menu is wrong as soon as a dish runs out. In Epidom you change the menu from your phone, and the QR code on the table shows the new version. The menu page and the QR code are free. Many venues keep both: paper for the welcome, the QR code for specials and other languages.",
      },
    ],
    faqs: [
      {
        q: "Can I add my logo?",
        a: "Yes. On Menu to print, choose Insert, then Image, and place it at the top. Check the print preview before you print.",
      },
      {
        q: "Can the menu be two pages?",
        a: "The page is set for one A4 sheet. For a longer menu, copy the file and use one for food and one for drinks.",
      },
      {
        q: "Does it work in Google Sheets?",
        a: "Yes. It is a standard .xlsx file with no macros. Upload it to Google Drive and open it there.",
      },
      {
        q: "Can I print on US Letter paper?",
        a: "Yes. Change the paper size under Page Layout. The sheet is set to fit one page.",
      },
    ],
    cta: {
      title: "The same menu, up to date on every table",
      text: "Change a price or take a dish off from your phone. The menu page and QR code are free.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "template-menu-cafe",
    locale: "id",
    group: "menu-template",
    kind: "tool",
    tool: "template",
    template: previews["template-menu-cafe"],
    metaTitle: "Template Menu Cafe Excel, Siap Cetak A4",
    metaDescription:
      "Template menu cafe dan restoran gratis di Excel: isi daftar menu sekali, pilih yang dijual hari ini, dan halaman A4 siap cetak tersusun otomatis.",
    eyebrow: "Template Excel gratis",
    h1: "Template menu cafe siap cetak",
    lede: 'Simpan semua menu dalam satu daftar, lalu ketik "ya" di menu yang dijual hari ini. Halaman cetaknya tersusun sendiri, lengkap dengan bagian, harga, dan alergen. Ada yang habis? Hapus "ya" dan cetak ulang.',
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi file" },
      {
        type: "p",
        text: "Sheet Daftar menu menyimpan semua menu Anda, sampai 120 item, termasuk yang sedang tidak dijual. Sheet Menu siap cetak hanya menampilkan menu yang dipilih, dalam satu halaman A4. Sheet Bantuan menjelaskan cara memakainya.",
      },
      {
        type: "list",
        items: [
          "Satu bagian untuk setiap kelompok: kopi, makanan, penutup",
          "Keterangan singkat di samping nama menu",
          "Harga dan alergen di baris yang sama",
          "Ketik ya untuk menampilkan, kosongkan untuk menyembunyikan",
          "48 baris dalam satu halaman, termasuk judul bagian",
        ],
      },
      { type: "h2", text: "Cara membuat daftar menu, langkah demi langkah" },
      {
        type: "steps",
        items: [
          {
            title: "Tulis menu sesuai urutan baca",
            text: "Kelompokkan menu dari bagian yang sama. Judul bagian muncul setiap kali bagiannya berganti.",
          },
          {
            title: "Tulis keterangan yang berguna",
            text: 'Dua atau tiga bahan sudah cukup. "Nasi, sambal matah" lebih membantu daripada "menu spesial yang lezat".',
          },
          {
            title: "Isi harga dan alergen",
            text: "Tulis alergen dengan kata biasa seperti susu, telur, atau udang, bukan dengan kode.",
          },
          {
            title: "Ketik ya di menu hari ini",
            text: "Halaman cetaknya merapat sendiri tanpa baris kosong.",
          },
          {
            title: "Tulis nama cafe di atas",
            text: "Isi di A1 pada sheet Menu siap cetak, lalu cetak atau simpan.",
          },
        ],
      },
      { type: "h2", text: "Berapa banyak menu yang ideal?" },
      {
        type: "p",
        text: "Menu yang pendek lebih cepat dibaca, butuh stok lebih sedikit, dan lebih mudah dijaga rasanya. Banyak tim kecil bekerja baik dengan empat atau lima pilihan di setiap bagian. Kalau satu menu jarang laku dan memakai bahan yang tidak dipakai menu lain, pertimbangkan untuk menghapusnya.",
      },
      {
        type: "callout",
        text: "Contoh: 6 minuman kopi, 7 makanan, dan 5 penutup memakai 21 baris dengan tiga judul bagian. Masih ada tempat untuk minuman nonkopi di halaman yang sama.",
      },
      { type: "h2", text: "Tulis harga dengan jelas" },
      {
        type: "p",
        text: "Harga ditulis dalam rupiah dan mudah dibaca. Beri tahu juga apakah harga sudah termasuk pajak dan biaya layanan. Kalimat di bagian bawah halaman menyatakan sudah termasuk, jadi ubah kalau di tempat Anda belum. Tamu lebih tenang memesan kalau tahu berapa yang akan dibayar.",
      },
      {
        type: "p",
        text: "Sebelum mencetak, hitung dulu modal per porsi. Template HPP minuman dan food cost gratis di situs ini membantu menghitungnya, jadi harga di menu tidak hanya mengikuti cafe sebelah.",
      },
      { type: "h2", text: "Tips supaya menu enak dilihat" },
      {
        type: "list",
        items: [
          "Taruh harga dekat dengan nama menunya, jangan di kolom yang jauh",
          "Letakkan menu andalan di baris pertama atau terakhir setiap bagian",
          "Cetak satu lembar dulu dan baca dari jarak duduk tamu",
          "Pakai kertas tebal atau laminasi supaya tahan tumpahan",
        ],
      },
      { type: "h2", text: "Kalau menu sering berubah" },
      {
        type: "p",
        text: "Menu cetak langsung salah begitu ada bahan yang habis. Di Epidom, Anda mengubah menu dari ponsel, dan QR di meja menampilkan versi terbaru. Halaman menu dan QR gratis. Banyak tempat memakai keduanya: kertas untuk menyambut tamu, QR untuk menu hari ini dan bahasa lain.",
      },
    ],
    faqs: [
      {
        q: "Bisa tambah logo?",
        a: "Bisa. Di sheet Menu siap cetak, pilih Insert lalu Image, dan taruh logonya di atas. Periksa pratinjau sebelum mencetak.",
      },
      {
        q: "Bisa dibuat dua halaman?",
        a: "Halaman ini diatur untuk satu lembar A4. Kalau menunya panjang, salin filenya: satu untuk makanan, satu untuk minuman.",
      },
      {
        q: "Bisa dibuka di Google Sheets?",
        a: "Bisa. Filenya .xlsx biasa tanpa macro. Unggah ke Google Drive, lalu buka.",
      },
      {
        q: "Apakah gratis?",
        a: "Ya, tanpa daftar dan tanpa email. Boleh diubah sesuai kebutuhan cafe Anda.",
      },
    ],
    cta: {
      title: "Menu yang sama, selalu terbaru di setiap meja",
      text: "Ubah harga atau sembunyikan menu dari ponsel. Halaman menu dan QR gratis.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-menu-template-th",
    locale: "th",
    group: "menu-template",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-menu-template-th"],
    metaTitle: "เทมเพลตเมนูอาหาร Excel พร้อมพิมพ์ A4",
    metaDescription:
      "เทมเพลตเมนูร้านอาหารและคาเฟ่ใน Excel ฟรี ใส่รายการอาหารครั้งเดียว เลือกรายการที่ขายวันนี้ แล้วหน้าเมนู A4 จัดเรียงให้เองพร้อมพิมพ์",
    eyebrow: "เทมเพลต Excel ฟรี",
    h1: "เทมเพลตเมนูอาหารพร้อมพิมพ์",
    lede: "เก็บรายการอาหารทั้งหมดไว้ที่เดียว แล้วพิมพ์ ใช่ หน้ารายการที่ขายวันนี้ หน้าเมนูจะจัดเรียงให้เอง มีหมวด ราคา และสารก่อภูมิแพ้ ของหมดก็แค่ลบคำว่า ใช่ แล้วพิมพ์ใหม่",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้ารายการอาหารเก็บเมนูทั้งหมดได้ 120 รายการ รวมถึงรายการที่พักไว้ชั่วคราว หน้าเมนูสำหรับพิมพ์แสดงเฉพาะรายการที่เลือก บนกระดาษ A4 หนึ่งแผ่น และหน้าวิธีใช้อธิบายทุกขั้นตอน",
      },
      {
        type: "list",
        items: [
          "แบ่งหมวดได้เอง เช่น กาแฟ อาหารจานหลัก ของหวาน",
          "มีคำอธิบายสั้น ๆ ข้างชื่ออาหาร",
          "ราคาและสารก่อภูมิแพ้อยู่บรรทัดเดียวกัน",
          "พิมพ์ ใช่ เพื่อแสดง เว้นว่างเพื่อซ่อน",
          "หนึ่งหน้ามี 48 บรรทัด รวมชื่อหมวด",
        ],
      },
      { type: "h2", text: "วิธีทำเมนูทีละขั้น" },
      {
        type: "steps",
        items: [
          {
            title: "เรียงรายการตามลำดับที่ลูกค้าอ่าน",
            text: "วางรายการหมวดเดียวกันไว้ติดกัน ชื่อหมวดจะขึ้นทุกครั้งที่เปลี่ยนหมวด",
          },
          {
            title: "เขียนคำอธิบายที่มีประโยชน์",
            text: "บอกส่วนผสมสองสามอย่างก็พอ เช่น กุ้ง ถั่วลิสง ช่วยลูกค้าได้มากกว่าคำว่าอร่อยมาก",
          },
          {
            title: "ใส่ราคาและสารก่อภูมิแพ้",
            text: "เขียนเป็นคำ เช่น นม ไข่ กุ้ง ไม่ต้องใช้รหัสที่ลูกค้าต้องหาคำแปล",
          },
          {
            title: "พิมพ์ ใช่ หน้ารายการของวันนี้",
            text: "หน้าเมนูจะขยับชิดกันเองโดยไม่มีบรรทัดว่าง",
          },
          {
            title: "ใส่ชื่อร้านด้านบน",
            text: "พิมพ์ในช่อง A1 ของหน้าเมนูสำหรับพิมพ์ แล้วสั่งพิมพ์หรือบันทึก",
          },
        ],
      },
      { type: "h2", text: "ควรมีกี่รายการ" },
      {
        type: "p",
        text: "เมนูสั้นอ่านง่าย ใช้วัตถุดิบน้อย และทำให้อร่อยเท่ากันทุกจานได้ง่ายกว่า ร้านที่มีทีมเล็กมักทำงานได้ดีกับสี่ถึงห้ารายการต่อหมวด ถ้าจานไหนขายได้น้อยและต้องซื้อวัตถุดิบที่จานอื่นไม่ใช้ ลองพิจารณาเอาออก",
      },
      {
        type: "callout",
        text: "ตัวอย่าง กาแฟ 6 รายการ อาหาร 7 รายการ และของหวาน 5 รายการ ใช้ 21 บรรทัดรวมชื่อหมวดสามหมวด ยังมีที่เหลือสำหรับเครื่องดื่มอื่นในหน้าเดียวกัน",
      },
      { type: "h2", text: "ตั้งราคาให้ถูกก่อนเลือกแบบอักษร" },
      {
        type: "p",
        text: "คำนวณต้นทุนต่อจานก่อน แล้วดูกำไรเป็นบาท ไม่ใช่ดูแค่เปอร์เซ็นต์ ไฟล์คำนวณต้นทุนอาหารและเครื่องดื่มฟรีในเว็บไซต์นี้ช่วยได้ เวลาจัดหน้า ให้ราคาอยู่ใกล้ชื่ออาหาร ถ้าแยกราคาเป็นแถวยาว ลูกค้าจะเทียบแต่ตัวเลข",
      },
      { type: "h2", text: "แสดงราคาและค่าบริการให้ชัด" },
      {
        type: "p",
        text: "ร้านต้องแสดงราคาให้ลูกค้าเห็น และถ้ามีค่าบริการหรือค่าใช้จ่ายเพิ่มต้องบอกด้วย ข้อความด้านล่างของหน้าเขียนไว้ว่าราคารวมทุกอย่างแล้ว ถ้าร้านคุณยังไม่รวม ให้แก้ข้อความก่อนพิมพ์",
      },
      {
        type: "p",
        text: "ควรขอให้ลูกค้าแจ้งเรื่องแพ้อาหารก่อนสั่งด้วย เพราะเมนูที่พิมพ์แล้วไม่รู้ว่าผู้ขายเปลี่ยนส่วนผสมหรือไม่ เก็บตารางสารก่อภูมิแพ้ฉบับเต็มไว้ที่เคาน์เตอร์",
      },
      { type: "h2", text: "เมื่อเมนูกระดาษไม่พอ" },
      {
        type: "p",
        text: "เมนูกระดาษจะผิดทันทีเมื่อของหมด ใน Epidom คุณแก้เมนูจากโทรศัพท์ แล้ว QR ที่โต๊ะจะแสดงเมนูล่าสุด หน้าเมนูและ QR ใช้ฟรี หลายร้านใช้ทั้งสองแบบ กระดาษไว้ต้อนรับลูกค้า ส่วน QR ไว้แสดงเมนูพิเศษและภาษาอื่น",
      },
    ],
    faqs: [
      {
        q: "ใส่โลโก้ได้ไหม",
        a: "ได้ ในหน้าเมนูสำหรับพิมพ์ เลือกแทรก แล้วเลือกรูปภาพ วางไว้ด้านบน และดูตัวอย่างก่อนพิมพ์",
      },
      {
        q: "ทำสองหน้าได้ไหม",
        a: "หน้านี้ตั้งไว้สำหรับ A4 หนึ่งแผ่น ถ้าเมนูยาว ให้คัดลอกไฟล์ แยกอาหารกับเครื่องดื่ม",
      },
      {
        q: "ใช้กับ Google Sheets ได้หรือไม่",
        a: "ได้ เป็นไฟล์ .xlsx ปกติ ไม่มีมาโคร อัปโหลดไปที่ Google Drive แล้วเปิดใช้",
      },
      { q: "ไฟล์นี้ฟรีหรือไม่", a: "ฟรี ไม่ต้องสมัครและไม่ต้องใส่อีเมล แก้ไขได้ตามต้องการ" },
    ],
    cta: {
      title: "เมนูเดียวกัน อัปเดตทุกโต๊ะ",
      text: "แก้ราคาหรือซ่อนรายการจากโทรศัพท์ หน้าเมนูและ QR ใช้ฟรี",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
