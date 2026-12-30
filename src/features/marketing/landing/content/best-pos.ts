import type { LandingPage } from "../types";

export const bestPosPages: LandingPage[] = [
  {
    slug: "meilleur-logiciel-caisse-restaurant",
    locale: "fr",
    group: "best-pos",
    kind: "vertical",
    metaTitle: "Meilleur logiciel de caisse restaurant en 2027",
    metaDescription:
      "Quel est le meilleur logiciel de caisse pour restaurant\u00a0? Le choix selon votre cas\u00a0: petit café, service à table, plusieurs adresses, livraison, petit budget.",
    eyebrow: "Guide d'achat 2027",
    h1: "Meilleur logiciel de caisse pour restaurant\u00a0: lequel choisir\u00a0?",
    lede: "Il n'y a pas un meilleur logiciel pour tout le monde. SumUp ou Zettle conviennent à un petit lieu qui veut payer peu au départ, Innovorder à une restauration avec bornes, L'Addition ou Zelty à un service à table sur iPad. Epidom sert surtout au menu en ligne, aux commandes, aux recettes et au planning. Voici comment trancher.",
    blocks: [
      { type: "h2", text: "Le choix selon votre situation" },
      {
        type: "table",
        caption:
          "D'après les informations publiées par chaque éditeur, relues en octobre et décembre 2026",
        head: ["Votre situation", "À regarder en premier", "Pourquoi"],
        rows: [
          [
            "Petit café, peu de ventes par carte",
            "SumUp Caisse ou Zettle",
            "Pas d'abonnement sur l'offre de base, 1,75\u00a0% par carte",
          ],
          [
            "Service à table, équipe qui prend les commandes sur mobile",
            "L'Addition ou Zelty",
            "Caisses sur iPad pensées pour la restauration, prix sur devis",
          ],
          [
            "Restauration rapide avec bornes de commande",
            "Innovorder",
            "Bornes et écran de cuisine dans l'offre Growth, à partir de 299\u00a0€ par mois",
          ],
          [
            "Caisse qui doit tourner sur le réseau local",
            "Lightspeed Restaurant",
            "Son centre d'aide décrit la prise de commande hors connexion",
          ],
          [
            "Terminal de commande et de paiement fourni",
            "Popina",
            "Terminal T-ONE présenté avec l'offre",
          ],
          [
            "Menu en ligne, commandes, recettes et planning à prix affiché",
            "Epidom",
            "Page de menu gratuite, plans à 13,99\u00a0€ et 27,99\u00a0€",
          ],
        ],
      },
      {
        type: "p",
        text: "Nous éditons Epidom. Nous avons donc écrit ce tableau à partir des pages officielles de chaque concurrent, et laissé de côté ce que nous n'avons pas pu vérifier. Il n'y a ni note ni classement, car nous ne pouvons pas être juge et partie.",
      },
      { type: "h2", text: "Les six questions qui décident" },
      {
        type: "list",
        items: [
          "Combien encaissez-vous par carte chaque mois\u00a0? Cela détermine le poids de la commission.",
          "Servez-vous à table, au comptoir ou les deux\u00a0?",
          "Avez-vous besoin d'un écran ou d'une imprimante en cuisine\u00a0?",
          "Suivez-vous vos recettes et votre stock, ou seulement les ventes\u00a0?",
          "Combien d'adresses aurez-vous dans deux ans\u00a0?",
          "Que se passe-t-il quand le Wi-Fi tombe un samedi soir\u00a0?",
        ],
      },
      { type: "h2", text: "Le document fiscal, avant tout le reste" },
      {
        type: "p",
        text: "En France, un logiciel de caisse utilisé par une entreprise soumise à la TVA doit être couvert par un certificat ou par une attestation individuelle de l'éditeur. Demandez ce document par écrit à chaque éditeur, Epidom compris, avant de remplacer votre caisse. Sans lui, gardez votre caisse actuelle, même si le nouvel outil vous plaît.",
      },
      { type: "h2", text: "Tester un logiciel en une semaine" },
      {
        type: "steps",
        items: [
          {
            title: "Lundi\u00a0: la carte",
            text: "Saisissez dix plats avec leurs options et leurs prix. Si c'est pénible pour dix, ce le sera pour cent.",
          },
          {
            title: "Mardi\u00a0: un service calme",
            text: "Une personne de l'équipe encaisse sans aide. Notez chaque question.",
          },
          {
            title: "Mercredi\u00a0: les erreurs",
            text: "Annulez une commande, remboursez un client, changez une table.",
          },
          {
            title: "Jeudi\u00a0: la panne",
            text: "Coupez le Wi-Fi pendant une commande et regardez ce qui continue.",
          },
          {
            title: "Vendredi\u00a0: les chiffres",
            text: "Comparez le rapport du jour avec vos tickets. Les totaux doivent être identiques.",
          },
        ],
      },
      { type: "h2", text: "Quand changer n'est pas la bonne idée" },
      {
        type: "p",
        text: "Si votre caisse encaisse bien et que votre problème est ailleurs, ne la changez pas. Un coût matière trop haut se règle avec des fiches techniques. Des heures supplémentaires se règlent avec un planning. Un menu introuvable en ligne se règle avec une page. Epidom peut faire ces trois choses à côté de votre caisse.",
      },
      {
        type: "callout",
        text: "Exemple\u00a0: un restaurant garde sa caisse, publie sa carte sur la page gratuite et place un QR code sur les tables. Il ajoute ensuite les recettes et le planning avec le plan Operations, à 27,99\u00a0€ par mois hors taxe.",
      },
      { type: "h2", text: "Nos comparaisons une par une" },
      {
        type: "links",
        items: [
          { path: "/compare/zelty", label: "Epidom et Zelty" },
          { path: "/compare/laddition", label: "Epidom et L'Addition" },
          { path: "/compare/lightspeed", label: "Epidom et Lightspeed" },
          { path: "/compare/innovorder", label: "Epidom et Innovorder" },
          { path: "/compare/sumup-pos-pro", label: "Epidom et SumUp POS Pro" },
          { path: "/compare/zettle", label: "Epidom et Zettle" },
          { path: "/compare/popina", label: "Epidom et Popina" },
          { path: "/compare/sunday", label: "Epidom et Sunday" },
        ],
      },
    ],
    faqs: [
      {
        q: "Quel est le meilleur logiciel de caisse gratuit\u00a0?",
        a: "Pour démarrer sans abonnement, regardez SumUp, Square et Zettle. Comparez la commission, le matériel et le document fiscal, plutôt que le mot gratuit.",
      },
      {
        q: "Quelle caisse choisir pour une petite restauration rapide\u00a0?",
        a: "Au comptoir, la vitesse compte plus que le nombre de fonctions. Testez la durée d'une commande avec deux options. Si vous voulez des bornes, Innovorder en propose dans son offre Growth.",
      },
      {
        q: "Peut-on garder son terminal de paiement\u00a0?",
        a: "Cela dépend du logiciel. SumUp, Square et Zettle fournissent le leur. Avec Epidom, vous gardez votre terminal et vous notez le mode de paiement.",
      },
      {
        q: "Faut-il un iPad\u00a0?",
        a: "L'Addition, Zelty et Lightspeed travaillent sur iPad. D'autres logiciels tournent dans un navigateur ou sur Android. Vérifiez avant d'acheter le matériel.",
      },
    ],
    cta: {
      title: "Commencer par le menu, sans changer de caisse",
      text: "La page de menu et le QR code sont gratuits, à côté de votre caisse actuelle.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "best-pos-system-for-cafe",
    locale: "en",
    group: "best-pos",
    kind: "vertical",
    metaTitle: "Best POS System for a Cafe: How to Choose (2027)",
    metaDescription:
      "The best POS system for a cafe or small restaurant depends on your case. Square, Loyverse, Lightspeed and Epidom compared by situation, with published prices.",
    eyebrow: "Buyer's guide 2027",
    h1: "What is the best POS system for a cafe or small restaurant?",
    lede: "It depends on how you sell. Square suits a cafe that wants the till, card terminal and fees on one bill. Loyverse suits a very small shop that wants to start free. Lightspeed suits a larger venue that runs on iPads. Epidom suits a cafe that wants its menu, recipes, stock and roster linked to the till.",
    blocks: [
      { type: "h2", text: "The best choice for your situation" },
      {
        type: "table",
        caption: "Based on each vendor's own pages, read in October and December 2026",
        head: ["Your situation", "Look at first", "Why"],
        rows: [
          [
            "New cafe, one counter, mostly card",
            "Square",
            "Free plan, one card fee of 1.6% in person in Australia",
          ],
          [
            "Very small shop, no monthly budget",
            "Loyverse",
            "Core till, kitchen display and basic stock are free",
          ],
          [
            "Larger restaurant on iPads",
            "Lightspeed Restaurant",
            "Its help centre describes taking orders offline on the local network",
          ],
          [
            "You need recipes, stock and rosters with the till",
            "Epidom",
            "Operations plan at US$29.99 a month",
          ],
          ["You sell in Indonesia", "Moka, Majoo or Epidom", "Local support and rupiah pricing"],
          [
            "You only need a menu online",
            "Epidom free plan, or your own website",
            "No till needed, QR code included",
          ],
        ],
      },
      {
        type: "p",
        text: "We make Epidom, so this is not a neutral ranking and there are no star ratings. We used each vendor's official pages and left out anything we could not confirm. For opinions, read recent reviews from owners who run a place like yours.",
      },
      { type: "h2", text: "Six questions that decide it" },
      {
        type: "list",
        items: [
          "How much do you take by card each month? That sets the weight of the fee.",
          "Counter, tables, or both?",
          "Does the kitchen need a screen or a printer?",
          "Do you track recipes and stock, or only sales?",
          "How many locations will you have in two years?",
          "What happens when the Wi-Fi drops on a Saturday?",
        ],
      },
      { type: "h2", text: "Square, Loyverse, Lightspeed and Epidom in plain words" },
      {
        type: "p",
        text: "Square is easy to start and sells its own hardware. The plan for restaurants is free, or A$129 a month per location with more features. You use its card processing, so check the fee against what your bank offers.",
      },
      {
        type: "p",
        text: "Loyverse gives away the till and charges for extras: US$5 a month for each staff member, US$25 per store for advanced stock and US$9 for a longer sales history. You choose the payment provider.",
      },
      {
        type: "p",
        text: "Lightspeed Restaurant runs on iPad and iPhone. Our tools could not open its price page, so ask for a quote that shows the total for twelve months.",
      },
      {
        type: "p",
        text: "Epidom runs in a browser on a tablet, phone or computer. The menu page is free, the POS plan is US$14.99 a month and Operations is US$29.99. It does not include a card terminal, and it is built for food and drink only. If you have more than three locations, pricing is by quote.",
      },
      { type: "h2", text: "Test a POS in one week" },
      {
        type: "steps",
        items: [
          {
            title: "Monday: the menu",
            text: "Type in ten items with sizes and extras. If ten is painful, a hundred will be worse.",
          },
          {
            title: "Tuesday: a quiet service",
            text: "Let one person run the till without help. Write down each question.",
          },
          {
            title: "Wednesday: mistakes",
            text: "Cancel an order, refund a customer, move a table.",
          },
          {
            title: "Thursday: no internet",
            text: "Turn the Wi-Fi off during an order and see what keeps working.",
          },
          {
            title: "Friday: the numbers",
            text: "Compare the day's report with your receipts. The totals should match.",
          },
        ],
      },
      { type: "h2", text: "When you should not switch" },
      {
        type: "p",
        text: "If your till works and the problem is somewhere else, keep it. High food cost is fixed with recipe costing. Overtime is fixed with a roster. A menu nobody can find is fixed with a menu page. You can do each of those next to the till you have.",
      },
      {
        type: "callout",
        text: "Example: a cafe keeps its till and publishes its menu on a free page with a QR code. Two months later it costs its recipes in a free Excel file. Only then does it decide whether the till is the next thing to change.",
      },
      { type: "h2", text: "One-by-one comparisons" },
      {
        type: "links",
        items: [
          { path: "/compare/lightspeed", label: "Epidom vs Lightspeed" },
          { path: "/compare/zettle", label: "Epidom vs Zettle" },
          { path: "/compare/sumup-pos-pro", label: "Epidom vs SumUp POS Pro" },
          { path: "/compare/moka", label: "Epidom vs Moka" },
          { path: "/compare/majoo", label: "Epidom vs Majoo" },
          { path: "/compare/klikit", label: "Epidom vs Klikit" },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best free POS for a small cafe?",
        a: "Square and Loyverse both have a free plan with a real till. Square earns from card fees, and Loyverse from add-ons. Pick by which one costs less at your sales volume.",
      },
      {
        q: "Is Square or Epidom better for a cafe?",
        a: "Square is better if you want card payments and hardware from one company. Epidom is better if you want recipes, stock and rosters linked to sales, and you already have a card terminal.",
      },
      {
        q: "What are the best alternatives to Square?",
        a: "It depends on why you are leaving. For a free till, look at Loyverse. For a larger venue on iPads, Lightspeed. For recipes and stock at a published price, Epidom.",
      },
      {
        q: "Can I use a POS on a tablet I already own?",
        a: "Often, yes. Loyverse runs on phones and tablets and Epidom runs in the browser. Lightspeed needs a supported iPad or iPhone.",
      },
    ],
    cta: {
      title: "Try it beside the till you have",
      text: "Publish your menu for free, then test the till during a real service.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "aplikasi-kasir-terbaik",
    locale: "id",
    group: "best-pos",
    kind: "vertical",
    metaTitle: "Aplikasi Kasir Terbaik untuk Cafe dan Resto 2027",
    metaDescription:
      "Aplikasi kasir terbaik untuk cafe dan restoran tergantung kebutuhan Anda: Moka, Majoo, Qasir, Pawoon, Kasir Pintar, ESB, dan Epidom dibandingkan per situasi.",
    eyebrow: "Panduan memilih 2027",
    h1: "Aplikasi kasir terbaik untuk cafe dan restoran: pilih yang mana?",
    lede: "Tidak ada satu aplikasi yang terbaik untuk semua. Qasir dan Kasir Pintar cocok untuk usaha kecil dengan anggaran terbatas. Moka dan Majoo cocok kalau Anda mau paket lengkap dari merek besar. ESB cocok untuk restoran multi-cabang. Epidom cocok untuk cafe yang mau menu, pesanan, resep, dan stok dalam satu tempat.",
    blocks: [
      { type: "h2", text: "Pilihan terbaik sesuai situasi" },
      {
        type: "table",
        caption: "Berdasarkan situs resmi masing-masing, dibaca Oktober dan Desember 2026",
        head: ["Situasi Anda", "Lihat dulu", "Alasannya"],
        rows: [
          [
            "Warung atau kedai kecil, anggaran tipis",
            "Kasir Pintar Pro atau Qasir Pro",
            "Rp 666.000 dan Rp 699.000 per tahun",
          ],
          [
            "Baru mulai, transaksi sedikit",
            "Paket gratis Pawoon",
            "Gratis dengan batas 7 transaksi per hari",
          ],
          [
            "Cafe yang mau merek besar dan banyak integrasi",
            "Moka atau Majoo",
            "Mulai Rp 299.000 dan Rp 249.000 per outlet per bulan",
          ],
          ["Restoran dengan banyak cabang", "ESB", "Paket Advanced dibuat untuk multi-cabang"],
          [
            "Toko, salon, atau bengkel",
            "Majoo atau Olsera",
            "Melayani banyak jenis usaha, bukan hanya kuliner",
          ],
          ["Cafe atau bakery yang menghitung HPP", "Epidom", "Resep, stok, dan kasir terhubung"],
        ],
      },
      {
        type: "p",
        text: "Epidom adalah produk kami, jadi ini bukan peringkat yang netral dan kami tidak memberi bintang. Kami memakai situs resmi setiap aplikasi dan tidak menulis hal yang tidak bisa kami pastikan. Untuk pendapat pengguna, baca ulasan terbaru dari pemilik usaha yang mirip dengan Anda.",
      },
      { type: "h2", text: "Enam pertanyaan sebelum memilih" },
      {
        type: "list",
        items: [
          "Berapa transaksi di jam paling ramai?",
          "Tamu pesan di kasir, di meja, atau dua-duanya?",
          "Dapur butuh layar atau cukup printer?",
          "Anda mau menghitung HPP, atau cukup mencatat penjualan?",
          "Berapa outlet dalam dua tahun ke depan?",
          "Apa yang terjadi kalau internet mati di malam Minggu?",
        ],
      },
      { type: "h2", text: "Kelebihan tiap aplikasi, singkat saja" },
      {
        type: "p",
        text: "Moka punya tiga paket dengan harga jelas dan masa coba 14 hari. Majoo menyertakan akuntansi dan fitur karyawan di paket yang lebih tinggi. Qasir dan Kasir Pintar menang di harga tahunan. Pawoon punya paket gratis untuk mencoba. Olsera menjual paket tahunan dengan manajemen resep di fitur F&B. ESB punya kasir, pesanan online, dan ERP yang bisa dipakai bersama.",
      },
      {
        type: "p",
        text: "Epidom berjalan di browser, jadi bisa dipakai di tablet, ponsel, atau laptop yang sudah ada. Halaman menu dan QR gratis. Kasir dan pesanan online Rp 229.000 per bulan. Stok, resep, dan jadwal karyawan ada di paket Rp 459.000. Epidom tidak cocok untuk usaha di luar makanan dan minuman.",
      },
      { type: "h2", text: "Cara mencoba aplikasi kasir dalam seminggu" },
      {
        type: "steps",
        items: [
          {
            title: "Senin: masukkan menu",
            text: "Coba sepuluh menu dengan ukuran dan tambahan. Kalau sepuluh saja repot, seratus akan lebih repot.",
          },
          {
            title: "Selasa: hari sepi",
            text: "Biarkan satu karyawan memakai kasir tanpa bantuan. Catat semua pertanyaannya.",
          },
          {
            title: "Rabu: kesalahan",
            text: "Batalkan pesanan, kembalikan uang, dan pindahkan meja.",
          },
          {
            title: "Kamis: tanpa internet",
            text: "Matikan Wi-Fi di tengah pesanan. Lihat apa yang masih jalan.",
          },
          {
            title: "Jumat: angka",
            text: "Cocokkan laporan hari itu dengan struk. Totalnya harus sama.",
          },
        ],
      },
      { type: "h2", text: "Kapan sebaiknya tidak ganti kasir" },
      {
        type: "p",
        text: "Kalau kasir Anda berjalan baik dan masalahnya di tempat lain, jangan diganti dulu. HPP yang tinggi diperbaiki dengan hitungan resep. Lembur diperbaiki dengan jadwal. Menu yang susah ditemukan diperbaiki dengan halaman menu. Semua itu bisa dikerjakan di samping kasir yang sekarang.",
      },
      {
        type: "callout",
        text: "Contoh: sebuah cafe tetap memakai kasir lamanya dan memasang QR menu gratis. Bulan berikutnya mereka menghitung HPP dengan template Excel gratis. Setelah itu baru terlihat apakah kasirnya memang perlu diganti.",
      },
      { type: "h2", text: "Perbandingan satu per satu" },
      {
        type: "links",
        items: [
          { path: "/compare/moka", label: "Epidom dan Moka POS" },
          { path: "/compare/majoo", label: "Epidom dan Majoo" },
          { path: "/compare/pawoon", label: "Epidom dan Pawoon" },
          { path: "/compare/qasir", label: "Epidom dan Qasir" },
          { path: "/compare/olsera", label: "Epidom dan Olsera" },
          { path: "/compare/esb", label: "Epidom dan ESB" },
          { path: "/compare/kasir-pintar", label: "Epidom dan Kasir Pintar" },
        ],
      },
    ],
    faqs: [
      {
        q: "Aplikasi kasir apa yang terbaik dan gratis?",
        a: "Untuk mencoba, Kasir Pintar dan Pawoon punya paket gratis dengan batasan. Kalau transaksi sudah ramai, batas itu cepat terasa, jadi bandingkan juga harga paket berbayarnya.",
      },
      {
        q: "Moka atau Majoo, mana yang lebih baik?",
        a: "Paket awal Majoo lebih murah, Rp 249.000 dibanding Rp 299.000 per outlet per bulan. Bandingkan jumlah terminal, akses karyawan, dan laporan di paket yang sama harganya, lalu coba keduanya.",
      },
      {
        q: "Apa alternatif Moka untuk cafe kecil?",
        a: "Kalau alasannya harga, lihat Qasir dan Kasir Pintar. Kalau alasannya resep dan stok, lihat Epidom atau Olsera.",
      },
      {
        q: "Apakah aplikasi kasir bisa dipakai tanpa internet?",
        a: "Beberapa bisa. Kasir Epidom menyimpan penjualan di perangkat dan mengirimnya saat internet kembali. Pembayaran online seperti QRIS tetap butuh koneksi.",
      },
    ],
    cta: {
      title: "Coba di samping kasir yang sekarang",
      text: "Pasang menu online gratis dulu, lalu coba kasirnya di hari yang ramai.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "best-pos-system-for-cafe-th",
    locale: "th",
    group: "best-pos",
    kind: "vertical",
    metaTitle: "ระบบ POS ร้านอาหารที่ดีที่สุด เลือกอย่างไร",
    metaDescription:
      "ระบบ POS ที่ดีที่สุดสำหรับร้านอาหารและคาเฟ่ขึ้นอยู่กับร้านของคุณ เทียบ Wongnai POS, Loyverse, Lightspeed และ Epidom ตามสถานการณ์ พร้อมราคาที่ประกาศ",
    eyebrow: "คู่มือเลือกซื้อ ปี 2570",
    h1: "ระบบ POS ร้านอาหารและคาเฟ่ เลือกตัวไหนดี",
    lede: "ไม่มีระบบเดียวที่ดีที่สุดสำหรับทุกร้าน Wongnai POS เหมาะกับร้านที่ขายผ่าน LINE MAN มาก Loyverse เหมาะกับร้านเล็กที่อยากเริ่มฟรี Lightspeed เหมาะกับร้านใหญ่ที่ใช้ iPad ส่วน Epidom เหมาะกับคาเฟ่ที่อยากให้เมนู สูตรอาหาร สต็อก และตารางงานเชื่อมกับการขาย",
    blocks: [
      { type: "h2", text: "เลือกตามสถานการณ์ของร้าน" },
      {
        type: "table",
        caption: "อ้างอิงจากเว็บไซต์ของแต่ละผู้ให้บริการ อ่านเมื่อตุลาคมและธันวาคม 2569",
        head: ["ร้านของคุณ", "ควรดูก่อน", "เหตุผล"],
        rows: [
          [
            "ขายเดลิเวอรีผ่าน LINE MAN เป็นหลัก",
            "Wongnai POS",
            "รับออเดอร์ LINE MAN โดยไม่ต้องคีย์ซ้ำ เริ่มต้น 1,090 บาทต่อเดือน",
          ],
          ["ร้านเล็กมาก ยังไม่มีงบรายเดือน", "Loyverse", "ระบบขาย จอครัว และสต็อกพื้นฐานใช้ฟรี"],
          [
            "ร้านใหญ่ที่ใช้ iPad",
            "Lightspeed Restaurant",
            "ศูนย์ช่วยเหลืออธิบายการรับออเดอร์แบบออฟไลน์ในเครือข่ายร้าน",
          ],
          ["ร้านบุฟเฟต์หรือมีหลายสาขา", "Wongnai POS", "มีโซลูชันสำหรับบุฟเฟต์และหลายสาขา"],
          ["คาเฟ่ที่มีลูกค้าต่างชาติ", "Epidom", "หน้าเมนูและ QR ฟรี ใช้ได้หลายภาษา"],
          [
            "อยากคุมต้นทุนอาหารและสต็อก",
            "Epidom แพ็กเกจ Operations",
            "สูตรอาหารตัดสต็อกตามการขาย $29.99 ต่อเดือน",
          ],
        ],
      },
      {
        type: "p",
        text: "เราเป็นผู้พัฒนา Epidom หน้านี้จึงไม่ใช่การจัดอันดับที่เป็นกลาง และเราไม่ให้ดาว เราใช้ข้อมูลจากเว็บไซต์ทางการของแต่ละราย และไม่เขียนสิ่งที่ยืนยันไม่ได้ ถ้าอยากรู้ความเห็นผู้ใช้ ให้อ่านรีวิวล่าสุดจากเจ้าของร้านที่คล้ายกับร้านคุณ",
      },
      { type: "h2", text: "หกคำถามที่ช่วยตัดสินใจ" },
      {
        type: "list",
        items: [
          "ช่วงที่ยุ่งที่สุดมีกี่ออเดอร์ต่อชั่วโมง",
          "ลูกค้าสั่งที่เคาน์เตอร์ ที่โต๊ะ หรือทั้งสองแบบ",
          "ครัวต้องการจอหรือเครื่องพิมพ์",
          "ต้องการคุมสูตรและสต็อก หรือแค่บันทึกยอดขาย",
          "อีกสองปีจะมีกี่สาขา",
          "ถ้าอินเทอร์เน็ตหลุดคืนวันเสาร์จะเกิดอะไรขึ้น",
        ],
      },
      { type: "h2", text: "จุดเด่นของแต่ละระบบแบบสั้น ๆ" },
      {
        type: "p",
        text: "Wongnai POS มีแพ็กเกจแยกตามรูปแบบร้าน ตั้งแต่ร้านบริการเร็วไปจนถึงร้านที่เสิร์ฟถึงโต๊ะ และเชื่อมกับ LINE MAN ส่วน Loyverse ให้ใช้ระบบขายฟรี แล้วคิดเงินส่วนเสริม เช่น พนักงานคนละ $5 ต่อเดือน Lightspeed ใช้บน iPad และ iPhone เราเปิดหน้าราคาของเขาไม่ได้ จึงควรขอใบเสนอราคา",
      },
      {
        type: "p",
        text: "Epidom ใช้ผ่านเบราว์เซอร์บนแท็บเล็ต โทรศัพท์ หรือคอมพิวเตอร์ที่มีอยู่แล้ว หน้าเมนูใช้ฟรี ระบบขายหน้าร้าน $14.99 ต่อเดือน Epidom ทำมาเพื่อร้านอาหารและเครื่องดื่มเท่านั้น และไม่ได้ขายเครื่องรูดบัตร",
      },
      { type: "h2", text: "ลองใช้ POS ในหนึ่งสัปดาห์" },
      {
        type: "steps",
        items: [
          {
            title: "วันจันทร์ ใส่เมนู",
            text: "ใส่สิบรายการพร้อมขนาดและตัวเลือก ถ้าสิบรายการยังยุ่งยาก ร้อยรายการจะยิ่งยาก",
          },
          {
            title: "วันอังคาร วันที่ร้านเงียบ",
            text: "ให้พนักงานหนึ่งคนใช้เองโดยไม่ช่วย แล้วจดทุกคำถาม",
          },
          { title: "วันพุธ ลองทำผิด", text: "ยกเลิกออเดอร์ คืนเงิน และย้ายโต๊ะ" },
          {
            title: "วันพฤหัส ไม่มีอินเทอร์เน็ต",
            text: "ปิด Wi-Fi ระหว่างรับออเดอร์ แล้วดูว่าอะไรยังทำงานได้",
          },
          { title: "วันศุกร์ ตรวจตัวเลข", text: "เทียบรายงานของวันกับใบเสร็จ ยอดต้องตรงกัน" },
        ],
      },
      { type: "h2", text: "เมื่อไรที่ยังไม่ควรเปลี่ยน" },
      {
        type: "p",
        text: "ถ้าระบบเดิมใช้ได้ดีและปัญหาอยู่ที่อื่น อย่าเพิ่งเปลี่ยน ต้นทุนอาหารสูงแก้ได้ด้วยการคำนวณสูตร ค่าล่วงเวลาแก้ได้ด้วยตารางงาน เมนูที่ลูกค้าหาไม่เจอแก้ได้ด้วยหน้าเมนูออนไลน์ ทั้งหมดนี้ทำควบคู่กับระบบเดิมได้",
      },
      {
        type: "callout",
        text: "ตัวอย่าง คาเฟ่แห่งหนึ่งใช้ระบบเดิมต่อ แล้วเปิดหน้าเมนูฟรีพร้อม QR เดือนถัดมาคำนวณต้นทุนด้วยไฟล์ Excel ฟรี จากนั้นจึงเห็นชัดว่าจำเป็นต้องเปลี่ยนระบบขายหรือไม่",
      },
      { type: "h2", text: "เปรียบเทียบทีละระบบ" },
      {
        type: "links",
        items: [
          { path: "/compare/lightspeed", label: "Epidom กับ Lightspeed" },
          { path: "/compare/moka", label: "Epidom กับ Moka POS" },
          { path: "/compare/majoo", label: "Epidom กับ Majoo" },
          { path: "/compare/klikit", label: "Epidom กับ Klikit" },
        ],
      },
    ],
    faqs: [
      {
        q: "ระบบ POS ฟรีตัวไหนดี",
        a: "Loyverse ให้ใช้ระบบขายฟรีและคิดเงินเฉพาะส่วนเสริม ลองรวมราคาส่วนเสริมที่ต้องใช้ก่อนตัดสินใจ",
      },
      {
        q: "ร้านกาแฟเล็ก ๆ จำเป็นต้องมี POS ไหม",
        a: "ไม่จำเป็นในวันแรก แต่ถ้าต้องดูว่าขายอะไรดี หรือมีพนักงานหลายคนรับเงิน ระบบจะช่วยลดความผิดพลาดได้มาก",
      },
      {
        q: "ใช้ POS ตอนอินเทอร์เน็ตหลุดได้หรือไม่",
        a: "บางระบบใช้ได้ Epidom เก็บรายการขายไว้ในเครื่องและส่งเมื่ออินเทอร์เน็ตกลับมา แต่การชำระเงินออนไลน์ยังต้องใช้การเชื่อมต่อ",
      },
      {
        q: "ย้ายจากระบบเดิมยากไหม",
        a: "ส่วนที่ใช้เวลามากที่สุดคือการใส่เมนู ให้เริ่มจากเมนูขายดี และใช้สองระบบคู่กันสักสองสามวัน",
      },
    ],
    cta: {
      title: "ลองใช้คู่กับระบบเดิมของร้าน",
      text: "เปิดหน้าเมนูฟรีก่อน แล้วค่อยทดลองระบบขายในวันที่ร้านยุ่งจริง",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
