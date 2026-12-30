import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const openingRulesPages: LandingPage[] = [
  {
    slug: "autorisations-ouvrir-restaurant",
    locale: "fr",
    group: "opening-rules",
    kind: "tool",
    tool: "template",
    template: previews["autorisations-ouvrir-restaurant"],
    metaTitle: "Autorisations pour ouvrir un restaurant (Excel)",
    metaDescription:
      "Permis d'exploitation, licence, hygiène, SACEM\u00a0: la liste des démarches pour ouvrir un restaurant, avec un fichier Excel gratuit qui calcule vos dates limites.",
    eyebrow: "Modèle Excel gratuit",
    h1: "Quelles autorisations pour ouvrir un restaurant\u00a0?",
    lede: "Il n'existe pas une autorisation unique, mais une série de démarches à faire dans le bon ordre. Tapez votre date d'ouverture dans le fichier\u00a0: il calcule la date limite de chacune et montre ce qui est en retard.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Les démarches obligatoires, en résumé" },
      {
        type: "p",
        text: "La liste dépend de ce que vous servez et de l'état du local. Un salon de thé sans alcool a moins de démarches qu'une brasserie avec terrasse. Voici les points à vérifier dans presque tous les projets.",
      },
      {
        type: "list",
        items: [
          "L'immatriculation de l'entreprise sur le guichet unique des formalités",
          "Le permis d'exploitation, si vous servez de l'alcool",
          "La déclaration de la licence en mairie, ou à la préfecture de police à Paris",
          "Une personne formée à l'hygiène alimentaire, sur 14 heures",
          "La déclaration des denrées d'origine animale\u00a0: viande, poisson, œufs, lait",
          "L'accord de la mairie pour les travaux, l'enseigne ou la terrasse",
          "L'autorisation de la SACEM et la rémunération de la SPRE si vous passez de la musique",
        ],
      },
      { type: "h2", text: "Permis d'exploitation et licence\u00a0: ne les confondez pas" },
      {
        type: "p",
        text: "Le permis d'exploitation est une formation de 20 heures, répartie sur trois jours au moins. Elle passe à 6 heures si vous avez dix ans d'expérience dans le métier. Le permis est valable dix ans. La licence, elle, est liée à ce que vous servez\u00a0: la petite licence restaurant et la licence restaurant permettent de servir de l'alcool avec un repas, la licence III ou IV permet d'en servir sans repas.",
      },
      {
        type: "callout",
        text: "La licence se déclare au moins 15 jours avant l'ouverture, avec le formulaire Cerfa 11542. Pour ouvrir le 7 juin, déposez-la le 23 mai au plus tard. Comme le permis d'exploitation est demandé dans le dossier, la formation doit être finie avant.",
      },
      {
        type: "p",
        text: "Si vous ne servez que des boissons sans alcool, vous n'avez pas besoin de licence.",
      },
      { type: "h2", text: "Remplir le fichier, étape par étape" },
      {
        type: "steps",
        items: [
          {
            title: "Tapez la date d'ouverture",
            text: "Elle va dans la case B3. Les dates limites changent toutes ensemble si l'ouverture est repoussée.",
          },
          {
            title: "Supprimez ce qui ne vous concerne pas",
            text: "Pas d'alcool, pas de licence. Pas de musique, pas de SACEM.",
          },
          {
            title: "Appelez la mairie avec la liste",
            text: "Les délais pour des travaux ou une terrasse varient d'une ville à l'autre. Remplacez nos marges par la réponse obtenue.",
          },
          {
            title: "Notez la date et le numéro de dossier",
            text: "La ligne passe en vert. Vous retrouvez le numéro le jour où on vous le demande.",
          },
          {
            title: "Remplissez la feuille Renouvellements",
            text: "Assurance, permis, contrôles\u00a0: la ligne passe en orange deux mois avant la fin.",
          },
        ],
      },
      { type: "h2", text: "Ce qui doit être affiché le jour de l'ouverture" },
      {
        type: "p",
        text: "Les menus et les prix sont visibles de l'extérieur pendant le service. À l'intérieur, on doit trouver les cartes avec les prix, l'origine des viandes, l'information sur les allergènes et l'affiche sur la protection des mineurs si vous vendez de l'alcool. Préparez ces affichages avant la dernière semaine\u00a0: c'est souvent ce que l'on oublie.",
      },
      {
        type: "p",
        text: "Pour la carte et les allergènes, deux autres modèles gratuits du site peuvent servir\u00a0: le menu à imprimer et le tableau des allergènes.",
      },
      { type: "h2", text: "Trois retards fréquents" },
      {
        type: "list",
        items: [
          "Signer un bail avant de vérifier que le règlement de copropriété accepte une cuisine et une extraction",
          "Réserver la formation au permis d'exploitation trop tard, alors que la licence attend",
          "Commander l'enseigne avant d'avoir l'accord de la mairie",
        ],
      },
      { type: "h2", text: "Et la caisse\u00a0?" },
      {
        type: "p",
        text: "Testez-la avant l'ouverture, avec la vraie carte et le vrai Wi-Fi. Epidom réunit la caisse, le menu en ligne et le QR code de table. La page de menu est gratuite et la caisse coûte 13,99\u00a0€ par mois hors taxe, avec 14 jours d'essai. Vous pouvez donc préparer la carte pendant que les dossiers avancent.",
      },
      {
        type: "p",
        text: "Cette page a été vérifiée fin décembre 2026 avec les fiches de Service Public et de Bpifrance Création. Les règles changent\u00a0: confirmez votre cas auprès de la mairie, de la CCI ou d'un conseil.",
      },
    ],
    faqs: [
      {
        q: "Faut-il un diplôme pour ouvrir un restaurant\u00a0?",
        a: "Non, aucun diplôme de cuisine n'est exigé pour la restauration traditionnelle. En revanche, une personne de l'établissement doit avoir suivi la formation à l'hygiène, et le permis d'exploitation est nécessaire si vous servez de l'alcool.",
      },
      {
        q: "Combien de temps faut-il prévoir\u00a0?",
        a: "Le fichier part de quatre mois avant l'ouverture pour les questions de local et de mairie. C'est une marge pour s'organiser, pas un délai légal. Des travaux soumis à autorisation peuvent demander plus.",
      },
      {
        q: "Un food truck suit-il les mêmes règles\u00a0?",
        a: "En partie. L'hygiène et la déclaration des denrées restent, mais il faut aussi une carte de commerçant ambulant et une autorisation pour chaque emplacement. Ajoutez ces lignes dans le fichier.",
      },
      {
        q: "Le fichier est-il gratuit\u00a0?",
        a: "Oui, sans compte et sans adresse e-mail. Il s'ouvre dans Excel, Google Sheets et LibreOffice.",
      },
    ],
    cta: {
      title: "Votre carte et votre caisse, prêtes avant l'ouverture",
      text: "Préparez le menu et testez la caisse pendant que les démarches avancent. La page de menu est gratuite.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "licences-to-open-a-cafe-australia",
    locale: "en",
    group: "opening-rules",
    kind: "tool",
    tool: "template",
    template: previews["licences-to-open-a-cafe-australia"],
    metaTitle: "Licences to open a cafe in Australia: free tracker",
    metaDescription:
      "What licences and permits you need to open a cafe or restaurant in Australia, with a free Excel tracker that works out every deadline from your opening date.",
    eyebrow: "Free Excel template",
    h1: "What licences do you need to open a cafe in Australia?",
    lede: "There is no single cafe licence. You deal with your local council, your state and a few national bodies, and the order matters. Type your opening date in the file and it works out when each step has to be done.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "The short list" },
      {
        type: "p",
        text: "The exact list depends on your state, your council and your menu. A coffee cart, a cafe with a kitchen and a wine bar do not have the same paperwork. These are the points to check in almost every project.",
      },
      {
        type: "list",
        items: [
          "An ABN and a registered business name",
          "Council approval to use the address as a food business, and for building work",
          "Food business notification or registration, before you start trading",
          "A food safety supervisor and trained food handlers",
          "A liquor licence from your state or territory, if you serve alcohol",
          "A music licence from OneMusic Australia, if you play music",
          "A footpath permit for outdoor tables",
          "Insurance, including workers compensation for staff",
        ],
      },
      { type: "h2", text: "Food safety: what changed with Standard 3.2.2A" },
      {
        type: "p",
        text: "Under the national Food Standards Code, a food business has to tell the authority about itself before it starts. In most places that is the local council. Since December 2023, Standard 3.2.2A also asks many businesses that handle ready-to-eat food for more. Category one is for businesses that make and serve food, which covers most cafes and restaurants. Category two is for those that sell ready-to-eat food they did not make.",
      },
      {
        type: "callout",
        text: "Category one needs three things: a food safety supervisor, trained food handlers, and records or another way to show that key steps such as cooking and cooling are safe. Category two needs the first two. A supervisor's certificate has to be renewed at least every five years, so put it on the Renewals sheet.",
      },
      { type: "h2", text: "States do not all work the same way" },
      {
        type: "p",
        text: "In Queensland, a cafe needs a food business licence from its council, and every licensed food business must have a food safety supervisor, whatever its category. The Queensland government also says category one records must be kept for at least three months. In Victoria, registration depends on the class of your premises. New South Wales gave some shops, such as delis and coffee vendors, an extra year to adapt, which ended in December 2024. Your council's food safety page is the one that counts.",
      },
      { type: "h2", text: "How to use the tracker, step by step" },
      {
        type: "steps",
        items: [
          {
            title: "Type your opening date",
            text: "It goes in cell B3. If the date moves, every deadline moves with it.",
          },
          {
            title: "Delete what does not apply",
            text: "No alcohol means no liquor licence. No outdoor tables means no footpath permit.",
          },
          {
            title: "Call the council with the list in front of you",
            text: "Ask about the address first, then the kitchen plans. Replace our planning margins with the answers you get.",
          },
          {
            title: "Write the date and reference number",
            text: "The line turns green, and the number is there on inspection day.",
          },
          {
            title: "Fill in the Renewals sheet",
            text: "Insurance, licences and the supervisor's certificate all expire. A line turns orange two months before.",
          },
        ],
      },
      { type: "h2", text: "The order that saves money" },
      {
        type: "p",
        text: "Ask about the address before you sign the lease. If the site has never been a food business, a change of use, a grease trap or an exhaust system can cost more than the coffee machine. Send the kitchen plans to the council before the fit-out, because moving a hand basin afterwards is expensive. Apply for the liquor licence early too: it often includes a period for public comment, and each state works at its own pace.",
      },
      { type: "h2", text: "Three delays to avoid" },
      {
        type: "list",
        items: [
          "Signing a lease with no clause for the case where approval is refused",
          "Booking the opening party before the council has inspected the kitchen",
          "Hiring the team and leaving food handler training for the first week of trade",
        ],
      },
      { type: "h2", text: "What Epidom can do in the meantime" },
      {
        type: "p",
        text: "While the approvals move forward, you can build the menu and test the till. In Epidom the menu page and the table QR code are free, and the till is $14.99 a month with a 14-day trial. Print a test receipt, take a test order at the table, and train the team before the first guest walks in.",
      },
      {
        type: "p",
        text: "This page was checked at the end of December 2026 against the national food safety standards and the Queensland and New South Wales food authorities. State and council rules differ and they change, so treat the list as a starting point and confirm your own case with your council.",
      },
    ],
    faqs: [
      {
        q: "How long does it take to get approved?",
        a: "It depends on the council and the site. The file starts four months ahead for the address and the liquor licence. That is a planning margin, not a legal period. A site that needs building approval can take longer.",
      },
      {
        q: "Do I need a licence to sell coffee only?",
        a: "You still have to notify or register as a food business, and the address has to allow it. The food safety supervisor rule depends on your state and on the food you handle, so ask your council about your exact menu.",
      },
      {
        q: "Can I run a cafe from home?",
        a: "Some councils allow a home food business with conditions on the kitchen, the hours and the customers who visit. Ask before you spend money on equipment.",
      },
      {
        q: "Is the tracker free?",
        a: "Yes. It downloads without an account or an email address, and opens in Excel, Google Sheets and LibreOffice.",
      },
    ],
    cta: {
      title: "Have the menu and the till ready on day one",
      text: "Build your menu and train the team while the approvals move forward. The menu page is free.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "izin-usaha-cafe",
    locale: "id",
    group: "opening-rules",
    kind: "tool",
    tool: "template",
    template: previews["izin-usaha-cafe"],
    metaTitle: "Izin Usaha Cafe dan Restoran: Checklist Excel",
    metaDescription:
      "Izin apa saja untuk buka cafe: NIB, KBLI, Sertifikat Standar, SLHS, halal, pajak. Checklist Excel gratis yang menghitung batas waktu dari tanggal buka.",
    eyebrow: "Template Excel gratis",
    h1: "Izin usaha cafe dan restoran: apa saja yang perlu diurus?",
    lede: "Buka cafe tidak cukup dengan satu izin. Ada pendaftaran usaha, kebersihan, halal, pajak, dan karyawan. Ketik tanggal buka di file ini, lalu batas waktu setiap langkah dihitung otomatis.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Daftar singkat izin cafe" },
      {
        type: "p",
        text: "Kebutuhan setiap usaha berbeda, tergantung ukuran, lokasi, dan tingkat risiko. Kedai kopi kecil tidak sama dengan restoran seratus kursi. Ini poin yang perlu diperiksa di hampir semua usaha kuliner.",
      },
      {
        type: "list",
        items: [
          "NIB dari oss.go.id, dengan kode KBLI yang tepat",
          "Sertifikat Standar sesuai tingkat risiko usaha di OSS",
          "Sertifikat Laik Higiene Sanitasi (SLHS) dari Dinas Kesehatan",
          "Sertifikat halal dari BPJPH",
          "Pendaftaran pajak makanan dan minuman di daerah",
          "BPJS Kesehatan dan BPJS Ketenagakerjaan untuk karyawan",
          "Royalti musik kalau memutar lagu di ruang usaha",
        ],
      },
      { type: "h2", text: "NIB dan KBLI: mulai dari sini" },
      {
        type: "p",
        text: "NIB adalah nomor induk usaha yang didaftarkan lewat OSS. Waktu mendaftar, Anda memilih kode KBLI. Kode 56101 dipakai untuk restoran, dan 56303 untuk rumah minum atau kafe. Kode ini menentukan tingkat risiko, dan tingkat risiko menentukan dokumen berikutnya. Kalau menjual makanan berat dan kopi, tanyakan apakah Anda perlu lebih dari satu kode.",
      },
      {
        type: "callout",
        text: "Contoh: cafe akan buka tanggal 7 Juni 2027. File ini menempatkan NIB dan halal paling lambat 8 April, lalu pemeriksaan higiene paling lambat 23 April. Kalau pembukaan mundur dua minggu, semua tanggal ikut mundur.",
      },
      { type: "h2", text: "Sertifikat halal sekarang wajib juga untuk usaha kecil" },
      {
        type: "p",
        text: "Sejak 18 Oktober 2026, kewajiban sertifikat halal untuk makanan dan minuman berlaku juga bagi usaha mikro dan kecil. Usaha yang menjual produk tidak halal harus memberi keterangan yang jelas. Siapkan daftar bahan, merek, dan pemasok sejak awal, karena data itu yang akan ditanyakan. Informasi resminya ada di situs BPJPH.",
      },
      { type: "h2", text: "Cara memakai file ini" },
      {
        type: "steps",
        items: [
          {
            title: "Ketik tanggal buka",
            text: "Isi di sel B3. Semua batas waktu mengikuti tanggal ini.",
          },
          {
            title: "Hapus yang tidak berlaku",
            text: "Kalau tidak memutar lagu, hapus baris royalti musik.",
          },
          {
            title: "Tanyakan ke dinas setempat",
            text: "Lama proses di setiap kota berbeda. Ganti cadangan waktu kami dengan jawaban dari petugas.",
          },
          {
            title: "Catat tanggal dan nomor dokumen",
            text: "Barisnya berubah hijau, dan nomornya mudah dicari saat ada pemeriksaan.",
          },
          {
            title: "Isi sheet Perpanjangan",
            text: "Dokumen yang punya masa berlaku berubah oranye dua bulan sebelum habis.",
          },
        ],
      },
      { type: "h2", text: "Jangan lupa daftar harga" },
      {
        type: "p",
        text: "Harga harus ditulis dalam rupiah, jelas, dan mudah dibaca. Tulis juga apakah harga sudah termasuk pajak dan biaya layanan atau belum. Tamu yang kaget waktu melihat tagihan jarang kembali. Template menu cafe gratis di situs ini sudah menyediakan kalimatnya di bagian bawah.",
      },
      { type: "h2", text: "Tiga hal yang sering bikin terlambat" },
      {
        type: "list",
        items: [
          "Menandatangani sewa sebelum tahu apakah lokasi boleh dipakai untuk usaha makanan",
          "Memilih KBLI yang salah, lalu harus mengubah data di OSS",
          "Baru mengurus halal setelah menu dan pemasok sudah berganti beberapa kali",
        ],
      },
      { type: "h2", text: "Sambil menunggu izin" },
      {
        type: "p",
        text: "Anda bisa menyiapkan menu dan mencoba kasir. Di Epidom, halaman menu dan QR meja gratis, sedangkan kasir Rp 229.000 per bulan dengan masa coba 14 hari. Latih tim dengan pesanan percobaan sebelum tamu pertama datang.",
      },
      {
        type: "p",
        text: "Halaman ini diperiksa akhir Desember 2026. Aturan bisa berubah dan setiap daerah punya cara sendiri, jadi pastikan lagi di OSS dan dinas setempat.",
      },
    ],
    faqs: [
      {
        q: "Apakah cafe kecil juga perlu NIB?",
        a: "Ya, NIB berlaku untuk semua ukuran usaha, termasuk mikro. Untuk usaha berisiko rendah prosesnya lebih sederhana.",
      },
      {
        q: "Apakah NIB saja sudah cukup?",
        a: "Belum tentu. Usaha makanan biasanya masih perlu memenuhi standar kebersihan dan halal. Lihat tingkat risiko yang muncul di OSS setelah memilih KBLI.",
      },
      {
        q: "Berapa lama mengurus izin cafe?",
        a: "File ini mulai tiga bulan sebelum buka. Itu cadangan waktu untuk perencanaan, bukan aturan. Tanyakan lama proses di kota Anda.",
      },
      {
        q: "Apakah file ini gratis?",
        a: "Ya, tanpa daftar dan tanpa email. Bisa dibuka di Excel, Google Sheets, dan LibreOffice.",
      },
    ],
    cta: {
      title: "Menu dan kasir siap sebelum hari pertama",
      text: "Siapkan menu dan latih tim sambil menunggu izin selesai. Halaman menunya gratis.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "restaurant-licence-thailand-th",
    locale: "th",
    group: "opening-rules",
    kind: "tool",
    tool: "template",
    template: previews["restaurant-licence-thailand-th"],
    metaTitle: "ใบอนุญาตเปิดร้านอาหาร: เช็กลิสต์ Excel ฟรี",
    metaDescription:
      "เปิดร้านอาหารต้องขอใบอนุญาตอะไรบ้าง ทั้งพื้นที่เกิน 200 ตร.ม. อบรมผู้สัมผัสอาหาร สุรา ภาษีป้าย พร้อมไฟล์ Excel ฟรีคำนวณกำหนดเวลาจากวันเปิดร้าน",
    eyebrow: "เทมเพลต Excel ฟรี",
    h1: "เปิดร้านอาหารต้องขอใบอนุญาตอะไรบ้าง",
    lede: "การเปิดร้านอาหารไม่ได้จบที่ใบอนุญาตใบเดียว มีทั้งเรื่องสถานที่ สุขอนามัย ภาษี และพนักงาน พิมพ์วันเปิดร้านลงในไฟล์ แล้วไฟล์จะคำนวณให้ว่าแต่ละขั้นตอนต้องเสร็จเมื่อไร",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "รายการสั้น ๆ ที่ต้องตรวจ" },
      {
        type: "p",
        text: "รายการจริงขึ้นอยู่กับขนาดร้าน ที่ตั้ง และสิ่งที่ขาย ร้านกาแฟเล็ก ๆ กับร้านอาหารที่ขายเหล้าใช้เอกสารไม่เท่ากัน ข้อต่อไปนี้คือสิ่งที่ควรตรวจในเกือบทุกร้าน",
      },
      {
        type: "list",
        items: [
          "จดทะเบียนพาณิชย์หรือจดทะเบียนนิติบุคคล",
          "ใบอนุญาตหรือหนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหาร",
          "การอบรมผู้สัมผัสอาหารและใบรับรองแพทย์",
          "ใบอนุญาตขายสุรา ถ้าขายเครื่องดื่มแอลกอฮอล์",
          "ภาษีป้ายสำหรับป้ายหน้าร้าน",
          "สิทธิ์ใช้เพลง ถ้าเปิดเพลงในร้าน",
          "ประกันสังคมสำหรับพนักงาน",
          "ภาษีมูลค่าเพิ่ม เมื่อรายได้เกิน 1.8 ล้านบาทต่อปี",
        ],
      },
      { type: "h2", text: "พื้นที่ 200 ตารางเมตรคือตัวแบ่ง" },
      {
        type: "p",
        text: "ร้านที่มีพื้นที่เกิน 200 ตารางเมตรต้องขอใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร ร้านที่มีพื้นที่ไม่เกิน 200 ตารางเมตรใช้วิธีแจ้งและรับหนังสือรับรองการแจ้ง ทั้งสองแบบยื่นที่ท้องถิ่นซึ่งร้านตั้งอยู่ คือสำนักงานเขต เทศบาล หรือองค์การบริหารส่วนตำบล",
      },
      {
        type: "callout",
        text: "ตัวอย่าง ร้านขนาด 80 ตารางเมตรจะเปิดวันที่ 7 มิถุนายน 2570 ไฟล์นี้วางให้ยื่นแจ้งภายในวันที่ 23 เมษายน และอบรมผู้สัมผัสอาหารภายในวันที่ 8 พฤษภาคม ถ้าเลื่อนวันเปิดไปสองสัปดาห์ ทุกวันจะเลื่อนตาม",
      },
      { type: "h2", text: "วิธีใช้ไฟล์ทีละขั้น" },
      {
        type: "steps",
        items: [
          { title: "พิมพ์วันเปิดร้าน", text: "ใส่ในช่อง B3 กำหนดเวลาทุกข้อจะเปลี่ยนตาม" },
          {
            title: "ลบข้อที่ไม่เกี่ยวกับร้าน",
            text: "ถ้าไม่ขายแอลกอฮอล์ ลบแถวใบอนุญาตขายสุรา ถ้าไม่เปิดเพลง ลบแถวเรื่องเพลง",
          },
          {
            title: "โทรถามสำนักงานเขตหรือเทศบาล",
            text: "แต่ละพื้นที่ใช้เวลาไม่เท่ากัน นำคำตอบที่ได้มาแทนเวลาเผื่อที่เราใส่ไว้",
          },
          {
            title: "จดวันที่และเลขที่เอกสาร",
            text: "แถวจะเป็นสีเขียว และหาเลขที่ได้ทันทีเมื่อเจ้าหน้าที่มาตรวจ",
          },
          {
            title: "กรอกหน้าการต่ออายุ",
            text: "ใบอนุญาตและประกันภัยมีวันหมดอายุ แถวจะเป็นสีส้มก่อนหมดสองเดือน",
          },
        ],
      },
      { type: "h2", text: "เรื่องที่ควรทำก่อนเซ็นสัญญาเช่า" },
      {
        type: "p",
        text: "ถามเจ้าของอาคารและสำนักงานเขตก่อนว่าที่นี่ใช้เปิดร้านอาหารได้หรือไม่ ดูทางระบายน้ำ บ่อดักไขมัน และปล่องดูดควัน งานเหล่านี้แก้ทีหลังแพงกว่าทำตั้งแต่แรก ถ้าต้องต่อเติมอาคาร ให้ถามด้วยว่าต้องขออนุญาตก่อนหรือไม่",
      },
      { type: "h2", text: "ป้ายราคาและค่าบริการ" },
      {
        type: "p",
        text: "ร้านต้องแสดงราคาให้ลูกค้าเห็นชัดเจน ถ้ามีค่าบริการหรือค่าใช้จ่ายเพิ่ม ต้องบอกไว้ด้วย ไม่ใช่ให้ลูกค้ารู้ตอนเห็นบิล เทมเพลตเมนูฟรีในเว็บไซต์นี้มีข้อความด้านล่างให้แก้ตามร้านของคุณ",
      },
      { type: "h2", text: "สามเรื่องที่ทำให้เปิดช้า" },
      {
        type: "list",
        items: [
          "เซ็นสัญญาเช่าก่อนรู้ว่าอาคารใช้ทำร้านอาหารได้หรือไม่",
          "รับพนักงานแล้วแต่ยังไม่ได้อบรมหรือตรวจสุขภาพ",
          "ติดป้ายหน้าร้านก่อนถามเรื่องขนาดและภาษีป้าย",
        ],
      },
      { type: "h2", text: "ระหว่างรอเอกสาร" },
      {
        type: "p",
        text: "คุณเตรียมเมนูและลองใช้ระบบขายหน้าร้านได้เลย ใน Epidom หน้าเมนูและ QR ที่โต๊ะใช้ฟรี ส่วนระบบขายหน้าร้านราคา $14.99 ต่อเดือน ทดลองใช้ 14 วัน ให้พนักงานลองรับออเดอร์และพิมพ์ใบเสร็จก่อนลูกค้าคนแรกมาถึง",
      },
      {
        type: "p",
        text: "หน้านี้ตรวจข้อมูลเมื่อปลายเดือนธันวาคม 2569 กฎเปลี่ยนได้และแต่ละพื้นที่มีรายละเอียดต่างกัน โปรดยืนยันกับหน่วยงานในพื้นที่ของคุณ",
      },
    ],
    faqs: [
      {
        q: "ร้านเล็กต้องขอใบอนุญาตไหม",
        a: "ร้านที่มีพื้นที่ไม่เกิน 200 ตารางเมตรใช้วิธีแจ้งต่อท้องถิ่นและรับหนังสือรับรองการแจ้ง ถึงร้านจะเล็กก็ยังต้องดำเนินการ",
      },
      {
        q: "ต้องจดภาษีมูลค่าเพิ่มตั้งแต่วันแรกหรือไม่",
        a: "ต้องจดเมื่อรายได้เกิน 1.8 ล้านบาทต่อปี ถ้าคาดว่าจะถึง ควรปรึกษานักบัญชีตั้งแต่ก่อนเปิดร้าน",
      },
      {
        q: "ใช้เวลานานเท่าไร",
        a: "ไฟล์นี้เริ่มสามเดือนก่อนเปิดร้าน เป็นเวลาเผื่อสำหรับวางแผน ไม่ใช่กำหนดตามกฎหมาย ให้ถามท้องถิ่นว่าใช้เวลาจริงกี่วัน",
      },
      {
        q: "ไฟล์นี้ฟรีหรือไม่",
        a: "ฟรี ไม่ต้องสมัครและไม่ต้องใส่อีเมล เปิดได้ใน Excel, Google Sheets และ LibreOffice",
      },
    ],
    cta: {
      title: "เมนูและระบบขายพร้อมตั้งแต่วันแรก",
      text: "เตรียมเมนูและฝึกพนักงานระหว่างรอเอกสาร หน้าเมนูใช้ฟรี",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
