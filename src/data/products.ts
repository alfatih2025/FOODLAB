/**
 * DATA PRODUK TERPUSAT — TE4 FOODLAB (XII TE 4)
 * ============================================================================
 * PENTING — IDENTITAS DATA DEMO:
 * Seluruh produk di bawah ini adalah DATA DEMO (contoh awal) agar platform
 * TE4 FOODLAB dapat langsung dijalankan dan diuji selama pengembangan.
 * Tim XII TE 4 wajib mengganti seluruh entri produk, komposisi bahan, harga,
 * alergen, dan estimasi nutrisi dengan data formulasi asli produk Market Day.
 *
 * Cara mengedit:
 * - Ubah atau tambah objek pada array `PRODUCTS` di file ini.
 * - Jika data nutrisi suatu produk belum diuji/dihitung, isi nilai `null`
 *   (JANGAN diisi 0 agar sistem menampilkan "Data nutrisi belum tersedia").
 * - Alergen hanya dicantumkan apabila didukung langsung oleh daftar bahan.
 */

export type ProductCategory = 'Snack' | 'Minuman' | 'Makanan Berat' | 'Dessert';

export type PreferenceTag =
  | 'Sweet'
  | 'Savory'
  | 'High Protein'
  | 'Lower Calorie'
  | 'Filling Food';

export interface ProductIngredient {
  name: string;
  amount: number;
  unit: string;
  description?: string;
}

export interface ProductNutrition {
  calories: number | null;
  protein: number | null;
  carbohydrates: number | null;
  fat: number | null;
  sugar: number | null;
  servingSize: string;
  isEstimated: boolean;
}

export interface Product {
  id: string;
  name: string;
  isDemo: boolean;
  demoNote: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  ingredients: ProductIngredient[];
  allergens: string[];
  allergenStatusNote?: string;
  nutrition: ProductNutrition;
  tags: string[];
  foodScienceHighlight: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Snack',
  'Minuman',
  'Makanan Berat',
  'Dessert',
];

export const PRODUCTS: Product[] = [
  {
    id: 'product-001',
    name: '[DEMO] Crispy Herb Tempeh Chips',
    isDemo: true,
    demoNote: 'Contoh produk DEMO — ganti dengan produk asli XII TE 4',
    description:
      'Keripik tempe kedelai fermentasi yang dipanggang pada suhu terkontrol dengan rempah rosemary, bawang putih, dan garam laut untuk kerenyahan ringan tanpa penggorengan dalam.',
    price: 12000,
    category: 'Snack',
    image: '/src/assets/images/demo_crispy_tempeh_bites_1796819947081.jpg',
    ingredients: [
      {
        name: 'Tempe Kedelai Fermentasi',
        amount: 65,
        unit: 'gram',
        description: 'Kedelai terfermentasi kapang Rhizopus oligosporus yang memecah protein kompleks.',
      },
      {
        name: 'Tepung Tapioka',
        amount: 18,
        unit: 'gram',
        description: 'Pati singkong pembentuk lapisan renyah saat proses dehidrasi panggang.',
      },
      {
        name: 'Minyak Kelapa Murni (VCO)',
        amount: 6,
        unit: 'ml',
        description: 'Medium penghantar panas tipis untuk memanggang dan memicu reaksi Maillard.',
      },
      {
        name: 'Bawang Putih & Rosemary Kering',
        amount: 4,
        unit: 'gram',
        description: 'Aromatik alami dan sumber senyawa fenolik penambah cita rasa gurih.',
      },
      {
        name: 'Garam Laut Halus',
        amount: 1.2,
        unit: 'gram',
        description: 'Penyeimbang rasa gurih dan penguat persepsi aroma rempah.',
      },
    ],
    allergens: ['Kedelai'],
    nutrition: {
      calories: 165,
      protein: 11.4,
      carbohydrates: 14.2,
      fat: 6.8,
      sugar: 1.1,
      servingSize: '1 kemasan (45 gram)',
      isEstimated: true,
    },
    tags: ['Savory', 'High Protein', 'Lower Calorie', 'Snack'],
    foodScienceHighlight: 'Fermentasi kapang Rhizopus + Reaksi Maillard suhu 150°C',
  },
  {
    id: 'product-002',
    name: '[DEMO] Matcha Oat Energy Bar',
    isDemo: true,
    demoNote: 'Contoh produk DEMO — ganti dengan produk asli XII TE 4',
    description:
      'Bar padat gandum oat utuh yang dipadukan dengan bubuk teh hijau matcha, madu bunga liar, dan biji labu panggang untuk tekstur kenyal-renyah yang mengenyangkan.',
    price: 15000,
    category: 'Snack',
    image: '/src/assets/images/demo_matcha_oat_bar_1796819947403.jpg',
    ingredients: [
      {
        name: 'Rolled Oat Utuh',
        amount: 38,
        unit: 'gram',
        description: 'Sumber karbohidrat kompleks dan serat beta-glukan pemberi rasa kenyang.',
      },
      {
        name: 'Madu Murni',
        amount: 14,
        unit: 'gram',
        description: 'Humektan alami pengikat struktur bar sekaligus pemanis beraroma floral.',
      },
      {
        name: 'Biji Labu & Almond Cincang',
        amount: 15,
        unit: 'gram',
        description: 'Memberikan tekstur renyah serta kontribusi lemak nabati dan protein.',
      },
      {
        name: 'Bubuk Matcha Grade Kuliner',
        amount: 3,
        unit: 'gram',
        description: 'Daun teh hijau giling halus kaya katekin dengan warna hijau klorofil alami.',
      },
      {
        name: 'Biji Wijen Panggang',
        amount: 5,
        unit: 'gram',
        description: 'Aroma sangrai hasil reaksi pemanasan ringan pada minyak wijen alami.',
      },
    ],
    allergens: ['Gandum/Oat', 'Kacang Pohon (Almond)', 'Wijen'],
    nutrition: {
      calories: 275,
      protein: 8.5,
      carbohydrates: 36.0,
      fat: 10.4,
      sugar: 11.2,
      servingSize: '1 bar (65 gram)',
      isEstimated: true,
    },
    tags: ['Sweet', 'Filling Food', 'Snack'],
    foodScienceHighlight: 'Pengikatan kadar air (Aw rendah) oleh madu + gelatinisasi pati oat',
  },
  {
    id: 'product-003',
    name: '[DEMO] Citrus Lemongrass Kombucha',
    isDemo: true,
    demoNote: 'Contoh produk DEMO — ganti dengan produk asli XII TE 4',
    description:
      'Minuman teh hijau fermentasi kultur SCOBY yang diinfus ekstrak serai segar dan perasan jeruk nipis, menghasilkan karbonasi alami yang ringan dan menyegarkan.',
    price: 14000,
    category: 'Minuman',
    image: '/src/assets/images/demo_kombucha_citrus_1796819947306.jpg',
    ingredients: [
      {
        name: 'Seduhan Teh Hijau Organik',
        amount: 210,
        unit: 'ml',
        description: 'Substrat dasar polifenol dan nitrogen untuk pertumbuhan kultur SCOBY.',
      },
      {
        name: 'Gula Tebu (Terfermentasi)',
        amount: 16,
        unit: 'gram',
        description: 'Sumber energi ragi dan bakteri selama fermentasi 7 hari; sebagian besar berubah menjadi asam organik.',
      },
      {
        name: 'Ekstrak Serai Memar',
        amount: 12,
        unit: 'ml',
        description: 'Mengandung senyawa sitral yang memberikan profil aroma sitrus tajam.',
      },
      {
        name: 'Sari Jeruk Nipis Segar',
        amount: 10,
        unit: 'ml',
        description: 'Menurunkan pH akhir minuman sekaligus menambah kesegaran asam sitrat.',
      },
      {
        name: 'Kultur Starter Kombucha (SCOBY)',
        amount: 15,
        unit: 'ml',
        description: 'Simbiosis ragi dan bakteri asam asetat pembentuk asam organik dan CO2.',
      },
    ],
    allergens: [],
    allergenStatusNote:
      'Tidak ada alergen umum yang teridentifikasi dari daftar bahan di atas (contoh DEMO, verifikasi ulang di dapur produksi).',
    nutrition: {
      calories: 52,
      protein: 0.4,
      carbohydrates: 12.1,
      fat: 0.0,
      sugar: 9.8,
      servingSize: '1 botol (250 ml)',
      isEstimated: true,
    },
    tags: ['Sweet', 'Lower Calorie', 'Minuman'],
    foodScienceHighlight: 'Fermentasi asam asetat & karbonasi CO2 oleh ragi-bakteri SCOBY',
  },
  {
    id: 'product-004',
    name: '[DEMO] Grilled Chicken & Edamame Bowl',
    isDemo: true,
    demoNote: 'Contoh produk DEMO — ganti dengan produk asli XII TE 4',
    description:
      'Hidangan lengkap dada ayam panggang berbumbu herba dengan quinoa kukus, kacang edamame rebus, ubi panggang, serta saus emulsi wijen sangrai.',
    price: 24000,
    category: 'Makanan Berat',
    image: '/src/assets/images/demo_chicken_edamame_bowl_1796819948822.jpg',
    ingredients: [
      {
        name: 'Dada Ayam Fillet Panggang',
        amount: 110,
        unit: 'gram',
        description: 'Sumber protein hewani tinggi; dipanggang suhu internal 74°C agar tetap juicy.',
      },
      {
        name: 'Quinoa Putih & Merah Kukus',
        amount: 95,
        unit: 'gram',
        description: 'Biji-bijian semu dengan profil asam amino lengkap dan indeks kenyang tinggi.',
      },
      {
        name: 'Kacang Edamame Kupas',
        amount: 50,
        unit: 'gram',
        description: 'Kedelai muda yang diblansing untuk mempertahankan warna klorofil cerah.',
      },
      {
        name: 'Ubi Jalar Panggang & Bayam',
        amount: 60,
        unit: 'gram',
        description: 'Karbohidrat berserat dengan karamelisasi gula alami pada permukaan ubi.',
      },
      {
        name: 'Saus Emulsi Wijen Sangrai',
        amount: 20,
        unit: 'ml',
        description: 'Emulsi minyak dan air yang distabilkan lesitin serta pasta wijen.',
      },
    ],
    allergens: ['Kedelai', 'Wijen'],
    nutrition: {
      calories: 430,
      protein: 34.2,
      carbohydrates: 41.5,
      fat: 13.6,
      sugar: 5.4,
      servingSize: '1 mangkuk (335 gram)',
      isEstimated: true,
    },
    tags: ['Savory', 'High Protein', 'Filling Food', 'Makanan Berat'],
    foodScienceHighlight: 'Denaturasi protein terkontrol 74°C + Blansing enzim klorofilase',
  },
  {
    id: 'product-005',
    name: '[DEMO] Chia Cacao Yogurt Parfait',
    isDemo: true,
    demoNote: 'Contoh produk DEMO — ganti dengan produk asli XII TE 4',
    description:
      'Puding berlapis biji chia terhidrasi dengan yogurt fermentasi tinggi protein, kakao hitam tanpa pemanis berlebih, irisan pisang, dan almond panggang.',
    price: 18000,
    category: 'Dessert',
    image: '/src/assets/images/demo_chia_cacao_parfait_1796819947071.jpg',
    ingredients: [
      {
        name: 'Greek Yogurt Plain',
        amount: 110,
        unit: 'gram',
        description: 'Produk fermentasi bakteri asam laktat dengan penyaringan whey untuk tekstur kental.',
      },
      {
        name: 'Biji Chia Terhidrasi',
        amount: 20,
        unit: 'gram',
        description: 'Membentuk gel musilago hidrokoloid saat menyerap air hingga 10x beratnya.',
      },
      {
        name: 'Bubuk Kakao Murni',
        amount: 8,
        unit: 'gram',
        description: 'Memberikan cita rasa cokelat pekat dan warna gelap alami tanpa pewarna sintetis.',
      },
      {
        name: 'Irisan Pisang Cavendish',
        amount: 45,
        unit: 'gram',
        description: 'Pemanis alami buah matang dengan kandungan pati yang terkonversi menjadi gula.',
      },
      {
        name: 'Almond Panggang Cincang',
        amount: 12,
        unit: 'gram',
        description: 'Kontras tekstur renyah terhadap kelembutan gel chia dan yogurt.',
      },
    ],
    allergens: ['Susu (Dairy)', 'Kacang Pohon (Almond)'],
    nutrition: {
      calories: 265,
      protein: 14.8,
      carbohydrates: 27.4,
      fat: 10.5,
      sugar: 12.6,
      servingSize: '1 gelas beaker (195 gram)',
      isEstimated: true,
    },
    tags: ['Sweet', 'High Protein', 'Filling Food', 'Dessert'],
    foodScienceHighlight: 'Pembentukan gel hidrokoloid biji chia + koagulasi kasein yogurt',
  },
  {
    id: 'product-006',
    name: '[DEMO] Butterfly Pea Citrus Infusion',
    isDemo: true,
    demoNote: 'Contoh produk DEMO — profil nutrisi sengaja dikosongkan untuk demo status lab',
    description:
      'Minuman infusi bunga telang dengan indikator pH alami antosianin yang berubah warna dari biru ke ungu ketika dicampur sari lemon segar. Sampel ini menampilkan status data nutrisi yang belum dilengkapi.',
    price: 11000,
    category: 'Minuman',
    image: '',
    ingredients: [
      {
        name: 'Ekstrak Bunga Telang Kering',
        amount: 220,
        unit: 'ml',
        description: 'Mengandung pigmen antosianin ternatin yang sensitif terhadap perubahan pH.',
      },
      {
        name: 'Sari Lemon Segar',
        amount: 15,
        unit: 'ml',
        description: 'Asam sitrat menurunkan pH larutan dan menggeser warna biru menjadi ungu.',
      },
      {
        name: 'Sirup Gula Batu Ringan',
        amount: 12,
        unit: 'ml',
        description: 'Larutan sukrosa jernih untuk menyeimbangkan keasaman lemon.',
      },
    ],
    allergens: [],
    allergenStatusNote:
      'Status alergen produk DEMO ini belum diverifikasi penuh terhadap risiko kontaminasi silang fasilitas.',
    nutrition: {
      calories: null,
      protein: null,
      carbohydrates: null,
      fat: null,
      sugar: null,
      servingSize: '1 botol (250 ml)',
      isEstimated: true,
    },
    tags: ['Sweet', 'Lower Calorie', 'Minuman'],
    foodScienceHighlight: 'Perubahan struktur pigmen antosianin pada pergeseran pH asam',
  },
];
