import type { LandingPage } from "../types";

export const breakEvenPages: LandingPage[] = [
  {
    slug: "seuil-de-rentabilite-restaurant",
    locale: "fr",
    group: "break-even",
    kind: "tool",
    tool: "break-even",
    metaTitle: "Seuil de rentabilité restaurant\u00a0: calcul",
    metaDescription:
      "Calculez le seuil de rentabilité de votre restaurant\u00a0: chiffre d'affaires minimum par mois et nombre de clients par jour. Formule et exemple chiffré.",
    eyebrow: "Calculateur gratuit",
    h1: "Seuil de rentabilité d'un restaurant\u00a0: combien de clients par jour\u00a0?",
    lede: "Cinq chiffres suffisent pour savoir à partir de combien de clients par jour votre restaurant gagne de l'argent. Remplacez l'exemple par les vôtres\u00a0: rien n'est envoyé.",
    blocks: [
      {
        type: "tool",
      },
      {
        type: "h2",
        text: "La formule du seuil de rentabilité",
      },
      {
        type: "p",
        text: "Le seuil de rentabilité est le chiffre d'affaires qui paie exactement toutes vos charges. En dessous, vous perdez de l'argent\u00a0; au-dessus, vous en gagnez. Il se calcule en trois lignes, avec des montants hors taxe\u00a0:",
      },
      {
        type: "list",
        items: [
          "Taux de marge sur coûts variables = 1 − charges variables en\u00a0% du chiffre d'affaires",
          "Seuil de rentabilité = charges fixes ÷ taux de marge",
          "Clients par jour = seuil ÷ ticket moyen ÷ jours d'ouverture",
        ],
      },
      {
        type: "h2",
        text: "Exemple chiffré",
      },
      {
        type: "callout",
        text: "Un bistrot a 14 500\u00a0€ de charges fixes par mois, un ticket moyen de 18\u00a0€ hors taxe et 32\u00a0% de charges variables. Il garde donc 68 centimes par euro vendu. Son seuil est de 21 324\u00a0€ par mois. Sur 24 jours, cela fait 889\u00a0€ ou 50 clients par jour.",
      },
      {
        type: "p",
        text: "Avec 60 clients par jour, il vend 25 920\u00a0€ et gagne 3 126\u00a0€ avant impôt et avant le remboursement du capital de ses emprunts. Ses ventes peuvent baisser de 18\u00a0% avant la perte. C'est ce qu'on appelle la marge de sécurité.",
      },
      {
        type: "h2",
        text: "Charges fixes ou variables\u00a0?",
      },
      {
        type: "table",
        caption: "Où ranger chaque charge",
        head: ["Charge", "Fixe ou variable", "Remarque"],
        rows: [
          ["Loyer, assurance, comptable", "Fixe", "Vous les payez même fermé."],
          [
            "Salaires de l'équipe permanente",
            "Fixe",
            "Comptez les cotisations patronales et les congés.",
          ],
          ["Extras et heures en plus", "Variable", "Seulement s'ils suivent vraiment l'activité."],
          [
            "Nourriture, boissons, emballages",
            "Variable",
            "Le chiffre vient de vos fiches techniques ou de l'inventaire.",
          ],
          ["Commissions de carte et de plateformes", "Variable", "Un pourcentage de chaque vente."],
          [
            "Énergie",
            "Surtout fixe",
            "Une partie suit l'activité\u00a0; la compter en fixe est plus prudent.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Trouver vos cinq chiffres",
      },
      {
        type: "steps",
        items: [
          {
            title: "Charges fixes",
            text: "Additionnez un an de relevés bancaires, puis divisez par douze. Un seul mois cache l'assurance annuelle.",
          },
          {
            title: "Ticket moyen",
            text: "Chiffre d'affaires hors taxe divisé par le nombre de clients, pas par le nombre de tables.",
          },
          {
            title: "Charges variables",
            text: "Achats consommés, emballages et commissions, divisés par les ventes.",
          },
          {
            title: "Jours d'ouverture",
            text: "Les jours réellement ouverts, congés déduits.",
          },
          {
            title: "Clients par jour",
            text: "Une moyenne sur le mois, avec les jours calmes.",
          },
        ],
      },
      {
        type: "h2",
        text: "Baisser son seuil sans baisser la qualité",
      },
      {
        type: "p",
        text: "Dans l'exemple, un euro de plus par ticket fait passer le seuil de 50 à 47 clients par jour. Trois points de charges variables en moins le font passer à 48. Une renégociation de loyer de 500\u00a0€ donne aussi 48. Essayez ces changements dans le calculateur\u00a0: le meilleur levier n'est pas le même pour tout le monde.",
      },
      {
        type: "p",
        text: "Le seuil ne dit rien de la trésorerie. Un restaurant rentable peut manquer d'argent en janvier, parce que la TVA, les emprunts et les congés tombent à des dates précises. Pour un calcul mois par mois, prenez le prévisionnel gratuit\u00a0:",
      },
      {
        type: "links",
        items: [
          {
            path: "/business-plan-restaurant-excel",
            label: "Business plan et prévisionnel sur 12 mois (Excel)",
          },
          {
            path: "/tableau-de-bord-restaurant-excel",
            label: "Tableau de bord restaurant (Excel)",
          },
          {
            path: "/menu-engineering-restaurant",
            label: "Menu engineering\u00a0: calculateur gratuit",
          },
        ],
      },
      {
        type: "h2",
        text: "Suivre le seuil après l'ouverture",
      },
      {
        type: "p",
        text: "Le calcul sert une fois. Ce qui aide, c'est de comparer chaque semaine vos ventes réelles au seuil. Avec Epidom, les ventes du jour se lisent dans la caisse, et le forfait Operations, à 27,99\u00a0€ par mois hors taxe, ajoute les dépenses, le coût matière et un rapport de résultat.",
      },
    ],
    faqs: [
      {
        q: "Faut-il calculer hors taxe\u00a0?",
        a: "Oui. La TVA n'est pas à vous. Prenez le ticket moyen et les achats hors taxe, sinon le seuil paraît plus facile à atteindre qu'il ne l'est.",
      },
      {
        q: "Dois-je compter mon propre salaire\u00a0?",
        a: "Oui, ajoutez-le aux charges fixes, même si vous ne vous payez pas encore. Sinon, le calcul dit que tout va bien alors que vous travaillez gratuitement.",
      },
      {
        q: "Et mes remboursements d'emprunt\u00a0?",
        a: "Les intérêts sont une charge. Le capital remboursé n'en est pas une, mais il sort de votre compte\u00a0: ajoutez-le aux charges fixes pour connaître le nombre de clients qui couvre aussi la banque.",
      },
      {
        q: "Quel est un bon seuil\u00a0?",
        a: "Il n'y a pas de chiffre universel. Comparez votre seuil à un jour calme de la semaine\u00a0: si vous le dépassez souvent, votre modèle tient.",
      },
    ],
    cta: {
      title: "Vos ventes face à votre seuil, chaque jour",
      text: "Ventes, dépenses et coût matière au même endroit. Comparez les forfaits.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "restaurant-break-even-calculator",
    locale: "en",
    group: "break-even",
    kind: "tool",
    tool: "break-even",
    metaTitle: "Restaurant Break-Even Calculator (Free)",
    metaDescription:
      "Free restaurant and cafe break-even calculator: the sales you need each month and the customers you need each day, with the formula and an example.",
    eyebrow: "Free calculator",
    h1: "Restaurant break-even calculator: how many customers a day?",
    lede: "Five numbers tell you how many customers a day your restaurant or cafe needs before it makes money. Replace the example with yours. Nothing is sent.",
    blocks: [
      {
        type: "tool",
      },
      {
        type: "h2",
        text: "The break-even formula",
      },
      {
        type: "p",
        text: "Break-even is the level of sales that pays for everything, exactly. Below it you lose money, above it you earn some. It takes three lines, with every amount excluding sales tax:",
      },
      {
        type: "list",
        items: [
          "Share you keep = 1 − variable costs as a percentage of sales",
          "Break-even sales = fixed costs ÷ share you keep",
          "Customers per day = break-even sales ÷ average spend ÷ open days",
        ],
      },
      {
        type: "h2",
        text: "A worked example",
      },
      {
        type: "callout",
        text: "A cafe has $28,000 of fixed costs a month, an average spend of $24 and variable costs of 34%. It keeps 66 cents of every dollar. Break-even is $42,424 a month. Over 26 days that is $1,632, or 68 customers a day.",
      },
      {
        type: "p",
        text: "At 80 customers a day it sells $49,920 and makes $4,947 before income tax and loan principal. Sales can fall 15% before it loses money. That cushion is called the margin of safety.",
      },
      {
        type: "h2",
        text: "Fixed or variable?",
      },
      {
        type: "table",
        caption: "Where each cost goes",
        head: ["Cost", "Fixed or variable", "Note"],
        rows: [
          ["Rent, insurance, accountant", "Fixed", "You pay them even when you are closed."],
          ["Permanent staff", "Fixed", "Include payroll taxes, pension and leave."],
          ["Casual shifts", "Variable", "Only if the hours really follow demand."],
          ["Food, drinks, packaging", "Variable", "Take it from recipe costs or a stocktake."],
          ["Card and delivery app fees", "Variable", "A percentage of each sale."],
          [
            "Power and gas",
            "Mostly fixed",
            "Part of it follows trade. Counting it as fixed is the safer choice.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Find your five numbers",
      },
      {
        type: "steps",
        items: [
          {
            title: "Fixed costs",
            text: "Add up a year of bank statements and divide by twelve. One month hides the yearly insurance bill.",
          },
          {
            title: "Average spend",
            text: "Sales excluding tax divided by customers, not by tables.",
          },
          {
            title: "Variable costs",
            text: "Goods used, packaging and fees, divided by sales.",
          },
          {
            title: "Open days",
            text: "Days you really trade, with holidays taken out.",
          },
          {
            title: "Customers per day",
            text: "An average for the whole month, quiet days included.",
          },
        ],
      },
      {
        type: "h2",
        text: "Three ways to bring it down",
      },
      {
        type: "p",
        text: "In the example, one more dollar per customer moves break-even from 68 to 66 customers a day. Cutting variable costs by three points brings it to 66 as well. Saving $1,000 on rent gives 66 too. Try each one in the calculator with your own figures, because the strongest lever differs from one venue to the next.",
      },
      {
        type: "p",
        text: "Break-even says nothing about cash. A profitable cafe can run short in January, when tax, loan payments and holiday pay land together. For a month-by-month view, use the free forecast:",
      },
      {
        type: "links",
        items: [
          {
            path: "/cafe-start-up-costs",
            label: "Cafe start-up costs and 12-month forecast (Excel)",
          },
          {
            path: "/restaurant-profit-and-loss-template",
            label: "Profit and loss template (Excel)",
          },
          {
            path: "/menu-engineering-calculator",
            label: "Menu engineering calculator",
          },
        ],
      },
      {
        type: "h2",
        text: "Keep an eye on it after you open",
      },
      {
        type: "p",
        text: "The calculation helps once. What helps every week is comparing real sales with it. In Epidom the day's sales come from the till, and the Operations plan, at $29.99 a month, adds expenses, recipe costs and a profit and loss report.",
      },
    ],
    faqs: [
      {
        q: "Should I include sales tax or GST?",
        a: "No. That money is not yours. Use average spend and purchases without tax, or break-even will look easier to reach than it is.",
      },
      {
        q: "Do I count my own pay?",
        a: "Yes. Add it to fixed costs, even if you do not pay yourself yet. Otherwise the result says all is well while you work for free.",
      },
      {
        q: "What about loan repayments?",
        a: "Interest is a cost. The principal is not, but it does leave your account. Add it to fixed costs if you want the number of customers that also covers the bank.",
      },
      {
        q: "What is a good break-even point?",
        a: "There is no universal number. Compare yours with a quiet weekday: if you usually beat it, the business works.",
      },
    ],
    cta: {
      title: "Your sales against break-even, every day",
      text: "Sales, expenses and recipe costs in one place. Compare the plans.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "kalkulator-bep",
    locale: "id",
    group: "break-even",
    kind: "tool",
    tool: "break-even",
    metaTitle: "Kalkulator BEP Cafe dan Usaha Makanan",
    metaDescription:
      "Kalkulator BEP gratis untuk cafe dan usaha makanan: hitung BEP rupiah per bulan dan jumlah pelanggan per hari, lengkap dengan rumus dan contoh.",
    eyebrow: "Kalkulator gratis",
    h1: "Kalkulator BEP: berapa pelanggan per hari supaya tidak rugi?",
    lede: "Cukup lima angka untuk tahu berapa pelanggan per hari yang dibutuhkan cafe, resto, atau warung Anda. Ganti contohnya dengan angka Anda. Tidak ada data yang dikirim.",
    blocks: [
      {
        type: "tool",
      },
      {
        type: "h2",
        text: "Rumus BEP",
      },
      {
        type: "p",
        text: "BEP (break even point) atau titik impas adalah omzet yang tepat menutup semua biaya. Di bawahnya Anda rugi, di atasnya Anda mulai untung. Cara menghitung BEP hanya tiga baris:",
      },
      {
        type: "list",
        items: [
          "Bagian yang tersisa = 1 − biaya variabel dalam persen dari omzet",
          "BEP rupiah = biaya tetap ÷ bagian yang tersisa",
          "BEP pelanggan per hari = BEP rupiah ÷ rata-rata belanja ÷ hari buka",
        ],
      },
      {
        type: "h2",
        text: "Contoh menghitung BEP",
      },
      {
        type: "callout",
        text: "Sebuah cafe punya biaya tetap Rp 24.000.000 per bulan, rata-rata belanja Rp 38.000, dan biaya variabel 42%. Dari setiap Rp 1.000 tersisa Rp 580. BEP-nya Rp 41.379.310 per bulan. Dengan 30 hari buka, itu Rp 1.379.310 atau 37 pelanggan per hari.",
      },
      {
        type: "p",
        text: "Dengan 50 pelanggan per hari, omzetnya Rp 57.000.000 dan labanya Rp 9.060.000 sebelum pajak dan cicilan pokok. Omzet masih boleh turun 27% sebelum rugi. Selisih ini disebut margin pengaman.",
      },
      {
        type: "h2",
        text: "Biaya tetap atau variabel?",
      },
      {
        type: "table",
        caption: "Masuk ke mana setiap biaya",
        head: ["Biaya", "Jenis", "Catatan"],
        rows: [
          ["Sewa tempat, internet, perizinan", "Tetap", "Sewa tahunan dibagi dua belas."],
          ["Gaji karyawan tetap", "Tetap", "Masukkan BPJS dan cicilan THR setiap bulan."],
          ["Tenaga harian", "Variabel", "Hanya kalau jumlahnya ikut ramai atau sepi."],
          ["Bahan, gelas, kemasan", "Variabel", "Ambil dari HPP resep atau stock opname."],
          ["Komisi aplikasi dan biaya QRIS", "Variabel", "Persentase dari setiap penjualan."],
          [
            "Listrik, air, gas",
            "Kebanyakan tetap",
            "Sebagian ikut ramai. Lebih aman dihitung tetap.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Cara mendapatkan lima angkanya",
      },
      {
        type: "steps",
        items: [
          {
            title: "Biaya tetap",
            text: "Jumlahkan pengeluaran setahun lalu bagi dua belas. Kalau hanya melihat satu bulan, sewa tahunan dan THR terlewat.",
          },
          {
            title: "Rata-rata belanja",
            text: "Omzet dibagi jumlah pelanggan, bukan jumlah meja.",
          },
          {
            title: "Biaya variabel",
            text: "Bahan terpakai, kemasan, dan komisi, dibagi omzet.",
          },
          {
            title: "Hari buka",
            text: "Hari yang benar-benar buka, tanpa hari libur.",
          },
          {
            title: "Pelanggan per hari",
            text: "Rata-rata sebulan, termasuk hari sepi.",
          },
        ],
      },
      {
        type: "h2",
        text: "Tiga cara menurunkan BEP",
      },
      {
        type: "p",
        text: "Pada contoh ini, menaikkan rata-rata belanja Rp 2.000 menurunkan BEP dari 37 menjadi 35 pelanggan per hari. Menurunkan biaya variabel tiga poin juga menjadi 35. Hemat biaya tetap Rp 1.000.000 juga menjadi 35. Coba satu per satu di kalkulator dengan angka Anda sendiri, karena cara yang paling kuat berbeda di setiap usaha.",
      },
      {
        type: "p",
        text: "BEP tidak menunjukkan arus kas. Usaha yang untung pun bisa kehabisan uang saat THR, sewa tahunan, dan cicilan jatuh bersamaan. Untuk hitungan per bulan dan balik modal, pakai file gratis ini:",
      },
      {
        type: "links",
        items: [
          {
            path: "/modal-buka-cafe",
            label: "Modal buka cafe dan proyeksi 12 bulan (Excel)",
          },
          {
            path: "/laporan-keuangan-cafe-excel",
            label: "Laporan keuangan cafe (Excel)",
          },
          {
            path: "/menu-engineering-cafe",
            label: "Kalkulator menu engineering",
          },
        ],
      },
      {
        type: "h2",
        text: "Pantau setelah buka",
      },
      {
        type: "p",
        text: "Menghitung BEP cukup sekali, tetapi membandingkannya dengan penjualan nyata perlu setiap minggu. Di Epidom, penjualan harian langsung terlihat dari kasir. Paket Operations, Rp 459.000 per bulan, menambahkan pengeluaran, HPP, dan laporan laba rugi.",
      },
    ],
    faqs: [
      {
        q: "Apa bedanya BEP dan balik modal?",
        a: "BEP menutup biaya setiap bulan. Balik modal menghitung berapa bulan sampai uang yang Anda tanam di awal kembali dari laba. Hitung BEP dulu, lalu bagi modal awal dengan laba per bulan.",
      },
      {
        q: "Apakah gaji saya sendiri dihitung?",
        a: "Ya, masukkan ke biaya tetap walau belum Anda ambil. Kalau tidak, hasilnya terlihat bagus padahal Anda bekerja tanpa dibayar.",
      },
      {
        q: "Bagaimana menghitung BEP dalam unit?",
        a: "Bagi BEP rupiah dengan harga rata-rata per porsi. Pada contoh di atas, Rp 41.379.310 dibagi Rp 38.000 menjadi 1.089 transaksi per bulan.",
      },
      {
        q: "Bagaimana dengan cicilan pinjaman?",
        a: "Bunga adalah biaya. Pokok cicilan bukan biaya, tetapi tetap keluar dari rekening. Masukkan ke biaya tetap kalau ingin tahu jumlah pelanggan yang juga menutup cicilan.",
      },
    ],
    cta: {
      title: "Penjualan nyata dibanding BEP, setiap hari",
      text: "Penjualan, pengeluaran, dan HPP di satu tempat. Bandingkan paketnya.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "restaurant-break-even-calculator-th",
    locale: "th",
    group: "break-even",
    kind: "tool",
    tool: "break-even",
    metaTitle: "คำนวณจุดคุ้มทุนร้านอาหารและคาเฟ่",
    metaDescription:
      "เครื่องคำนวณจุดคุ้มทุนร้านอาหารและร้านกาแฟฟรี รู้ยอดขายขั้นต่ำต่อเดือนและจำนวนลูกค้าต่อวัน พร้อมสูตรและตัวอย่างการคำนวณ",
    eyebrow: "เครื่องคำนวณฟรี",
    h1: "คำนวณจุดคุ้มทุนร้านอาหาร: ต้องมีลูกค้าวันละกี่คน",
    lede: "ใช้ตัวเลขเพียงห้าตัวก็รู้ว่าร้านต้องมีลูกค้าวันละกี่คนจึงจะไม่ขาดทุน เปลี่ยนตัวอย่างเป็นตัวเลขของคุณได้เลย ไม่มีการส่งข้อมูลออกไป",
    blocks: [
      {
        type: "tool",
      },
      {
        type: "h2",
        text: "สูตรคำนวณจุดคุ้มทุน",
      },
      {
        type: "p",
        text: "จุดคุ้มทุนคือยอดขายที่จ่ายค่าใช้จ่ายทั้งหมดได้พอดี ต่ำกว่านี้ขาดทุน สูงกว่านี้เริ่มมีกำไร คำนวณได้ในสามบรรทัด โดยใช้ตัวเลขก่อนภาษีทั้งหมด",
      },
      {
        type: "list",
        items: [
          "ส่วนที่เหลือ = 1 − ต้นทุนผันแปรเป็นเปอร์เซ็นต์ของยอดขาย",
          "ยอดขายคุ้มทุน = ต้นทุนคงที่ ÷ ส่วนที่เหลือ",
          "ลูกค้าต่อวัน = ยอดขายคุ้มทุน ÷ ยอดใช้จ่ายเฉลี่ยต่อคน ÷ จำนวนวันที่เปิด",
        ],
      },
      {
        type: "h2",
        text: "ตัวอย่างการคำนวณ",
      },
      {
        type: "callout",
        text: "ร้านหนึ่งมีต้นทุนคงที่เดือนละ 75,000 บาท ลูกค้าใช้จ่ายเฉลี่ยคนละ 140 บาท และต้นทุนผันแปร 40% ขายได้ 100 บาทจึงเหลือ 60 บาท จุดคุ้มทุนคือ 125,000 บาทต่อเดือน ถ้าเปิด 26 วันเท่ากับวันละ 4,808 บาท หรือลูกค้า 35 คน",
      },
      {
        type: "p",
        text: "ถ้ามีลูกค้าวันละ 45 คน ร้านขายได้ 163,800 บาท และเหลือกำไร 23,280 บาทก่อนภาษีเงินได้และก่อนผ่อนเงินต้น ยอดขายลดลงได้อีก 24% ก่อนจะขาดทุน ส่วนต่างนี้เรียกว่าส่วนเผื่อความปลอดภัย",
      },
      {
        type: "h2",
        text: "ต้นทุนคงที่หรือผันแปร",
      },
      {
        type: "table",
        caption: "ค่าใช้จ่ายแต่ละอย่างอยู่กลุ่มไหน",
        head: ["ค่าใช้จ่าย", "ประเภท", "หมายเหตุ"],
        rows: [
          ["ค่าเช่า อินเทอร์เน็ต ประกัน", "คงที่", "จ่ายแม้วันที่ร้านปิด"],
          ["เงินเดือนพนักงานประจำ", "คงที่", "รวมประกันสังคมและวันหยุด"],
          ["พนักงานรายวัน", "ผันแปร", "เฉพาะเมื่อจำนวนคนเปลี่ยนตามลูกค้าจริง"],
          ["วัตถุดิบ เครื่องดื่ม บรรจุภัณฑ์", "ผันแปร", "ดูจากต้นทุนสูตรหรือการนับสต็อก"],
          ["ค่าคอมมิชชันแอปและค่าธรรมเนียมบัตร", "ผันแปร", "เป็นเปอร์เซ็นต์ของทุกการขาย"],
          [
            "ค่าไฟ ค่าน้ำ แก๊ส",
            "ส่วนใหญ่คงที่",
            "บางส่วนเปลี่ยนตามลูกค้า นับเป็นคงที่จะปลอดภัยกว่า",
          ],
        ],
      },
      {
        type: "h2",
        text: "หาตัวเลขทั้งห้าตัว",
      },
      {
        type: "steps",
        items: [
          {
            title: "ต้นทุนคงที่",
            text: "รวมรายจ่ายทั้งปีแล้วหารสิบสอง ถ้าดูเดือนเดียวจะพลาดค่าใช้จ่ายรายปี",
          },
          {
            title: "ยอดใช้จ่ายเฉลี่ย",
            text: "ยอดขายก่อนภาษีหารด้วยจำนวนลูกค้า ไม่ใช่จำนวนโต๊ะ",
          },
          {
            title: "ต้นทุนผันแปร",
            text: "วัตถุดิบที่ใช้ บรรจุภัณฑ์ และค่าคอมมิชชัน หารด้วยยอดขาย",
          },
          {
            title: "วันที่เปิด",
            text: "นับเฉพาะวันที่เปิดจริง",
          },
          {
            title: "ลูกค้าต่อวัน",
            text: "ค่าเฉลี่ยทั้งเดือน รวมวันที่เงียบด้วย",
          },
        ],
      },
      {
        type: "h2",
        text: "สามวิธีลดจุดคุ้มทุน",
      },
      {
        type: "p",
        text: "จากตัวอย่าง ถ้าลูกค้าใช้จ่ายเพิ่มคนละ 10 บาท จุดคุ้มทุนลดจาก 35 เหลือ 33 คนต่อวัน ลดต้นทุนผันแปรสามจุดก็เหลือ 33 คน และลดต้นทุนคงที่ 5,000 บาทก็เหลือ 33 คนเช่นกัน ลองทีละอย่างกับตัวเลขของคุณ เพราะวิธีที่ได้ผลที่สุดของแต่ละร้านไม่เหมือนกัน",
      },
      {
        type: "p",
        text: "จุดคุ้มทุนไม่ได้บอกเรื่องเงินสด ร้านที่มีกำไรก็อาจเงินขาดมือได้ เมื่อค่าเช่า ภาษี และค่างวดมาพร้อมกัน ถ้าต้องการดูทีละเดือน ใช้ไฟล์ฟรีเหล่านี้",
      },
      {
        type: "links",
        items: [
          {
            path: "/cafe-start-up-costs-th",
            label: "งบเปิดร้านกาแฟและประมาณการ 12 เดือน (Excel)",
          },
          {
            path: "/restaurant-profit-and-loss-template-th",
            label: "บัญชีร้านอาหาร Excel",
          },
          {
            path: "/menu-engineering-calculator-th",
            label: "เครื่องคำนวณ Menu Engineering",
          },
        ],
      },
      {
        type: "h2",
        text: "ติดตามต่อหลังเปิดร้าน",
      },
      {
        type: "p",
        text: "คำนวณครั้งเดียวก็พอ แต่การเทียบยอดขายจริงกับจุดคุ้มทุนควรทำทุกสัปดาห์ ใน Epidom คุณเห็นยอดขายรายวันจากระบบขาย และแพ็กเกจ Operations ราคา $29.99 ต่อเดือน เพิ่มค่าใช้จ่าย ต้นทุนสูตร และรายงานกำไรขาดทุน",
      },
    ],
    faqs: [
      {
        q: "ต้องรวม VAT ไหม",
        a: "ไม่ต้อง เพราะเงินส่วนนั้นไม่ใช่ของร้าน ใช้ยอดก่อนภาษีทั้งยอดขายและต้นทุน ไม่อย่างนั้นจุดคุ้มทุนจะดูง่ายเกินจริง",
      },
      {
        q: "ต้องนับเงินเดือนของเจ้าของไหม",
        a: "ควรนับไว้ในต้นทุนคงที่ แม้ตอนนี้ยังไม่ได้จ่ายให้ตัวเอง ไม่อย่างนั้นผลจะดูดีทั้งที่คุณทำงานฟรี",
      },
      {
        q: "ค่างวดเงินกู้ล่ะ",
        a: "ดอกเบี้ยเป็นค่าใช้จ่าย เงินต้นไม่ใช่ แต่เงินก็ออกจากบัญชีจริง ใส่เพิ่มในต้นทุนคงที่ถ้าอยากรู้จำนวนลูกค้าที่จ่ายธนาคารได้ด้วย",
      },
      {
        q: "จุดคุ้มทุนเท่าไรถึงดี",
        a: "ไม่มีตัวเลขเดียวที่ใช้ได้กับทุกร้าน ลองเทียบกับวันธรรมดาที่เงียบ ถ้ายังทำได้เกินบ่อย ๆ แปลว่าร้านไปได้",
      },
    ],
    cta: {
      title: "ยอดขายจริงเทียบกับจุดคุ้มทุนทุกวัน",
      text: "ยอดขาย ค่าใช้จ่าย และต้นทุนสูตรอยู่ที่เดียว เปรียบเทียบแพ็กเกจได้เลย",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
];
