import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const cleaningSchedulePages: LandingPage[] = [
  {
    slug: "plan-de-nettoyage-cuisine",
    locale: "fr",
    group: "cleaning-schedule",
    kind: "tool",
    tool: "template",
    template: previews["plan-de-nettoyage-cuisine"],
    metaTitle: "Plan de nettoyage cuisine\u00a0: PDF et Excel gratuits",
    metaDescription:
      "Plan de nettoyage et de désinfection de cuisine gratuit\u00a0: PDF à imprimer et Excel, 18 tâches déjà remplies, fréquence, méthode et suivi par semaine.",
    eyebrow: "Modèle Excel et PDF gratuit",
    h1: "Plan de nettoyage cuisine\u00a0: PDF et Excel gratuits",
    lede: "Dix-huit tâches déjà remplies, de la planche à découper au siphon de sol, avec la fréquence et la méthode. Imprimez la fiche de la semaine ou suivez-la dans Excel, puis adaptez-la à votre cuisine.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le modèle" },
      {
        type: "p",
        text: "Le PDF tient sur une page A4\u00a0: les tâches à gauche, les sept jours à droite, et trois lignes vides pour ajouter les vôtres. Le fichier Excel sépare le plan, que vous écrivez une fois, et le suivi, que l'équipe remplit chaque semaine.",
      },
      {
        type: "list",
        items: [
          "Une feuille Plan\u00a0: zone, fréquence, produit et dosage, méthode, responsable",
          "Cinq feuilles Semaine qui reprennent le plan et comptent ce qui est fait",
          "Une feuille Mensuel pour le congélateur, les murs et les plafonds",
          "Un état À faire ou Fait calculé à partir des initiales",
        ],
      },
      { type: "h2", text: "Nettoyer et désinfecter, deux gestes différents" },
      {
        type: "p",
        text: "Nettoyer enlève la saleté et la graisse. Désinfecter réduit les microbes, et ne fonctionne que sur une surface déjà propre. L'ordre habituel est donc\u00a0: laver, rincer, désinfecter, laisser agir, rincer si l'étiquette le demande, laisser sécher à l'air.",
      },
      {
        type: "p",
        text: "Le dosage et le temps de contact changent d'un produit à l'autre. Recopiez-les depuis l'étiquette dans la colonne Produit\u00a0: c'est l'information que l'on cherche le plus souvent, et la première que l'on oublie.",
      },
      { type: "h2", text: "Mettre en place votre plan de nettoyage" },
      {
        type: "steps",
        items: [
          {
            title: "Faites le tour de la cuisine",
            text: "Partez de l'entrée des marchandises et suivez le trajet des produits jusqu'au passe. Notez chaque surface et chaque appareil.",
          },
          {
            title: "Choisissez la fréquence",
            text: "Ce qui touche les aliments se nettoie après chaque service. Les sols et les poubelles, chaque jour. Les filtres de hotte, au moins chaque semaine.",
          },
          {
            title: "Donnez un nom à chaque tâche",
            text: "Une tâche confiée à tout le monde n'est faite par personne. Écrivez un prénom ou un poste.",
          },
          {
            title: "Affichez la fiche là où l'on travaille",
            text: "Près de la plonge ou du vestiaire, avec un stylo attaché.",
          },
          {
            title: "Relisez-la chaque semaine",
            text: "Une case vide trois lundis de suite dit que la tâche est mal placée, pas que l'équipe est paresseuse.",
          },
        ],
      },
      { type: "h2", text: "Un exemple de journée" },
      {
        type: "callout",
        text: "Après le service du midi\u00a0: plans de travail, planches, couteaux et trancheuse. Le soir\u00a0: piano, sols, éviers, poignées, poubelles, lave-mains, toilettes et machine à café. Le lundi matin\u00a0: frigos, four, hotte et réserve. Le premier mardi du mois\u00a0: congélateur, murs et portes.",
      },
      { type: "h2", text: "Ce qu'un contrôle regarde" },
      {
        type: "p",
        text: "En France, le plan de nettoyage et de désinfection fait partie des bonnes pratiques d'hygiène que l'on trouve dans un plan de maîtrise sanitaire. Un contrôleur compare ce qui est écrit à ce qu'il voit. Un plan simple et tenu vaut mieux qu'un classeur parfait que personne n'ouvre. Pour les règles de votre métier, suivez le guide de bonnes pratiques d'hygiène de votre branche.",
      },
      { type: "h2", text: "Et le planning de l'équipe" },
      {
        type: "p",
        text: "Le nettoyage se perd souvent quand le planning change au dernier moment. Epidom gère les horaires et les pointages de l'équipe dans le plan Operations, à 27,99\u00a0€ par mois hors taxe. Il ne remplace pas ce plan de nettoyage, mais chacun sait qui ferme ce soir.",
      },
    ],
    faqs: [
      {
        q: "Quelle différence entre plan de nettoyage et fiche de suivi\u00a0?",
        a: "Le plan dit quoi nettoyer, quand, avec quoi et comment. La fiche de suivi prouve que c'est fait, avec une date et des initiales. Ce modèle contient les deux.",
      },
      {
        q: "Peut-on modifier le PDF\u00a0?",
        a: "Le PDF est fait pour être imprimé et rempli à la main, avec trois lignes libres. Pour changer les tâches, modifiez le fichier Excel et imprimez-le en paysage.",
      },
      {
        q: "À quelle fréquence nettoyer la hotte\u00a0?",
        a: "Le modèle prévoit les filtres chaque semaine. Une friteuse ou un gril utilisés toute la journée demandent plus souvent. Le conduit, lui, se fait nettoyer par un professionnel.",
      },
      {
        q: "Convient-il à une boulangerie ou à un food truck\u00a0?",
        a: "Oui. Retirez les lignes inutiles et ajoutez les vôtres\u00a0: pétrin, laminoir, vitrine, réservoir d'eau. La feuille Plan accepte 60 tâches.",
      },
    ],
    cta: {
      title: "Sachez qui ferme ce soir",
      text: "Horaires, pointages, caisse et stock au même endroit. Comparez les plans et choisissez celui qui vous convient.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "kitchen-cleaning-schedule",
    locale: "en",
    group: "cleaning-schedule",
    kind: "tool",
    tool: "template",
    template: previews["kitchen-cleaning-schedule"],
    metaTitle: "Free Kitchen Cleaning Schedule (PDF, Excel)",
    metaDescription:
      "Free commercial kitchen cleaning schedule template: printable PDF and Excel with 18 tasks filled in, how often, method, and a weekly sign-off sheet.",
    eyebrow: "Free Excel and PDF template",
    h1: "Kitchen cleaning schedule template: free PDF and Excel",
    lede: "Eighteen tasks already filled in, from chopping boards to floor drains, with how often and how. Print the weekly sheet or track it in Excel, then adapt it to your café or restaurant.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What you get" },
      {
        type: "p",
        text: "The PDF is one A4 page: tasks on the left, seven days on the right, and three empty lines for your own. The Excel file separates the plan, which you write once, from the sign-off, which the team fills in every week.",
      },
      {
        type: "list",
        items: [
          "A Plan sheet: area, how often, product and dilution, method, who",
          "Five Week sheets that read the plan and count what is done",
          "A Monthly sheet for the freezer, walls and ceiling",
          "A To do or Done status worked out from the initials",
        ],
      },
      { type: "h2", text: "Cleaning and sanitising are two jobs" },
      {
        type: "p",
        text: "Cleaning removes dirt and grease. Sanitising reduces bacteria, and it only works on a surface that is already clean. So the usual order is: wash, rinse, sanitise, leave it for the contact time, then let it air dry.",
      },
      {
        type: "p",
        text: "Dilution and contact time change from one product to the next. Copy them from the label into the Product column. It is the information staff look for most often, and the first thing people forget.",
      },
      { type: "h2", text: "How to set up your cleaning schedule" },
      {
        type: "steps",
        items: [
          {
            title: "Walk through the kitchen",
            text: "Start where deliveries arrive and follow the food to the pass. Write down every surface and every machine.",
          },
          {
            title: "Choose how often",
            text: "Anything that touches food is cleaned after each service. Floors and bins every day. Hood filters at least once a week.",
          },
          {
            title: "Put a name on each task",
            text: "A task given to everybody is done by nobody. Write a first name or a role.",
          },
          {
            title: "Hang it where the work happens",
            text: "Near the dish area or the staff lockers, with a pen on a string.",
          },
          {
            title: "Read it every week",
            text: "A cell left empty three Mondays in a row means the task is in the wrong place, not that the team is lazy.",
          },
        ],
      },
      { type: "h2", text: "What a normal day looks like" },
      {
        type: "callout",
        text: "After lunch: benches, chopping boards, knives and the slicer. At close: stove, floor, sinks, handles, bins, hand basin, toilets and coffee machine. Monday morning: fridges, oven, hood filters and dry store. First Tuesday of the month: freezer, walls and doors.",
      },
      { type: "h2", text: "What an inspector looks at" },
      {
        type: "p",
        text: "In Australia, food businesses must keep premises, fixtures and equipment clean, and the surfaces that touch food clean and sanitary. An officer compares what is written with what they see. A simple schedule that is followed is worth more than a perfect folder nobody opens. Your local council can tell you if it expects more.",
      },
      { type: "h2", text: "And the roster" },
      {
        type: "p",
        text: "Cleaning often slips when the roster changes at the last minute. Epidom handles shifts and clock-ins in the Operations plan, from $29.99 a month. It does not replace this cleaning schedule, but everyone knows who is closing tonight.",
      },
    ],
    faqs: [
      {
        q: "What should a kitchen cleaning schedule include?",
        a: "The area or equipment, how often it is cleaned, the product and its dilution, the method, who does it, and a place to sign. This template has a column for each one.",
      },
      {
        q: "Can I edit the PDF?",
        a: "The PDF is made to be printed and filled in by hand, with three free lines. To change the tasks, edit the Excel file and print it in landscape.",
      },
      {
        q: "How often should a commercial kitchen hood be cleaned?",
        a: "The template plans the filters weekly. A fryer or a grill that runs all day needs it more often. The duct itself is a job for a professional cleaner.",
      },
      {
        q: "Does it suit a café, bakery or food truck?",
        a: "Yes. Delete the lines you do not need and add your own: dough mixer, display cabinet, water tank. The Plan sheet takes 60 tasks.",
      },
    ],
    cta: {
      title: "Know who is closing tonight",
      text: "Shifts, clock-ins, till and stock in one place. Compare the plans and pick the one that fits.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "jadwal-kebersihan-dapur",
    locale: "id",
    group: "cleaning-schedule",
    kind: "tool",
    tool: "template",
    template: previews["jadwal-kebersihan-dapur"],
    metaTitle: "Jadwal Kebersihan Dapur Gratis (PDF, Excel)",
    metaDescription:
      "Jadwal kebersihan dapur restoran dan kafe gratis: PDF siap cetak dan Excel, 18 tugas sudah terisi, lengkap dengan frekuensi, cara, dan paraf mingguan.",
    eyebrow: "Template Excel dan PDF gratis",
    h1: "Jadwal kebersihan dapur restoran: PDF dan Excel gratis",
    lede: "Delapan belas tugas sudah terisi, dari talenan sampai saluran air lantai, lengkap dengan frekuensi dan caranya. Cetak lembar mingguan atau isi di Excel, lalu sesuaikan dengan dapur Anda.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi template" },
      {
        type: "p",
        text: "PDF berisi satu halaman A4: tugas di kiri, tujuh hari di kanan, dan tiga baris kosong untuk tugas Anda sendiri. File Excel memisahkan jadwal yang ditulis satu kali dan lembar paraf yang diisi tim setiap minggu.",
      },
      {
        type: "list",
        items: [
          "Sheet Jadwal: area, frekuensi, produk dan takaran, cara, penanggung jawab",
          "Lima sheet Minggu yang membaca jadwal dan menghitung yang sudah dikerjakan",
          "Sheet Bulanan untuk freezer, dinding, dan plafon",
          "Status Belum atau Selesai yang dihitung dari paraf",
        ],
      },
      { type: "h2", text: "Membersihkan dan sanitasi itu berbeda" },
      {
        type: "p",
        text: "Membersihkan mengangkat kotoran dan lemak. Sanitasi mengurangi kuman, dan hanya bekerja di permukaan yang sudah bersih. Jadi urutannya: cuci, bilas, beri cairan sanitasi, tunggu sesuai waktu kontak, lalu biarkan kering.",
      },
      {
        type: "p",
        text: "Takaran dan waktu kontak berbeda untuk setiap produk. Salin dari label ke kolom Produk. Ini informasi yang paling sering dicari staf dan paling sering lupa ditulis.",
      },
      { type: "h2", text: "Cara membuat jadwal kebersihan" },
      {
        type: "steps",
        items: [
          {
            title: "Keliling dapur",
            text: "Mulai dari tempat barang datang, ikuti jalur bahan sampai makanan keluar. Tulis setiap permukaan dan setiap alat.",
          },
          {
            title: "Tentukan frekuensi",
            text: "Yang bersentuhan dengan makanan dibersihkan setiap selesai dipakai. Lantai dan tempat sampah setiap hari. Filter exhaust minimal seminggu sekali.",
          },
          {
            title: "Beri nama di setiap tugas",
            text: "Tugas untuk semua orang biasanya tidak dikerjakan siapa pun. Tulis nama atau posisinya.",
          },
          {
            title: "Tempel di tempat kerja",
            text: "Dekat bak cuci atau loker staf, dengan pulpen yang diikat.",
          },
          {
            title: "Periksa setiap minggu",
            text: "Kolom yang kosong tiga Senin berturut-turut berarti jadwalnya kurang pas, belum tentu timnya malas.",
          },
        ],
      },
      { type: "h2", text: "Contoh satu hari kerja" },
      {
        type: "callout",
        text: "Setelah ramai makan siang: meja kerja, talenan, pisau, dan blender. Saat tutup: kompor, lantai, bak cuci, gagang pintu, tempat sampah, wastafel, toilet, dan mesin kopi. Senin pagi: kulkas, oven, filter exhaust, dan gudang kering. Selasa pertama setiap bulan: freezer, dinding, dan pintu.",
      },
      { type: "h2", text: "Yang dilihat saat pemeriksaan" },
      {
        type: "p",
        text: "Petugas dinas kesehatan membandingkan yang tertulis dengan yang terlihat. Jadwal sederhana yang benar-benar dijalankan lebih berguna daripada map tebal yang tidak pernah dibuka. Kalau Anda sedang mengurus Sertifikat Laik Higiene Sanitasi, tanyakan formulir yang dipakai di daerah Anda, lalu sesuaikan template ini.",
      },
      {
        type: "p",
        text: "Tamu juga melihatnya. Toilet dan area kasir yang bersih adalah hal pertama yang mereka ingat, jauh sebelum rasa makanannya.",
      },
      { type: "h2", text: "Hubungannya dengan jadwal staf" },
      {
        type: "p",
        text: "Kebersihan sering terlewat saat shift berubah mendadak. Epidom mengatur jadwal shift dan absensi di paket Operations, mulai Rp 459.000 per bulan. Epidom tidak menggantikan jadwal kebersihan ini, tetapi semua orang tahu siapa yang menutup toko malam ini.",
      },
    ],
    faqs: [
      {
        q: "Apa saja isi jadwal kebersihan dapur?",
        a: "Area atau alat, frekuensi, produk dan takarannya, cara membersihkan, penanggung jawab, dan tempat paraf. Template ini punya kolom untuk semuanya.",
      },
      {
        q: "Apakah PDF bisa diubah?",
        a: "PDF dibuat untuk dicetak dan diisi dengan tangan, dengan tiga baris kosong. Untuk mengubah tugas, edit file Excel lalu cetak dengan posisi landscape.",
      },
      {
        q: "Seberapa sering filter exhaust dibersihkan?",
        a: "Template ini menjadwalkan seminggu sekali. Dapur yang menggoreng sepanjang hari perlu lebih sering. Saluran di dalamnya sebaiknya dikerjakan jasa profesional.",
      },
      {
        q: "Cocok untuk kafe kecil atau warung?",
        a: "Cocok. Hapus baris yang tidak perlu dan tambahkan milik Anda sendiri, misalnya cup sealer atau etalase. Sheet Jadwal menampung 60 tugas.",
      },
    ],
    cta: {
      title: "Semua tahu siapa yang tutup malam ini",
      text: "Jadwal shift, absensi, kasir, dan stok di satu tempat. Bandingkan paketnya dan pilih yang cocok.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "kitchen-cleaning-schedule-th",
    locale: "th",
    group: "cleaning-schedule",
    kind: "tool",
    tool: "template",
    template: previews["kitchen-cleaning-schedule-th"],
    metaTitle: "แผนทำความสะอาดครัวร้านอาหาร PDF และ Excel ฟรี",
    metaDescription:
      "ตารางทำความสะอาดครัวร้านอาหารฟรี มี PDF พร้อมพิมพ์และ Excel ใส่ไว้แล้ว 18 งาน พร้อมความถี่ วิธีทำ ผู้รับผิดชอบ และช่องลงชื่อรายสัปดาห์",
    eyebrow: "เทมเพลต Excel และ PDF ฟรี",
    h1: "แผนทำความสะอาดครัวร้านอาหาร: PDF และ Excel ฟรี",
    lede: "มีงานใส่ไว้ให้แล้วสิบแปดรายการ ตั้งแต่เขียงจนถึงท่อระบายน้ำ พร้อมความถี่และวิธีทำ พิมพ์แผ่นรายสัปดาห์ไปใช้ หรือกรอกใน Excel แล้วปรับให้ตรงกับครัวของคุณ",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "สิ่งที่คุณจะได้" },
      {
        type: "p",
        text: "ไฟล์ PDF เป็นกระดาษ A4 หนึ่งหน้า งานอยู่ด้านซ้าย เจ็ดวันอยู่ด้านขวา และมีแถวว่างสามแถวสำหรับงานของคุณเอง ไฟล์ Excel แยกแผนที่เขียนครั้งเดียวออกจากแผ่นลงชื่อที่ทีมกรอกทุกสัปดาห์",
      },
      {
        type: "list",
        items: [
          "หน้าแผน: พื้นที่ ความถี่ น้ำยาและอัตราส่วน วิธีทำ ผู้รับผิดชอบ",
          "หน้าสัปดาห์ห้าหน้า ที่ดึงงานจากแผนและนับงานที่ทำแล้ว",
          "หน้ารายเดือน สำหรับตู้แช่แข็ง ผนัง และเพดาน",
          "สถานะครบแล้วหรือยังไม่ครบ คำนวณจากลายเซ็น",
        ],
      },
      { type: "h2", text: "ล้างกับฆ่าเชื้อเป็นคนละงานกัน" },
      {
        type: "p",
        text: "การล้างคือเอาสิ่งสกปรกและคราบมันออก การฆ่าเชื้อคือลดจำนวนเชื้อโรค และได้ผลเฉพาะบนพื้นผิวที่สะอาดแล้ว ลำดับที่ถูกต้องคือ ล้าง ล้างน้ำสะอาด ใส่น้ำยาฆ่าเชื้อ ทิ้งไว้ตามเวลาที่ฉลากกำหนด แล้วผึ่งให้แห้ง",
      },
      {
        type: "p",
        text: "อัตราส่วนและเวลาที่ต้องทิ้งไว้ต่างกันในแต่ละน้ำยา ให้คัดลอกจากฉลากมาใส่ในช่องน้ำยา เพราะเป็นข้อมูลที่พนักงานต้องใช้บ่อยที่สุดและมักลืมเขียน",
      },
      { type: "h2", text: "วิธีเริ่มใช้แผนทำความสะอาด" },
      {
        type: "steps",
        items: [
          {
            title: "เดินดูรอบครัว",
            text: "เริ่มจากจุดรับของแล้วเดินตามเส้นทางของอาหารจนถึงจุดเสิร์ฟ จดทุกพื้นผิวและทุกเครื่อง",
          },
          {
            title: "เลือกความถี่",
            text: "สิ่งที่สัมผัสอาหารต้องล้างหลังใช้ทุกครั้ง พื้นและถังขยะทุกวัน แผ่นกรองเครื่องดูดควันอย่างน้อยสัปดาห์ละครั้ง",
          },
          {
            title: "ระบุชื่อในทุกงาน",
            text: "งานที่เป็นของทุกคนมักไม่มีใครทำ ให้เขียนชื่อหรือตำแหน่ง",
          },
          {
            title: "ติดไว้ในที่ทำงานจริง",
            text: "ใกล้อ่างล้างหรือล็อกเกอร์พนักงาน พร้อมปากกาผูกไว้",
          },
          {
            title: "ตรวจทุกสัปดาห์",
            text: "ถ้าช่องเดิมว่างสามวันจันทร์ติดกัน แปลว่าจัดเวลาไม่เหมาะ ไม่ได้แปลว่าทีมขี้เกียจ",
          },
        ],
      },
      { type: "h2", text: "ตัวอย่างหนึ่งวัน" },
      {
        type: "callout",
        text: "หลังมื้อกลางวัน: โต๊ะเตรียมอาหาร เขียง มีด และเครื่องปั่น ตอนปิดร้าน: เตา พื้น อ่างล้าง มือจับประตู ถังขยะ อ่างล้างมือ ห้องน้ำ และเครื่องชงกาแฟ เช้าวันจันทร์: ตู้เย็น เตาอบ แผ่นกรองเครื่องดูดควัน และชั้นของแห้ง วันอังคารแรกของเดือน: ตู้แช่แข็ง ผนัง และประตู",
      },
      { type: "h2", text: "สิ่งที่เจ้าหน้าที่ดู" },
      {
        type: "p",
        text: "เจ้าหน้าที่จะเทียบสิ่งที่เขียนไว้กับสิ่งที่เห็นจริง แผนง่าย ๆ ที่ทำตามทุกวันมีค่ากว่าแฟ้มสวยที่ไม่มีใครเปิด ข้อกำหนดของแต่ละพื้นที่อาจต่างกัน จึงควรสอบถามสำนักงานเขตหรือเทศบาลของคุณก่อน",
      },
      { type: "h2", text: "เชื่อมกับตารางงานพนักงาน" },
      {
        type: "p",
        text: "งานทำความสะอาดมักหลุดเมื่อกะเปลี่ยนกะทันหัน Epidom จัดตารางกะและบันทึกเวลาเข้างานได้ในแพ็กเกจ Operations ราคา $29.99 ต่อเดือน ไม่ได้มาแทนแผนทำความสะอาดนี้ แต่ทุกคนจะรู้ว่าคืนนี้ใครเป็นคนปิดร้าน",
      },
    ],
    faqs: [
      {
        q: "แผนทำความสะอาดครัวควรมีอะไรบ้าง",
        a: "พื้นที่หรืออุปกรณ์ ความถี่ น้ำยาและอัตราส่วน วิธีทำ ผู้รับผิดชอบ และที่ลงชื่อ เทมเพลตนี้มีช่องให้ครบทุกอย่าง",
      },
      {
        q: "แก้ไข PDF ได้ไหม",
        a: "PDF ทำมาเพื่อพิมพ์แล้วเขียนด้วยมือ มีแถวว่างสามแถว ถ้าต้องการเปลี่ยนงาน ให้แก้ในไฟล์ Excel แล้วพิมพ์แนวนอน",
      },
      {
        q: "ควรล้างแผ่นกรองเครื่องดูดควันบ่อยแค่ไหน",
        a: "เทมเพลตตั้งไว้สัปดาห์ละครั้ง ครัวที่ทอดทั้งวันควรล้างบ่อยกว่านั้น ส่วนท่อด้านในควรให้ช่างผู้เชี่ยวชาญทำ",
      },
      {
        q: "ใช้กับคาเฟ่เล็กหรือร้านเบเกอรีได้ไหม",
        a: "ได้ ลบแถวที่ไม่ใช้แล้วเพิ่มของคุณเอง เช่น เครื่องนวดแป้ง หรือตู้โชว์ หน้าแผนใส่ได้ 60 งาน",
      },
    ],
    cta: {
      title: "รู้ว่าคืนนี้ใครปิดร้าน",
      text: "ตารางกะ บันทึกเวลา POS และสต็อกอยู่ในที่เดียว เปรียบเทียบแพ็กเกจแล้วเลือกที่เหมาะกับร้านของคุณ",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
