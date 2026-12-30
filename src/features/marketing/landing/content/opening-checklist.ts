import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const openingChecklistPages: LandingPage[] = [
  {
    slug: "check-list-ouverture-fermeture-restaurant",
    locale: "fr",
    group: "opening-checklist",
    kind: "tool",
    tool: "template",
    template: previews["check-list-ouverture-fermeture-restaurant"],
    metaTitle: "Check-list ouverture et fermeture restaurant",
    metaDescription:
      "Check-list d'ouverture et de fermeture pour restaurant, café ou bar\u00a0: 28 tâches prêtes à adapter, en Excel et en PDF à imprimer. Gratuit, sans inscription.",
    eyebrow: "Modèle Excel et PDF gratuit",
    h1: "Check-list d'ouverture et de fermeture de restaurant",
    lede: "Quatorze tâches pour ouvrir, quatorze pour fermer, et une feuille pour compter la caisse. Adaptez la liste dans Excel, ou imprimez le PDF et affichez-le près de la porte de service.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient la check-list" },
      {
        type: "p",
        text: "La feuille Ouverture va de l'alarme à la porte ouverte à l'heure. La feuille Fermeture va de la dernière commande à l'alarme. Chacune couvre une semaine, avec une case par jour pour les initiales et une ligne qui passe au vert quand tout est signé. La feuille Caisse calcule l'écart entre l'argent attendu et l'argent compté.",
      },
      {
        type: "p",
        text: "Trente lignes sont disponibles par liste. Les tâches fournies conviennent à un café-restaurant\u00a0; ajoutez la tireuse à bière, le four à pain ou la chambre froide.",
      },
      { type: "h2", text: "Check-list d'ouverture\u00a0: l'ordre qui fait gagner du temps" },
      {
        type: "list",
        items: [
          "D'abord ce qui met longtemps à chauffer\u00a0: fours, plaques, machine à café",
          "Tout de suite après, la température des frigos\u00a0: une panne de la nuit se voit à ce moment-là",
          "Puis les livraisons, le frais en premier, et le contrôle des dates",
          "La mise en place, les tables et les sanitaires",
          "Le fond de caisse, l'imprimante et le terminal de carte, avant le premier client",
          "Le point d'équipe\u00a0: réservations, plats en rupture, allergènes",
        ],
      },
      { type: "h2", text: "Check-list de fermeture\u00a0: ce que l'on oublie" },
      {
        type: "p",
        text: "Après un long service, tout le monde veut partir. Les oublis coûtent alors cher\u00a0: une préparation chaude laissée sur le plan de travail, une porte de congélateur mal fermée, une liste de commandes non envoyée. Dans la liste, le froid et la caisse passent avant le sol, parce qu'un sol sale se rattrape le lendemain et pas un congélateur dégivré.",
      },
      { type: "h2", text: "Compter la caisse le soir" },
      {
        type: "callout",
        text: "Fond de caisse 150\u00a0€, ventes en espèces 412,50\u00a0€, 20\u00a0€ sortis pour du pain. Il doit rester 542,50\u00a0€. Vous comptez 540,50\u00a0€\u00a0: l'écart est de −2\u00a0€. Notez une explication si vous en avez une, et ne corrigez jamais le chiffre pour arriver à zéro.",
      },
      {
        type: "p",
        text: "Un petit écart de temps en temps est normal. Un écart qui revient toujours le même jour, ou toujours avec la même somme, mérite une discussion calme et une formation.",
      },
      { type: "h2", text: "Faire vivre la check-list" },
      {
        type: "steps",
        items: [
          {
            title: "Relisez-la avec l'équipe",
            text: "Ceux qui ferment savent ce qui manque. Supprimez les tâches que personne ne comprend.",
          },
          {
            title: "Un responsable par liste",
            text: "Une seule personne signe pour l'ouverture, une seule pour la fermeture, même si le travail est partagé.",
          },
          {
            title: "Des initiales, pas des croix",
            text: "On sait à qui demander, et la case est remplie plus sérieusement.",
          },
          {
            title: "Gardez les feuilles",
            text: "Rangez-les dans un classeur avec les relevés de température.",
          },
          {
            title: "Révisez-la à chaque saison",
            text: "La terrasse, la glace et les horaires changent.",
          },
        ],
      },
      { type: "h2", text: "Relier la liste au reste" },
      {
        type: "p",
        text: "Deux lignes ont leur propre modèle gratuit\u00a0: le relevé de température des frigos et le plan de nettoyage de la cuisine. Pour la caisse, Epidom affiche le montant attendu à la fermeture d'un quart, vous tapez le montant compté, et l'écart est enregistré avec le nom de la personne. La caisse coûte 13,99\u00a0€ par mois hors taxe, après 14 jours d'essai.",
      },
    ],
    faqs: [
      {
        q: "La check-list est-elle gratuite\u00a0?",
        a: "Oui, en Excel et en PDF, sans compte et sans adresse e-mail. Le fichier s'ouvre aussi dans Google Sheets et LibreOffice.",
      },
      {
        q: "Convient-elle à un bar ou à une boulangerie\u00a0?",
        a: "Oui, après adaptation. Remplacez les tâches de cuisine par les vôtres\u00a0: lavage des tireuses pour un bar, allumage du four et vitrine pour une boulangerie.",
      },
      {
        q: "Est-elle obligatoire\u00a0?",
        a: "La liste elle-même est un outil d'organisation. Certaines tâches qu'elle contient, comme le nettoyage et le suivi du froid, font partie de vos obligations d'hygiène.",
      },
      {
        q: "Combien de tâches faut-il garder\u00a0?",
        a: "Autant que l'équipe en fait vraiment. Quinze lignes signées chaque jour valent mieux que quarante lignes ignorées.",
      },
    ],
    cta: {
      title: "Une fermeture de caisse sans calculette",
      text: "Comptez les espèces, comparez au montant attendu et gardez une trace de chaque quart.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-opening-closing-checklist",
    locale: "en",
    group: "opening-checklist",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-opening-closing-checklist"],
    metaTitle: "Restaurant Opening & Closing Checklist",
    metaDescription:
      "Free cafe and restaurant opening and closing checklist: 28 tasks ready to adapt, in Excel and as a PDF to print, with a till count sheet. No sign-up.",
    eyebrow: "Free Excel and PDF template",
    h1: "Restaurant and cafe opening and closing checklist",
    lede: "Fourteen tasks to open, fourteen to close, and a sheet to count the till. Adapt the list in Excel, or print the PDF and hang it by the staff door.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the checklist" },
      {
        type: "p",
        text: "The Opening sheet runs from the alarm to doors open on time. The Closing sheet runs from last orders back to the alarm. Each covers one week, with a cell per day for initials and a line that turns green once everything is signed. The Till count sheet works out the difference between the cash you should have and the cash you counted.",
      },
      {
        type: "p",
        text: "There is room for thirty lines per list. The tasks supplied suit a café with a small kitchen. Add your beer lines, bread oven or cool room.",
      },
      { type: "h2", text: "Opening checklist: the order that saves time" },
      {
        type: "list",
        items: [
          "Start with whatever takes longest to warm up: ovens, grill, coffee machine",
          "Read the fridge temperatures straight after, because that is when an overnight failure shows",
          "Then deliveries, chilled food first, and use-by dates",
          "Dial in the grinder and taste a shot before a customer does",
          "Float, printer and card terminal, all tested before the doors open",
          "A short team brief: bookings, sold-out items, allergens",
        ],
      },
      { type: "h2", text: "Closing checklist: what tired teams forget" },
      {
        type: "p",
        text: "After a long service everyone wants to go home, and that is when small slips get expensive: a pot of soup left on the bench, a freezer door not quite shut, an order never sent. On this list, cold storage and the till come before the floor. You can mop again in the morning. You cannot refreeze a thawed freezer.",
      },
      { type: "h2", text: "Counting the till at night" },
      {
        type: "callout",
        text: "Float $300, cash sales $684, $25 paid out for milk. You should have $959. You count $959, so the difference is zero. If it is not, write down the reason if you know it, and never change the count to make it match.",
      },
      {
        type: "p",
        text: "A small difference now and then is normal. One that keeps coming back on the same day, or for the same amount, calls for a calm conversation and some training.",
      },
      { type: "h2", text: "How to make the checklist stick" },
      {
        type: "steps",
        items: [
          {
            title: "Read it with the team",
            text: "The people who close know what is missing. Delete tasks nobody understands.",
          },
          {
            title: "Name one person per list",
            text: "One signs for opening and one for closing, even when the work is shared.",
          },
          {
            title: "Use initials, not ticks",
            text: "You know who to ask, and people take more care.",
          },
          { title: "Keep the sheets", text: "File them with your temperature logs." },
          {
            title: "Review it each season",
            text: "Outdoor seating, ice and trading hours all change.",
          },
        ],
      },
      { type: "h2", text: "Tasks that have their own template" },
      {
        type: "p",
        text: "Two lines on the list have a free template of their own: the fridge temperature log and the kitchen cleaning schedule. For the till, Epidom shows the expected amount when a shift closes, you type what you counted, and the difference is saved with the person's name. The till costs $14.99 a month after a 14-day trial.",
      },
    ],
    faqs: [
      {
        q: "Is the opening and closing checklist free?",
        a: "Yes, in Excel and PDF, with no account and no email address. The file also opens in Google Sheets and LibreOffice.",
      },
      {
        q: "Can I use it for a bar or a bakery?",
        a: "Yes, once adapted. Swap the kitchen tasks for your own: beer line cleaning for a bar, oven and display for a bakery.",
      },
      {
        q: "Who should sign it?",
        a: "The person in charge of that shift. They check the work, whoever did it, and write their initials.",
      },
      {
        q: "How long should the list be?",
        a: "As long as the team will really follow. Fifteen lines signed every day beat forty that nobody reads.",
      },
    ],
    cta: {
      title: "Close the till without a calculator",
      text: "Count the cash, compare it with the expected amount and keep a record of every shift.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "sop-buka-tutup-cafe",
    locale: "id",
    group: "opening-checklist",
    kind: "tool",
    tool: "template",
    template: previews["sop-buka-tutup-cafe"],
    metaTitle: "SOP Buka Tutup Cafe: Excel dan PDF Gratis",
    metaDescription:
      "SOP cafe dan restoran untuk buka dan tutup toko, gratis: checklist 28 tugas dalam Excel dan PDF siap cetak, plus lembar hitung kas untuk kasir.",
    eyebrow: "Template Excel dan PDF gratis",
    h1: "SOP buka dan tutup cafe: checklist Excel dan PDF gratis",
    lede: "Empat belas tugas untuk membuka, empat belas untuk menutup, dan satu lembar untuk menghitung kas. Ubah daftarnya di Excel, atau cetak PDF dan tempel di dekat pintu karyawan.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi SOP cafe ini" },
      {
        type: "p",
        text: "Sheet Buka dimulai dari mematikan alarm sampai pintu dibuka tepat waktu. Sheet Tutup dimulai dari last order sampai alarm dinyalakan lagi. Masing-masing untuk satu minggu, dengan kolom paraf setiap hari dan baris yang menjadi hijau saat semua sudah diparaf. Sheet Kas menghitung selisih antara uang yang seharusnya ada dan uang yang dihitung.",
      },
      {
        type: "p",
        text: "Ada tempat untuk tiga puluh tugas per daftar. Tugas yang sudah terisi cocok untuk kafe dengan dapur kecil. Tambahkan mesin es, oven roti, atau area merokok sesuai tempat Anda.",
      },
      { type: "h2", text: "SOP barista dan dapur saat buka" },
      {
        type: "list",
        items: [
          "Nyalakan dulu yang lama panasnya: mesin kopi, kompor, oven",
          "Catat suhu kulkas, karena kerusakan semalam ketahuan di jam ini",
          "Terima barang datang, simpan yang dingin lebih dulu, cek tanggal kedaluwarsa",
          "Kalibrasi grinder dan cicipi espresso sebelum pelanggan pertama",
          "Siapkan bahan, bersihkan meja dan toilet",
          "Briefing singkat: menu habis, promo, pembagian tugas",
        ],
      },
      { type: "h2", text: "SOP kasir: modal, QRIS, dan tutup shift" },
      {
        type: "p",
        text: "Sebelum buka, kasir menghitung uang modal, mencoba printer, dan memastikan QRIS berfungsi. Saat tutup, kasir menghitung uang tunai lebih dulu, baru membuka laporan. Urutan ini penting: orang yang sudah melihat angka laporan cenderung menghitung sampai cocok.",
      },
      {
        type: "callout",
        text: "Modal Rp 500.000, penjualan tunai Rp 1.850.000, keluar Rp 100.000 untuk es batu. Seharusnya ada Rp 2.250.000. Uang yang dihitung Rp 2.245.000, jadi selisihnya −Rp 5.000. Tulis alasannya kalau tahu, dan jangan mengubah angka supaya nol.",
      },
      { type: "h2", text: "SOP tutup: yang sering terlupa" },
      {
        type: "p",
        text: "Setelah hari yang ramai semua ingin cepat pulang. Saat itulah kesalahan kecil menjadi mahal: susu tertinggal di meja, pintu freezer tidak rapat, daftar belanja tidak terkirim. Di daftar ini, kulkas dan kas didahulukan daripada lantai. Lantai bisa dipel lagi besok pagi, isi freezer yang mencair tidak bisa diselamatkan.",
      },
      { type: "h2", text: "Supaya SOP benar-benar dijalankan" },
      {
        type: "steps",
        items: [
          {
            title: "Baca bersama tim",
            text: "Karyawan yang biasa menutup tahu apa yang kurang. Hapus tugas yang tidak dimengerti siapa pun.",
          },
          {
            title: "Satu penanggung jawab per daftar",
            text: "Satu orang memaraf saat buka, satu saat tutup, walaupun pekerjaannya dibagi.",
          },
          {
            title: "Paraf, bukan centang",
            text: "Jelas siapa yang harus ditanya, dan orang mengisinya dengan lebih serius.",
          },
          {
            title: "Latih karyawan baru dengan daftar ini",
            text: "Hari pertama ikut, hari kedua mengerjakan, hari ketiga memaraf.",
          },
          {
            title: "Perbarui setiap ada perubahan",
            text: "Alat baru atau jam buka baru berarti baris baru.",
          },
        ],
      },
      { type: "h2", text: "Tugas yang punya template sendiri" },
      {
        type: "p",
        text: "Dua baris di daftar ini punya template gratis: form suhu kulkas dan jadwal kebersihan dapur. Untuk kas, Epidom menampilkan jumlah yang seharusnya saat shift ditutup, kasir mengetik uang yang dihitung, dan selisihnya tersimpan bersama namanya. Aplikasi kasirnya Rp 229.000 per bulan setelah uji coba 14 hari.",
      },
    ],
    faqs: [
      {
        q: "Apakah SOP ini gratis?",
        a: "Ya, dalam Excel dan PDF, tanpa akun dan tanpa email. Bisa dibuka juga di Google Sheets dan LibreOffice.",
      },
      {
        q: "Bisa untuk restoran atau kedai kecil?",
        a: "Bisa. Hapus tugas yang tidak ada di tempat Anda dan tambahkan yang khusus, misalnya memanaskan kuah atau membersihkan wajan.",
      },
      {
        q: "Apa bedanya SOP dan checklist?",
        a: "SOP menjelaskan cara mengerjakan, checklist memastikan sudah dikerjakan. File ini adalah checklist. Tulis caranya di kertas terpisah untuk tugas yang sulit.",
      },
      {
        q: "Siapa yang memaraf?",
        a: "Penanggung jawab shift. Orang itu memeriksa hasilnya, siapa pun yang mengerjakan.",
      },
    ],
    cta: {
      title: "Tutup kas tanpa kalkulator",
      text: "Hitung uang, bandingkan dengan jumlah seharusnya, dan simpan catatan setiap shift.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "opening-closing-checklist-th",
    locale: "th",
    group: "opening-checklist",
    kind: "tool",
    tool: "template",
    template: previews["opening-closing-checklist-th"],
    metaTitle: "เช็กลิสต์เปิดปิดร้านกาแฟ: Excel, PDF ฟรี",
    metaDescription:
      "เช็กลิสต์เปิดและปิดร้านอาหารและร้านกาแฟฟรี 28 งาน ปรับแก้ได้ใน Excel หรือพิมพ์ PDF ติดผนัง พร้อมหน้านับเงินสดในลิ้นชัก ไม่ต้องสมัคร",
    eyebrow: "เทมเพลต Excel และ PDF ฟรี",
    h1: "เช็กลิสต์เปิดและปิดร้านอาหาร ร้านกาแฟ: Excel และ PDF ฟรี",
    lede: "สิบสี่งานตอนเปิด สิบสี่งานตอนปิด และหน้าสำหรับนับเงินสด ปรับรายการใน Excel หรือพิมพ์ PDF ติดไว้ใกล้ประตูพนักงาน",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในเช็กลิสต์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้าเปิดร้านเริ่มจากปิดสัญญาณกันขโมยจนถึงเปิดประตูตรงเวลา หน้าปิดร้านเริ่มจากออเดอร์สุดท้ายจนถึงเปิดสัญญาณกันขโมยอีกครั้ง แต่ละหน้าใช้ได้หนึ่งสัปดาห์ มีช่องลงชื่อย่อทุกวัน และแถวด้านล่างจะเป็นสีเขียวเมื่อลงชื่อครบ หน้าเงินสดคำนวณส่วนต่างระหว่างเงินที่ควรมีกับเงินที่นับได้",
      },
      {
        type: "p",
        text: "แต่ละรายการใส่ได้สามสิบงาน งานที่ใส่ไว้เหมาะกับร้านกาแฟที่มีครัวเล็ก เพิ่มเครื่องทำน้ำแข็ง เตาอบ หรือห้องเย็นของคุณได้",
      },
      { type: "h2", text: "เช็กลิสต์เปิดร้าน: เรียงอย่างไรให้ประหยัดเวลา" },
      {
        type: "list",
        items: [
          "เปิดสิ่งที่ใช้เวลาร้อนนานก่อน คือเครื่องชงกาแฟ เตา และเตาอบ",
          "จดอุณหภูมิตู้เย็นทันที เพราะถ้าตู้เสียเมื่อคืนจะเห็นตอนนี้",
          "รับของ เก็บของสดก่อน และเช็กวันหมดอายุ",
          "ปรับเบอร์บดและชิมช็อตก่อนลูกค้าคนแรก",
          "นับเงินทอน ทดสอบเครื่องพิมพ์และ QR รับเงิน",
          "ประชุมสั้น ๆ เรื่องเมนูที่หมด โปรโมชัน และการแบ่งงาน",
        ],
      },
      { type: "h2", text: "เช็กลิสต์ปิดร้าน: สิ่งที่มักลืม" },
      {
        type: "p",
        text: "หลังวันที่ยุ่งทุกคนอยากกลับบ้าน ความผิดพลาดเล็ก ๆ จึงแพงขึ้น เช่น ลืมนมไว้บนโต๊ะ ปิดประตูตู้แช่ไม่สนิท หรือไม่ได้ส่งรายการสั่งของ ในรายการนี้ตู้เย็นและเงินสดมาก่อนพื้น เพราะพื้นถูใหม่ตอนเช้าได้ แต่ของในตู้แช่ที่ละลายแล้วเอากลับมาไม่ได้",
      },
      { type: "h2", text: "นับเงินสดตอนปิดร้าน" },
      {
        type: "callout",
        text: "เงินทอนตั้งต้น 1,000 บาท ขายเงินสด 4,250 บาท จ่ายค่าน้ำแข็ง 200 บาท ควรมี 5,050 บาท นับได้ 5,030 บาท ส่วนต่างคือ −20 บาท จดสาเหตุถ้ารู้ และอย่าแก้ตัวเลขให้เป็นศูนย์",
      },
      {
        type: "p",
        text: "ต่างเล็กน้อยเป็นครั้งคราวถือว่าปกติ ถ้าเกิดซ้ำในวันเดิมหรือยอดเดิม ควรคุยกันดี ๆ และสอนงานเพิ่ม ให้พนักงานนับเงินก่อนแล้วค่อยเปิดรายงาน จะได้ไม่นับจนตรงกับตัวเลขที่เห็น",
      },
      { type: "h2", text: "ทำให้ทีมใช้จริง" },
      {
        type: "steps",
        items: [
          { title: "อ่านทวนกับทีม", text: "คนที่ปิดร้านรู้ว่าขาดอะไร ลบงานที่ไม่มีใครเข้าใจออก" },
          {
            title: "ผู้รับผิดชอบหนึ่งคนต่อหนึ่งรายการ",
            text: "หนึ่งคนลงชื่อตอนเปิด หนึ่งคนตอนปิด แม้จะช่วยกันทำ",
          },
          {
            title: "ใช้ชื่อย่อ ไม่ใช่เครื่องหมายถูก",
            text: "รู้ว่าต้องถามใคร และคนจะตั้งใจมากขึ้น",
          },
          { title: "ใช้สอนพนักงานใหม่", text: "วันแรกดู วันที่สองทำ วันที่สามลงชื่อ" },
          {
            title: "ปรับเมื่อมีการเปลี่ยนแปลง",
            text: "เครื่องใหม่หรือเวลาเปิดใหม่หมายถึงบรรทัดใหม่",
          },
        ],
      },
      { type: "h2", text: "งานที่มีเทมเพลตของตัวเอง" },
      {
        type: "p",
        text: "สองบรรทัดในรายการนี้มีเทมเพลตฟรีแยกต่างหาก คือแบบบันทึกอุณหภูมิตู้เย็นและแผนทำความสะอาดครัว ส่วนเงินสด Epidom แสดงยอดที่ควรมีเมื่อปิดกะ พนักงานพิมพ์ยอดที่นับได้ แล้วระบบเก็บส่วนต่างพร้อมชื่อ POS ราคา $14.99 ต่อเดือน หลังทดลองใช้ 14 วัน",
      },
    ],
    faqs: [
      {
        q: "เช็กลิสต์นี้ฟรีไหม",
        a: "ฟรีทั้ง Excel และ PDF ไม่ต้องมีบัญชีและไม่ต้องให้อีเมล เปิดใน Google Sheets และ LibreOffice ได้",
      },
      {
        q: "ใช้กับบาร์หรือร้านเบเกอรีได้ไหม",
        a: "ได้ เปลี่ยนงานครัวเป็นงานของคุณ เช่น ล้างหัวเบียร์สำหรับบาร์ หรือเปิดเตาอบและจัดตู้โชว์สำหรับเบเกอรี",
      },
      { q: "ใครควรลงชื่อ", a: "หัวหน้ากะ คนนั้นตรวจงานแล้วลงชื่อ ไม่ว่าใครจะเป็นคนทำ" },
      {
        q: "ควรมีกี่งาน",
        a: "เท่าที่ทีมทำได้จริง สิบห้าบรรทัดที่ลงชื่อทุกวันดีกว่าสี่สิบบรรทัดที่ไม่มีใครอ่าน",
      },
    ],
    cta: {
      title: "ปิดกะโดยไม่ต้องใช้เครื่องคิดเลข",
      text: "นับเงินสด เทียบกับยอดที่ควรมี และเก็บประวัติทุกกะ",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
