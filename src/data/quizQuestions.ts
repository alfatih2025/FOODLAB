export interface QuizQuestion {
  id: string;
  topic: 'Nutrisi' | 'Teknologi Pangan' | 'Bahan Makanan' | 'Pengolahan Makanan' | 'Keamanan Pangan';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Pengolahan Makanan',
    question:
      'Reaksi kimia antara asam amino dan gula pereduksi pada suhu sekitar 140°C–165°C yang menghasilkan warna cokelat keemasan serta aroma panggang gurih disebut...',
    options: ['Reaksi Maillard', 'Fermentasi Laktat', 'Emulsifikasi', 'Pasteurisasi'],
    correctIndex: 0,
    explanation:
      'Reaksi Maillard terjadi antara gugus amino (dari protein) dan gula pereduksi saat dipanaskan pada suhu tinggi, menciptakan warna cokelat dan ratusan senyawa aroma gurih.',
  },
  {
    id: 'q2',
    topic: 'Keamanan Pangan',
    question:
      'Rentang suhu yang dikenal sebagai "Temperature Danger Zone" tempat bakteri pembusuk berkembang biak paling cepat adalah...',
    options: ['0°C – 4°C', '5°C – 60°C', '75°C – 100°C', '-18°C – 0°C'],
    correctIndex: 1,
    explanation:
      'Pada rentang 5°C–60°C, bakteri patogen dan pembusuk tumbuh sangat cepat. Makanan matang sebaiknya segera didinginkan di bawah 5°C atau dijaga panas di atas 60°C.',
  },
  {
    id: 'q3',
    topic: 'Teknologi Pangan',
    question:
      'Parameter yang mengukur jumlah air bebas yang tersedia bagi pertumbuhan mikroorganisme pada suatu produk pangan adalah...',
    options: ['Indeks Glikemik', 'Water Activity (Aw)', 'Viskositas', 'Titik Asap'],
    correctIndex: 1,
    explanation:
      'Water Activity (Aw) mengukur ketersediaan air bebas (skala 0–1). Menurunkan Aw melalui pengeringan atau penambahan gula/garam membuat produk lebih awet.',
  },
  {
    id: 'q4',
    topic: 'Nutrisi',
    question:
      'Dari keempat makronutrien/komponen berikut, manakah yang menyumbang sekitar 4 kkal energi per gram?',
    options: [
      'Lemak dan Alkohol',
      'Protein dan Karbohidrat',
      'Vitamin dan Mineral',
      'Serat tidak larut dan Air',
    ],
    correctIndex: 1,
    explanation:
      'Secara standar perhitungan gizi (faktor Atwater), 1 gram protein dan 1 gram karbohidrat masing-masing menyumbang sekitar 4 kkal, sedangkan 1 gram lemak menyumbang sekitar 9 kkal.',
  },
  {
    id: 'q5',
    topic: 'Bahan Makanan',
    question:
      'Mengapa biji chia dapat berubah menjadi tekstur puding gel kental saat direndam dalam air atau yogurt?',
    options: [
      'Karena mengalami karamelisasi dingin',
      'Karena lapisan luarnya mengandung serat larut musilago (hidrokoloid) yang mengikat air',
      'Karena biji chia menghasilkan gas karbon dioksida',
      'Karena mengalami oksidasi lemak jenuh',
    ],
    correctIndex: 1,
    explanation:
      'Lapisan luar biji chia kaya polisakarida musilago yang bersifat hidrokoloid, mampu menyerap dan memerangkap air hingga berkali-kali lipat berat keringnya.',
  },
  {
    id: 'q6',
    topic: 'Teknologi Pangan',
    question:
      'Pada pembuatan kombucha, kultur SCOBY mengubah larutan teh manis menjadi minuman asam bersoda alami melalui proses...',
    options: [
      'Koagulasi termal',
      'Fermentasi simbiosis ragi dan bakteri asam asetat',
      'Sublimasi kristal es',
      'Hidrogenasi minyak nabati',
    ],
    correctIndex: 1,
    explanation:
      'SCOBY (Symbiotic Culture of Bacteria and Yeast) memecah gula menjadi etanol dan CO2 oleh ragi, lalu bakteri mengubahnya menjadi asam organik seperti asam asetat dan glukonat.',
  },
  {
    id: 'q7',
    topic: 'Pengolahan Makanan',
    question:
      'Proses pembengkakan granula pati ketika dipanaskan bersama air hingga mengental seperti pada nasi atau quinoa kukus disebut...',
    options: ['Gelatinisasi pati', 'Kristalisasi sukrosa', 'Rancidity oksidatif', 'Saponifikasi'],
    correctIndex: 0,
    explanation:
      'Gelatinisasi pati terjadi saat granula pati menyerap air pada suhu panas, membengkak, dan melepaskan amilosa sehingga tekstur menjadi lunak atau mengental.',
  },
  {
    id: 'q8',
    topic: 'Keamanan Pangan',
    question:
      'Manakah pernyataan yang paling tepat mengenai transparansi alergen pada label atau katalog produk pangan?',
    options: [
      'Produk otomatis aman bagi penderita alergi jika daftar alergennya dibiarkan kosong',
      'Informasi alergen harus didasarkan pada bahan baku nyata dan risiko kontaminasi silang yang terverifikasi',
      'Semua makanan panggang pasti bebas alergen karena suhu tinggi menghancurkan protein',
      'Alergen hanya terdapat pada bahan hewani',
    ],
    correctIndex: 1,
    explanation:
      'Pemanasan tidak menghilangkan sifat alergenik dari protein seperti kacang, kedelai, gluten, atau susu. Klaim bebas alergen tidak boleh dibuat tanpa data bahan dan kontrol silang yang valid.',
  },
];
