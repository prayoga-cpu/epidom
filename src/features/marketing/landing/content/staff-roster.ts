import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const staffRosterPages: LandingPage[] = [
  {
    slug: "planning-restaurant-excel",
    locale: "fr",
    group: "staff-roster",
    kind: "tool",
    tool: "template",
    template: previews["planning-restaurant-excel"],
    metaTitle: "Planning restaurant Excel gratuit (4 semaines)",
    metaDescription:
      "Planning restaurant sur Excel, gratuit\u00a0: 4 semaines, coupures, services après minuit, heures par salarié et coût du personnel comparé aux ventes prévues.",
    eyebrow: "Modèle Excel gratuit",
    h1: "Planning restaurant\u00a0: modèle Excel gratuit sur 4 semaines",
    lede: "Tapez l'heure de début et de fin de chaque service. Le fichier compte les heures, additionne les coupures, gère les fins après minuit et compare le coût de l'équipe à vos ventes prévues.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le planning" },
      {
        type: "p",
        text: "La feuille Équipe reçoit jusqu'à 25 personnes, avec leur poste, le coût d'une heure charges comprises et les heures du contrat. Quatre feuilles Semaine couvrent le mois, du lundi au dimanche. La feuille Bilan montre pour chacun les heures de chaque semaine et l'écart avec le contrat.",
      },
      {
        type: "list",
        items: [
          "Une liste déroulante pour les prénoms\u00a0: pas de faute de frappe, donc pas d'heures perdues",
          "Deux lignes pour une même personne en cas de coupure, additionnées dans Bilan",
          "Un service de 18 h 00 à 0 h 30 compté six heures et demie",
          "Le nombre de personnes présentes et les heures de chaque jour, en bas de la feuille",
          "Le coût de la semaine, et sa part dans les ventes prévues",
        ],
      },
      { type: "h2", text: "Faire le planning de la semaine" },
      {
        type: "steps",
        items: [
          {
            title: "Partez des couverts, pas des personnes",
            text: "Écrivez vos ventes attendues jour par jour. Un mardi calme n'a pas besoin de la même équipe qu'un samedi soir.",
          },
          {
            title: "Placez d'abord les postes indispensables",
            text: "Une personne en cuisine, une en salle, une pour ouvrir, une pour fermer. Ajoutez les renforts ensuite.",
          },
          {
            title: "Tapez les heures",
            text: "Écrivez 09:00 et non 9h. Indiquez la pause en minutes\u00a0: elle est retirée de chaque jour travaillé de la ligne.",
          },
          {
            title: "Regardez les deux totaux",
            text: "Le coût rapporté aux ventes, en bas de la semaine, et les heures par rapport au contrat, dans Bilan. Les dépassements passent en rouge.",
          },
          {
            title: "Affichez-le assez tôt",
            text: "Convenez d'un jour fixe avec l'équipe. Un planning connu à l'avance évite des échanges de dernière minute.",
          },
        ],
      },
      { type: "h2", text: "Un exemple chiffré" },
      {
        type: "callout",
        text: "Dans l'exemple, trois personnes font 76,5 heures dans la semaine. Au coût horaire indiqué pour chacune, cela représente 1 364\u00a0€. Avec 6 200\u00a0€ de ventes prévues hors taxe, le personnel pèse 22\u00a0% des ventes. Si la météo annule la terrasse du samedi et que les ventes tombent à 5 000\u00a0€, le même planning monte à 27\u00a0%.",
      },
      { type: "h2", text: "Ce que le fichier ne vérifie pas" },
      {
        type: "p",
        text: "Le modèle compte des heures. Il ne connaît ni votre convention collective, ni les majorations d'heures supplémentaires, ni le travail de nuit, ni les repos obligatoires entre deux services et dans la semaine. En France, la convention des hôtels, cafés et restaurants a ses propres règles. Relisez-les, ou demandez à votre comptable, avant d'afficher le planning.",
      },
      { type: "h2", text: "Quand passer à un planning en ligne" },
      {
        type: "p",
        text: "Excel convient très bien à une petite équipe stable. Les ennuis commencent quand trois versions circulent sur la messagerie, quand les échanges ne sont notés nulle part, ou quand il faut recompter les heures réellement faites. Dans Epidom, l'équipe consulte la semaine publiée, pointe sur la tablette avec un code PIN, et vous comparez les heures faites aux heures prévues. Cette partie est incluse dans le forfait Operations, à 27,99\u00a0€ par mois hors taxe.",
      },
      {
        type: "p",
        text: "Si vous restez sur Excel, gardez une seule version, dans un dossier partagé en lecture seule, et notez la date de mise à jour dans le nom du fichier.",
      },
    ],
    faqs: [
      {
        q: "Le planning est-il gratuit\u00a0?",
        a: "Oui, sans compte et sans adresse e-mail. Il s'ouvre dans Excel, Google Sheets et LibreOffice.",
      },
      {
        q: "Comment gérer les coupures\u00a0?",
        a: "Utilisez deux lignes avec le même prénom\u00a0: une pour le midi, une pour le soir. Le bilan de la personne additionne les deux.",
      },
      {
        q: "Puis-je faire plus de quatre semaines\u00a0?",
        a: "Oui. Copiez le fichier et changez la date du lundi dans Semaine 1\u00a0: les dates des trois autres semaines suivent.",
      },
      {
        q: "Le coût horaire, c'est le brut\u00a0?",
        a: "Mettez de préférence le coût pour l'entreprise, cotisations patronales comprises. Votre comptable peut vous donner ce chiffre pour chaque contrat.",
      },
    ],
    cta: {
      title: "Un planning que toute l'équipe voit",
      text: "Publiez la semaine, pointez sur la tablette et comparez les heures. Regardez le forfait Operations.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-roster-template",
    locale: "en",
    group: "staff-roster",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-roster-template"],
    metaTitle: "Free Restaurant Roster Template (Excel)",
    metaDescription:
      "Free restaurant and cafe roster template in Excel: four weeks, split shifts, finishes after midnight, hours per person and labour cost against sales.",
    eyebrow: "Free Excel template",
    h1: "Restaurant roster template: free Excel for four weeks",
    lede: "Type the start and finish of each shift. The file counts the hours, adds up split shifts, handles finishes after midnight and compares your labour cost with the sales you expect.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What the roster template does" },
      {
        type: "p",
        text: "The Team sheet takes up to 25 people, with their role, the cost of one hour including on-costs, and their agreed hours. Four Week sheets cover the month from Monday to Sunday. Summary shows each person's hours per week and the difference from what was agreed.",
      },
      {
        type: "list",
        items: [
          "Names come from a list, so a typing mistake cannot lose somebody's hours",
          "Use two lines for the same person on a split shift; Summary adds them together",
          "A 6 pm to 12:30 am shift counts as six and a half hours",
          "People on and total hours for each day, at the bottom of the sheet",
          "Cost of the week, and labour as a percentage of expected sales",
        ],
      },
      { type: "h2", text: "How to write a weekly roster" },
      {
        type: "steps",
        items: [
          {
            title: "Start from sales, not from people",
            text: "Write down what you expect to sell each day. A quiet Tuesday does not need Saturday's team.",
          },
          {
            title: "Fill the must-have positions first",
            text: "Someone on the machine, someone in the kitchen, someone to open, someone to close. Then add the extra hands for the rush.",
          },
          {
            title: "Type the times",
            text: "Use 06:30, not 6.30. Enter the break as a number of minutes: it comes off every day worked on that line.",
          },
          {
            title: "Check the two totals",
            text: "Labour against sales at the bottom of the week, and hours against the agreement on Summary. Anything over turns red.",
          },
          {
            title: "Share it early",
            text: "Agree on a fixed day with your team. A roster people know in advance means fewer last-minute swaps.",
          },
        ],
      },
      { type: "h2", text: "An example with numbers" },
      {
        type: "callout",
        text: "In the example, three people work 92.5 hours. At the hourly cost shown for each of them, the week costs $3,017.50. Against $11,500 of expected sales excluding tax, labour is 26.2%. If rain takes sales down to $9,000, the same roster becomes 33.5%.",
      },
      {
        type: "p",
        text: "That is why the sales box matters as much as the names. A roster is never expensive or cheap on its own, only compared with what comes through the door.",
      },
      { type: "h2", text: "What the file does not check" },
      {
        type: "p",
        text: "The template counts hours. It does not know your award or agreement, penalty rates for evenings, weekends and public holidays, overtime, or the minimum rest between shifts. If you pay different rates on Sunday, the cost shown will be too low. In Australia, the Fair Work Ombudsman publishes the current pay guides; check them before you publish a roster.",
      },
      { type: "h2", text: "When a spreadsheet stops being enough" },
      {
        type: "p",
        text: "Excel works well for a small, steady team. Trouble starts when three versions go around the group chat, when nobody writes down swaps, or when you have to count the hours people really worked. In Epidom, the team sees the published week, clocks in on the tablet with a PIN, and you compare hours worked with hours planned. This is part of the Operations plan, at $29.99 a month.",
      },
      {
        type: "p",
        text: "If you stay with Excel, keep one version in a shared folder, read-only for the team, and put the date of the last change in the file name.",
      },
    ],
    faqs: [
      {
        q: "Is this roster template free?",
        a: "Yes, with no account and no email address. It opens in Excel, Google Sheets and LibreOffice.",
      },
      {
        q: "How do I enter a split shift?",
        a: "Use two lines with the same name: one for lunch, one for dinner. Summary adds both to that person's week.",
      },
      {
        q: "Can I plan more than four weeks?",
        a: "Yes. Copy the file and change the Monday date on Week 1. The other three weeks follow.",
      },
      {
        q: "What should I type as cost per hour?",
        a: "The wage plus what you pay on top, such as superannuation and leave. Your accountant can give you a figure for each person.",
      },
    ],
    cta: {
      title: "A roster the whole team can see",
      text: "Publish the week, clock in on the tablet and compare the hours. See what the Operations plan includes.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "template-jadwal-shift-excel",
    locale: "id",
    group: "staff-roster",
    kind: "tool",
    tool: "template",
    template: previews["template-jadwal-shift-excel"],
    metaTitle: "Template Jadwal Shift Kerja Excel Gratis",
    metaDescription:
      "Template jadwal shift kerja Excel gratis untuk kafe dan restoran: 4 minggu, shift malam lewat tengah malam, total jam per orang, dan biaya karyawan.",
    eyebrow: "Template Excel gratis",
    h1: "Template jadwal shift kerja Excel untuk kafe dan restoran",
    lede: "Ketik jam masuk dan jam pulang setiap shift. File ini menghitung jumlah jam, termasuk shift yang selesai lewat tengah malam, lalu membandingkan biaya karyawan dengan perkiraan omzet.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi template jadwal shift" },
      {
        type: "p",
        text: "Sheet Tim memuat sampai 25 orang, dengan posisi, biaya per jam, dan jam kerja yang disepakati. Empat sheet Minggu mencakup satu bulan, dari Senin sampai Minggu. Sheet Ringkasan menampilkan jam setiap orang per minggu dan selisihnya dari kesepakatan.",
      },
      {
        type: "list",
        items: [
          "Nama dipilih dari daftar, jadi jam kerja tidak hilang karena salah ketik",
          "Untuk shift terpisah, pakai dua baris dengan nama yang sama",
          "Shift pukul 18:00 sampai 00:30 dihitung enam setengah jam",
          "Jumlah orang dan total jam setiap hari ada di bagian bawah",
          "Biaya satu minggu dan persentasenya dari omzet",
        ],
      },
      { type: "h2", text: "Contoh jadwal shift 3 orang" },
      {
        type: "p",
        text: "Contoh di dalam file memakai dua shift: pagi pukul 08:00–16:00 dan sore pukul 15:00–23:00, dengan istirahat satu jam. Tiga orang bekerja lima hari, masing-masing 35 jam. Shift saling tumpang tindih selama satu jam, supaya serah terima kas dan stok tidak terburu-buru.",
      },
      {
        type: "callout",
        text: "Total satu minggu 105 jam, dengan biaya Rp 2.170.000. Kalau perkiraan omzet Rp 14.000.000, biaya karyawan adalah 15,5% dari omzet. Kalau omzet turun menjadi Rp 10.000.000 dengan jadwal yang sama, angkanya naik menjadi 21,7%.",
      },
      { type: "h2", text: "Cara membuat jadwal shift karyawan" },
      {
        type: "steps",
        items: [
          {
            title: "Mulai dari jam ramai",
            text: "Lihat laporan kasir: jam berapa pesanan paling banyak? Tempatkan orang di jam itu dulu.",
          },
          {
            title: "Isi posisi yang wajib ada",
            text: "Satu di kasir, satu di bar, satu di dapur, satu yang membuka, satu yang menutup.",
          },
          {
            title: "Ketik jamnya",
            text: "Tulis 08:00, bukan 8. Isi istirahat dalam menit: angka itu dikurangi dari setiap hari kerja di baris tersebut.",
          },
          {
            title: "Cek dua angka",
            text: "Biaya dibanding omzet di bagian bawah minggu, dan jam dibanding kesepakatan di Ringkasan. Yang melebihi menjadi merah.",
          },
          {
            title: "Bagikan lebih awal",
            text: "Tentukan hari tetap, misalnya setiap Kamis untuk minggu berikutnya, supaya tukar shift tidak mendadak.",
          },
        ],
      },
      { type: "h2", text: "Menghitung biaya per jam dari gaji bulanan" },
      {
        type: "p",
        text: "Banyak kafe membayar gaji bulanan, bukan per jam. Bagi gaji ditambah tunjangan tetap dan iuran BPJS yang Anda bayar dengan jumlah jam kerja sebulan. Misalnya, biaya Rp 3.460.000 untuk 173 jam sama dengan Rp 20.000 per jam. Angka ini hanya untuk membandingkan jadwal, bukan untuk menghitung slip gaji.",
      },
      { type: "h2", text: "Yang tidak dihitung oleh file ini" },
      {
        type: "p",
        text: "File ini menghitung jam. Upah lembur, hari libur nasional, kerja malam, dan istirahat minimum tidak dihitung. Baca aturan ketenagakerjaan yang berlaku atau tanyakan ke Dinas Tenaga Kerja setempat sebelum membagikan jadwal.",
      },
      { type: "h2", text: "Kapan perlu jadwal online" },
      {
        type: "p",
        text: "Excel cukup untuk tim kecil yang tetap. Masalah muncul saat ada tiga versi jadwal di grup WhatsApp, tukar shift tidak tercatat, atau jam kerja asli harus dihitung ulang. Di Epidom, tim melihat jadwal yang sudah dibagikan, absen di tablet dengan PIN, dan Anda membandingkan jam kerja dengan jadwal. Fitur ini ada di paket Operations, Rp 459.000 per bulan.",
      },
    ],
    faqs: [
      {
        q: "Apakah template ini gratis?",
        a: "Ya, tanpa akun dan tanpa email. Bisa dibuka di Excel, Google Sheets, dan LibreOffice.",
      },
      {
        q: "Bisa untuk 3 shift?",
        a: "Bisa. Ketik jam masuk dan pulang apa pun, termasuk shift malam yang selesai keesokan harinya.",
      },
      {
        q: "Bagaimana menandai hari libur karyawan?",
        a: "Kosongkan jam di hari itu. Hari kosong dihitung nol jam.",
      },
      {
        q: "Bisa dipakai lebih dari empat minggu?",
        a: "Bisa. Salin file dan ganti tanggal Senin di Minggu 1. Tiga minggu lainnya mengikuti.",
      },
    ],
    cta: {
      title: "Jadwal yang bisa dilihat semua karyawan",
      text: "Bagikan jadwal, absen di tablet, dan bandingkan jam kerja. Lihat isi paket Operations.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-roster-template-th",
    locale: "th",
    group: "staff-roster",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-roster-template-th"],
    metaTitle: "ตารางกะพนักงาน Excel ฟรี สำหรับร้านอาหาร",
    metaDescription:
      "เทมเพลตตารางกะพนักงาน Excel ฟรีสำหรับร้านอาหารและคาเฟ่ 4 สัปดาห์ นับกะที่เลิกหลังเที่ยงคืน รวมชั่วโมงต่อคน และเทียบค่าแรงกับยอดขาย",
    eyebrow: "เทมเพลต Excel ฟรี",
    h1: "ตารางกะพนักงาน Excel ฟรีสำหรับร้านอาหารและคาเฟ่",
    lede: "พิมพ์เวลาเข้าและเวลาออกของแต่ละกะ ไฟล์จะนับชั่วโมงให้ รวมกะที่เลิกหลังเที่ยงคืน แล้วเทียบค่าแรงกับยอดขายที่คุณคาดไว้",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้าทีมใส่ได้ 25 คน พร้อมตำแหน่ง ค่าแรงต่อชั่วโมง และชั่วโมงที่ตกลงกัน หน้าสัปดาห์สี่หน้าครอบคลุมหนึ่งเดือน ตั้งแต่วันจันทร์ถึงวันอาทิตย์ หน้าสรุปแสดงชั่วโมงของแต่ละคนในแต่ละสัปดาห์และส่วนต่างจากที่ตกลงไว้",
      },
      {
        type: "list",
        items: [
          "เลือกชื่อจากรายการ ชั่วโมงจึงไม่หายเพราะพิมพ์ผิด",
          "ถ้าทำสองช่วงในวันเดียว ใช้สองบรรทัดชื่อเดียวกัน",
          "กะ 18:00 ถึง 00:30 นับเป็นหกชั่วโมงครึ่ง",
          "จำนวนคนและชั่วโมงรวมของแต่ละวันอยู่ด้านล่าง",
          "ค่าแรงของสัปดาห์ และสัดส่วนต่อยอดขายที่คาด",
        ],
      },
      { type: "h2", text: "วิธีจัดตารางกะทีละขั้น" },
      {
        type: "steps",
        items: [
          {
            title: "เริ่มจากช่วงเวลาที่ขายดี",
            text: "ดูรายงานยอดขายว่าลูกค้ามากที่สุดกี่โมง แล้ววางคนในช่วงนั้นก่อน",
          },
          {
            title: "ใส่ตำแหน่งที่ขาดไม่ได้",
            text: "คนชงหนึ่ง คนครัวหนึ่ง คนเปิดร้านหนึ่ง คนปิดร้านหนึ่ง แล้วค่อยเพิ่มคนช่วยช่วงเร่งด่วน",
          },
          {
            title: "พิมพ์เวลา",
            text: "พิมพ์ 07:00 ไม่ใช่ 7 ใส่เวลาพักเป็นนาที ไฟล์จะหักออกจากทุกวันที่ทำงานในบรรทัดนั้น",
          },
          {
            title: "ดูตัวเลขสองตัว",
            text: "ค่าแรงเทียบยอดขายที่ด้านล่างของสัปดาห์ และชั่วโมงเทียบกับที่ตกลงในหน้าสรุป ส่วนที่เกินจะเป็นสีแดง",
          },
          {
            title: "ประกาศล่วงหน้า",
            text: "กำหนดวันประจำ เช่น ทุกวันพฤหัสบดีสำหรับสัปดาห์ถัดไป จะได้ไม่ต้องสลับกะกะทันหัน",
          },
        ],
      },
      { type: "h2", text: "ตัวอย่างพร้อมตัวเลข" },
      {
        type: "callout",
        text: "ในตัวอย่าง สามคนทำงานรวม 96 ชั่วโมง ค่าแรงสัปดาห์นี้ 6,760 บาท ถ้าคาดว่าจะขายได้ 45,000 บาทก่อนภาษี ค่าแรงเท่ากับ 15.0% ของยอดขาย ถ้าฝนตกแล้วยอดขายเหลือ 32,000 บาท ตารางเดิมจะกลายเป็น 21.1%",
      },
      { type: "p", text: "ตารางกะจึงไม่แพงหรือถูกด้วยตัวมันเอง ต้องดูเทียบกับยอดขายเสมอ" },
      { type: "h2", text: "คิดค่าแรงต่อชั่วโมงจากเงินเดือน" },
      {
        type: "p",
        text: "ถ้าคุณจ่ายเป็นรายเดือน ให้นำเงินเดือนรวมเงินสมทบประกันสังคมที่ร้านจ่าย หารด้วยชั่วโมงทำงานต่อเดือน เช่น 14,560 บาทหารด้วย 208 ชั่วโมง เท่ากับ 70 บาทต่อชั่วโมง ตัวเลขนี้ใช้เปรียบเทียบตารางเท่านั้น ไม่ใช่สำหรับทำสลิปเงินเดือน",
      },
      { type: "h2", text: "สิ่งที่ไฟล์นี้ไม่ได้ตรวจให้" },
      {
        type: "p",
        text: "ไฟล์นี้นับชั่วโมงเท่านั้น ไม่ได้คิดค่าล่วงเวลา ค่าทำงานในวันหยุด หรือเวลาพักขั้นต่ำตามกฎหมายแรงงาน ตรวจสอบกับกรมสวัสดิการและคุ้มครองแรงงานหรือผู้ทำบัญชีของคุณก่อนประกาศตาราง",
      },
      { type: "h2", text: "เมื่อไรควรใช้ตารางออนไลน์" },
      {
        type: "p",
        text: "Excel พอสำหรับทีมเล็กที่คนไม่เปลี่ยนบ่อย ปัญหาเริ่มเมื่อมีสามเวอร์ชันในกลุ่มแชต ไม่มีใครจดการสลับกะ หรือต้องนับชั่วโมงจริงใหม่ทุกสิ้นเดือน ใน Epidom ทีมเห็นตารางที่ประกาศแล้ว ลงเวลาบนแท็บเล็ตด้วย PIN และคุณเทียบชั่วโมงจริงกับตารางได้ ฟีเจอร์นี้อยู่ในแพ็กเกจ Operations ราคา $29.99 ต่อเดือน",
      },
    ],
    faqs: [
      {
        q: "เทมเพลตนี้ฟรีไหม",
        a: "ฟรี ไม่ต้องมีบัญชีและไม่ต้องให้อีเมล เปิดใน Excel, Google Sheets และ LibreOffice ได้",
      },
      { q: "ใส่กะดึกได้ไหม", a: "ได้ พิมพ์เวลาเข้าและออกตามจริง แม้เลิกงานหลังเที่ยงคืน" },
      { q: "วันหยุดของพนักงานใส่อย่างไร", a: "เว้นช่องของวันนั้นไว้ ช่องว่างนับเป็นศูนย์ชั่วโมง" },
      {
        q: "ทำเกินสี่สัปดาห์ได้ไหม",
        a: "ได้ คัดลอกไฟล์แล้วเปลี่ยนวันที่ของวันจันทร์ในสัปดาห์ 1 อีกสามสัปดาห์จะเปลี่ยนตาม",
      },
    ],
    cta: {
      title: "ตารางกะที่ทุกคนเห็นตรงกัน",
      text: "ประกาศตาราง ลงเวลาบนแท็บเล็ต และเทียบชั่วโมงจริง ดูรายละเอียดแพ็กเกจ Operations",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
