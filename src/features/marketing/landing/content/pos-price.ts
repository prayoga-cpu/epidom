import type { LandingPage } from "../types";

export const posPricePages: LandingPage[] = [
  {
    slug: "prix-logiciel-caisse-restaurant",
    locale: "fr",
    group: "pos-price",
    kind: "vertical",
    metaTitle: "Prix d'un logiciel de caisse restaurant en 2027",
    metaDescription:
      "Prix d'un logiciel de caisse pour restaurant\u00a0: tarifs publiés par SumUp, Square, Zettle, Innovorder et Epidom, commissions, matériel et coût réel sur un an.",
    eyebrow: "Prix relevés le 30 décembre 2026",
    h1: "Quel est le prix d'un logiciel de caisse pour restaurant\u00a0?",
    lede: "Un logiciel de caisse pour restaurant coûte de 0 à 79\u00a0€ par mois et par point de vente pour les offres d'entrée publiées. Le vrai budget dépend surtout de la commission sur les cartes et du matériel. Voici les tarifs lus sur les sites des éditeurs, et le calcul sur un an.",
    blocks: [
      { type: "h2", text: "Les prix publiés, éditeur par éditeur" },
      {
        type: "table",
        caption: "Tarifs hors taxe lus sur les sites officiels le 30 décembre 2026",
        head: ["Logiciel", "Abonnement par mois", "Commission carte en magasin", "À savoir"],
        rows: [
          [
            "SumUp Caisse",
            "0\u00a0€, ou 49\u00a0€ avec Caisse Plus",
            "1,75\u00a0%, ou 0,89\u00a0% avec un abonnement",
            "Caisse avec imprimante\u00a0: 549\u00a0€",
          ],
          [
            "Square pour restaurants",
            "0\u00a0€, ou 59\u00a0€ par point de vente",
            "Voir leur page de tarifs",
            "Essai de 30 jours sur l'offre Plus",
          ],
          ["Zettle (PayPal)", "0\u00a0€", "1,75\u00a0%", "Terminal à partir de 199\u00a0€"],
          [
            "Innovorder",
            "À partir de 79\u00a0€",
            "Non indiquée sur la page",
            "Un point de vente, hors matériel",
          ],
          ["L'Addition", "Sur devis", "Sur devis", "Caisse sur iPad"],
          ["Zelty", "Sur devis", "Sur devis", "Pas de page de tarifs trouvée"],
          [
            "Epidom",
            "0\u00a0€ pour la page de menu, 13,99\u00a0€ pour le plan POS",
            "Pas de terminal fourni\u00a0: gardez le vôtre",
            "Essai de 14 jours",
          ],
        ],
      },
      {
        type: "p",
        text: "Les offres ne contiennent pas toutes la même chose. Un abonnement à 0\u00a0€ se paie souvent par la commission, et un abonnement plus cher peut inclure le support ou un écran de cuisine. Vérifiez la page officielle avant de signer\u00a0: ces prix changent.",
      },
      { type: "h2", text: "La commission pèse plus que l'abonnement" },
      {
        type: "callout",
        text: "Un restaurant encaisse 20 000\u00a0€ par carte chaque mois. À 1,75\u00a0%, il paie 350\u00a0€ de commission. Avec l'abonnement SumUp à 19\u00a0€ et 0,89\u00a0%, il paie 197\u00a0€. L'écart est de 153\u00a0€ par mois, soit 1 836\u00a0€ par an.",
      },
      {
        type: "p",
        text: "Faites ce calcul avec votre propre chiffre avant de comparer les logiciels. Pour un petit salon de thé qui encaisse 2 000\u00a0€ par carte, la même commission coûte 35\u00a0€\u00a0: l'offre sans abonnement reste alors la plus simple.",
      },
      { type: "h2", text: "Le coût réel sur la première année" },
      {
        type: "list",
        items: [
          "L'abonnement, multiplié par douze et par le nombre de points de vente",
          "La commission sur les cartes, à calculer sur vos ventes réelles",
          "Le matériel\u00a0: tablette, imprimante de tickets, tiroir-caisse, terminal",
          "Les modules en option\u00a0: commande en ligne, stock, fidélité, écran de cuisine",
          "Le temps pour saisir la carte et former l'équipe",
          "La sortie\u00a0: durée d'engagement et export de vos données",
        ],
      },
      {
        type: "p",
        text: "Exemple d'abonnement seul sur un an, pour un point de vente\u00a0: 948\u00a0€ chez Innovorder à 79\u00a0€ par mois, 708\u00a0€ chez Square Plus à 59\u00a0€, 588\u00a0€ pour Caisse Plus de SumUp à 49\u00a0€ et 167,88\u00a0€ pour le plan POS d'Epidom à 13,99\u00a0€. Ces chiffres ne comparent que l'abonnement, pas le contenu.",
      },
      { type: "h2", text: "Comment comparer deux devis" },
      {
        type: "steps",
        items: [
          {
            title: "Demandez le prix sur douze mois",
            text: "Un tarif « à partir de » ne dit rien du module dont vous avez besoin. Faites écrire le total.",
          },
          {
            title: "Donnez votre volume de cartes",
            text: "Le vendeur peut alors calculer la commission en euros.",
          },
          {
            title: "Demandez le document fiscal",
            text: "En France, un logiciel de caisse doit être couvert par un certificat ou par une attestation de l'éditeur. Demandez ce document à chaque éditeur, nous compris, avant de changer de caisse.",
          },
          {
            title: "Lisez la durée d'engagement",
            text: "SumUp indique par exemple 12 ou 24 mois selon la formule de paiement choisie.",
          },
          {
            title: "Testez un vrai service",
            text: "Une carte complète, deux modes de paiement, un remboursement et une coupure de Wi-Fi.",
          },
        ],
      },
      { type: "h2", text: "Où se place Epidom" },
      {
        type: "p",
        text: "Epidom est notre produit, donc lisez cette partie avec recul. La page de menu et le QR code sont gratuits. Le plan POS, à 13,99\u00a0€ par mois hors taxe, ajoute la prise de commande. Le plan Operations, à 27,99\u00a0€, ajoute le stock, les recettes et le planning. Epidom ne fournit pas de terminal de paiement. Si vous cherchez une caisse, un terminal et une seule facture, SumUp, Square ou Zettle répondent mieux à ce besoin.",
      },
      {
        type: "p",
        text: "Beaucoup de restaurants commencent sans toucher à leur caisse\u00a0: ils publient le menu, reçoivent les commandes en ligne et suivent leurs recettes à côté.",
      },
      { type: "h2", text: "Nos comparaisons détaillées" },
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
        q: "Existe-t-il un logiciel de caisse gratuit pour restaurant\u00a0?",
        a: "Oui. SumUp, Square et Zettle publient une offre sans abonnement. Vous payez alors une commission sur chaque carte, et le matériel. Vérifiez aussi le document fiscal avant de l'utiliser en France.",
      },
      {
        q: "Combien coûte une caisse avec le matériel\u00a0?",
        a: "SumUp affiche une caisse avec imprimante à 549\u00a0€ hors taxe et un kit avec tiroir-caisse à 599\u00a0€. Zettle affiche un terminal à partir de 199\u00a0€. Une tablette que vous possédez déjà peut suffire avec un logiciel dans le navigateur.",
      },
      {
        q: "Pourquoi certains éditeurs ne publient-ils pas leurs prix\u00a0?",
        a: "L'Addition et Zelty travaillent sur devis. Ce n'est pas un défaut, mais demandez un total sur douze mois pour pouvoir comparer.",
      },
      {
        q: "Quel budget prévoir pour un petit café\u00a0?",
        a: "Avec 5 000\u00a0€ de ventes par carte, une commission de 1,75\u00a0% coûte 87,50\u00a0€ par mois. Ajoutez l'abonnement et le matériel\u00a0: c'est ce total qu'il faut comparer.",
      },
    ],
    cta: {
      title: "Voir les prix d'Epidom",
      text: "La page de menu et le QR code sont gratuits. Les autres plans sont affichés, sans appel commercial.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "pos-system-cost",
    locale: "en",
    group: "pos-price",
    kind: "vertical",
    metaTitle: "POS System Cost for a Cafe or Restaurant (2027)",
    metaDescription:
      "What a POS system costs for a cafe or restaurant: published prices from Square, Loyverse, SumUp and Epidom, card fees, hardware, and the real bill for a year.",
    eyebrow: "Prices checked on 30 December 2026",
    h1: "How much does a POS system cost for a cafe or restaurant?",
    lede: "Entry plans run from free to about A$129 a month for each location. For most cafes the software is the small part: card fees and hardware cost more. Below are prices read on the vendors' own sites, and what they add up to over a year.",
    blocks: [
      { type: "h2", text: "Published prices, vendor by vendor" },
      {
        type: "table",
        caption: "Read on the official sites on 30 December 2026",
        head: ["System", "Monthly plan", "Card fee in person", "Worth knowing"],
        rows: [
          [
            "Square for Restaurants (Australia)",
            "Free, or A$129 per location for Plus",
            "1.6%",
            "Mobile POS adds A$50 a month per location on Plus",
          ],
          [
            "Loyverse",
            "Free, with paid add-ons",
            "Set by your payment provider",
            "Staff US$5 per person, stock US$25 per store",
          ],
          [
            "Lightspeed Restaurant",
            "We could not read their price page",
            "Not checked",
            "Ask for a written quote",
          ],
          [
            "Epidom",
            "Free menu page, US$14.99 for the POS plan",
            "No card terminal supplied: keep yours",
            "14-day trial, US$12.49 a month if paid yearly",
          ],
        ],
      },
      {
        type: "p",
        text: "These plans do not contain the same things, so the table is a starting point and not a ranking. Prices change too. Open the vendor's page before you decide.",
      },
      { type: "h2", text: "Card fees usually cost more than the software" },
      {
        type: "callout",
        text: "A cafe takes A$20,000 a month by card. At 1.6%, the fee is A$320 a month, or A$3,840 a year. Square's Plus plan at A$129 a month is A$1,548 a year. The fee is more than twice the subscription.",
      },
      {
        type: "p",
        text: "So compare the fee first. If your bank already gives you a lower rate, a till that lets you keep your own card terminal can save more than a cheaper plan. If you take little by card, a free plan with a percentage fee is hard to beat.",
      },
      { type: "h2", text: "Everything that goes on the first year's bill" },
      {
        type: "list",
        items: [
          "The plan, times twelve, times the number of locations",
          "Card fees on your real sales",
          "Hardware: tablet, receipt printer, cash drawer, card terminal",
          "Add-ons: online ordering, stock, staff hours, kitchen screen",
          "Time to type in the menu and train the team",
          "Leaving: contract length, and getting your data out",
        ],
      },
      {
        type: "p",
        text: "On hardware, Square Australia lists a Reader at A$65, a Terminal at A$329 and a Register at A$1,099. A cafe that already owns a tablet needs a stand and a printer more than a new till.",
      },
      {
        type: "p",
        text: "Add-ons change the picture as well. Loyverse is free to start. With the three paid add-ons and five staff, it comes to 9 + 25 + 25, or US$59 a month for one store. That can still be good value: it depends on whether you need all three.",
      },
      { type: "h2", text: "How to compare two quotes" },
      {
        type: "steps",
        items: [
          {
            title: "Ask for the twelve-month total",
            text: "A 'from' price says nothing about the add-on you need. Get the total in writing.",
          },
          {
            title: "Give your monthly card sales",
            text: "The vendor can then turn a percentage into dollars.",
          },
          {
            title: "List what you will really use",
            text: "A coffee cart needs a fast till. A restaurant with tables needs a kitchen screen or printer.",
          },
          {
            title: "Read the contract length",
            text: "Monthly plans cost a little more and let you leave.",
          },
          {
            title: "Run one real service on the trial",
            text: "Full menu, two payment types, one refund, and ten seconds with the Wi-Fi off.",
          },
        ],
      },
      { type: "h2", text: "Where Epidom fits, and where it does not" },
      {
        type: "p",
        text: "Epidom is our product, so weigh this section accordingly. The menu page and QR code are free. The POS plan is US$14.99 a month. The Operations plan at US$29.99 adds stock, recipes and staff rosters. Epidom does not sell a card terminal. If you want the till, the terminal and the card fees on one bill, Square is the simpler choice. If you want recipes, stock and rosters linked to the till at a published price, Epidom is built for that.",
      },
      { type: "h2", text: "Detailed comparisons" },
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
        q: "Is there a free POS system for a small cafe?",
        a: "Yes. Square and Loyverse both publish a free plan. With Square you pay a fee on each card payment. With Loyverse the add-ons are paid. Epidom's free plan covers the menu page and QR code, not the till.",
      },
      {
        q: "How much does POS hardware cost?",
        a: "Square Australia lists prices from A$65 for a card reader to A$1,099 for its Register. A tablet you already own plus a receipt printer is often enough for a small cafe.",
      },
      {
        q: "What does a POS cost per month for a restaurant with tables?",
        a: "Expect to compare plans that include table service and a kitchen screen. Square's Plus plan is A$129 a month per location. Epidom's POS plan is US$14.99.",
      },
      {
        q: "Are POS prices negotiable?",
        a: "Published plans usually are not. Square says businesses above A$250,000 a year in payments may get custom pricing, so ask if you are above that.",
      },
    ],
    cta: {
      title: "See Epidom's prices",
      text: "The menu page and QR code are free. Every other plan is on the page, with no sales call.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "harga-aplikasi-kasir",
    locale: "id",
    group: "pos-price",
    kind: "vertical",
    metaTitle: "Harga Aplikasi Kasir 2027: 8 Aplikasi Dibandingkan",
    metaDescription:
      "Harga aplikasi kasir untuk cafe dan restoran: Moka, Majoo, Pawoon, Qasir, Olsera, ESB, Kasir Pintar, dan Epidom, lengkap dengan biaya setahun per outlet.",
    eyebrow: "Harga dicek 30 Desember 2026",
    h1: "Berapa harga aplikasi kasir untuk cafe dan restoran?",
    lede: "Harga aplikasi kasir yang dipublikasikan mulai dari gratis sampai sekitar Rp 499.000 per bulan untuk paket menengah. Yang paling murah per tahun belum tentu paling cocok. Berikut harga dari situs resmi delapan aplikasi, dihitung untuk satu outlet selama setahun.",
    blocks: [
      { type: "h2", text: "Daftar harga aplikasi kasir" },
      {
        type: "table",
        caption: "Dibaca di situs resmi pada 30 Desember 2026, untuk satu outlet",
        head: ["Aplikasi", "Harga paket", "Kalau dihitung setahun", "Catatan"],
        rows: [
          [
            "Kasir Pintar Pro",
            "Rp 666.000 per tahun",
            "Rp 666.000",
            "Ada versi gratis dengan batasan",
          ],
          ["Qasir Pro", "Rp 699.000 per 12 bulan", "Rp 699.000", "Belum termasuk pajak"],
          [
            "Olsera Basic",
            "Rp 1.288.000 per tahun",
            "Rp 1.288.000",
            "Harga promo, belum termasuk PPN",
          ],
          ["Epidom POS", "Rp 229.000 per bulan", "Rp 2.748.000", "Halaman menu dan QR gratis"],
          [
            "Majoo Starter",
            "Rp 249.000 per outlet per bulan",
            "Rp 2.988.000",
            "Satu outlet, paling banyak 2 terminal",
          ],
          ["Moka Basic", "Rp 299.000 per outlet per bulan", "Rp 3.588.000", "Coba gratis 14 hari"],
          [
            "Pawoon Pro",
            "Rp 299.000 per outlet per bulan",
            "Rp 3.588.000",
            "Ada paket gratis dengan batas transaksi",
          ],
          [
            "ESB POS Advanced",
            "Mulai Rp 499.000 per bulan",
            "Rp 5.988.000",
            "Paket Basic mulai Rp 0, syarat berlaku",
          ],
        ],
      },
      {
        type: "p",
        text: "Kolom setahun adalah hitungan kami: harga bulanan dikali 12, tanpa diskon bayar tahunan dan tanpa pajak. Beberapa vendor memberi potongan besar kalau membayar setahun sekaligus, jadi tanyakan harga terakhirnya.",
      },
      { type: "h2", text: "Mana yang paling murah?" },
      {
        type: "p",
        text: "Kalau hanya melihat angka, Kasir Pintar Pro dan Qasir Pro paling murah untuk satu outlet. Epidom bukan yang termurah, dan kami tidak akan berpura-pura. Untuk warung kecil yang hanya butuh catatan penjualan dan struk, aplikasi seharga Rp 700.000 setahun sudah masuk akal.",
      },
      {
        type: "p",
        text: "Selisih harga mulai terasa wajar ketika Anda butuh stok bahan, resep, pesanan online, dan jadwal karyawan dalam satu tempat. Di situ, bandingkan paket yang isinya sama. Harga paket dasar sebuah aplikasi tidak bisa dibandingkan dengan paket lengkap aplikasi lain.",
      },
      { type: "h2", text: "Biaya lain yang sering terlupa" },
      {
        type: "list",
        items: [
          "Printer struk, laci uang, dan tablet kalau belum punya",
          "Biaya QRIS dan kartu dari penyedia pembayaran",
          "Tambahan per karyawan atau per perangkat",
          "Fitur yang dijual terpisah, misalnya pesan online atau tampilan dapur",
          "Pajak yang belum termasuk di harga",
        ],
      },
      {
        type: "callout",
        text: "Contoh: cafe dengan 8 karyawan memakai Moka Basic. Situs Moka menulis biaya tambahan Rp 10.000 per slot karyawan kalau melewati kuota paket. Kalau kuotanya 5 orang, tambahan 3 orang berarti Rp 30.000 per bulan, atau Rp 360.000 setahun.",
      },
      { type: "h2", text: "Cara memilih paket yang pas" },
      {
        type: "steps",
        items: [
          {
            title: "Tulis fitur yang dipakai setiap hari",
            text: "Kasir, printer, dan QRIS hampir pasti. Resep dan stok bahan hanya kalau Anda mau menghitung HPP.",
          },
          {
            title: "Hitung total setahun",
            text: "Masukkan jumlah outlet, karyawan, dan pajak. Baru bandingkan.",
          },
          {
            title: "Pakai masa coba untuk hari yang ramai",
            text: "Masukkan menu lengkap dan coba di jam sibuk, bukan di pagi yang sepi.",
          },
          {
            title: "Matikan internet sebentar",
            text: "Lihat apakah kasir masih bisa mencatat pesanan.",
          },
          {
            title: "Tanyakan cara mengambil data",
            text: "Kalau suatu hari pindah, Anda perlu daftar menu dan riwayat penjualan.",
          },
        ],
      },
      { type: "h2", text: "Posisi Epidom" },
      {
        type: "p",
        text: "Epidom produk kami sendiri. Halaman menu dan QR gratis tanpa batas waktu. Paket POS Rp 229.000 per bulan mencakup kasir dan pesanan online, dengan masa coba 14 hari. Paket Operations Rp 459.000 per bulan menambah stok, resep, HPP, dan jadwal karyawan. Kalau Anda punya toko kelontong atau usaha jasa, pilih aplikasi yang dibuat untuk itu: Epidom khusus makanan dan minuman.",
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
        q: "Apakah ada aplikasi kasir gratis?",
        a: "Ada. Kasir Pintar dan Pawoon punya paket gratis dengan batasan, misalnya batas transaksi per hari di Pawoon. Di Epidom, yang gratis adalah halaman menu dan QR, sedangkan kasirnya berbayar.",
      },
      {
        q: "Berapa harga Moka POS per bulan?",
        a: "Di situs resminya, Moka Basic Rp 299.000, Pro Rp 499.000, dan Enterprise Rp 799.000 per outlet per bulan, dicek 30 Desember 2026.",
      },
      {
        q: "Berapa harga Majoo per bulan?",
        a: "Majoo Starter Rp 249.000, Advance Rp 499.000, dan Prime Rp 999.000 per outlet per bulan. Situsnya juga menampilkan promo, jadi harga yang dibayar bisa lebih rendah.",
      },
      {
        q: "Lebih baik bayar bulanan atau tahunan?",
        a: "Bayar bulanan dulu sampai yakin tim memakainya. Setelah dua atau tiga bulan, harga tahunan biasanya lebih hemat.",
      },
    ],
    cta: {
      title: "Lihat harga Epidom",
      text: "Halaman menu dan QR gratis. Harga paket lain tertulis di halaman, tanpa harus menelepon sales.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "pos-system-cost-th",
    locale: "th",
    group: "pos-price",
    kind: "vertical",
    metaTitle: "ราคาระบบ POS ร้านอาหารและคาเฟ่ ปี 2570",
    metaDescription:
      "ราคาระบบ POS สำหรับร้านอาหารและคาเฟ่: เทียบราคาที่ประกาศของ Wongnai POS, Loyverse และ Epidom ค่าอุปกรณ์ ค่าธรรมเนียม และค่าใช้จ่ายจริงต่อปี",
    eyebrow: "ตรวจราคาเมื่อ 30 ธันวาคม 2569",
    h1: "ระบบ POS ร้านอาหารราคาเท่าไร",
    lede: "ราคาที่ประกาศบนเว็บไซต์มีตั้งแต่ใช้ฟรีไปจนถึงประมาณ 1,790 บาทต่อเดือน สำหรับแพ็กเกจเริ่มต้นของร้านที่มีบริการที่โต๊ะ หน้านี้รวมราคาจากเว็บไซต์ทางการ และคำนวณให้ดูว่าหนึ่งปีจ่ายเท่าไร",
    blocks: [
      { type: "h2", text: "ตารางราคาระบบ POS" },
      {
        type: "table",
        caption: "อ่านจากเว็บไซต์ทางการเมื่อ 30 ธันวาคม 2569",
        head: ["ระบบ", "ราคาต่อเดือน", "ต่อปี", "หมายเหตุ"],
        rows: [
          [
            "Wongnai POS แบบ Quick Service",
            "เริ่มต้น 1,090 บาท",
            "13,080 บาท",
            "รับออเดอร์ LINE MAN ในระบบเดียว",
          ],
          [
            "Wongnai POS แบบ Full Service",
            "เริ่มต้น 1,790 บาท",
            "21,480 บาท",
            "รับออเดอร์ถึงโต๊ะผ่านมือถือ",
          ],
          [
            "Loyverse",
            "ฟรี มีส่วนเสริมแบบเสียเงิน",
            "ขึ้นอยู่กับส่วนเสริม",
            "สต็อกขั้นสูง $25 ต่อร้านต่อเดือน",
          ],
          ["Epidom POS", "$14.99", "$179.88", "หน้าเมนูและ QR ใช้ฟรี ทดลอง 14 วัน"],
        ],
      },
      {
        type: "p",
        text: "แต่ละแพ็กเกจมีฟีเจอร์ไม่เท่ากัน ตารางนี้จึงเป็นจุดเริ่มต้น ไม่ใช่การจัดอันดับ ราคาเปลี่ยนได้เสมอ ควรเปิดเว็บไซต์ของผู้ให้บริการอีกครั้งก่อนตัดสินใจ",
      },
      { type: "h2", text: "ค่าใช้จ่ายที่มักลืม" },
      {
        type: "list",
        items: [
          "แท็บเล็ต เครื่องพิมพ์ใบเสร็จ และลิ้นชักเก็บเงิน",
          "ค่าธรรมเนียมบัตรและการรับชำระเงิน",
          "ส่วนเสริม เช่น สั่งออนไลน์ จอครัว หรือจัดการพนักงาน",
          "ค่าใช้จ่ายต่อสาขา เมื่อเปิดร้านที่สอง",
          "เวลาที่ใช้ใส่เมนูและสอนพนักงาน",
        ],
      },
      {
        type: "callout",
        text: "ตัวอย่าง ร้านหนึ่งสาขามีพนักงาน 5 คน ใช้ Loyverse พร้อมส่วนเสริมทั้งสามอย่าง คือประวัติการขาย $9 สต็อกขั้นสูง $25 และพนักงานคนละ $5 รวมเป็น $59 ต่อเดือน จากระบบที่เริ่มต้นฟรี จึงควรคิดราคาตามสิ่งที่ใช้จริง",
      },
      { type: "h2", text: "วิธีเทียบราคาให้ถูกต้อง" },
      {
        type: "steps",
        items: [
          {
            title: "เขียนสิ่งที่ใช้ทุกวัน",
            text: "เช่น รับออเดอร์ พิมพ์ใบเสร็จ รับ QR พร้อมเพย์ ส่วนสต็อกและสูตรอาหารใส่เฉพาะเมื่อจะใช้คำนวณต้นทุน",
          },
          { title: "คิดราคาทั้งปี", text: "คูณจำนวนสาขาและพนักงาน แล้วบวกภาษี จึงค่อยเทียบกัน" },
          {
            title: "ถามเรื่องเดลิเวอรี",
            text: "ถ้ายอดขายส่วนใหญ่มาจาก LINE MAN ระบบที่รับออเดอร์ได้โดยไม่ต้องคีย์ซ้ำช่วยประหยัดเวลาได้มาก",
          },
          {
            title: "ลองใช้ในวันที่ยุ่ง",
            text: "ใส่เมนูจริงให้ครบ แล้วลองในช่วงเที่ยง ไม่ใช่ตอนร้านเงียบ",
          },
          { title: "ปิดอินเทอร์เน็ตสักครู่", text: "ดูว่ายังรับออเดอร์และคิดเงินสดได้หรือไม่" },
        ],
      },
      { type: "h2", text: "ร้านแบบไหนเหมาะกับระบบแบบไหน" },
      {
        type: "p",
        text: "ถ้าขายผ่าน LINE MAN เป็นหลักและอยากได้ทีมงานในประเทศช่วยติดตั้ง Wongnai POS น่าจะตรงกว่า ถ้าร้านเล็กมากและต้องการเริ่มโดยไม่จ่ายค่ารายเดือน Loyverse เริ่มต้นได้ฟรี ถ้าร้านมีลูกค้าต่างชาติ อยากได้เมนูหลายภาษาพร้อม QR และต้องการให้สูตรอาหารกับสต็อกเชื่อมกับการขาย Epidom ออกแบบมาเพื่อเรื่องนี้",
      },
      { type: "h2", text: "Epidom ราคาเท่าไร" },
      {
        type: "p",
        text: "Epidom เป็นผลิตภัณฑ์ของเราเอง จึงควรอ่านส่วนนี้โดยเผื่อใจไว้ หน้าเมนูและ QR ใช้ฟรีไม่จำกัดเวลา แพ็กเกจ POS ราคา $14.99 ต่อเดือน มีระบบขายหน้าร้านและการสั่งออนไลน์ แพ็กเกจ Operations ราคา $29.99 ต่อเดือน เพิ่มสต็อก สูตรอาหาร และตารางงานพนักงาน Epidom ไม่ได้ขายเครื่องรูดบัตร คุณใช้เครื่องเดิมของร้านต่อได้ และบันทึกวิธีชำระเงินไว้ในระบบ",
      },
      { type: "h2", text: "เปรียบเทียบแบบละเอียด" },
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
        q: "มีระบบ POS ฟรีหรือไม่",
        a: "มี Loyverse ใช้ฟรีในส่วนหลัก และคิดเงินเฉพาะส่วนเสริม ส่วน Epidom ให้ใช้หน้าเมนูและ QR ฟรี แต่ระบบขายหน้าร้านเป็นแพ็กเกจเสียเงิน",
      },
      {
        q: "Wongnai POS ราคาเท่าไร",
        a: "เว็บไซต์ทางการระบุ Quick Service เริ่มต้น 1,090 บาทต่อเดือน และ Full Service เริ่มต้น 1,790 บาทต่อเดือน ตรวจเมื่อ 30 ธันวาคม 2569",
      },
      {
        q: "ต้องซื้อเครื่องใหม่ไหม",
        a: "ไม่เสมอไป หลายระบบใช้กับแท็บเล็ตที่มีอยู่แล้วได้ สิ่งที่มักต้องซื้อเพิ่มคือเครื่องพิมพ์ใบเสร็จ",
      },
      {
        q: "ควรจ่ายรายเดือนหรือรายปี",
        a: "เริ่มจากรายเดือนจนแน่ใจว่าทีมใช้จริง หลังจากสองถึงสามเดือนค่อยเปลี่ยนเป็นรายปีเพื่อประหยัด",
      },
    ],
    cta: {
      title: "ดูราคา Epidom",
      text: "หน้าเมนูและ QR ใช้ฟรี แพ็กเกจอื่นแสดงราคาไว้บนหน้าเว็บ ไม่ต้องโทรถาม",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
