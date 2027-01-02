import type { LandingPage } from "../types";

export const tipSplitPages: LandingPage[] = [
  {
    slug: "calcul-repartition-pourboires",
    locale: "fr",
    group: "tip-split",
    kind: "tool",
    tool: "tip-split",
    metaTitle: "Répartition des pourboires\u00a0: calcul",
    metaDescription:
      "Partagez les pourboires d'un restaurant selon les heures et les points de chacun, au centime près, puis imprimez la feuille à signer. Gratuit, sans compte.",
    eyebrow: "Outil gratuit",
    h1: "Répartir les pourboires selon les heures travaillées",
    lede: "Tapez le montant de la cagnotte, les heures et les points de chaque personne. Le total tombe toujours juste, et vous imprimez une feuille à faire signer.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Comment se fait le calcul" },
      {
        type: "list",
        items: [
          "Heures pondérées = heures travaillées × points",
          "Valeur d'une heure = montant à partager ÷ total des heures pondérées",
          "Part de chacun = ses heures pondérées × valeur d'une heure",
        ],
      },
      {
        type: "callout",
        text: "La cagnotte de la semaine est de 640\u00a0€. Camille a fait 35 heures, Karim 28 et Léa 20, avec 1 point chacun. Tom a fait 12 heures avec 0,5 point. Cela fait 89 heures pondérées, soit 7,19\u00a0€ l'heure. Camille reçoit 251,68\u00a0€, Karim 201,35\u00a0€, Léa 143,82\u00a0€ et Tom 43,15\u00a0€. Le total est exactement 640\u00a0€.",
      },
      {
        type: "p",
        text: "Arrondir chaque part à la main laisse souvent un ou deux centimes en trop ou en moins. L'outil donne les centimes restants aux parts qui en étaient le plus proches.",
      },
      { type: "h2", text: "Heures, points ou parts égales\u00a0?" },
      {
        type: "table",
        caption: "Trois façons de partager",
        head: ["Méthode", "Quand elle convient", "Son défaut"],
        rows: [
          [
            "Parts égales",
            "Petite équipe, mêmes horaires",
            "Un extra d'un soir reçoit autant qu'un temps plein",
          ],
          [
            "Selon les heures",
            "Équipe avec temps partiels et extras",
            "Ne tient pas compte du rôle de chacun",
          ],
          [
            "Heures × points",
            "Salle avec des rôles différents",
            "Les points doivent être acceptés par tous",
          ],
        ],
      },
      {
        type: "p",
        text: "Vous pouvez mélanger\u00a0: indiquez par exemple 30\u00a0% à égalité, et le reste suit les heures et les points. Dans l'exemple, un partage à égalité donnerait 160\u00a0€ à chacun, y compris à Tom pour 12 heures.",
      },
      { type: "h2", text: "Ce que dit le Code du travail" },
      {
        type: "p",
        text: "L'article L3244-1 prévoit que les sommes remises pour le service à l'employeur, ou centralisées par lui, sont versées intégralement au personnel en contact avec la clientèle. L'employeur ne garde donc rien. C'est pourquoi cet outil n'a pas de case «\u00a0retenue\u00a0».",
      },
      {
        type: "p",
        text: "L'article R3244-1 demande à l'employeur de justifier l'encaissement et la remise des pourboires aux salariés. Selon l'article R3244-2, ce sont les conventions collectives ou, à défaut, des décrets qui fixent les catégories de personnel qui participent au partage. Vérifiez la vôtre avant d'inclure la cuisine ou la plonge. Pour les cotisations et l'impôt, demandez à votre comptable.",
      },
      { type: "h2", text: "Mettre en place un partage clair" },
      {
        type: "steps",
        items: [
          {
            title: "Écrivez la règle",
            text: "Qui participe, combien de points par rôle, quelle période. Une demi-page suffit.",
          },
          {
            title: "Comptez la cagnotte à deux",
            text: "Espèces et carte séparément, avec la date.",
          },
          {
            title: "Prenez les heures réelles",
            text: "Pas celles du planning\u00a0: un départ à 22 h au lieu de minuit change la part de tout le monde.",
          },
          {
            title: "Imprimez et faites signer",
            text: "La feuille indique les heures, les points et le montant de chacun. Gardez-la avec les documents de paie.",
          },
        ],
      },
      { type: "h2", text: "D'où viennent les heures" },
      {
        type: "p",
        text: "Le partage est juste si les heures le sont. Le planning gratuit additionne les heures de 25 personnes sur quatre semaines, coupures comprises. Avec le forfait Operations d'Epidom, l'équipe pointe avec un code PIN et vous comparez les heures faites aux heures prévues.",
      },
      {
        type: "links",
        items: [
          { path: "/planning-restaurant-excel", label: "Planning restaurant (Excel)" },
          {
            path: "/check-list-ouverture-fermeture-restaurant",
            label: "Check-list ouverture et fermeture",
          },
          { path: "/planning-personnel-restaurant", label: "Planning du personnel dans Epidom" },
        ],
      },
    ],
    faqs: [
      {
        q: "L'employeur peut-il garder une partie des pourboires\u00a0?",
        a: "Non, pas sur les sommes remises pour le service\u00a0: l'article L3244-1 du Code du travail dit qu'elles sont versées intégralement au personnel en contact avec la clientèle.",
      },
      {
        q: "La cuisine a-t-elle droit aux pourboires\u00a0?",
        a: "Cela dépend des catégories fixées par votre convention collective ou par décret. Si les serveurs décident entre eux de partager des pourboires reçus directement, la situation est différente\u00a0: demandez conseil avant d'écrire une règle.",
      },
      {
        q: "Combien de points donner à chaque rôle\u00a0?",
        a: "Il n'y a pas de barème universel. Beaucoup d'équipes partent de 1 point pour tous, puis ajustent pour un apprenti ou un extra. Décidez-le ensemble, avant de connaître le montant.",
      },
      {
        q: "L'outil enregistre-t-il les noms\u00a0?",
        a: "Non. Les noms et les montants restent dans votre navigateur. Imprimez la feuille avant de fermer la page.",
      },
    ],
    cta: {
      title: "Des heures justes, sans les recopier",
      text: "Planning, pointage et heures réelles au même endroit. Comparez les forfaits.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "tip-split-calculator",
    locale: "en",
    group: "tip-split",
    kind: "tool",
    tool: "tip-split",
    metaTitle: "Tip Split Calculator by Hours and Points",
    metaDescription:
      "Free tip split calculator for restaurants: share a tip pool by hours worked and points, exact to the cent, then print a sheet for the team to sign.",
    eyebrow: "Free tool",
    h1: "Tip split calculator: share tips by hours and points",
    lede: "Type the pool, then each person's hours and points. The shares always add up to the exact amount, and you can print a sheet for the team to sign.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "How to split tips by hours" },
      {
        type: "list",
        items: [
          "Weighted hours = hours worked × points",
          "Value of one hour = pool ÷ total weighted hours",
          "Each share = that person's weighted hours × value of one hour",
        ],
      },
      {
        type: "callout",
        text: "The week's pool is $1,240. Ava worked 32 hours, Ben 30 and Chloe 24, at 1 point each. Dan worked 18 hours at half a point. That makes 95 weighted hours, or $13.05 an hour. Ava gets $417.69, Ben $391.58, Chloe $313.26 and Dan $117.47: exactly $1,240.",
      },
      {
        type: "p",
        text: "Rounding each share by hand often leaves a cent or two over. The tool gives the spare cents to the shares that were closest to the next one.",
      },
      { type: "h2", text: "Hours, points or equal shares?" },
      {
        type: "table",
        caption: "Three ways to share a pool",
        head: ["Method", "Suits", "Weak point"],
        rows: [
          [
            "Equal shares",
            "A small team on the same hours",
            "Someone who worked one night gets as much as a full-timer",
          ],
          ["By hours", "Teams with part-timers", "Ignores who does what"],
          [
            "Hours × points",
            "Floor teams with different roles",
            "Everyone has to accept the points",
          ],
        ],
      },
      {
        type: "p",
        text: "You can mix them. Type 30% in “Shared equally” and the rest follows hours and points. In the example, fully equal shares would give everyone $310, including Dan for 18 hours.",
      },
      { type: "h2", text: "What the law says about who can share" },
      {
        type: "table",
        caption: "Three countries, from the legal texts",
        head: ["Where", "The main points"],
        rows: [
          [
            "United States (federal)",
            "An employer may not keep employees' tips, and managers and supervisors may not receive tips from a pool (29 CFR 531.52 and 531.54). A compulsory service charge is not a tip (531.55).",
          ],
          [
            "United Kingdom",
            "Tips must be passed on to workers without deductions, other than tax. Employers need a written policy and a record of how tips were shared. A revised code of practice took effect on 1 January 2027.",
          ],
          [
            "France",
            "Money given to the employer for service goes in full to the staff who serve customers (Labour Code, article L3244-1).",
          ],
        ],
      },
      {
        type: "p",
        text: "In the US, whether cooks and dishwashers can join a required pool depends on whether the employer takes a tip credit, and states can add stricter rules. Elsewhere, read your local rules first. This page explains the sums; it is not legal advice.",
      },
      { type: "h2", text: "Setting up a fair tip pool" },
      {
        type: "steps",
        items: [
          {
            title: "Write the rule down",
            text: "Who takes part, points per role, and the period covered. Half a page is enough.",
          },
          {
            title: "Count the pool with two people",
            text: "Cash and card separately, with the date.",
          },
          {
            title: "Use the hours really worked",
            text: "Not the rostered ones: a shift that ended at 10 pm instead of midnight changes everyone's share.",
          },
          {
            title: "Print it and have it signed",
            text: "The sheet lists hours, points and amount for each person. Keep it with your payroll records.",
          },
        ],
      },
      { type: "h2", text: "Where the hours come from" },
      {
        type: "p",
        text: "The split is only as fair as the hours. The free roster file adds up the hours of 25 people over four weeks, split shifts included. With Epidom's Operations plan, staff clock in with a PIN and you compare worked hours with planned ones.",
      },
      {
        type: "links",
        items: [
          { path: "/restaurant-roster-template", label: "Restaurant roster template (Excel)" },
          { path: "/restaurant-opening-closing-checklist", label: "Opening and closing checklist" },
          { path: "/restaurant-staff-scheduling", label: "Staff scheduling in Epidom" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can a manager take part in the tip pool?",
        a: "Under US federal rules, no: managers and supervisors may not receive tips from a pool. They may keep a tip a customer gives them for service they alone provided. Other countries differ.",
      },
      {
        q: "Is a service charge the same as a tip?",
        a: "Not in US federal rules: a compulsory charge belongs to the business, even if it is passed on to staff. In the UK, the duty to pass on covers service charges too.",
      },
      {
        q: "How many points should each role get?",
        a: "There is no standard scale. Many teams start at 1 point for everyone and adjust for trainees or support roles. Agree on it before you know the amount.",
      },
      {
        q: "Does the tool save names or amounts?",
        a: "No. They stay in your browser. Print the sheet before you close the page.",
      },
    ],
    cta: {
      title: "The right hours, without retyping them",
      text: "Rosters, PIN clock-in and worked hours in one place. Compare the plans.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "kalkulator-service-charge",
    locale: "id",
    group: "tip-split",
    kind: "tool",
    tool: "tip-split",
    metaTitle: "Kalkulator Service Charge Karyawan",
    metaDescription:
      "Hitung pembagian service charge karyawan hotel, restoran, atau cafe menurut jam kerja dan poin, lengkap dengan aturan 95% dan lembar tanda tangan.",
    eyebrow: "Alat gratis",
    h1: "Cara hitung service charge karyawan menurut jam kerja",
    lede: "Ketik total service charge sebulan, lalu jam kerja dan poin tiap orang. Jumlah semua bagian selalu pas, dan lembarnya bisa dicetak untuk ditandatangani.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Aturan resmi untuk hotel" },
      {
        type: "p",
        text: "Permenaker Nomor 7 Tahun 2016 mengatur uang servis di hotel dan restoran di dalam hotel. Pasal 9 menetapkan pembagiannya:",
      },
      {
        type: "table",
        caption: "Penggunaan uang servis menurut Pasal 9",
        head: ["Bagian", "Untuk apa"],
        rows: [
          ["3%", "Mengganti risiko kehilangan atau kerusakan alat"],
          ["2%", "Meningkatkan kualitas sumber daya manusia, misalnya pelatihan"],
          ["95%", "Dibagikan kepada pekerja"],
        ],
      },
      {
        type: "p",
        text: "Menurut Pasal 15, 50% dari uang yang dibagikan dibagi sama besar, dan sisanya dibagi menurut senioritas dan kinerja. Uang servis sebulan harus dibagikan paling lambat satu bulan kalender berikutnya (Pasal 14), dan hasil pengumpulannya diumumkan secara tertulis setiap bulan (Pasal 8).",
      },
      {
        type: "p",
        text: "Restoran dan cafe di luar hotel tidak disebut dalam peraturan ini. Banyak yang memakai pola yang sama sebagai patokan. Tulis aturannya dan sepakati dengan tim.",
      },
      { type: "h2", text: "Contoh perhitungan" },
      {
        type: "callout",
        text: "Service charge bulan ini Rp 12.000.000. Setelah disisihkan 5%, Rp 11.400.000 dibagikan. Separuhnya dibagi rata: Rp 1.425.000 per orang untuk empat orang. Separuh lagi mengikuti jam × poin. Ayu (176 jam, 1,5 poin) menerima Rp 3.612.209, Budi (176 jam) Rp 2.883.140, Citra (160 jam) Rp 2.750.581, dan Dewa (88 jam) Rp 2.154.070.",
      },
      {
        type: "list",
        items: [
          "Jam berbobot = jam kerja × poin",
          "Nilai satu jam = bagian menurut jam ÷ total jam berbobot",
          "Bagian tiap orang = bagian rata + jam berbobot × nilai satu jam",
        ],
      },
      { type: "h2", text: "Mengatur angka di kalkulator" },
      {
        type: "steps",
        items: [
          {
            title: "Jumlah yang dibagi",
            text: "Total service charge yang terkumpul dalam satu bulan, bukan total penjualan.",
          },
          {
            title: "Disisihkan dulu",
            text: "Isi 5 untuk mengikuti Pasal 9. Isi 0 kalau semuanya dibagikan.",
          },
          {
            title: "Dibagi rata",
            text: "Isi 50 untuk mengikuti Pasal 15. Isi 0 kalau semuanya menurut jam dan poin.",
          },
          {
            title: "Poin",
            text: "Mulai dari 1 untuk semua orang. Naikkan untuk senioritas atau tanggung jawab, sesuai kesepakatan.",
          },
          {
            title: "Cetak dan tanda tangani",
            text: "Lembarnya memuat jam, poin, dan jumlah tiap orang. Simpan bersama berkas gaji.",
          },
        ],
      },
      { type: "h2", text: "Service charge bukan gaji" },
      {
        type: "p",
        text: "Pasal 2 menyebut uang servis sebagai pendapatan non upah. Artinya uang ini di luar gaji pokok dan tidak menggantikan upah minimum. Pajak penghasilannya ditanggung pekerja dan dipotong pengusaha saat pembagian (Pasal 5). Untuk perhitungan pajaknya, tanyakan ke akuntan Anda.",
      },
      { type: "h2", text: "Dari mana jam kerjanya" },
      {
        type: "p",
        text: "Pembagian hanya adil kalau jamnya benar. Template jadwal gratis menjumlahkan jam 25 orang selama empat minggu. Dengan paket Operations Epidom, karyawan absen dengan PIN, dan laporan keuangan menampilkan service charge yang ditagih selama periode itu.",
      },
      {
        type: "links",
        items: [
          { path: "/template-jadwal-shift-excel", label: "Template jadwal shift (Excel)" },
          { path: "/laporan-keuangan-cafe-excel", label: "Laporan keuangan cafe (Excel)" },
          { path: "/jadwal-shift-karyawan", label: "Jadwal shift karyawan di Epidom" },
        ],
      },
    ],
    faqs: [
      {
        q: "Apakah karyawan kontrak dan outsourcing berhak?",
        a: "Di hotel, ya. Pasal 3 menyebut pekerja tetap dan kontrak, serta pekerja dari perusahaan penerima sebagian pekerjaan.",
      },
      {
        q: "Bagaimana kalau karyawan berhenti di tengah bulan?",
        a: "Pasal 4 memberi hak secara proporsional kepada pekerja yang diputus hubungan kerjanya sebelum pembagian. Ketik saja jam yang benar-benar dikerjakan.",
      },
      {
        q: "Apakah cafe wajib memungut service charge?",
        a: "Tidak ada kewajiban dalam peraturan ini. Bahkan untuk hotel, Pasal 2 memakai kata “dapat”. Kalau Anda memungutnya, tampilkan dengan jelas di menu dan struk.",
      },
      {
        q: "Apakah nama dan jumlahnya disimpan?",
        a: "Tidak. Semuanya tetap di browser Anda. Cetak lembarnya sebelum menutup halaman.",
      },
    ],
    cta: {
      title: "Jam kerja yang benar, tanpa disalin ulang",
      text: "Jadwal, absen PIN, dan laporan service charge di satu tempat. Bandingkan paketnya.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "tip-split-calculator-th",
    locale: "th",
    group: "tip-split",
    kind: "tool",
    tool: "tip-split",
    metaTitle: "คำนวณแบ่งทิปและเซอร์วิสชาร์จ",
    metaDescription:
      "เครื่องมือแบ่งทิปหรือเซอร์วิสชาร์จให้พนักงานร้านอาหารตามชั่วโมงและแต้ม ยอดรวมพอดีทุกครั้ง พิมพ์ใบให้เซ็นรับได้ ใช้ฟรี ไม่ต้องสมัคร ข้อมูลไม่ถูกบันทึก",
    eyebrow: "เครื่องมือฟรี",
    h1: "คำนวณแบ่งทิปและเซอร์วิสชาร์จ ตามชั่วโมงทำงาน",
    lede: "ใส่ยอดเงินทั้งหมด แล้วใส่ชั่วโมงและแต้มของแต่ละคน ยอดรวมพอดีเสมอ และพิมพ์ใบให้ทีมเซ็นรับได้",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "วิธีแบ่งทิปตามชั่วโมง" },
      {
        type: "list",
        items: [
          "ชั่วโมงถ่วงน้ำหนัก = ชั่วโมงทำงาน × แต้ม",
          "มูลค่าหนึ่งชั่วโมง = ยอดที่แบ่ง ÷ ชั่วโมงถ่วงน้ำหนักรวม",
          "ส่วนแบ่งของแต่ละคน = ชั่วโมงถ่วงน้ำหนักของเขา × มูลค่าหนึ่งชั่วโมง",
        ],
      },
      {
        type: "callout",
        text: "ยอดเดือนนี้ 18,000 บาท แนนทำ 200 ชั่วโมง 1.5 แต้ม ต้นทำ 200 ชั่วโมง ฝน 160 ชั่วโมง และบาส 80 ชั่วโมง คนละ 1 แต้ม รวม 740 ชั่วโมงถ่วงน้ำหนัก หรือชั่วโมงละ 24.32 บาท แนนได้ 7,297 บาท ต้น 4,865 บาท ฝน 3,892 บาท และบาส 1,946 บาท รวม 18,000 บาทพอดี",
      },
      {
        type: "p",
        text: "ถ้าปัดเศษเองทีละคน ยอดรวมมักขาดหรือเกินหนึ่งถึงสองบาท เครื่องมือนี้ให้เศษที่เหลือกับคนที่ใกล้ถึงบาทถัดไปที่สุด",
      },
      { type: "h2", text: "แบ่งเท่ากัน ตามชั่วโมง หรือตามแต้ม?" },
      {
        type: "table",
        caption: "สามวิธีแบ่ง",
        head: ["วิธี", "เหมาะกับ", "ข้อเสีย"],
        rows: [
          ["เท่ากันทุกคน", "ทีมเล็กที่ทำงานเวลาเท่ากัน", "คนที่มาวันเดียวได้เท่ากับคนเต็มเวลา"],
          ["ตามชั่วโมง", "ทีมที่มีพนักงานพาร์ตไทม์", "ไม่ดูว่าใครทำหน้าที่อะไร"],
          ["ชั่วโมง × แต้ม", "ทีมที่มีหลายหน้าที่", "ทุกคนต้องยอมรับเรื่องแต้ม"],
        ],
      },
      {
        type: "p",
        text: "ผสมกันได้ เช่น ใส่ 30 ในช่อง “แบ่งเท่ากัน %” แล้วส่วนที่เหลือจะแบ่งตามชั่วโมงและแต้ม ในตัวอย่างนี้ ถ้าแบ่งเท่ากันทั้งหมด ทุกคนจะได้ 4,500 บาท รวมทั้งบาสที่ทำ 80 ชั่วโมง",
      },
      { type: "h2", text: "ทิปกับเซอร์วิสชาร์จไม่เหมือนกัน" },
      {
        type: "p",
        text: "ทิปคือเงินที่ลูกค้าให้เองตามใจ ส่วนเซอร์วิสชาร์จคือค่าบริการที่ร้านเรียกเก็บในบิล ร้านควรเขียนไว้ให้ชัดว่าเซอร์วิสชาร์จแบ่งให้พนักงานเท่าไร แบ่งเมื่อไร และใครมีสิทธิ์",
      },
      {
        type: "p",
        text: "หน้านี้อธิบายวิธีคำนวณเท่านั้น ไม่ใช่คำแนะนำทางกฎหมาย ถ้าร้านจ่ายเซอร์วิสชาร์จเป็นประจำ ให้สอบถามสำนักงานสวัสดิการและคุ้มครองแรงงานในพื้นที่ว่าเงินส่วนนี้นับเป็นค่าจ้างหรือไม่ และถามนักบัญชีเรื่องภาษี",
      },
      { type: "h2", text: "ตั้งกติกาที่ทุกคนเข้าใจ" },
      {
        type: "steps",
        items: [
          {
            title: "เขียนกติกา",
            text: "ใครได้ส่วนแบ่ง แต่ละหน้าที่กี่แต้ม และนับช่วงเวลาไหน ครึ่งหน้าก็พอ",
          },
          { title: "นับเงินสองคน", text: "แยกเงินสดกับเงินโอนหรือบัตร และเขียนวันที่" },
          {
            title: "ใช้ชั่วโมงจริง",
            text: "ไม่ใช่ชั่วโมงในตาราง คนที่กลับสี่ทุ่มแทนเที่ยงคืนทำให้ส่วนแบ่งของทุกคนเปลี่ยน",
          },
          {
            title: "พิมพ์แล้วให้เซ็น",
            text: "ใบนี้มีชั่วโมง แต้ม และยอดของแต่ละคน เก็บไว้กับเอกสารเงินเดือน",
          },
        ],
      },
      { type: "h2", text: "ชั่วโมงมาจากไหน" },
      {
        type: "p",
        text: "การแบ่งจะยุติธรรมก็ต่อเมื่อชั่วโมงถูกต้อง ไฟล์ตารางกะฟรีรวมชั่วโมงของ 25 คนได้สี่สัปดาห์ ส่วนแพ็กเกจ Operations ของ Epidom ให้พนักงานลงเวลาด้วย PIN และรายงานการเงินแสดงเซอร์วิสชาร์จที่เรียกเก็บในช่วงนั้น",
      },
      {
        type: "links",
        items: [
          { path: "/restaurant-roster-template-th", label: "ตารางกะ Excel" },
          { path: "/restaurant-profit-and-loss-template-th", label: "บัญชีร้านอาหาร Excel" },
          { path: "/restaurant-staff-scheduling-th", label: "ตารางงานพนักงานใน Epidom" },
        ],
      },
    ],
    faqs: [
      {
        q: "ควรให้แต้มแต่ละหน้าที่เท่าไร?",
        a: "ไม่มีมาตรฐานตายตัว หลายร้านเริ่มที่ 1 แต้มเท่ากัน แล้วปรับสำหรับหัวหน้ากะหรือคนฝึกงาน ตกลงกันก่อนรู้ยอดเงิน",
      },
      {
        q: "ครัวควรได้ส่วนแบ่งด้วยไหม?",
        a: "ขึ้นกับกติกาของร้าน ถ้ารวมครัวด้วย ให้เขียนไว้และบอกทุกคนก่อนเริ่มงาน",
      },
      {
        q: "แบ่งทุกวันหรือทุกเดือนดี?",
        a: "ทิปเงินสดมักแบ่งทุกวันหรือทุกสัปดาห์ ส่วนเซอร์วิสชาร์จมักแบ่งเดือนละครั้ง เครื่องมือนี้ใช้ได้กับทุกช่วงเวลา",
      },
      {
        q: "ชื่อและยอดเงินถูกบันทึกไหม?",
        a: "ไม่ ข้อมูลอยู่ในเบราว์เซอร์ของคุณเท่านั้น พิมพ์ใบก่อนปิดหน้านี้",
      },
    ],
    cta: {
      title: "ชั่วโมงที่ถูกต้อง ไม่ต้องพิมพ์ซ้ำ",
      text: "ตารางกะ ลงเวลาด้วย PIN และชั่วโมงจริงอยู่ที่เดียว เปรียบเทียบแพ็กเกจได้เลย",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
];
