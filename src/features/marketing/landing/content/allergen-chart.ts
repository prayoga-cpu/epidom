import type { LandingPage } from "../types";
import previews from "./template-previews.json";

export const allergenChartPages: LandingPage[] = [
  {
    slug: "tableau-allergenes-restaurant",
    locale: "fr",
    group: "allergen-chart",
    kind: "tool",
    tool: "template",
    template: previews["tableau-allergenes-restaurant"],
    metaTitle: "Tableau des allergènes\u00a0: Excel et PDF gratuits",
    metaDescription:
      "Tableau des 14 allergènes pour restaurant, gratuit\u00a0: un fichier Excel qui se remplit depuis vos ingrédients et un PDF vierge à imprimer. Sans inscription.",
    eyebrow: "Modèle Excel et PDF gratuit",
    h1: "Tableau des allergènes pour restaurant\u00a0: Excel et PDF",
    lede: "Indiquez une seule fois les allergènes de chaque ingrédient, choisissez ce qui entre dans vos plats, et le tableau de la carte se remplit. Pour écrire à la main, prenez le PDF vierge.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Ce que contient le fichier" },
      {
        type: "p",
        text: "La feuille Ingrédients accueille 150 produits, avec les 14 allergènes en colonnes et la date à laquelle vous avez lu l'étiquette. La feuille Plats relie jusqu'à dix ingrédients à chacun de vos 40 plats. La feuille Tableau fait le reste\u00a0: un point rouge quand le plat contient l'allergène, un T orange quand des traces sont possibles.",
      },
      {
        type: "p",
        text: "Une colonne de contrôle évite l'erreur la plus courante. Si un ingrédient n'a pas de date de lecture, ou s'il manque dans la liste, le plat reste « à vérifier ». Il ne passe à « vérifié » que lorsque chaque étiquette a été lue.",
      },
      { type: "h2", text: "Les 14 allergènes à déclarer" },
      {
        type: "p",
        text: "La liste vient de l'annexe II du règlement européen 1169/2011. Elle est la même dans toute l'Union européenne\u00a0:",
      },
      {
        type: "list",
        items: [
          "Céréales contenant du gluten\u00a0: blé, seigle, orge, avoine, épeautre",
          "Crustacés, poissons et mollusques, qui comptent pour trois",
          "Œufs",
          "Lait, y compris le lactose",
          "Arachides et soja",
          "Fruits à coque\u00a0: amandes, noisettes, noix, cajou, pécan, Brésil, pistaches, macadamia",
          "Céleri, moutarde, sésame et lupin",
          "Sulfites, au-delà de 10 mg par kilo ou par litre\u00a0: on les trouve surtout dans le vin et les fruits secs",
        ],
      },
      { type: "h2", text: "Ce que demande la réglementation en restaurant" },
      {
        type: "p",
        text: "Le décret 2015-447 distingue deux cas. Pour les repas servis sur place, l'information doit être écrite, lisible et visible là où le public est admis. Vous pouvez soit écrire les allergènes directement, soit indiquer comment les consulter. Dans ce second cas, le client doit pouvoir accéder lui-même et librement au document écrit\u00a0: répondre à l'oral ne suffit pas.",
      },
      {
        type: "p",
        text: "Pour ce qui est vendu sans emballage, ou emballé sur place à la demande du client, l'information figure sur le produit ou juste à côté. C'est le cas d'une vitrine de boulangerie ou d'un comptoir de sandwichs.",
      },
      {
        type: "callout",
        text: "Exemple de phrase à placer sur la carte\u00a0: « La liste des allergènes présents dans nos plats est à votre disposition au comptoir. » Le tableau imprimé doit alors s'y trouver, en libre accès.",
      },
      { type: "h2", text: "Remplir le tableau étape par étape" },
      {
        type: "steps",
        items: [
          {
            title: "Sortez toutes vos étiquettes",
            text: "Les allergènes y sont mis en évidence, le plus souvent en gras. Demandez la fiche technique à votre fournisseur pour les produits livrés en vrac.",
          },
          {
            title: "Notez chaque ingrédient",
            text: "Choisissez « oui » ou « traces » dans la bonne colonne, puis tapez la date du jour.",
          },
          {
            title: "Composez vos plats",
            text: "Ajoutez aussi l'huile de friture, le bouillon, la sauce et la décoration\u00a0: c'est là que se cachent la moutarde, le céleri et le sésame.",
          },
          {
            title: "Relisez les plats « à vérifier »",
            text: "Complétez les dates manquantes avant d'imprimer.",
          },
          {
            title: "Imprimez et datez",
            text: "Refaites une impression à chaque nouveau plat et à chaque changement de fournisseur.",
          },
        ],
      },
      { type: "h2", text: "Les erreurs qui reviennent souvent" },
      {
        type: "p",
        text: "Une friteuse partagée entre des frites et des beignets de crevettes peut transmettre des traces de crustacés. Un fournisseur remplace une marque par une autre, et la nouvelle recette contient du lait. Un second change une vinaigrette sans prévenir la salle. Dans les trois cas, le tableau était juste la veille. Prévoyez un moment fixe, par exemple le lundi matin, pour le relire avec la cuisine.",
      },
      {
        type: "p",
        text: "Ce modèle vous aide à vous organiser. Il ne remplace ni la lecture des étiquettes, ni la formation de l'équipe, ni l'avis d'un professionnel de l'hygiène. Epidom ne calcule pas les allergènes à votre place\u00a0; notre page menu gratuite vous permet en revanche d'écrire l'information dans la description de chaque plat.",
      },
    ],
    faqs: [
      {
        q: "Le tableau est-il gratuit\u00a0?",
        a: "Oui. L'Excel et le PDF se téléchargent sans compte et sans adresse e-mail. Le fichier s'ouvre aussi dans Google Sheets et LibreOffice.",
      },
      {
        q: "Faut-il écrire les allergènes sur la carte\u00a0?",
        a: "Pas forcément. Vous pouvez indiquer par écrit où consulter la liste, à condition que le client puisse y accéder lui-même et librement.",
      },
      {
        q: "Que faire pour les traces\u00a0?",
        a: "Choisissez « traces » quand l'étiquette dit « peut contenir », ou quand un matériel est partagé dans votre cuisine. Expliquez-le simplement au client allergique et laissez-le décider.",
      },
      {
        q: "Quelle source utilisez-vous\u00a0?",
        a: "L'annexe II du règlement (UE) 1169/2011 pour la liste, et les articles R. 112-11 à R. 112-15 du code de la consommation, créés par le décret 2015-447, pour l'affichage. Vérifiez la version en vigueur sur Légifrance.",
      },
    ],
    cta: {
      title: "Votre carte en ligne, avec vos précisions",
      text: "Créez une page menu gratuite avec QR code et écrivez les allergènes dans la description de vos plats.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "allergen-matrix-template",
    locale: "en",
    group: "allergen-chart",
    kind: "tool",
    tool: "template",
    template: previews["allergen-matrix-template"],
    metaTitle: "Allergen Matrix Template: Free Excel + PDF",
    metaDescription:
      "Free allergen matrix template for cafes and restaurants. Excel chart that fills itself in from your ingredients, plus a blank PDF to print. No sign-up.",
    eyebrow: "Free Excel and PDF template",
    h1: "Allergen matrix template: free Excel chart and printable PDF",
    lede: "Record the allergens in each ingredient once, choose what goes into each dish, and the chart for your menu fills itself in. If you prefer a pen, print the blank PDF.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "What is in the template" },
      {
        type: "p",
        text: "The Ingredients sheet holds 150 products, with one column per allergen and the date you read the label. The Dishes sheet links up to ten ingredients to each of 40 dishes. The Chart sheet does the rest: a red dot when the dish contains the allergen, an amber T when it may contain it.",
      },
      {
        type: "p",
        text: "A last column guards against the most common mistake. If an ingredient has no label date, or is missing from your list, the dish stays “to check”. It only turns to “checked” once every label has been read.",
      },
      { type: "h2", text: "Which allergens are on the chart" },
      {
        type: "p",
        text: "The first thirteen columns follow the allergens that Food Standards Australia New Zealand asks food businesses to declare. Two more, celery and mustard, are there because the UK and the European Union add them to their list of fourteen.",
      },
      {
        type: "list",
        items: [
          "Wheat, and gluten from rye, barley and oats",
          "Crustacean, mollusc and fish: three separate allergens",
          "Egg and milk",
          "Peanut, soy, sesame and lupin",
          "Tree nuts: almond, Brazil nut, cashew, hazelnut, macadamia, pecan, pine nut, pistachio and walnut",
          "Sulphites, from 10 mg per kilo: common in wine and dried fruit",
          "Celery and mustard, for the UK and the EU",
        ],
      },
      {
        type: "p",
        text: "Tree nuts share one column to keep the chart readable. In Australia each nut has its own name on a label, so tell the customer which nut it is. A person allergic to cashew may eat almonds safely.",
      },
      { type: "h2", text: "What the rules expect from a café or restaurant" },
      {
        type: "p",
        text: "In Australia and New Zealand, food sold without a package does not need a label. The allergen information must still be displayed with the food or given to the customer when they ask. That only works if whoever is at the counter can find the right answer, which is the point of a printed chart. In the UK and the EU, rules differ by country and by type of sale, so check with your local authority.",
      },
      { type: "h2", text: "How to fill in the allergen chart" },
      {
        type: "steps",
        items: [
          {
            title: "Pull out every label",
            text: "Suppliers must name allergens on packaged ingredients. For anything delivered loose, ask for a specification sheet.",
          },
          {
            title: "Record each ingredient",
            text: "Choose “yes” or “may” in the right column, then type today's date.",
          },
          {
            title: "Build your dishes",
            text: "Include frying oil, stock, sauce and garnish. That is where sesame, soy and fish hide.",
          },
          {
            title: "Clear every “to check”",
            text: "Go back to the ingredients with no date before you print.",
          },
          {
            title: "Print it and date it",
            text: "Keep one copy in the kitchen and one at the counter. Print again when a dish or a supplier changes.",
          },
        ],
      },
      { type: "h2", text: "An example from the file" },
      {
        type: "callout",
        text: "Eggs with dukkah uses eggs, sourdough and dukkah. The chart shows wheat, gluten, egg, sesame and tree nuts, with peanut as “may contain” because the dukkah label says so. The dish still reads “to check”, because nobody has written a date next to the dukkah.",
      },
      { type: "h2", text: "Where allergen charts go wrong" },
      {
        type: "p",
        text: "One fryer for chips and prawns can pass on crustacean. A supplier sends a different brand of pesto, and the new one has cashews. A chef changes a dressing and forgets to tell the floor. Each time, the chart was right the day before. Pick a fixed moment each week to read it with the kitchen, and make one person responsible for changes.",
      },
      {
        type: "p",
        text: "This template helps you stay organised. It does not replace reading labels, training your team or advice from a food safety professional. Epidom does not work out allergens for you either; what our free menu page does is let you write them in the description of each dish.",
      },
    ],
    faqs: [
      {
        q: "Is the allergen matrix free?",
        a: "Yes. The Excel file and the PDF download without an account or an email address. The file also opens in Google Sheets and LibreOffice.",
      },
      {
        q: "What does “may contain” mean on the chart?",
        a: "Use it when the label carries that warning, or when you share equipment in your own kitchen. Tell the customer plainly and let them decide.",
      },
      {
        q: "Can I add my own allergens?",
        a: "Yes. Rename a column you do not need on the Ingredients sheet and type the same name on the Chart sheet. The marks follow.",
      },
      {
        q: "Where does the list come from?",
        a: "From the allergen pages of Food Standards Australia New Zealand, and from annex II of regulation 1169/2011 for celery and mustard. Rules change, so read the current version before you rely on it.",
      },
    ],
    cta: {
      title: "Your menu online, with your notes",
      text: "Make a free menu page with a QR code and write the allergens in the description of each dish.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "daftar-alergen-menu",
    locale: "id",
    group: "allergen-chart",
    kind: "tool",
    tool: "template",
    template: previews["daftar-alergen-menu"],
    metaTitle: "Daftar Alergen Menu: Excel dan PDF Gratis",
    metaDescription:
      "Template daftar alergen untuk restoran dan kafe, gratis: file Excel yang terisi otomatis dari bahan, dan PDF kosong untuk dicetak. Tanpa daftar akun.",
    eyebrow: "Template Excel dan PDF gratis",
    h1: "Daftar alergen menu restoran: template Excel dan PDF gratis",
    lede: "Catat alergen setiap bahan satu kali, pilih bahan yang dipakai di setiap menu, dan tabel alergen terisi sendiri. Kalau lebih suka menulis tangan, cetak PDF kosongnya.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Isi template" },
      {
        type: "p",
        text: "Sheet Bahan memuat 150 produk, dengan satu kolom untuk setiap alergen dan tanggal saat label dibaca. Sheet Menu menghubungkan sampai sepuluh bahan ke 40 menu. Sheet Tabel mengerjakan sisanya: titik merah berarti menu mengandung alergen, huruf T kuning berarti mungkin mengandung.",
      },
      {
        type: "p",
        text: "Kolom terakhir menjaga dari kesalahan yang paling sering terjadi. Kalau ada bahan tanpa tanggal, atau bahan yang belum ada di daftar, menu itu tetap “cek dulu”. Statusnya baru menjadi “sudah dicek” setelah semua label dibaca.",
      },
      { type: "h2", text: "Alergen yang ada di tabel" },
      {
        type: "p",
        text: "Daftarnya mengikuti Pasal 49 Peraturan BPOM Nomor 31 Tahun 2018 tentang Label Pangan Olahan:",
      },
      {
        type: "list",
        items: [
          "Serealia mengandung gluten: gandum, rye, barley, oats, spelt",
          "Telur",
          "Ikan, krustase (udang, lobster, kepiting), dan moluska (kerang)",
          "Kacang tanah dan kedelai, termasuk kecap, tahu, dan tempe",
          "Susu, termasuk laktosa",
          "Kacang pohon: almond, kenari, mede, hazelnut, pistachio, macadamia",
          "Sulfit, mulai dari 10 mg per kilogram",
        ],
      },
      {
        type: "p",
        text: "Kami menambahkan satu kolom, wijen. Wijen tidak disebut di pasal itu, tetapi wajib dicantumkan di Australia dan Uni Eropa. Tamu dari sana sering menanyakannya, terutama di Bali.",
      },
      { type: "h2", text: "Apakah restoran wajib menulis alergen?" },
      {
        type: "p",
        text: "Peraturan BPOM tersebut mengatur label pangan olahan dalam kemasan. Kalau Anda menjual sambal botol, kue kering, atau kopi kemasan, aturan itu perlu Anda baca. Untuk makanan yang disajikan di meja, tanyakan ketentuannya ke Dinas Kesehatan setempat. Apa pun aturannya, karyawan tetap harus bisa menjawab saat tamu bertanya, dan jawaban yang salah bisa berbahaya.",
      },
      { type: "h2", text: "Cara mengisi daftar alergen" },
      {
        type: "steps",
        items: [
          {
            title: "Kumpulkan semua label",
            text: "Alergen biasanya dicetak tebal di daftar bahan. Untuk bahan curah, tanyakan ke pemasok.",
          },
          {
            title: "Catat setiap bahan",
            text: "Pilih “ya” atau “mungkin” di kolom yang tepat, lalu isi tanggal hari ini.",
          },
          {
            title: "Susun setiap menu",
            text: "Masukkan juga minyak goreng, kaldu, saus, dan taburan. Terasi mengandung udang, kecap mengandung kedelai dan sering kali gandum.",
          },
          {
            title: "Selesaikan yang “cek dulu”",
            text: "Lengkapi tanggal yang kosong sebelum mencetak.",
          },
          {
            title: "Cetak dan beri tanggal",
            text: "Simpan satu di dapur dan satu di kasir. Cetak ulang saat resep atau pemasok berubah.",
          },
        ],
      },
      { type: "h2", text: "Contoh dari file" },
      {
        type: "callout",
        text: "Mie goreng udang memakai mie telur, telur, kecap manis, udang, dan sayur. Tabel menampilkan gluten, telur, krustase, dan kedelai. Tamu yang alergi udang bisa memilih versi ayam, tetapi wajan dan minyaknya harus diganti juga.",
      },
      { type: "h2", text: "Kesalahan yang sering terjadi" },
      {
        type: "p",
        text: "Minyak yang sama dipakai untuk udang dan kentang. Pemasok mengganti merek saus, dan merek baru mengandung kacang. Juru masak mengubah bumbu tanpa memberi tahu pelayan. Di ketiga kasus itu, tabelnya masih benar kemarin. Tentukan satu waktu tetap setiap minggu untuk membacanya bersama dapur, dan tunjuk satu orang yang bertanggung jawab.",
      },
      {
        type: "p",
        text: "Template ini membantu Anda rapi. Template ini tidak menggantikan membaca label, melatih karyawan, atau saran ahli keamanan pangan. Epidom juga tidak menghitung alergen untuk Anda; yang bisa Anda lakukan di halaman menu gratis kami adalah menulisnya di deskripsi setiap menu.",
      },
    ],
    faqs: [
      {
        q: "Apakah template ini gratis?",
        a: "Ya. File Excel dan PDF bisa diunduh tanpa akun dan tanpa email. File juga bisa dibuka di Google Sheets dan LibreOffice.",
      },
      {
        q: "Apa bedanya “ya” dan “mungkin”?",
        a: "Pilih “ya” kalau bahan mengandung alergen. Pilih “mungkin” kalau label menulis “mungkin mengandung”, atau kalau alat di dapur Anda dipakai bersama.",
      },
      {
        q: "Bagaimana dengan MSG?",
        a: "MSG tidak ada di daftar alergen peraturan itu. Kalau tamu sering bertanya, tulis saja di deskripsi menu.",
      },
      {
        q: "Dari mana daftar ini?",
        a: "Dari Pasal 49 Peraturan BPOM Nomor 31 Tahun 2018, yang sudah diubah beberapa ketentuannya pada 2021. Baca versi yang berlaku sebelum mencetak label produk.",
      },
    ],
    cta: {
      title: "Menu online dengan keterangan Anda",
      text: "Buat halaman menu gratis dengan QR code dan tulis alergen di deskripsi setiap menu.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
  {
    slug: "allergen-matrix-template-th",
    locale: "th",
    group: "allergen-chart",
    kind: "tool",
    tool: "template",
    template: previews["allergen-matrix-template-th"],
    metaTitle: "ตารางสารก่อภูมิแพ้ในอาหาร: Excel, PDF ฟรี",
    metaDescription:
      "เทมเพลตตารางสารก่อภูมิแพ้สำหรับร้านอาหารและคาเฟ่ ฟรี ไฟล์ Excel กรอกตารางให้เองจากวัตถุดิบ พร้อม PDF เปล่าสำหรับพิมพ์ ไม่ต้องสมัคร",
    eyebrow: "เทมเพลต Excel และ PDF ฟรี",
    h1: "ตารางสารก่อภูมิแพ้ในอาหารสำหรับร้านอาหาร: Excel และ PDF ฟรี",
    lede: "บันทึกสารก่อภูมิแพ้ของวัตถุดิบแต่ละอย่างครั้งเดียว เลือกว่าแต่ละเมนูใช้อะไรบ้าง แล้วตารางของร้านจะกรอกให้เอง ถ้าชอบเขียนมือ พิมพ์ PDF เปล่าไปใช้ได้เลย",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "ในไฟล์มีอะไรบ้าง" },
      {
        type: "p",
        text: "หน้าวัตถุดิบใส่ได้ 150 รายการ มีคอลัมน์สำหรับสารก่อภูมิแพ้แต่ละชนิดและวันที่อ่านฉลาก หน้าเมนูเชื่อมวัตถุดิบได้สูงสุดสิบอย่างกับ 40 เมนู ส่วนหน้าตารางทำงานที่เหลือให้ จุดสีแดงหมายถึงมีสารนั้น ตัว T สีส้มหมายถึงอาจมี",
      },
      {
        type: "p",
        text: "คอลัมน์สุดท้ายช่วยกันความผิดพลาดที่พบบ่อยที่สุด ถ้าวัตถุดิบใดยังไม่มีวันที่อ่านฉลาก หรือยังไม่อยู่ในรายการ เมนูนั้นจะขึ้นว่า “ต้องตรวจ” และจะเปลี่ยนเป็น “ตรวจแล้ว” เมื่ออ่านฉลากครบทุกอย่าง",
      },
      { type: "h2", text: "สารก่อภูมิแพ้ในตาราง" },
      {
        type: "p",
        text: "รายการนี้มาจากประกาศกระทรวงสาธารณสุข ฉบับที่ 367 พ.ศ. 2557 เรื่องการแสดงฉลากของอาหารในภาชนะบรรจุ",
      },
      {
        type: "list",
        items: [
          "ธัญพืชที่มีกลูเตน เช่น ข้าวสาลี ข้าวไรย์ ข้าวบาร์เลย์ ข้าวโอ๊ต",
          "สัตว์น้ำที่มีเปลือกแข็ง เช่น ปู กุ้ง กั้ง ล็อบสเตอร์",
          "ไข่ และปลา รวมถึงน้ำปลา",
          "ถั่วลิสง และถั่วเหลือง รวมถึงซีอิ๊วและเต้าหู้",
          "นม รวมถึงแลคโตส",
          "ถั่วเปลือกแข็ง เช่น อัลมอนด์ วอลนัท พีแคน",
          "ซัลไฟต์ ตั้งแต่ 10 มิลลิกรัมต่อกิโลกรัม",
        ],
      },
      {
        type: "p",
        text: "เราเพิ่มอีกสองคอลัมน์คือหอยและงา เพราะออสเตรเลียและสหภาพยุโรปกำหนดให้แจ้ง และนักท่องเที่ยวจากประเทศเหล่านั้นมักถามถึง",
      },
      { type: "h2", text: "ร้านอาหารต้องแจ้งหรือไม่" },
      {
        type: "p",
        text: "ประกาศฉบับนี้ใช้กับอาหารในภาชนะบรรจุ ถ้าคุณขายน้ำพริกขวด คุกกี้กล่อง หรือเมล็ดกาแฟบรรจุถุง ควรอ่านรายละเอียดเรื่องฉลาก สำหรับอาหารที่เสิร์ฟในร้าน ให้สอบถามสำนักงานเขตหรือเทศบาลในพื้นที่ ไม่ว่ากฎจะเป็นอย่างไร พนักงานต้องตอบลูกค้าได้ถูกต้อง เพราะคำตอบที่ผิดอาจเป็นอันตราย",
      },
      { type: "h2", text: "วิธีกรอกตารางทีละขั้น" },
      {
        type: "steps",
        items: [
          {
            title: "รวบรวมฉลากทั้งหมด",
            text: "มองหาข้อความ “ข้อมูลสำหรับผู้แพ้อาหาร” ถ้าซื้อแบบชั่งขาย ให้ถามผู้ขาย",
          },
          {
            title: "บันทึกวัตถุดิบแต่ละอย่าง",
            text: "เลือก “มี” หรือ “อาจมี” ในช่องที่ถูกต้อง แล้วใส่วันที่วันนี้",
          },
          {
            title: "ใส่ส่วนผสมของแต่ละเมนู",
            text: "อย่าลืมน้ำมันทอด น้ำซุป ซอส และของโรยหน้า กะปิมีกุ้งหรือเคย ซีอิ๊วมีถั่วเหลืองและมักมีข้าวสาลี",
          },
          { title: "จัดการเมนูที่ขึ้นว่า “ต้องตรวจ”", text: "เติมวันที่ที่ขาดให้ครบก่อนพิมพ์" },
          {
            title: "พิมพ์และลงวันที่",
            text: "เก็บไว้ในครัวหนึ่งแผ่นและที่เคาน์เตอร์หนึ่งแผ่น พิมพ์ใหม่เมื่อสูตรหรือผู้ขายเปลี่ยน",
          },
        ],
      },
      { type: "h2", text: "ตัวอย่างจากไฟล์" },
      {
        type: "callout",
        text: "ผัดไทยกุ้งสดใช้เส้นจันท์ กุ้ง ไข่ ถั่วลิสง น้ำปลา และเต้าหู้ ตารางแสดงกุ้ง ไข่ ถั่วลิสง ปลา และถั่วเหลือง ลูกค้าที่แพ้ถั่วลิสงขอไม่ใส่ถั่วได้ แต่ต้องใช้กระทะและตะหลิวที่ล้างแล้วด้วย",
      },
      { type: "h2", text: "ข้อผิดพลาดที่พบบ่อย" },
      {
        type: "p",
        text: "ใช้น้ำมันกระทะเดียวกันทอดกุ้งและมันฝรั่ง ผู้ขายเปลี่ยนยี่ห้อซอสแล้วยี่ห้อใหม่มีถั่ว พ่อครัวเปลี่ยนสูตรโดยไม่บอกพนักงานเสิร์ฟ ทั้งสามกรณีตารางยังถูกต้องอยู่เมื่อวาน ควรกำหนดเวลาประจำสัปดาห์เพื่ออ่านทวนกับครัว และมีผู้รับผิดชอบหนึ่งคน",
      },
      {
        type: "p",
        text: "เทมเพลตนี้ช่วยจัดระเบียบเท่านั้น ไม่ได้แทนการอ่านฉลาก การฝึกพนักงาน หรือคำแนะนำจากผู้เชี่ยวชาญด้านความปลอดภัยอาหาร Epidom ไม่ได้คำนวณสารก่อภูมิแพ้ให้ แต่คุณเขียนข้อมูลนี้ในคำอธิบายของแต่ละเมนูบนหน้าเมนูฟรีของเราได้",
      },
    ],
    faqs: [
      {
        q: "เทมเพลตนี้ฟรีไหม",
        a: "ฟรี ดาวน์โหลดทั้ง Excel และ PDF ได้โดยไม่ต้องมีบัญชีและไม่ต้องให้อีเมล เปิดใน Google Sheets และ LibreOffice ได้ด้วย",
      },
      {
        q: "“มี” กับ “อาจมี” ต่างกันอย่างไร",
        a: "เลือก “มี” เมื่อเป็นส่วนผสม เลือก “อาจมี” เมื่อฉลากเตือนว่าอาจมี หรือเมื่อครัวของคุณใช้อุปกรณ์ร่วมกัน",
      },
      {
        q: "เพิ่มสารก่อภูมิแพ้อื่นได้ไหม",
        a: "ได้ เปลี่ยนชื่อคอลัมน์ที่ไม่ใช้ในหน้าวัตถุดิบ แล้วพิมพ์ชื่อเดียวกันในหน้าตาราง",
      },
      {
        q: "รายการนี้มาจากไหน",
        a: "จากข้อ 6 ของประกาศกระทรวงสาธารณสุข ฉบับที่ 367 ซึ่งแก้ไขเพิ่มเติมโดยฉบับที่ 383 โปรดตรวจสอบฉบับที่ใช้อยู่ในปัจจุบันก่อนพิมพ์ฉลากสินค้า",
      },
    ],
    cta: {
      title: "เมนูออนไลน์พร้อมข้อมูลของคุณ",
      text: "สร้างหน้าเมนูฟรีพร้อม QR แล้วเขียนสารก่อภูมิแพ้ในคำอธิบายของแต่ละเมนู",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2026-12-30",
  },
];
