export interface ScienceTopic {
  id: string;
  title: string;
  category: string;
  keyMetric: string;
  summary: string;
  simpleExplanation: string;
  kitchenExample: string;
  funFact: string;
  diagramType:
    | 'maillard'
    | 'caramelization'
    | 'protein'
    | 'fermentation'
    | 'preservation'
    | 'spoilage'
    | 'temperature';
}

export const SCIENCE_TOPICS: ScienceTopic[] = [
  {
    id: 'maillard',
    title: 'Reaksi Maillard',
    category: 'Kimia Pangan',
    keyMetric: '140°C – 165°C',
    summary:
      'Reaksi pencokelatan non-enzimatis antara asam amino dan gula pereduksi yang menciptakan ratusan senyawa aroma dan rasa gurih.',
    simpleExplanation:
      'Ketika makanan yang mengandung protein dan sedikit gula dipanaskan di atas sekitar 140°C dengan permukaan yang cukup kering, molekul asam amino dan gula pereduksi saling bereaksi. Proses ini membentuk senyawa melanoidin berwarna cokelat keemasan dan ratusan molekul volatil beraroma panggang yang kompleks.',
    kitchenExample:
      'Permukaan keripik tempe panggang yang berubah keemasan, kerak roti yang harum saat dipanggang, dan aroma gurih dada ayam panggang.',
    funFact:
      'Reaksi Maillard pertama kali dijelaskan oleh dokter dan ahli kimia Prancis Louis-Camille Maillard pada tahun 1912 saat meneliti sintesis protein—bukan saat memasak!',
    diagramType: 'maillard',
  },
  {
    id: 'caramelization',
    title: 'Proses Karamelisasi',
    category: 'Termal & Gula',
    keyMetric: '160°C – 180°C',
    summary:
      'Pirolisis gula murni akibat suhu tinggi tanpa melibatkan protein, menghasilkan warna cokelat keemasan dan cita rasa manis-pahit yang kaya.',
    simpleExplanation:
      'Berbeda dengan reaksi Maillard yang butuh protein, karamelisasi hanya melibatkan pemanasan gula (seperti sukrosa, glukosa, atau fruktosa). Pada suhu tinggi, molekul gula meleleh, kehilangan molekul air, lalu terpecah dan bergabung kembali membentuk senyawa aromatik seperti diasetil dan furan.',
    kitchenExample:
      'Bagian tepi ubi jalar panggang yang manis legit, lapisan gula karamel pada puding, dan warna cokelat sirup gula aren.',
    funFact:
      'Setiap jenis gula memiliki suhu karamelisasi berbeda: fruktosa mulai mengaramel pada ~110°C, sedangkan sukrosa (gula pasir) baru mulai pada ~160°C.',
    diagramType: 'caramelization',
  },
  {
    id: 'protein-function',
    title: 'Fungsi Protein dalam Makanan',
    category: 'Makromolekul',
    keyMetric: 'Denaturasi 60°C – 75°C',
    summary:
      'Protein tidak hanya bernilai gizi, tetapi juga bekerja sebagai pembentuk struktur gel, penstabil emulsi, pengikat air, dan pembentuk busa.',
    simpleExplanation:
      'Rantai asam amino pada protein memiliki bagian yang suka air (hidrofilik) dan suka lemak (hidrofobik). Ketika dipanaskan, dikocok, atau diberi asam, struktur lipatan tiga dimensi protein terbuka (denaturasi) dan membentuk jaringan baru yang mampu memerangkap air, udara, atau minyak.',
    kitchenExample:
      'Putih telur yang mengembang jadi busa kokoh, susu yang menggumpal lembut menjadi yogurt, serta daging ayam yang memadat saat dipanggang.',
    funFact:
      'Memasak dada ayam terlalu lama di atas 80°C membuat jaringan protein menyusut terlalu kuat sehingga memeras air keluar—itulah sebabnya daging terasa kering.',
    diagramType: 'protein',
  },
  {
    id: 'fermentation',
    title: 'Proses Fermentasi',
    category: 'Mikrobiologi Pangan',
    keyMetric: 'pH turun ke 3.2 – 4.5',
    summary:
      'Transformasi biokimia oleh mikroorganisme baik (kapang, ragi, atau bakteri) yang mengubah gula menjadi asam organik, gas, atau metabolit bergizi.',
    simpleExplanation:
      'Selama fermentasi, mikroba memanfaatkan karbohidrat sebagai sumber energi tanpa atau dengan sedikit oksigen. Hasil sampingnya berupa asam laktat, asam asetat, dan karbon dioksida yang memberi rasa khas, menurunkan pH sehingga menghambat bakteri pembusuk, sekaligus meningkatkan daya cerna bahan.',
    kitchenExample:
      'Fermentasi kedelai oleh kapang Rhizopus pada tempe, fermentasi teh oleh kultur SCOBY pada kombucha, dan fermentasi susu menjadi yogurt.',
    funFact:
      'Tempe asal Indonesia adalah salah satu inovasi fermentasi padat paling efisien di dunia karena hifa putih kapang mampu menyatukan biji kedelai dalam 36–48 jam.',
    diagramType: 'fermentation',
  },
  {
    id: 'preservation',
    title: 'Teknologi Pengawetan Makanan',
    category: 'Rekayasa Pangan',
    keyMetric: 'Aw < 0.60 / T < 4°C',
    summary:
      'Metode mengendalikan air bebas (Aw), suhu, keasaman, dan paparan oksigen agar aktivitas enzim serta mikroba perusak terhenti lebih lama.',
    simpleExplanation:
      'Mikroorganisme membutuhkan air bebas, suhu hangat, nutrisi, dan pH netral untuk berkembang biak. Teknologi pengawetan bekerja dengan memblokir salah satu atau beberapa syarat tersebut—misalnya lewat pengeringan (menurunkan Water Activity/Aw), pendinginan, pasteurisasi panas terkontrol, atau pengemasan kedap udara.',
    kitchenExample:
      'Pemanggangan keripik tempe hingga kadar air bebas sangat rendah agar awet renyah, atau penyimpanan kombucha di lemari pendingin.',
    funFact:
      'Yang menentukan keawetan makanan bukan sekadar total kadar airnya, melainkan Water Activity (Aw)—seberapa banyak air yang benar-benar bebas dipakai mikroba.',
    diagramType: 'preservation',
  },
  {
    id: 'spoilage',
    title: 'Proses Pembusukan Makanan',
    category: 'Keamanan Pangan',
    keyMetric: 'Zona Bahaya 5°C – 60°C',
    summary:
      'Kerusakan fisik, kimia, dan biologis pangan akibat pertumbuhan mikroba, oksidasi lemak, dan aktivitas enzim alami bahan.',
    simpleExplanation:
      'Pembusukan terjadi melalui tiga jalur utama: mikroba (bakteri/jamur memecah protein dan menghasilkan bau asam atau busuk), enzimatis (enzim alami buah menyebabkan pelunakan dan pencokelatan), serta oksidasi kimiawi (lemak bereaksi dengan oksigen sehingga berbau tengik).',
    kitchenExample:
      'Irisan pisang atau apel yang cepat kecokelatan di udara terbuka, serta makanan matang yang mulai berlendir bila dibiarkan terlalu lama di suhu ruang.',
    funFact:
      'Dalam ilmu keamanan pangan, rentang suhu 5°C hingga 60°C disebut "Temperature Danger Zone" karena jumlah bakteri dapat berlipat ganda setiap 20 menit.',
    diagramType: 'spoilage',
  },
  {
    id: 'temperature-texture',
    title: 'Pengaruh Suhu terhadap Tekstur Makanan',
    category: 'Fisika Pangan',
    keyMetric: '-18°C hingga 180°C',
    summary:
      'Perubahan suhu mengatur kondisi air, lemak, dan pati—mulai dari pembentukan kristal es, pencairan lemak, hingga gelatinisasi pati.',
    simpleExplanation:
      'Tekstur makanan sangat bergantung pada fase molekul di dalamnya. Pada suhu panas dan adanya air, granula pati membengkak dan mengental (gelatinisasi). Sebaliknya, pada suhu dingin lemak mengeras dan air membeku; jika pembekuan lambat, kristal es besar bisa merusak dinding sel makanan.',
    kitchenExample:
      'Quinoa yang pulen setelah dikukus karena pati tergelatinisasi, atau cokelat yang meleleh mulus pada suhu tubuh manusia (~34°C–36°C).',
    funFact:
      'Pembekuan ultra-cepat (blast freezing) menghasilkan kristal es mikroskopis sehingga tekstur buah atau daging tetap utuh ketika dicairkan kembali.',
    diagramType: 'temperature',
  },
];
