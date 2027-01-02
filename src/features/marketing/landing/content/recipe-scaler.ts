import type { LandingPage } from "../types";

export const recipeScalerPages: LandingPage[] = [
  {
    slug: "convertisseur-quantite-recette",
    locale: "fr",
    group: "recipe-scaler",
    kind: "tool",
    tool: "recipe-scaler",
    metaTitle: "Convertisseur de quantités de recette",
    metaDescription:
      "Changez les quantités d'une recette selon le nombre de portions ou le poids de pâte voulu, avec les pourcentages du boulanger. Gratuit, sans compte.",
    eyebrow: "Outil gratuit",
    h1: "Calculer les quantités d'une recette pour plus ou moins de portions",
    lede: "Votre recette donne 4 pièces et il vous en faut 14\u00a0? Tapez-la une fois\u00a0: toutes les quantités suivent, et chaque ingrédient s'affiche aussi en pourcentage de la farine.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "La règle de trois, sans erreur" },
      {
        type: "p",
        text: "Pour changer une recette, on multiplie toutes les quantités par le même nombre\u00a0: ce que vous voulez, divisé par ce que la recette donne. Ce nombre s'appelle le coefficient. L'erreur classique est d'ajuster la farine et l'eau, puis d'oublier le sel ou la levure.",
      },
      {
        type: "callout",
        text: "Une pâte à pain donne 4 pièces avec 1 000 g de farine, 680 g d'eau, 20 g de sel et 10 g de levure fraîche. Pour 14 pièces, le coefficient est 14 ÷ 4 = 3,5. Il faut donc 3 500 g de farine, 2 380 g d'eau, 70 g de sel et 35 g de levure, soit 5,99 kg de pâte.",
      },
      { type: "h2", text: "Le pourcentage du boulanger" },
      {
        type: "p",
        text: "En boulangerie, on compare chaque poids à celui de la farine, qui vaut toujours 100\u00a0%. Dans l'exemple, l'eau est à 68\u00a0%, le sel à 2\u00a0% et la levure à 1\u00a0%. Ces chiffres ne changent pas avec la taille du pétrin\u00a0: c'est la meilleure façon de comparer deux recettes ou d'en transmettre une.",
      },
      {
        type: "p",
        text: "Cochez «\u00a0Farine\u00a0» sur chaque farine de la recette. Avec du blé et du seigle, les deux poids s'additionnent pour former les 100\u00a0%.",
      },
      { type: "h2", text: "Partir du poids de pâte" },
      {
        type: "steps",
        items: [
          {
            title: "Choisissez «\u00a0Poids total\u00a0»",
            text: "Utile quand vous connaissez la capacité du pétrin ou le poids de chaque pièce.",
          },
          {
            title: "Calculez le poids voulu",
            text: "Douze pièces de 420 g demandent 5 040 g de pâte. Ajoutez un peu pour ce qui reste dans la cuve.",
          },
          {
            title: "Tapez ce poids en grammes",
            text: "Pour 5 000 g de pâte, la recette d'exemple demande 2 924 g de farine.",
          },
          {
            title: "Copiez la recette",
            text: "Le bouton copie la liste, prête à coller dans un message à l'équipe.",
          },
        ],
      },
      { type: "h2", text: "Ce qui ne se multiplie pas" },
      {
        type: "table",
        caption: "À vérifier quand la quantité change",
        head: ["Élément", "Ce qui se passe"],
        rows: [
          [
            "Temps de cuisson",
            "Il dépend de l'épaisseur et du remplissage du four, pas du nombre de portions.",
          ],
          [
            "Évaporation",
            "Une grande casserole perd moins de liquide en proportion\u00a0: ajoutez le liquide peu à peu.",
          ],
          [
            "Sel, piment, épices",
            "Pesez, puis goûtez. Commencez un peu en dessous du calcul pour une grosse quantité.",
          ],
          [
            "Pousse de la pâte",
            "Une grosse masse garde sa chaleur et lève plus vite. Surveillez la pâte, pas l'horloge.",
          ],
          [
            "Moule",
            "De 24 à 28 cm de diamètre, à hauteur égale, il faut 1,36 fois la recette\u00a0: on compare les surfaces, pas les diamètres.",
          ],
        ],
      },
      { type: "h2", text: "De la quantité au coût" },
      {
        type: "p",
        text: "Une recette bien pesée est aussi la base du prix de vente. Avec les mêmes quantités et vos prix d'achat, vous obtenez le coût d'une portion\u00a0:",
      },
      {
        type: "links",
        items: [
          { path: "/calcul-cout-de-revient", label: "Calcul du coût de revient" },
          { path: "/fiche-technique-cuisine-excel", label: "Fiche technique cuisine (Excel)" },
          {
            path: "/menu-engineering-restaurant",
            label: "Menu engineering\u00a0: calculateur gratuit",
          },
        ],
      },
      {
        type: "p",
        text: "Avec Epidom, la recette reste enregistrée. Le forfait Operations calcule son coût avec le dernier prix payé, et une production notée retire ses ingrédients du stock.",
      },
    ],
    faqs: [
      {
        q: "Comment passer de 4 à 10 personnes\u00a0?",
        a: "Divisez 10 par 4\u00a0: le coefficient est 2,5. Multipliez chaque ingrédient par 2,5, y compris le sel et les épices, puis goûtez avant d'ajouter la fin.",
      },
      {
        q: "Et les œufs\u00a0?",
        a: "Un coefficient tombe rarement sur un œuf entier. Battez les œufs et pesez-les, ou changez un peu le nombre de portions pour arriver à un compte rond.",
      },
      {
        q: "Puis-je mélanger grammes et pièces\u00a0?",
        a: "Oui pour changer les portions\u00a0: chaque ligne garde son unité. Pour le poids total et les pourcentages, seules les lignes en poids ou en volume sont comptées, et l'outil vous le dit.",
      },
      {
        q: "Mes recettes sont-elles enregistrées\u00a0?",
        a: "Non. Tout se passe dans votre navigateur. Copiez le résultat avant de fermer la page.",
      },
    ],
    cta: {
      title: "Des recettes qui suivent vos achats",
      text: "Recettes, coût matière et stock au même endroit. Comparez les forfaits.",
      button: "Voir les tarifs →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "recipe-scaler",
    locale: "en",
    group: "recipe-scaler",
    kind: "tool",
    tool: "recipe-scaler",
    metaTitle: "Recipe Scaler with Baker's Percentages",
    metaDescription:
      "Free recipe scaler: change any recipe to more or fewer portions, or to a total dough weight, and see baker's percentages. No account, nothing saved.",
    eyebrow: "Free tool",
    h1: "Recipe scaler: more or fewer portions, with baker's percentages",
    lede: "Your recipe makes 6 and you need 21? Type it once and every quantity follows. Each ingredient also shows as a percentage of the flour, the way bakers write a formula.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "How to scale a recipe" },
      {
        type: "p",
        text: "Multiply every quantity by the same number: what you want, divided by what the recipe makes. That number is the scaling factor. The usual mistake is to adjust the flour and the water, then forget the salt or the yeast.",
      },
      {
        type: "callout",
        text: "A pizza dough makes 6 balls from 1,000 g flour, 620 g water, 25 g salt, 30 g olive oil and 5 g dry yeast. For 21 balls the factor is 21 ÷ 6 = 3.5. You need 3,500 g flour, 2,170 g water, 87.5 g salt, 105 g oil and 17.5 g yeast: 5.88 kg of dough, or 280 g a ball.",
      },
      { type: "h2", text: "What baker's percentages are" },
      {
        type: "p",
        text: "Bakers compare every weight with the flour, which is always 100%. In the example the water is 62%, the salt 2.5%, the oil 3% and the yeast 0.5%. Those numbers stay the same whatever the size of the batch, so they are the clearest way to compare two recipes or hand one over.",
      },
      {
        type: "p",
        text: "Tick “Flour” on every flour in the recipe. If you mix white and rye, their weights add up to the 100%.",
      },
      { type: "h2", text: "Scale to a dough weight instead" },
      {
        type: "steps",
        items: [
          {
            title: "Choose “Total weight”",
            text: "Useful when you know what the mixer holds or what each piece should weigh.",
          },
          {
            title: "Work out the weight you want",
            text: "Eighteen balls of 280 g need 5,040 g of dough. Add a little for what stays in the bowl.",
          },
          {
            title: "Type it in grams",
            text: "For 5,000 g of dough, the example needs 2,976 g of flour.",
          },
          {
            title: "Copy the recipe",
            text: "The button copies the list, ready to paste into a message to the kitchen.",
          },
        ],
      },
      { type: "h2", text: "What does not scale with the numbers" },
      {
        type: "table",
        caption: "Check these when the batch changes",
        head: ["Item", "What happens"],
        rows: [
          [
            "Cooking time",
            "It depends on thickness and on how full the oven is, not on the number of portions.",
          ],
          ["Evaporation", "A big pot loses less liquid in proportion, so add liquid in stages."],
          [
            "Salt, chilli, spices",
            "Weigh, then taste. For a much larger batch, start a little under the calculated amount.",
          ],
          [
            "Proofing",
            "A large mass of dough holds its heat and rises faster. Watch the dough, not the clock.",
          ],
          [
            "Pan size",
            "From a 9-inch to a 10-inch round pan of the same depth, you need 1.23 times the recipe: compare areas, not diameters.",
          ],
        ],
      },
      { type: "h2", text: "From quantity to cost" },
      {
        type: "p",
        text: "A recipe with exact weights is also where a menu price starts. With the same quantities and your purchase prices, you get the cost of one portion:",
      },
      {
        type: "links",
        items: [
          { path: "/recipe-cost-calculator", label: "Recipe cost calculator" },
          { path: "/recipe-costing-template", label: "Recipe costing template (Excel)" },
          { path: "/menu-engineering-calculator", label: "Menu engineering calculator" },
        ],
      },
      {
        type: "p",
        text: "In Epidom the recipe stays on file. The Operations plan costs it with the latest price you paid, and logging a production batch takes its ingredients out of stock.",
      },
    ],
    faqs: [
      {
        q: "How do I scale a recipe from 4 to 10 servings?",
        a: "Divide 10 by 4: the factor is 2.5. Multiply every ingredient by 2.5, salt and spices included, and taste before you add the last of them.",
      },
      {
        q: "What about eggs?",
        a: "A factor rarely lands on a whole egg. Beat the eggs and weigh them, or change the number of portions slightly to reach a round count.",
      },
      {
        q: "Can I use cups or pieces?",
        a: "Yes, when you scale by portions: each line keeps its own unit. For total weight and percentages only weights and volumes count, and the tool tells you how many lines were left out.",
      },
      {
        q: "Are my recipes saved?",
        a: "No. Everything happens in your browser. Copy the result before you close the page.",
      },
    ],
    cta: {
      title: "Recipes that follow what you buy",
      text: "Recipes, food cost and stock in one place. Compare the plans.",
      button: "See pricing →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "kalkulator-resep",
    locale: "id",
    group: "recipe-scaler",
    kind: "tool",
    tool: "recipe-scaler",
    metaTitle: "Kalkulator Resep: Ubah Jumlah Porsi",
    metaDescription:
      "Kalkulator resep gratis: ubah takaran untuk porsi lebih banyak atau sedikit, atau menurut berat adonan, lengkap dengan persen terhadap tepung.",
    eyebrow: "Alat gratis",
    h1: "Kalkulator resep: ubah takaran untuk porsi lebih banyak",
    lede: "Resep Anda jadi 40 buah dan Anda butuh 100? Ketik sekali saja, semua takaran ikut berubah. Tiap bahan juga tampil sebagai persen dari tepung.",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "Cara mengubah takaran resep" },
      {
        type: "p",
        text: "Kalikan semua bahan dengan angka yang sama: jumlah yang Anda inginkan dibagi jumlah yang dihasilkan resep. Kesalahan yang sering terjadi adalah menyesuaikan tepung dan air, lalu lupa garam atau ragi.",
      },
      {
        type: "callout",
        text: "Resep donat jadi 40 buah dari 1.000 g tepung terigu, 500 ml air, 120 g gula, 100 g mentega, dan 12 g ragi. Untuk 100 buah, pengalinya 100 ÷ 40 = 2,5. Anda perlu 2.500 g tepung, 1.250 ml air, 300 g gula, 250 g mentega, dan 30 g ragi: total 4,33 kg adonan, atau sekitar 43 g per donat.",
      },
      { type: "h2", text: "Apa itu baker's percentage" },
      {
        type: "p",
        text: "Pembuat roti membandingkan berat tiap bahan dengan tepung, yang selalu 100%. Pada contoh ini air 50%, gula 12%, mentega 10%, dan ragi 1,2%. Angka itu tetap sama berapa pun besar adonannya, jadi paling mudah untuk membandingkan dua resep atau mengajarkannya ke karyawan baru.",
      },
      {
        type: "p",
        text: "Centang “Tepung” pada setiap jenis tepung. Kalau Anda mencampur protein tinggi dan sedang, beratnya dijumlahkan menjadi 100%.",
      },
      { type: "h2", text: "Menghitung dari berat adonan" },
      {
        type: "steps",
        items: [
          {
            title: "Pilih “Berat total”",
            text: "Berguna kalau Anda tahu kapasitas mixer atau berat tiap potong.",
          },
          {
            title: "Hitung berat yang dibutuhkan",
            text: "Seratus donat 50 g butuh 5.000 g adonan. Tambahkan sedikit untuk sisa di mangkuk.",
          },
          {
            title: "Ketik dalam gram",
            text: "Untuk 5.000 g adonan, resep contoh butuh 2.887 g tepung.",
          },
          {
            title: "Salin resepnya",
            text: "Tombol salin menyiapkan daftar bahan yang bisa langsung ditempel ke grup WhatsApp dapur.",
          },
        ],
      },
      { type: "h2", text: "Yang tidak ikut dikalikan" },
      {
        type: "table",
        caption: "Periksa lagi kalau jumlahnya berubah",
        head: ["Hal", "Yang terjadi"],
        rows: [
          ["Waktu masak", "Tergantung ketebalan dan penuhnya oven atau wajan, bukan jumlah porsi."],
          [
            "Penguapan",
            "Panci besar kehilangan cairan lebih sedikit secara proporsi. Tambahkan cairan bertahap.",
          ],
          [
            "Garam, cabai, bumbu",
            "Timbang, lalu cicipi. Untuk jumlah besar, mulai sedikit di bawah hasil hitungan.",
          ],
          [
            "Mengembangnya adonan",
            "Adonan besar menyimpan panas dan naik lebih cepat. Perhatikan adonannya, bukan jamnya.",
          ],
          [
            "Ukuran loyang",
            "Dari loyang bulat 20 cm ke 24 cm dengan tinggi sama, perlu 1,44 kali resep: bandingkan luasnya, bukan diameternya.",
          ],
        ],
      },
      { type: "h2", text: "Dari takaran ke HPP" },
      {
        type: "p",
        text: "Resep yang ditimbang rapi juga menjadi dasar harga jual. Dengan takaran yang sama dan harga beli Anda, HPP per porsi bisa dihitung:",
      },
      {
        type: "links",
        items: [
          { path: "/kalkulator-hpp", label: "Kalkulator HPP" },
          { path: "/template-hpp-excel", label: "Template HPP Excel" },
          { path: "/menu-engineering-cafe", label: "Kalkulator menu engineering" },
        ],
      },
      {
        type: "p",
        text: "Di Epidom resep tersimpan. Paket Operations menghitung HPP dengan harga beli terakhir, dan mencatat satu produksi langsung mengurangi stok bahannya.",
      },
      { type: "h2", text: "Simpan resep dalam gram" },
      {
        type: "p",
        text: "Sendok, gelas, dan “secukupnya” berbeda di tangan tiap orang. Timbang sekali, tulis dalam gram, lalu pakai angka itu untuk semua ukuran. Rasa di hari Senin dan Sabtu jadi sama, dan belanja bahan lebih mudah diperkirakan.",
      },
    ],
    faqs: [
      {
        q: "Bagaimana mengubah resep 4 porsi jadi 10 porsi?",
        a: "Bagi 10 dengan 4: pengalinya 2,5. Kalikan semua bahan dengan 2,5, termasuk garam dan bumbu, lalu cicipi sebelum menambahkan sisanya.",
      },
      {
        q: "Bagaimana dengan telur?",
        a: "Hasilnya jarang pas satu butir. Kocok telurnya lalu timbang, atau ubah sedikit jumlah porsinya supaya telurnya bulat.",
      },
      {
        q: "Boleh pakai sendok atau butir?",
        a: "Boleh, kalau dihitung menurut porsi: tiap baris memakai satuannya sendiri. Untuk berat total dan persen, hanya bahan dengan satuan berat atau volume yang dihitung.",
      },
      {
        q: "Apakah resep saya disimpan?",
        a: "Tidak. Semuanya berjalan di browser Anda. Salin hasilnya sebelum menutup halaman.",
      },
    ],
    cta: {
      title: "Resep yang mengikuti harga belanja",
      text: "Resep, HPP, dan stok di satu tempat. Bandingkan paketnya.",
      button: "Lihat harga →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
  {
    slug: "recipe-scaler-th",
    locale: "th",
    group: "recipe-scaler",
    kind: "tool",
    tool: "recipe-scaler",
    metaTitle: "คำนวณปรับสูตรอาหารและขนม",
    metaDescription:
      "เครื่องมือปรับสูตรอาหารฟรี เปลี่ยนจำนวนที่หรือน้ำหนักแป้งโดรวม ปริมาณทุกอย่างเปลี่ยนตาม พร้อมเปอร์เซ็นต์เทียบกับแป้ง ไม่ต้องสมัคร ข้อมูลไม่ถูกบันทึก",
    eyebrow: "เครื่องมือฟรี",
    h1: "ปรับสูตรอาหารและขนม ให้ได้จำนวนที่ต้องการ",
    lede: "สูตรได้ 24 ชิ้น แต่ต้องการ 60 ชิ้น? ใส่สูตรครั้งเดียว ปริมาณทุกอย่างเปลี่ยนตาม และเห็นแต่ละอย่างเป็นเปอร์เซ็นต์ของแป้งด้วย",
    blocks: [
      { type: "tool" },
      { type: "h2", text: "วิธีปรับสูตร" },
      {
        type: "p",
        text: "คูณวัตถุดิบทุกอย่างด้วยตัวเลขเดียวกัน คือจำนวนที่ต้องการหารด้วยจำนวนที่สูตรทำได้ ข้อผิดพลาดที่พบบ่อยคือปรับแป้งกับน้ำแล้ว แต่ลืมเกลือหรือยีสต์",
      },
      {
        type: "callout",
        text: "สูตรขนมปังได้ 24 ชิ้น ใช้แป้งขนมปัง 1,000 กรัม นมสด 620 มล. น้ำตาล 100 กรัม เนย 80 กรัม และยีสต์ 10 กรัม ถ้าต้องการ 60 ชิ้น ตัวคูณคือ 60 ÷ 24 = 2.5 จึงใช้แป้ง 2,500 กรัม นม 1,550 มล. น้ำตาล 250 กรัม เนย 200 กรัม และยีสต์ 25 กรัม รวม 4.53 กก. หรือชิ้นละประมาณ 75 กรัม",
      },
      { type: "h2", text: "เปอร์เซ็นต์ของคนทำขนมปังคืออะไร" },
      {
        type: "p",
        text: "คนทำขนมปังเทียบน้ำหนักของทุกอย่างกับแป้ง ซึ่งเป็น 100% เสมอ ในตัวอย่างนี้ นม 62% น้ำตาล 10% เนย 8% และยีสต์ 1% ตัวเลขนี้ไม่เปลี่ยนตามขนาดของแป้งโด จึงใช้เทียบสองสูตรหรือสอนพนักงานใหม่ได้ง่ายที่สุด",
      },
      {
        type: "p",
        text: "ติ๊ก “แป้ง” ที่แป้งทุกชนิดในสูตร ถ้าผสมแป้งสองชนิด น้ำหนักจะรวมกันเป็น 100%",
      },
      { type: "h2", text: "คำนวณจากน้ำหนักแป้งโดรวม" },
      {
        type: "steps",
        items: [
          {
            title: "เลือก “น้ำหนักรวม”",
            text: "เหมาะเมื่อรู้ว่าเครื่องตีรับได้เท่าไร หรือแต่ละชิ้นควรหนักเท่าไร",
          },
          {
            title: "คิดน้ำหนักที่ต้องการ",
            text: "ขนมปัง 60 ชิ้น ชิ้นละ 80 กรัม ต้องใช้แป้งโด 4,800 กรัม เผื่อส่วนที่ติดโถไว้เล็กน้อย",
          },
          {
            title: "พิมพ์เป็นกรัม",
            text: "ถ้าต้องการแป้งโด 5,000 กรัม สูตรตัวอย่างใช้แป้ง 2,762 กรัม",
          },
          {
            title: "คัดลอกสูตร",
            text: "ปุ่มคัดลอกเตรียมรายการไว้ให้ วางส่งในกลุ่มไลน์ของครัวได้เลย",
          },
        ],
      },
      { type: "h2", text: "สิ่งที่คูณตามไม่ได้" },
      {
        type: "table",
        caption: "ตรวจอีกครั้งเมื่อปริมาณเปลี่ยน",
        head: ["เรื่อง", "สิ่งที่เกิดขึ้น"],
        rows: [
          ["เวลาสุก", "ขึ้นกับความหนาและความเต็มของเตา ไม่ใช่จำนวนที่"],
          ["การระเหย", "หม้อใหญ่เสียน้ำน้อยกว่าเมื่อเทียบสัดส่วน ให้เติมน้ำทีละน้อย"],
          ["เกลือ พริก เครื่องเทศ", "ชั่งแล้วชิม ถ้าทำปริมาณมาก ให้เริ่มต่ำกว่าที่คำนวณเล็กน้อย"],
          ["การขึ้นฟู", "แป้งโดก้อนใหญ่เก็บความร้อนและขึ้นเร็วกว่า ให้ดูที่แป้ง ไม่ใช่นาฬิกา"],
          [
            "ขนาดพิมพ์",
            "จากพิมพ์กลม 20 ซม. เป็น 24 ซม. ที่ความสูงเท่ากัน ต้องใช้ 1.44 เท่าของสูตร เพราะต้องเทียบพื้นที่ ไม่ใช่เส้นผ่านศูนย์กลาง",
          ],
        ],
      },
      { type: "h2", text: "จากปริมาณไปสู่ต้นทุน" },
      {
        type: "p",
        text: "สูตรที่ชั่งไว้ชัดเจนเป็นจุดเริ่มต้นของราคาขายด้วย ใช้ปริมาณเดิมกับราคาที่คุณซื้อ ก็จะได้ต้นทุนต่อที่:",
      },
      {
        type: "links",
        items: [
          { path: "/recipe-cost-calculator-th", label: "เครื่องคำนวณต้นทุนสูตร" },
          { path: "/recipe-costing-template-th", label: "เทมเพลตต้นทุนอาหาร Excel" },
          { path: "/menu-engineering-calculator-th", label: "เครื่องคำนวณ Menu Engineering" },
        ],
      },
      {
        type: "p",
        text: "ใน Epidom สูตรถูกเก็บไว้ แพ็กเกจ Operations คิดต้นทุนจากราคาล่าสุดที่คุณซื้อ และเมื่อบันทึกการผลิต วัตถุดิบจะถูกตัดจากสต็อก",
      },
    ],
    faqs: [
      {
        q: "ปรับสูตรจาก 4 ที่เป็น 10 ที่อย่างไร?",
        a: "หาร 10 ด้วย 4 ได้ตัวคูณ 2.5 แล้วคูณทุกอย่างด้วย 2.5 รวมทั้งเกลือและเครื่องเทศ ชิมก่อนใส่ส่วนสุดท้าย",
      },
      {
        q: "ไข่ต้องทำอย่างไร?",
        a: "ตัวคูณมักไม่ลงตัวเป็นฟอง ให้ตีไข่แล้วชั่ง หรือเปลี่ยนจำนวนที่เล็กน้อยให้ไข่ลงตัว",
      },
      {
        q: "ใช้หน่วยช้อนหรือชิ้นได้ไหม?",
        a: "ได้เมื่อคำนวณตามจำนวนที่ แต่ละบรรทัดใช้หน่วยของมันเอง ส่วนน้ำหนักรวมและเปอร์เซ็นต์จะนับเฉพาะวัตถุดิบที่เป็นน้ำหนักหรือปริมาตร",
      },
      {
        q: "สูตรของฉันถูกบันทึกไหม?",
        a: "ไม่ ทุกอย่างทำงานในเบราว์เซอร์ของคุณ คัดลอกผลก่อนปิดหน้านี้",
      },
    ],
    cta: {
      title: "สูตรที่เปลี่ยนตามราคาที่ซื้อจริง",
      text: "สูตร ต้นทุน และสต็อกอยู่ที่เดียว เปรียบเทียบแพ็กเกจได้เลย",
      button: "ดูราคา →",
      target: "pricing",
    },
    updated: "2027-01-02",
  },
];
