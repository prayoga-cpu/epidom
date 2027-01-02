import type { LandingPage } from "../types";

export const menuEngineeringPages: LandingPage[] = [
  {
    slug: "menu-engineering-restaurant",
    locale: "fr",
    group: "menu-engineering",
    kind: "tool",
    tool: "menu-engineering",
    metaTitle: "Menu engineering\u00a0: calcul gratuit",
    metaDescription:
      "Classez vos plats selon leur marge et leurs ventes\u00a0: calculateur de menu engineering gratuit, exemple chiffré, et fichier Excel pour toute la carte.",
    eyebrow: "Calculateur gratuit",
    h1: "Menu engineering\u00a0: quels plats garder, pousser ou changer\u00a0?",
    lede: "Tapez le prix, le coût et les ventes de vos plats. Le calculateur les range en quatre groupes et dit quoi faire de chacun. Sans compte, et rien n'est envoyé.",
    blocks: [
      {
        type: "tool",
      },
      {
        type: "h2",
        text: "Ce que veut dire menu engineering",
      },
      {
        type: "p",
        text: "Le menu engineering, ou ingénierie de menu, regarde deux choses pour chaque plat\u00a0: combien de fois il est vendu, et combien d'argent il laisse une fois les ingrédients payés. La méthode vient de deux chercheurs américains, Michael Kasavana et Donald Smith, et date des années 1980. Elle tient toujours, parce qu'elle répond à une question simple\u00a0: quels plats méritent leur place sur la carte\u00a0?",
      },
      {
        type: "table",
        caption: "Les quatre groupes",
        head: ["Groupe", "Ventes", "Marge", "Que faire"],
        rows: [
          [
            "Étoile",
            "Fortes",
            "Bonne",
            "Gardez la recette et la place sur la carte. Ne baissez pas le prix.",
          ],
          [
            "Vache à lait",
            "Fortes",
            "Faible",
            "Montez un peu le prix, ou réduisez le coût de la garniture.",
          ],
          ["Énigme", "Faibles", "Bonne", "Renommez-le, déplacez-le, faites-le proposer en salle."],
          ["Poids mort", "Faibles", "Faible", "Retirez-le, ou gardez-le pour une vraie raison."],
        ],
      },
      {
        type: "h2",
        text: "Un exemple avec cinq plats",
      },
      {
        type: "p",
        text: "Un restaurant vend 900 plats dans le mois. Le burger en fait 310, les pâtes 250, l'entrecôte 180, la salade 90 et le poisson 70. Chaque plat vendu laisse en moyenne 10,87\u00a0€ après les ingrédients.",
      },
      {
        type: "callout",
        text: "Le burger est le plus vendu, mais il laisse 10,30\u00a0€\u00a0: c'est une vache à lait. L'entrecôte coûte deux fois plus cher à produire, et pourtant elle laisse 12,80\u00a0€\u00a0: c'est l'étoile. Le poisson laisse aussi 12,80\u00a0€, mais peu de clients le choisissent\u00a0: c'est une énigme.",
      },
      {
        type: "p",
        text: "Sans ce calcul, beaucoup de patrons retirent l'entrecôte à cause de son coût matière de 47\u00a0%. Ce serait une erreur\u00a0: le pourcentage est élevé, mais c'est la marge en euros qui paie le loyer.",
      },
      {
        type: "h2",
        text: "Comment le calcul fonctionne",
      },
      {
        type: "list",
        items: [
          "Marge du plat = prix de vente hors taxe − coût des ingrédients",
          "Marge moyenne = total des marges ÷ nombre de plats vendus",
          "Un plat est « vendu souvent » s'il atteint 70\u00a0% d'une part égale\u00a0: avec cinq plats, 14\u00a0% des ventes",
          "Un plat a une « bonne marge » s'il fait au moins la marge moyenne",
        ],
      },
      {
        type: "p",
        text: "Le seuil de 70\u00a0% est celui de la méthode d'origine. C'est une règle de tri, pas une loi\u00a0: un plat à 13\u00a0% mérite un regard, pas une condamnation.",
      },
      {
        type: "h2",
        text: "Faire le tour de sa carte",
      },
      {
        type: "steps",
        items: [
          {
            title: "Prenez une seule famille",
            text: "Comparez les plats entre eux, et les desserts entre eux. Mélanger un café et une entrecôte fausse tout.",
          },
          {
            title: "Sortez les ventes d'un mois",
            text: "Un mois normal, sans fête ni fermeture.",
          },
          {
            title: "Calculez le coût de chaque plat",
            text: "Une fiche technique donne le coût par portion. Travaillez hors taxe partout.",
          },
          {
            title: "Changez une seule chose",
            text: "Un prix, un nom ou une place sur la carte. Pas les trois.",
          },
          {
            title: "Recommencez un mois plus tard",
            text: "Vous verrez si le changement a déplacé le plat.",
          },
        ],
      },
      {
        type: "h2",
        text: "Les limites de la méthode",
      },
      {
        type: "p",
        text: "Elle ne voit pas le temps de préparation. Un plat à bonne marge qui bloque le poste chaud pendant dix minutes peut coûter cher un samedi soir. Elle ne sait pas non plus qu'un plat végétarien peu vendu fait venir une table de six. Gardez ces raisons en tête avant de supprimer une ligne.",
      },
      {
        type: "p",
        text: "Pour préparer vos coûts, utilisez nos autres outils gratuits\u00a0:",
      },
      {
        type: "links",
        items: [
          {
            path: "/calcul-cout-de-revient",
            label: "Calculer le coût de revient d'un plat",
          },
          {
            path: "/fiche-technique-cuisine-excel",
            label: "Fiche technique cuisine (Excel)",
          },
          {
            path: "/seuil-de-rentabilite-restaurant",
            label: "Seuil de rentabilité d'un restaurant",
          },
        ],
      },
      {
        type: "h2",
        text: "Quand le tableau ne suffit plus",
      },
      {
        type: "p",
        text: "Le plus long est de recopier les ventes chaque mois. Dans Epidom, la caisse compte chaque plat vendu, et vous voyez les quantités et le chiffre d'affaires par plat. Avec le forfait Operations, à 27,99\u00a0€ par mois hors taxe, le coût de chaque recette suit vos prix d'achat.",
      },
    ],
    faqs: [
      {
        q: "Le calculateur est-il gratuit\u00a0?",
        a: "Oui, sans compte et sans adresse e-mail. Il accepte huit plats à la fois. Le fichier Excel gratuit en prend 40 par famille, pour trois familles.",
      },
      {
        q: "Quelle est la différence avec le coût matière\u00a0?",
        a: "Le coût matière est un pourcentage. Le menu engineering regarde la marge en euros et le nombre de ventes. Un plat à 45\u00a0% de coût peut rapporter plus qu'un plat à 22\u00a0%.",
      },
      {
        q: "Faut-il supprimer tous les poids morts\u00a0?",
        a: "Non. Regardez d'abord s'il sert une clientèle précise, s'il utilise des restes, ou s'il manque juste de visibilité. Supprimez-le si aucune de ces raisons ne tient.",
      },
      {
        q: "À quelle fréquence refaire l'analyse\u00a0?",
        a: "Une fois par saison, et après chaque changement de carte ou hausse importante d'un fournisseur.",
      },
    ],
    cta: {
      title: "Les ventes par plat, sans les recopier",
      text: "La caisse compte chaque plat vendu. Comparez les forfaits et choisissez celui qui vous convient.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "menu-engineering-calculator",
    locale: "en",
    group: "menu-engineering",
    kind: "tool",
    tool: "menu-engineering",
    metaTitle: "Menu Engineering Calculator and Excel Template",
    metaDescription:
      "Free menu engineering calculator: sort your dishes by margin and popularity, see what to do with each, and get an Excel template for the full menu.",
    eyebrow: "Free calculator",
    h1: "Menu engineering calculator: which dishes to keep, push or change",
    lede: "Type the price, cost and sales of your dishes. The calculator sorts them into four groups and says what to do with each one. No account, and nothing is sent.",
    blocks: [
      {
        type: "tool",
      },
      {
        type: "h2",
        text: "What menu engineering means",
      },
      {
        type: "p",
        text: "Menu engineering looks at two things for every dish: how often it sells, and how much money it leaves once the ingredients are paid. Two American researchers, Michael Kasavana and Donald Smith, set out the method in the 1980s. It still works because it answers a plain question: which dishes earn their place on the menu?",
      },
      {
        type: "table",
        caption: "The menu engineering matrix",
        head: ["Group", "Sales", "Margin", "What to do"],
        rows: [
          ["Star", "High", "Good", "Keep the recipe and its spot on the menu. Do not discount it."],
          [
            "Workhorse (plowhorse)",
            "High",
            "Low",
            "Raise the price a little, or trim the cost of the sides.",
          ],
          ["Puzzle", "Low", "Good", "Rename it, move it, have the team suggest it."],
          ["Weak dish (dog)", "Low", "Low", "Take it off, or keep it for a real reason."],
        ],
      },
      {
        type: "h2",
        text: "An example with five brunch dishes",
      },
      {
        type: "p",
        text: "A cafe sells 860 plates in a month: 310 smashed avocado, 240 eggs benedict, 180 chicken burgers, 70 grain salads and 60 fish of the day. On average, each plate leaves $13.85 after ingredients.",
      },
      {
        type: "callout",
        text: "The avocado is the best seller, yet it leaves $13.80, just under the average: a workhorse. Eggs benedict costs more to make and still leaves $14.60: the star. The fish has a food cost of 50% and leaves $14.50, but few people order it: a puzzle.",
      },
      {
        type: "p",
        text: "Look at food cost alone and the fish would be the first dish to go. Look at dollars and it is one of the best plates on the menu. Percentages do not pay the rent; dollars do.",
      },
      {
        type: "h2",
        text: "How the calculation works",
      },
      {
        type: "list",
        items: [
          "Dish margin = selling price excluding tax − ingredient cost",
          "Average margin = all margins added up ÷ dishes sold",
          "A dish is popular when it reaches 70% of an equal share: with five dishes, 14% of sales",
          "A dish has a good margin when it makes at least the average margin",
        ],
      },
      {
        type: "p",
        text: "The 70% line comes from the original method. Treat it as a way to sort, not as a verdict: a dish at 13% deserves a second look, not the bin.",
      },
      {
        type: "h2",
        text: "How to review your menu",
      },
      {
        type: "steps",
        items: [
          {
            title: "Take one category at a time",
            text: "Compare mains with mains and desserts with desserts. A flat white next to a steak makes both look wrong.",
          },
          {
            title: "Pull one normal month of sales",
            text: "Skip months with a holiday rush or a closure.",
          },
          {
            title: "Cost every dish",
            text: "A recipe sheet gives the cost per portion. Leave sales tax out everywhere.",
          },
          {
            title: "Change one thing",
            text: "A price, a name or a position. Not all three.",
          },
          {
            title: "Check again a month later",
            text: "You will see whether the dish moved to another group.",
          },
        ],
      },
      {
        type: "h2",
        text: "What the method does not see",
      },
      {
        type: "p",
        text: "It ignores preparation time. A dish with a good margin that ties up the grill for ten minutes can cost you on a Saturday night. It also does not know that one rarely ordered vegetarian plate brings in a table of six. Keep those reasons in mind before you cut a line.",
      },
      {
        type: "p",
        text: "To get your costs ready, use our other free tools:",
      },
      {
        type: "links",
        items: [
          {
            path: "/recipe-cost-calculator",
            label: "Recipe cost calculator",
          },
          {
            path: "/recipe-costing-template",
            label: "Recipe costing template (Excel)",
          },
          {
            path: "/restaurant-break-even-calculator",
            label: "Restaurant break-even calculator",
          },
        ],
      },
      {
        type: "h2",
        text: "When a spreadsheet stops being enough",
      },
      {
        type: "p",
        text: "The slow part is copying sales every month. In Epidom the till counts every dish sold, so you see quantity and revenue per dish. On the Operations plan, at $29.99 a month, the cost of each recipe follows your purchase prices.",
      },
    ],
    faqs: [
      {
        q: "Is the calculator free?",
        a: "Yes, with no account and no email address. It takes eight dishes at a time. The free Excel template takes 40 dishes per category, for three categories.",
      },
      {
        q: "How is this different from food cost percentage?",
        a: "Food cost is a percentage. Menu engineering looks at the margin in dollars and the number of sales. A dish at 45% food cost can bring in more than one at 22%.",
      },
      {
        q: "Should I remove every weak dish?",
        a: "No. First ask whether it serves a specific group of guests, uses up trim, or is simply hard to find on the menu. If none of that is true, take it off.",
      },
      {
        q: "How often should I do this?",
        a: "Once a season, and after any menu change or large supplier increase.",
      },
    ],
    cta: {
      title: "Sales per dish, without copying them",
      text: "The till counts every dish you sell. Compare the plans and pick the one that fits.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "menu-engineering-cafe",
    locale: "id",
    group: "menu-engineering",
    kind: "tool",
    tool: "menu-engineering",
    metaTitle: "Menu Engineering: Kalkulator & Template Excel",
    metaDescription:
      "Kalkulator menu engineering gratis: kelompokkan menu cafe atau resto menurut margin dan penjualan, lengkap dengan contoh hitungan dan template Excel.",
    eyebrow: "Kalkulator gratis",
    h1: "Menu engineering: menu mana yang dipertahankan, didorong, atau diganti?",
    lede: "Isi harga, HPP, dan jumlah terjual. Kalkulator membagi menu Anda ke empat kelompok dan memberi saran untuk masing-masing. Tanpa akun, dan tidak ada data yang dikirim.",
    blocks: [
      {
        type: "tool",
      },
      {
        type: "h2",
        text: "Menu engineering adalah apa?",
      },
      {
        type: "p",
        text: "Menu engineering melihat dua hal dari setiap menu: seberapa sering terjual, dan berapa uang yang tersisa setelah bahan dibayar. Metode ini disusun oleh dua peneliti Amerika, Michael Kasavana dan Donald Smith, pada tahun 1980-an. Sampai sekarang masih dipakai karena menjawab pertanyaan sederhana: menu mana yang pantas tetap ada di daftar?",
      },
      {
        type: "table",
        caption: "Matriks menu engineering",
        head: ["Kelompok", "Penjualan", "Margin", "Yang dilakukan"],
        rows: [
          [
            "Bintang (star)",
            "Tinggi",
            "Bagus",
            "Jaga resep dan posisinya di menu. Jangan didiskon.",
          ],
          [
            "Kuda beban (plowhorse)",
            "Tinggi",
            "Tipis",
            "Naikkan harga sedikit, atau kurangi biaya pelengkapnya.",
          ],
          [
            "Teka-teki (puzzle)",
            "Rendah",
            "Bagus",
            "Ganti nama, pindahkan posisi, minta kasir menawarkannya.",
          ],
          ["Lemah (dog)", "Rendah", "Tipis", "Hapus, atau pertahankan dengan alasan yang jelas."],
        ],
      },
      {
        type: "h2",
        text: "Contoh dengan lima minuman",
      },
      {
        type: "p",
        text: "Sebuah cafe menjual 1.220 gelas sebulan: 620 es kopi susu, 240 cappuccino, 210 americano, 90 matcha latte, dan 60 cokelat dingin. Rata-rata setiap gelas menyisakan Rp 16.037 setelah bahan.",
      },
      {
        type: "callout",
        text: "Es kopi susu paling laris, tetapi hanya menyisakan Rp 14.500 per gelas: kuda beban. Cappuccino menyisakan Rp 19.500 dan cukup laris: bintang. Matcha latte menyisakan Rp 19.000, tetapi jarang dipesan: teka-teki.",
      },
      {
        type: "p",
        text: "Kalau es kopi susu naik Rp 2.000 dan jumlah terjual tetap sama, cafe ini mendapat tambahan Rp 1.240.000 sebulan. Itulah gunanya menghitung dalam rupiah, bukan hanya persen.",
      },
      {
        type: "h2",
        text: "Cara menghitungnya",
      },
      {
        type: "list",
        items: [
          "Margin menu = harga jual − HPP bahan",
          "Margin rata-rata = jumlah seluruh margin ÷ jumlah terjual",
          "Menu disebut laris kalau mencapai 70% dari bagian rata: dengan lima menu, 14% dari penjualan",
          "Margin disebut bagus kalau minimal sama dengan margin rata-rata",
        ],
      },
      {
        type: "p",
        text: "Batas 70% berasal dari metode aslinya. Pakai sebagai alat memilah, bukan vonis: menu di angka 13% perlu dilihat lagi, belum tentu dibuang.",
      },
      {
        type: "h2",
        text: "Langkah meninjau menu",
      },
      {
        type: "steps",
        items: [
          {
            title: "Ambil satu kategori dulu",
            text: "Bandingkan minuman dengan minuman, makanan dengan makanan. Kalau dicampur, hasilnya menyesatkan.",
          },
          {
            title: "Ambil penjualan satu bulan biasa",
            text: "Hindari bulan Ramadan, libur panjang, atau saat toko tutup.",
          },
          {
            title: "Hitung HPP tiap menu",
            text: "Gunakan resep dengan takaran, termasuk gelas dan sedotan.",
          },
          {
            title: "Ubah satu hal saja",
            text: "Harga, nama, atau posisi di menu. Jangan ketiganya sekaligus.",
          },
          {
            title: "Cek lagi bulan depan",
            text: "Anda akan melihat apakah menu itu pindah kelompok.",
          },
        ],
      },
      {
        type: "h2",
        text: "Yang tidak terlihat oleh metode ini",
      },
      {
        type: "p",
        text: "Metode ini tidak menghitung waktu pembuatan. Minuman dengan margin bagus yang butuh lima menit bisa membuat antrean panjang di jam sibuk. Metode ini juga tidak tahu bahwa satu menu anak yang jarang dipesan bisa membawa satu keluarga. Ingat alasan seperti ini sebelum menghapus menu.",
      },
      {
        type: "p",
        text: "Siapkan angkanya dengan alat gratis kami yang lain:",
      },
      {
        type: "links",
        items: [
          {
            path: "/kalkulator-hpp",
            label: "Kalkulator HPP",
          },
          {
            path: "/template-hpp-minuman",
            label: "Template HPP minuman (Excel)",
          },
          {
            path: "/kalkulator-bep",
            label: "Kalkulator BEP cafe dan resto",
          },
        ],
      },
      {
        type: "h2",
        text: "Saat tabel sudah merepotkan",
      },
      {
        type: "p",
        text: "Bagian yang paling lama adalah menyalin penjualan setiap bulan. Di Epidom, kasir menghitung setiap menu yang terjual, jadi jumlah dan omzet per menu langsung terlihat. Dengan paket Operations, Rp 459.000 per bulan, HPP resep mengikuti harga beli bahan Anda.",
      },
    ],
    faqs: [
      {
        q: "Apakah kalkulator ini gratis?",
        a: "Ya, tanpa akun dan tanpa email. Kalkulator menerima delapan menu sekaligus. Template Excel gratisnya menampung 40 menu per kategori, untuk tiga kategori.",
      },
      {
        q: "Apa bedanya dengan persentase food cost?",
        a: "Food cost adalah persentase. Menu engineering melihat margin dalam rupiah dan jumlah terjual. Menu dengan food cost 45% bisa menghasilkan lebih banyak daripada menu dengan food cost 22%.",
      },
      {
        q: "Haruskah semua menu lemah dihapus?",
        a: "Tidak. Cek dulu apakah menu itu melayani pelanggan tertentu, memakai sisa bahan, atau hanya sulit ditemukan di daftar menu. Kalau tidak ada alasannya, hapus.",
      },
      {
        q: "Seberapa sering analisis ini dilakukan?",
        a: "Setiap tiga bulan, dan setelah mengganti menu atau saat harga bahan naik tajam.",
      },
    ],
    cta: {
      title: "Penjualan per menu, tanpa menyalin",
      text: "Kasir menghitung setiap menu yang terjual. Bandingkan paketnya dan pilih yang cocok.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "menu-engineering-calculator-th",
    locale: "th",
    group: "menu-engineering",
    kind: "tool",
    tool: "menu-engineering",
    metaTitle: "Menu Engineering: เครื่องคำนวณและ Excel ฟรี",
    metaDescription:
      "เครื่องคำนวณ Menu Engineering ฟรี จัดกลุ่มเมนูตามกำไรและยอดขาย บอกว่าควรทำอะไรกับแต่ละเมนู พร้อมตัวอย่างและไฟล์ Excel สำหรับทั้งร้าน",
    eyebrow: "เครื่องคำนวณฟรี",
    h1: "Menu Engineering: เมนูไหนควรเก็บ ควรดัน หรือควรเปลี่ยน",
    lede: "กรอกราคาขาย ต้นทุน และจำนวนที่ขายได้ เครื่องคำนวณจะแบ่งเมนูเป็นสี่กลุ่มและบอกว่าควรทำอะไรกับแต่ละกลุ่ม ไม่ต้องสมัคร และไม่มีการส่งข้อมูลออกไป",
    blocks: [
      {
        type: "tool",
      },
      {
        type: "h2",
        text: "Menu Engineering คืออะไร",
      },
      {
        type: "p",
        text: "Menu Engineering ดูสองเรื่องของแต่ละเมนู คือขายได้บ่อยแค่ไหน และเหลือเงินเท่าไรหลังหักค่าวัตถุดิบ วิธีนี้เสนอโดยนักวิจัยชาวอเมริกันสองคน Michael Kasavana และ Donald Smith ในช่วงทศวรรษ 1980 และยังใช้ได้จนถึงวันนี้ เพราะตอบคำถามง่าย ๆ ว่าเมนูไหนสมควรอยู่ในร้าน",
      },
      {
        type: "table",
        caption: "ตาราง Menu Engineering Matrix",
        head: ["กลุ่ม", "ยอดขาย", "กำไรต่อจาน", "ควรทำอะไร"],
        rows: [
          ["ดาวเด่น (Star)", "สูง", "ดี", "รักษาสูตรและตำแหน่งในเมนู ไม่ต้องลดราคา"],
          ["ม้างาน (Plowhorse)", "สูง", "น้อย", "ขึ้นราคาเล็กน้อย หรือลดต้นทุนเครื่องเคียง"],
          ["ปริศนา (Puzzle)", "ต่ำ", "ดี", "เปลี่ยนชื่อ ย้ายตำแหน่ง ให้พนักงานแนะนำ"],
          ["เมนูอ่อน (Dog)", "ต่ำ", "น้อย", "เอาออก หรือเก็บไว้ถ้ามีเหตุผลจริง"],
        ],
      },
      {
        type: "h2",
        text: "ตัวอย่างกับอาหารห้าจาน",
      },
      {
        type: "p",
        text: "ร้านหนึ่งขายได้ 1,060 จานต่อเดือน เป็นผัดกะเพราไก่ 520 จาน ผัดไทยกุ้งสด 260 จาน ต้มยำกุ้ง 110 จาน ข้าวผัดหมู 90 จาน และแกงเขียวหวาน 80 จาน เฉลี่ยแล้วแต่ละจานเหลือ 61.89 บาทหลังหักค่าวัตถุดิบ",
      },
      {
        type: "callout",
        text: "ผัดกะเพราขายดีที่สุด แต่เหลือเพียง 52 บาทต่อจาน จึงเป็นม้างาน ผัดไทยกุ้งสดเหลือ 72 บาทและขายดี จึงเป็นดาวเด่น ต้มยำกุ้งเหลือถึง 90 บาท แต่ขายได้ไม่บ่อย จึงเป็นปริศนา",
      },
      {
        type: "p",
        text: "ถ้าขึ้นราคาผัดกะเพรา 5 บาทและยังขายได้เท่าเดิม ร้านจะได้เงินเพิ่มเดือนละ 2,600 บาท นี่คือเหตุผลที่ควรดูกำไรเป็นบาท ไม่ใช่ดูแค่เปอร์เซ็นต์",
      },
      {
        type: "h2",
        text: "วิธีคำนวณ",
      },
      {
        type: "list",
        items: [
          "กำไรต่อจาน = ราคาขายก่อนภาษี − ต้นทุนวัตถุดิบ",
          "กำไรเฉลี่ย = กำไรรวมทุกจาน ÷ จำนวนที่ขายได้",
          "เมนูขายดีคือเมนูที่ทำได้อย่างน้อย 70% ของส่วนแบ่งเท่ากัน ถ้ามีห้าเมนูคือ 14% ของยอดขาย",
          "กำไรดีคือได้อย่างน้อยเท่ากับกำไรเฉลี่ย",
        ],
      },
      {
        type: "p",
        text: "เส้น 70% มาจากวิธีดั้งเดิม ใช้เพื่อจัดกลุ่มเท่านั้น ไม่ใช่คำตัดสิน เมนูที่ได้ 13% ควรดูอีกครั้งก่อนตัดออก",
      },
      {
        type: "h2",
        text: "ขั้นตอนทบทวนเมนู",
      },
      {
        type: "steps",
        items: [
          {
            title: "เริ่มทีละหมวด",
            text: "เทียบอาหารจานหลักกับอาหารจานหลัก เครื่องดื่มกับเครื่องดื่ม ถ้าปนกันผลจะผิด",
          },
          {
            title: "ใช้ยอดขายเดือนปกติหนึ่งเดือน",
            text: "หลีกเลี่ยงเดือนที่มีเทศกาลหรือร้านปิดหลายวัน",
          },
          {
            title: "คิดต้นทุนทุกเมนู",
            text: "ใช้สูตรที่มีปริมาณชัดเจน รวมกล่องและถุงด้วย",
          },
          {
            title: "เปลี่ยนทีละอย่าง",
            text: "ราคา ชื่อ หรือตำแหน่งในเมนู อย่าเปลี่ยนพร้อมกันทั้งหมด",
          },
          {
            title: "ตรวจอีกครั้งเดือนหน้า",
            text: "คุณจะเห็นว่าเมนูย้ายกลุ่มหรือไม่",
          },
        ],
      },
      {
        type: "h2",
        text: "สิ่งที่วิธีนี้มองไม่เห็น",
      },
      {
        type: "p",
        text: "วิธีนี้ไม่ได้นับเวลาทำอาหาร เมนูกำไรดีที่ใช้เตานานสิบนาทีอาจทำให้ครัวช้าในช่วงคนแน่น และไม่รู้ว่าเมนูมังสวิรัติที่ขายได้น้อยอาจพาลูกค้ามาทั้งโต๊ะ คิดถึงเหตุผลเหล่านี้ก่อนตัดเมนูออก",
      },
      {
        type: "p",
        text: "เตรียมตัวเลขด้วยเครื่องมือฟรีอื่นของเรา",
      },
      {
        type: "links",
        items: [
          {
            path: "/recipe-cost-calculator-th",
            label: "เครื่องคำนวณต้นทุนสูตร",
          },
          {
            path: "/recipe-costing-template-th",
            label: "เทมเพลตต้นทุนอาหาร Excel",
          },
          {
            path: "/restaurant-break-even-calculator-th",
            label: "คำนวณจุดคุ้มทุนร้านอาหาร",
          },
        ],
      },
      {
        type: "h2",
        text: "เมื่อตารางไม่พออีกต่อไป",
      },
      {
        type: "p",
        text: "ส่วนที่เสียเวลาที่สุดคือการคัดลอกยอดขายทุกเดือน ใน Epidom ระบบขายนับทุกเมนูที่ขายได้ คุณจึงเห็นจำนวนและยอดขายของแต่ละเมนู และในแพ็กเกจ Operations ราคา $29.99 ต่อเดือน ต้นทุนสูตรจะเปลี่ยนตามราคาวัตถุดิบที่คุณซื้อ",
      },
    ],
    faqs: [
      {
        q: "เครื่องคำนวณนี้ฟรีไหม",
        a: "ฟรี ไม่ต้องสมัครและไม่ต้องใช้อีเมล ใส่ได้ครั้งละแปดเมนู ส่วนไฟล์ Excel ฟรีใส่ได้ 40 เมนูต่อหมวด รวมสามหมวด",
      },
      {
        q: "ต่างจากเปอร์เซ็นต์ต้นทุนอาหารอย่างไร",
        a: "ต้นทุนอาหารเป็นเปอร์เซ็นต์ ส่วน Menu Engineering ดูกำไรเป็นบาทและจำนวนที่ขายได้ เมนูที่ต้นทุน 45% อาจทำเงินมากกว่าเมนูที่ต้นทุน 22%",
      },
      {
        q: "ต้องตัดเมนูอ่อนทุกจานไหม",
        a: "ไม่จำเป็น ดูก่อนว่ามีลูกค้ากลุ่มเฉพาะหรือไม่ ใช้วัตถุดิบที่เหลือหรือไม่ หรือแค่หายากในเมนู ถ้าไม่มีเหตุผลเลยจึงเอาออก",
      },
      {
        q: "ควรทำบ่อยแค่ไหน",
        a: "ทุกสามเดือน และหลังเปลี่ยนเมนูหรือเมื่อวัตถุดิบขึ้นราคามาก",
      },
    ],
    cta: {
      title: "ยอดขายต่อเมนู ไม่ต้องคัดลอกเอง",
      text: "ระบบขายนับทุกเมนูที่ขายได้ เปรียบเทียบแพ็กเกจแล้วเลือกที่เหมาะกับคุณ",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
];
