import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const temperatureLogPages: LandingPage[] = [
  {
    slug: "releve-temperature-frigo",
    locale: "fr",
    group: "temperature-log",
    kind: "tool",
    tool: "template",
    template: previews["releve-temperature-frigo"],
    metaTitle: "Relevé température frigo\u00a0: Excel et PDF gratuits",
    metaDescription:
      "Relevé de température frigo et congélateur gratuit, en Excel et en PDF à imprimer\u00a0: douze mois de 2027, alertes en rouge et suivi des actions correctives.",
    eyebrow: "Modèle Excel et PDF gratuit",
    h1: "Relevé de température frigo\u00a0: modèle Excel et PDF",
    lede: "Imprimez la fiche et collez-la sur le frigo, ou remplissez le fichier Excel\u00a0: douze mois prêts pour 2027, jusqu'à huit appareils, matin et soir. Une température trop haute passe en rouge.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le modèle" },
      {
        type: "p",
        text: "Le PDF est une feuille A4 pour un mois et six appareils, à remplir au stylo. Le fichier Excel va plus loin. Vous y déclarez vos appareils et la température maximale de chacun, et les douze mois se préparent tout seuls.",
      },
      {
        type: "list",
        items: [
          "Une feuille par mois, avec une ligne par jour et deux relevés par appareil",
          "Une case rouge dès que la température dépasse la limite de l'appareil",
          "Une feuille Actions pour noter la cause, ce que vous avez fait et les produits jetés",
          "Une synthèse de l'année\u00a0: relevés faits, relevés attendus, températures trop hautes",
        ],
      },
      { type: "h2", text: "Quelles températures respecter en France" },
      {
        type: "p",
        text: "L'arrêté du 21 décembre 2009 fixe des températures maximales pour les produits d'origine animale. Voici les principales pour un restaurant ou un commerce de détail, tirées de son annexe I.",
      },
      {
        type: "list",
        items: [
          "Viande hachée\u00a0: +2 °C",
          "Poisson frais et fruits de mer cuits réfrigérés\u00a0: +2 °C",
          "Volaille, préparations de viande et morceaux de découpe\u00a0: +4 °C",
          "Glaces, viande hachée et poisson congelés\u00a0: −18 °C",
        ],
      },
      {
        type: "p",
        text: "Un même frigo contient souvent plusieurs familles de produits. Réglez-le alors sur la limite la plus basse. Votre guide de bonnes pratiques d'hygiène ou l'étiquette d'un produit peut donner une autre valeur\u00a0: dans ce cas, c'est elle que vous écrivez dans la feuille Appareils.",
      },
      { type: "h2", text: "Comment tenir le relevé sans y passer la journée" },
      {
        type: "steps",
        items: [
          {
            title: "Listez vos appareils",
            text: "Donnez à chacun un nom que toute l'équipe comprend\u00a0: frigo viandes, frigo desserts, congélateur réserve.",
          },
          {
            title: "Relevez deux fois par jour",
            text: "Une fois avant l'ouverture, une fois avant la fermeture. Évitez le moment juste après une livraison, quand la porte est restée ouverte.",
          },
          {
            title: "Lisez un thermomètre, pas l'affichage seul",
            text: "Placez un thermomètre à l'intérieur et comparez-le à l'écran de l'appareil de temps en temps.",
          },
          {
            title: "Agissez quand c'est rouge",
            text: "Vérifiez la porte et le joint, déplacez les produits si besoin, puis mesurez de nouveau.",
          },
          {
            title: "Écrivez ce que vous avez fait",
            text: "Un relevé sans action après un dépassement pose plus de questions qu'il n'en résout.",
          },
        ],
      },
      { type: "h2", text: "Pourquoi garder ces fiches" },
      {
        type: "p",
        text: "Le règlement européen 852/2004 demande aux restaurants d'appliquer des procédures fondées sur les principes HACCP et de pouvoir le montrer. Le relevé de température est la preuve la plus simple. Il vous sert aussi à vous\u00a0: un frigo qui monte d'un degré par semaine annonce une panne avant qu'elle vide votre réserve.",
      },
      {
        type: "callout",
        text: "Exemple\u00a0: le frigo viandes affiche 6 °C un soir, pour une limite de 4 °C. La porte était mal fermée. Vous la refermez, vous mesurez de nouveau une heure plus tard, et vous notez la cause, l'action et vos initiales.",
      },
      { type: "h2", text: "Et le reste de la journée" },
      {
        type: "p",
        text: "Epidom ne remplace pas ce relevé\u00a0: ce n'est pas un logiciel HACCP. Il s'occupe de la caisse, du menu en ligne, du stock et du planning, pour que vous passiez moins de temps sur le papier et plus en cuisine.",
      },
    ],
    faqs: [
      {
        q: "Combien de fois par jour faut-il relever la température\u00a0?",
        a: "Ce modèle prévoit deux relevés, à l'ouverture et à la fermeture, une habitude courante. Votre plan de maîtrise sanitaire peut en demander davantage\u00a0: ajoutez-les alors sur la fiche.",
      },
      {
        q: "Le PDF est-il gratuit\u00a0?",
        a: "Oui, comme le fichier Excel. Aucun compte et aucune adresse e-mail ne sont demandés. Imprimez-le en A4, au format paysage.",
      },
      {
        q: "Que faire d'un produit resté trop chaud\u00a0?",
        a: "Cherchez depuis combien de temps, consultez votre guide de bonnes pratiques et, au moindre doute, jetez-le. Notez les produits jetés dans la feuille Actions.",
      },
      {
        q: "Puis-je utiliser ce fichier après 2027\u00a0?",
        a: "Oui. Changez l'année dans la feuille Appareils\u00a0: les dates des douze mois suivent, années bissextiles comprises.",
      },
    ],
    cta: {
      title: "Moins de papier dans le reste du service",
      text: "Caisse, menu, stock et planning au même endroit, sur la tablette ou le téléphone que vous avez déjà.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "temperature-log-sheet",
    locale: "en",
    group: "temperature-log",
    kind: "tool",
    tool: "template",
    template: previews["temperature-log-sheet"],
    metaTitle: "Free Fridge Temperature Log Sheet (Excel, PDF)",
    metaDescription:
      "Free fridge and freezer temperature log sheet: a printable PDF and an Excel file with all 12 months of 2027, red alerts and a corrective action log.",
    eyebrow: "Free Excel and PDF template",
    h1: "Fridge temperature log sheet: free PDF and Excel",
    lede: "Print the sheet and hang it on the fridge, or fill in the Excel file: twelve months ready for 2027, up to eight fridges and freezers, morning and evening. A reading that is too warm turns red.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What you get" },
      {
        type: "p",
        text: "The PDF is one A4 page for one month and six pieces of equipment, to fill in by hand. The Excel file does more. You list your equipment and the highest temperature allowed for each one, and the twelve months set themselves up.",
      },
      {
        type: "list",
        items: [
          "One sheet per month, one line per day, two readings for each fridge or freezer",
          "A red cell as soon as a reading is above that fridge's limit",
          "An Actions sheet for the cause, what you did and any food thrown away",
          "A yearly summary: readings done, readings expected, readings too warm",
        ],
      },
      { type: "h2", text: "Which temperatures to use in Australia" },
      {
        type: "p",
        text: "Standard 3.2.2 of the Food Standards Code says potentially hazardous food must be kept at 5 °C or colder, or at 60 °C or hotter. That covers most of what sits in a café fridge: milk, meat, cooked rice, cut fruit and sauces with egg. Frozen food must stay frozen. The template uses −18 °C for freezers, a common setting that you can change.",
      },
      {
        type: "p",
        text: "Cooling cooked food has its own limits in the same standard: from 60 °C to 21 °C within two hours, then from 21 °C to 5 °C within a further four hours. If you trade in another country, type your local limits on the Equipment sheet instead.",
      },
      { type: "h2", text: "How to keep the log without losing your day" },
      {
        type: "steps",
        items: [
          {
            title: "Name your equipment",
            text: "Use names the whole team understands: main fridge, display fridge, back freezer.",
          },
          {
            title: "Read it twice a day",
            text: "Once before opening, once before closing. Avoid the moment after a delivery, when the door has been open.",
          },
          {
            title: "Trust a thermometer, not only the display",
            text: "Keep one inside the fridge and compare it with the screen from time to time.",
          },
          {
            title: "Act when it is red",
            text: "Check the door and the seal, move the food if you need to, then measure again.",
          },
          {
            title: "Write down what you did",
            text: "A high reading with nothing written next to it raises more questions than it answers.",
          },
        ],
      },
      { type: "h2", text: "An example" },
      {
        type: "callout",
        text: "The main fridge reads 7 °C one evening, with a limit of 5 °C. The door was left open during service. You close it, measure again after one hour, and write the cause, the action and your initials.",
      },
      { type: "h2", text: "Why it is worth five lines a day" },
      {
        type: "p",
        text: "An inspector who asks how you keep food cold wants to see records, not hear a promise. The log also protects your stock: a fridge that creeps up by a degree each week is telling you about a failing seal or compressor before it costs you everything inside.",
      },
      {
        type: "p",
        text: "Keep the finished months together in one folder, on paper or as a copy of the file. Your local council or food authority can tell you how long to hold on to them and whether your business needs a written food safety program.",
      },
      { type: "h2", text: "The rest of the day" },
      {
        type: "p",
        text: "Epidom does not replace this log: it is not food safety software. It runs the till, the online menu, stock and the roster, so you spend less time on paper and more in the kitchen.",
      },
    ],
    faqs: [
      {
        q: "How often should I check fridge temperatures?",
        a: "This sheet has room for two readings a day, at opening and at closing, which is a common habit. Your food safety program may ask for more, so follow it first.",
      },
      {
        q: "Is the PDF free to print?",
        a: "Yes, and so is the Excel file. There is no account to create and no email to give. Print it on A4 in landscape.",
      },
      {
        q: "What is the 2-hour/4-hour rule?",
        a: "It is Australian guidance for food that has been between 5 °C and 60 °C. Under two hours in total, use it or put it back in the fridge. Between two and four hours, use it straight away. Over four hours, throw it out.",
      },
      {
        q: "Can I use the file after 2027?",
        a: "Yes. Change the year on the Equipment sheet and the dates of all twelve months follow, leap years included.",
      },
    ],
    cta: {
      title: "Less paper in the rest of your day",
      text: "Till, menu, stock and roster in one place, on the tablet or phone you already have.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "form-suhu-kulkas",
    locale: "id",
    group: "temperature-log",
    kind: "tool",
    tool: "template",
    template: previews["form-suhu-kulkas"],
    metaTitle: "Form Suhu Kulkas dan Freezer Gratis (Excel, PDF)",
    metaDescription:
      "Form pencatatan suhu kulkas dan freezer gratis, Excel dan PDF siap cetak: 12 bulan tahun 2027, tanda merah saat terlalu panas, dan catatan tindakan.",
    eyebrow: "Template Excel dan PDF gratis",
    h1: "Form suhu kulkas dan freezer: Excel dan PDF gratis",
    lede: "Cetak lembarnya dan tempel di kulkas, atau isi file Excel: dua belas bulan siap untuk 2027, sampai delapan alat, pagi dan sore. Suhu yang terlalu tinggi langsung berwarna merah.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi template" },
      {
        type: "p",
        text: "PDF berisi satu halaman A4 untuk satu bulan dan enam alat, diisi dengan pulpen. File Excel lebih lengkap. Anda menulis daftar alat dan suhu maksimalnya, lalu dua belas bulan tersusun sendiri.",
      },
      {
        type: "list",
        items: [
          "Satu sheet per bulan, satu baris per hari, dua catatan untuk setiap alat",
          "Sel merah saat suhu melewati batas alat tersebut",
          "Sheet Tindakan untuk penyebab, apa yang dilakukan, dan bahan yang dibuang",
          "Ringkasan setahun: berapa yang sudah dicatat, berapa yang seharusnya, dan berapa yang terlalu panas",
        ],
      },
      { type: "h2", text: "Berapa suhu kulkas dan freezer yang benar" },
      {
        type: "p",
        text: "Contoh formulir pemeriksaan dari dinas kesehatan di Indonesia, misalnya Kota Bekasi, memakai batas chiller 4 °C atau lebih rendah dan freezer −18 °C atau lebih rendah, dengan pemantauan setiap hari. Angka itu yang sudah terisi di template.",
      },
      {
        type: "p",
        text: "Aturan bisa berbeda menurut daerah dan jenis usaha. Tanyakan ke dinas kesehatan atau puskesmas setempat, apalagi kalau Anda sedang mengurus Sertifikat Laik Higiene Sanitasi. Setelah tahu angkanya, ubah saja di sheet Alat.",
      },
      { type: "h2", text: "Cara mencatat suhu tanpa merepotkan" },
      {
        type: "steps",
        items: [
          {
            title: "Beri nama setiap alat",
            text: "Pakai nama yang dipahami semua staf: kulkas dapur, showcase, freezer belakang.",
          },
          {
            title: "Catat dua kali sehari",
            text: "Sekali sebelum buka, sekali sebelum tutup. Hindari saat barang baru datang karena pintu lama terbuka.",
          },
          {
            title: "Pakai termometer, jangan hanya layar",
            text: "Taruh termometer di dalam kulkas dan bandingkan dengan angka di layar sesekali.",
          },
          {
            title: "Tangani saat merah",
            text: "Periksa pintu dan karetnya, pindahkan bahan jika perlu, lalu ukur lagi.",
          },
          {
            title: "Tulis apa yang dilakukan",
            text: "Suhu tinggi tanpa catatan tindakan justru menimbulkan pertanyaan.",
          },
        ],
      },
      { type: "h2", text: "Contoh" },
      {
        type: "callout",
        text: "Suatu sore kulkas dapur menunjukkan 7 °C, padahal batasnya 4 °C. Ternyata pintunya tidak rapat. Pintu ditutup, suhu diukur lagi satu jam kemudian, lalu penyebab, tindakan, dan paraf ditulis di sheet Tindakan.",
      },
      { type: "h2", text: "Kenapa catatan ini berguna" },
      {
        type: "p",
        text: "Susu, ayam, santan, dan nasi cepat rusak di cuaca panas. Catatan harian menunjukkan kulkas yang mulai lemah sebelum benar-benar mati dan isinya ikut terbuang. Listrik padam juga lebih mudah ditangani kalau Anda tahu suhu terakhirnya.",
      },
      {
        type: "p",
        text: "Saat petugas datang, Anda bisa memperlihatkan catatan, bukan hanya menjelaskan. Simpan lembar yang sudah penuh dalam satu map, atau simpan salinan file setiap akhir bulan.",
      },
      {
        type: "p",
        text: "Tunjuk satu orang untuk setiap waktu pencatatan. Kalau semua orang bertugas, biasanya tidak ada yang mencatat. Tulis namanya di jadwal shift, dan minta orang lain menggantikan saat ia libur.",
      },
      { type: "h2", text: "Untuk urusan lain di tempat usaha" },
      {
        type: "p",
        text: "Epidom tidak menggantikan catatan suhu ini, karena bukan aplikasi keamanan pangan. Epidom mengurus kasir, menu online, stok, dan jadwal staf, supaya Anda lebih jarang berurusan dengan kertas.",
      },
    ],
    faqs: [
      {
        q: "Berapa kali suhu kulkas harus dicatat?",
        a: "Lembar ini menyediakan dua catatan per hari, saat buka dan saat tutup. Jika dinas kesehatan atau SOP Anda meminta lebih sering, ikuti aturan itu.",
      },
      {
        q: "Apakah PDF ini gratis?",
        a: "Ya, begitu juga file Excel. Tidak perlu akun dan tidak perlu email. Cetak di kertas A4 dengan posisi landscape.",
      },
      {
        q: "Apa yang dilakukan dengan bahan yang terlalu lama hangat?",
        a: "Cari tahu sudah berapa lama, periksa SOP Anda, dan kalau ragu, buang. Tulis bahan yang dibuang di sheet Tindakan.",
      },
      {
        q: "Bisa dipakai setelah 2027?",
        a: "Bisa. Ubah tahun di sheet Alat, dan tanggal di dua belas bulan ikut berubah, termasuk tahun kabisat.",
      },
    ],
    cta: {
      title: "Kurangi kertas di sisa hari Anda",
      text: "Kasir, menu, stok, dan jadwal staf di satu tempat, di tablet atau HP yang sudah Anda punya.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "temperature-log-sheet-th",
    locale: "th",
    group: "temperature-log",
    kind: "tool",
    tool: "template",
    template: previews["temperature-log-sheet-th"],
    metaTitle: "แบบบันทึกอุณหภูมิตู้เย็น Excel และ PDF ฟรี",
    metaDescription:
      "แบบบันทึกอุณหภูมิตู้เย็นและตู้แช่แข็งฟรี มีทั้ง PDF สำหรับพิมพ์และ Excel ครบ 12 เดือนของปี 2027 เตือนสีแดงเมื่อเกินกำหนด พร้อมหน้าบันทึกการแก้ไข",
    eyebrow: "เทมเพลต Excel และ PDF ฟรี",
    h1: "แบบบันทึกอุณหภูมิตู้เย็น: PDF และ Excel ฟรี",
    lede: "พิมพ์แล้วติดไว้ที่ตู้เย็น หรือกรอกในไฟล์ Excel ที่เตรียมไว้ครบสิบสองเดือนของปี 2027 รองรับอุปกรณ์ได้แปดเครื่อง จดเช้าและเย็น ถ้าอุณหภูมิสูงเกินไป ช่องจะเป็นสีแดงทันที",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "สิ่งที่คุณจะได้" },
      {
        type: "p",
        text: "ไฟล์ PDF เป็นกระดาษ A4 หนึ่งหน้าสำหรับหนึ่งเดือนและหกเครื่อง ใช้เขียนด้วยปากกา ส่วนไฟล์ Excel ทำได้มากกว่า คุณใส่รายชื่ออุปกรณ์และอุณหภูมิสูงสุดของแต่ละเครื่อง แล้วทั้งสิบสองเดือนจะพร้อมใช้เอง",
      },
      {
        type: "list",
        items: [
          "หนึ่งหน้าต่อหนึ่งเดือน หนึ่งแถวต่อหนึ่งวัน จดสองครั้งต่อเครื่อง",
          "ช่องสีแดงเมื่ออุณหภูมิเกินกำหนดของเครื่องนั้น",
          "หน้าการแก้ไข สำหรับจดสาเหตุ สิ่งที่ทำ และของที่ทิ้ง",
          "สรุปทั้งปี ว่าจดไปแล้วกี่ครั้ง ควรจดกี่ครั้ง และเกินกำหนดกี่ครั้ง",
        ],
      },
      { type: "h2", text: "ควรตั้งอุณหภูมิเท่าไร" },
      {
        type: "p",
        text: "ค่าตัวอย่างในไฟล์คือ 5 °C สำหรับตู้เย็น และ −18 °C สำหรับตู้แช่แข็ง ซึ่งเป็นค่าที่ครัวจำนวนมากใช้ ตัวเลขนี้ไม่ใช่ข้อกำหนดทางกฎหมายสำหรับร้านของคุณ ก่อนใช้งานจริงควรสอบถามหน่วยงานสาธารณสุขในพื้นที่ แล้วใส่ค่าที่ถูกต้องในหน้าอุปกรณ์",
      },
      {
        type: "p",
        text: "หากตู้เดียวกันเก็บอาหารหลายชนิด ให้ตั้งตามชนิดที่ต้องเย็นที่สุด เช่น ปลาสดและเนื้อบด และอย่าวางของแน่นจนลมเย็นไหลเวียนไม่ได้",
      },
      { type: "h2", text: "วิธีจดโดยไม่เสียเวลา" },
      {
        type: "steps",
        items: [
          {
            title: "ตั้งชื่ออุปกรณ์",
            text: "ใช้ชื่อที่ทุกคนในร้านเข้าใจ เช่น ตู้เย็นครัว ตู้แช่หน้าร้าน ตู้แช่แข็งหลังร้าน",
          },
          {
            title: "จดวันละสองครั้ง",
            text: "ก่อนเปิดร้านหนึ่งครั้ง และก่อนปิดร้านหนึ่งครั้ง หลีกเลี่ยงช่วงที่เพิ่งรับของเข้าเพราะประตูเปิดอยู่นาน",
          },
          {
            title: "ใช้เทอร์โมมิเตอร์ ไม่ใช่ดูแค่หน้าจอ",
            text: "วางเทอร์โมมิเตอร์ไว้ในตู้ แล้วเทียบกับตัวเลขบนหน้าจอเป็นระยะ",
          },
          {
            title: "แก้ไขทันทีเมื่อเป็นสีแดง",
            text: "ตรวจประตูและขอบยาง ย้ายของถ้าจำเป็น แล้ววัดซ้ำ",
          },
          {
            title: "จดสิ่งที่ทำ",
            text: "อุณหภูมิที่สูงโดยไม่มีบันทึกการแก้ไขจะทำให้เกิดคำถามมากกว่าคำตอบ",
          },
        ],
      },
      { type: "h2", text: "ตัวอย่าง" },
      {
        type: "callout",
        text: "เย็นวันหนึ่งตู้เย็นครัวขึ้นไปที่ 7 °C ทั้งที่กำหนดไว้ 5 °C สาเหตุคือปิดประตูไม่สนิท พนักงานปิดประตู วัดซ้ำหลังหนึ่งชั่วโมง แล้วจดสาเหตุ สิ่งที่ทำ และลงชื่อในหน้าการแก้ไข",
      },
      { type: "h2", text: "ทำไมจึงคุ้มค่า" },
      {
        type: "p",
        text: "อากาศร้อนทำให้นม เนื้อสัตว์ กะทิ และข้าวสุกเสียเร็ว บันทึกรายวันช่วยให้เห็นว่าตู้เย็นเริ่มอ่อนแรงก่อนที่จะหยุดทำงานจริงและของข้างในเสียทั้งหมด เมื่อเจ้าหน้าที่มาตรวจ คุณมีหลักฐานให้ดู ไม่ใช่แค่คำอธิบาย",
      },
      {
        type: "p",
        text: "เก็บแผ่นที่จดเต็มแล้วไว้ในแฟ้มเดียวกัน หรือบันทึกสำเนาไฟล์ทุกสิ้นเดือน และกำหนดผู้รับผิดชอบให้ชัดในแต่ละกะ เพราะงานที่เป็นของทุกคนมักไม่มีใครทำ",
      },
      { type: "h2", text: "ส่วนงานอื่นในร้าน" },
      {
        type: "p",
        text: "Epidom ไม่ได้มาแทนแบบบันทึกนี้ เพราะไม่ใช่โปรแกรมด้านความปลอดภัยอาหาร Epidom ดูแลเรื่อง POS เมนูออนไลน์ สต็อก และตารางงานพนักงาน เพื่อให้คุณใช้กระดาษน้อยลง",
      },
    ],
    faqs: [
      {
        q: "ควรวัดอุณหภูมิตู้เย็นวันละกี่ครั้ง",
        a: "แบบฟอร์มนี้มีช่องสำหรับวันละสองครั้ง ตอนเปิดและตอนปิดร้าน หากมาตรฐานของร้านหรือหน่วยงานในพื้นที่กำหนดให้บ่อยกว่านั้น ให้ทำตามข้อกำหนดนั้น",
      },
      {
        q: "ไฟล์ PDF ใช้ฟรีหรือไม่",
        a: "ฟรี เช่นเดียวกับไฟล์ Excel ไม่ต้องสร้างบัญชีและไม่ต้องให้อีเมล พิมพ์บนกระดาษ A4 แนวนอน",
      },
      {
        q: "ถ้าอาหารอุ่นอยู่นานเกินไปต้องทำอย่างไร",
        a: "หาว่าอุ่นมานานเท่าไร ดูแนวทางของร้าน และถ้าไม่แน่ใจให้ทิ้ง แล้วจดรายการที่ทิ้งไว้ในหน้าการแก้ไข",
      },
      {
        q: "ใช้ต่อหลังปี 2027 ได้ไหม",
        a: "ได้ เปลี่ยนปีในหน้าอุปกรณ์ วันที่ของทั้งสิบสองเดือนจะเปลี่ยนตาม รวมถึงปีที่มี 29 กุมภาพันธ์",
      },
    ],
    cta: {
      title: "ใช้กระดาษน้อยลงในงานส่วนอื่น",
      text: "POS เมนู สต็อก และตารางงานอยู่ในที่เดียว ใช้บนแท็บเล็ตหรือมือถือที่คุณมีอยู่แล้ว",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
