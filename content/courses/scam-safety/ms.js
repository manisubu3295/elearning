// The Fake Voice: Malay text. Same shape as ta.js. Rules: docs/COURSE_TEMPLATE.md
module.exports = {
 title: "Suara Palsu",
 subtitle: "Cara Mengesan Scam AI dan Kekal Selamat",
 stages: ["Kenali helahnya", "Henti, Semak, Beritahu", "Di rumah dan di tempat kerja"],
 lessons: [
  {
   id: 1,
   title: "Suara palsu",
   line: "AI boleh meniru suara daripada rakaman beberapa saat sahaja.",
   intro: "Telefon anda berbunyi. Itu suara anak lelaki anda. Dia menangis dan perlukan wang sekarang. Tetapi anak anda sebenarnya selamat di pejabatnya.",
   frames: [
    {
     cap: "Dahulu, suara di telefon ialah bukti. Kalau bunyinya seperti anak anda, memang dialah anak anda.",
     v: [
      ["emo", "📞"],
      ["big", "Saya kenal suara ini."]
     ]
    },
    {
     cap: "Hari ini, AI boleh mendengar suara selama beberapa saat dan menirunya.",
     v: [
      [
       "cards",
       [
        ["Video pendek", "suara beberapa saat"],
        ["AI", "belajar bunyinya"],
        ["Suara tiruan", "boleh kata apa sahaja", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Kemudian suara tiruan itu boleh menyebut kata-kata yang tidak pernah disebut oleh orang sebenar.",
     v: [
      [
       "chat",
       [
        ["model", "Mak, saya kemalangan. Hantar 40,000 rupee sekarang. Jangan beritahu Ayah.", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Suaranya betul. Ceritanya palsu.",
     v: [
      [
       "cards",
       [
        ["Suara", "bunyinya benar"],
        ["Cerita", "satu pembohongan", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Jadi jangan percaya pada suara. Putuskan panggilan, dan telefon anak anda pada nombor yang sudah anda simpan.",
     v: [
      [
       "chat",
       [
        ["user", "Nanti saya telefon semula.", "good"]
       ]
      ],
      ["big", "Putuskan. Kemudian telefon semula."]
     ]
    }
   ],
   outro: "Ingat: suara bukan lagi bukti. Menelefon semula ialah bukti.",
   see: "Filem ini menunjukkan seorang warga emas memegang telefon, kemudian sembang olok-olok di mana anak palsu meminta wang, dan jawapan yang selamat: Nanti saya telefon semula.",
   points: [
    ["AI boleh meniru suara.", "Ia hanya perlukan contoh yang pendek. Video keluarga, klip pendek atau nota suara sudah memadai.", "Cucu anda memuat naik video hari jadi. Suaranya dalam video itu boleh ditiru."],
    ["Pemanggil sentiasa tergesa-gesa.", "Kemalangan, polis, hospital, telefon hilang. Rasa tergesa-gesa membuat anda berhenti berfikir.", "\"Hantar dalam lima minit, kalau tidak mereka tak akan mulakan rawatan.\""],
    ["Pemanggil minta anda berahsia.", "Kerana satu panggilan kepada ahli keluarga lain akan menamatkan helah itu.", "\"Tolong jangan beritahu Ayah. Nanti dia risau.\""],
    ["Menelefon semula mematahkan helah.", "Putuskan panggilan. Telefon orang itu pada nombor yang tersimpan dalam telefon anda, bukan nombor yang menelefon anda.", "Anak anda menjawab: \"Mak? Saya di pejabat. Kenapa?\""]
   ],
   story: ["2023", "Wajah kawan, ₹40,000 lesap", "Di Kozhikode, Kerala, India, seorang pesara lelaki menerima panggilan WhatsApp daripada orang yang kelihatan seperti bekas rakan sekerjanya, meminta wang hospital. Dia menghantar ₹40,000. Apabila diminta lagi, dia menelefon kawan sebenar pada nombor lamanya dan mengetahui kebenaran. Dia membuat laporan, dan polis mengesan wang itu."],
   idea: "Suara bukan lagi bukti. Menelefon semula ialah bukti.",
   more: ["Alat suara AI juga ada kegunaan yang baik. Ia membaca buku dengan kuat, dan memberi semula suara kepada orang yang kehilangannya. Penipu menggunakan alat yang sama untuk menyamar.", "Anda tidak perlu mengecam beza antara suara benar dan suara palsu. Pakar pun boleh tersilap. Anda hanya perlukan satu tabiat: putuskan panggilan dan telefon semula nombor yang tersimpan.", "Banyak keluarga juga ada kata rahsia. Ia satu perkataan pelik yang hanya diketahui keluarga. Jika pemanggil tidak dapat menyebutnya, panggilan itu palsu."],
   case: {
    year: "2024",
    title: "Satu soalan menghentikan bos palsu",
    body: "Seorang pengurus di syarikat kereta Ferrari menerima panggilan. Suaranya sama seperti ketua eksekutif, dan bercakap tentang urusan rahsia. Pengurus itu bertanya, \"Buku apa yang tuan cadangkan kepada saya beberapa hari lalu?\" Pemanggil terus memutuskan talian.",
    lesson: "Tanya sesuatu yang hanya diketahui oleh orang sebenar."
   },
   play: {
    k: "call",
    title: "Telefon berbunyi",
    how: "Ini panggilan latihan. Baca apa yang pemanggil kata, kemudian pilih apa yang anda akan buat.",
    steps: [
     {
      say: "Mak, ini saya! Telefon saya rosak. Ini nombor kawan saya. Saya dalam masalah.",
      opts: [
       ["Aduh! Kawan yang mana? Kamu cedera?", 0, "Anda prihatin, tetapi kini anda sudah masuk ke dalam ceritanya. Perlahan dahulu."],
       ["Mak akan putuskan panggilan ini dan telefon nombor kamu sendiri.", 1, "Betul. Satu langkah ini mematahkan helah."]
      ]
     },
     {
      say: "Tidak, jangan putuskan! Polis ada di sini. Hantar ₹30,000 dalam lima minit!",
      opts: [
       ["Beri nombor akaun.", 0, "Tergesa-gesa dan wang ialah tanda amaran paling besar."],
       ["Apa kata rahsia keluarga kita?", 1, "Bagus. Orang asing tidak dapat menjawabnya."]
      ]
     },
     {
      say: "Kata rahsia? Mak, tak ada masa! Dan tolong jangan beritahu Ayah.",
      opts: [
       ["Baiklah, Mak tak akan beritahu sesiapa.", 0, "Rahsia melindungi penipu, bukan anda."],
       ["Mak putuskan panggilan ini. Mak akan beritahu Ayah dan telefon anak Mak.", 1, "Tepat sekali. Henti, semak, beritahu."]
      ]
     }
    ],
    end: "Anda menelefon anak pada nombornya sendiri. Dia selamat. Wang anda juga selamat."
   },
   lab: {
    k: "role",
    title: "Berlatih dengan pemanggil palsu",
    how: "AI akan berlakon sebagai saudara yang tiba-tiba perlukan wang. Ini hanya latihan. Cuba kekal selamat. Jangan taip nama, nombor atau kod sebenar di sini.",
    open: "Helo? Helo, dengar tak? Ini saya! Saya dalam masalah besar. Tolonglah, saya perlukan bantuan cepat.",
    ph: "Taip apa yang anda akan kata…"
   },
   kitT: ["Mesej amaran untuk keluarga", "Idea kata rahsia keluarga"],
   project: {
    title: "Senarai telefon semula anda",
    brief: "Fikirkan siapa yang mungkin disamar oleh penipu. Rancang cara anda akan menyemak.",
    fields: [
     ["who", "Tiga orang yang suaranya anda akan terus percaya", "cth. anak lelaki, adik perempuan, kawan lama", 1],
     ["how", "Bagaimana anda akan menyemak setiap seorang?", "cth. telefon nombor anak yang tersimpan, kemudian isterinya", 1]
    ]
   }
  },
  {
   id: 2,
   title: "Wajah dalam panggilan video",
   line: "Video pun boleh palsu. Melihat bukan bukti.",
   intro: "Kita selalu kata, bila nampak barulah percaya. AI telah mengubahnya. Kini wajah pada skrin boleh dibuat oleh komputer.",
   frames: [
    {
     cap: "Video palsu yang dibuat oleh AI dipanggil deepfake.",
     v: [
      ["emo", "🎭"],
      ["big", "Deepfake = AI palsu"]
     ]
    },
    {
     cap: "Ia boleh meletakkan wajah dan suara seseorang pada orang lain.",
     v: [
      [
       "cards",
       [
        ["Foto bos anda", "daripada internet"],
        ["AI", "menggerakkan bibir"],
        ["Bos palsu", "pada skrin anda", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Orang terkenal paling kerap ditiru. Seorang menteri, bintang filem atau ahli perniagaan kaya seolah-olah menjanjikan wang kepada anda.",
     v: [
      [
       "chat",
       [
        ["model", "Labur 21,000 rupee hari ini. Dapat 500,000 bulan depan!", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Jangan cari kesilapan pada wajah. Yang palsu semakin baik setiap bulan.",
     v: [
      [
       "cards",
       [
        ["Mencari bibir yang pelik", "tidak cukup", "bad"],
        ["Semak dengan cara lain", "berkesan", "good"]
       ]
      ]
     ]
    },
    {
     cap: "Lihat apa yang diminta. Adakah tentang wang, kod atau rahsia? Jadi berhenti, dan semak dengan cara lain.",
     v: [
      [
       "cards",
       [
        ["Wang?", ""],
        ["Kod?", ""],
        ["Rahsia?", ""]
       ]
      ],
      ["big", "Kalau begitu, henti."]
     ]
    }
   ],
   outro: "Jangan tanya, adakah wajah ini benar? Tanya, apa yang orang ini mahu daripada saya?",
   see: "Filem ini menunjukkan topeng teater untuk deepfake, iklan palsu yang menjanjikan wang cepat, dan tiga kata amaran: wang, kod, rahsia.",
   points: [
    ["Panggilan video boleh jadi palsu.", "AI boleh meniru wajah dan menggerakkannya secara langsung, atau memainkan video yang dibuat lebih awal.", "\"Pegawai bank\" membuat panggilan yang sangat pendek dan berkata talian tidak elok."],
    ["Wajah terkenal digunakan untuk menjual pembohongan.", "Pemimpin dan bintang sebenar tidak menawarkan pelan wang peribadi dalam iklan.", "\"Menteri Kewangan mengesyorkan aplikasi ini.\" Semak berita sebenar. Anda tidak akan menjumpainya."],
    ["Nilai permintaan, bukan wajah.", "Wajah yang sempurna dengan permintaan yang pelik tetap scam.", "Anak saudara dalam video mahukan kod kad hadiah. Putuskan panggilan dan telefon dia."]
   ],
   story: ["2024", "Semua orang dalam mesyuarat itu palsu", "Seorang pekerja di Hong Kong menyertai mesyuarat video dengan ketua kewangan dan rakan sekerja syarikatnya. Mereka menyuruhnya menghantar wang. Dia membuat 15 pindahan, kira-kira 2 bilion rupee. Semua orang lain dalam mesyuarat itu ialah AI palsu."],
   idea: "Nilai permintaan, bukan wajah.",
   more: ["Ada orang kata anda boleh mengesan deepfake dengan meminta pemanggil menoleh ke sisi atau melambai di depan muka. Ia mungkin membantu, tetapi jangan bergantung padanya. Alat ini cepat bertambah baik.", "Yang tidak pernah berubah ialah permintaannya. Wang, kod, rahsia dan tergesa-gesa. Jika anda nampak semua ini, tamatkan panggilan dan semak pada nombor atau laman web yang sudah anda tahu."],
   case: {
    year: "Senario",
    title: "Bintang dan wang simpanan",
    body: "Raman, 67, melihat video seorang ahli perniagaan terkenal memuji satu aplikasi pelaburan. Ia nampak sempurna. Sebelum membayar, dia menunjukkannya kepada anak perempuannya. Anaknya mencari berita dan menjumpai amaran ahli perniagaan itu sendiri: video itu palsu.",
    lesson: "Tunjukkan kepada seorang lagi sebelum anda membayar."
   },
   play: {
    k: "sort",
    title: "Percaya, atau semak dahulu?",
    how: "Baca setiap situasi. Pilih Tiada masalah atau Semak dahulu.",
    choices: ["Tiada masalah", "Semak dahulu"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["Anak perempuan anda membuat panggilan video dari nombornya sendiri untuk menunjukkan bayinya.", 0, "Nombornya sendiri, dan dia tidak meminta apa-apa."],
     ["Seorang pemain kriket terkenal dalam iklan berkata: gandakan wang anda dalam aplikasi ini.", 1, "Wajah terkenal dan wang cepat. Helah deepfake yang biasa."],
     ["Bos anda, dengan nombor baharu, mahukan bayaran segera melalui video.", 1, "Nombor baharu, wang dan tergesa-gesa. Telefon nombor lama."],
     ["Doktor yang anda kunjungi menelefon pada masa yang anda tempah, dan bertanya khabar.", 0, "Anda memang menunggu panggilan ini. Namun, jangan sekali-kali berkongsi kod."],
     ["\"Pengurus bank\" dalam video meminta anda menunjukkan kad.", 1, "Tiada bank yang meminta anda menunjukkan kad dalam panggilan."],
     ["Kawan lama dalam video perlukan wang hospital dan berkata: jangan telefon sesiapa.", 1, "Wang dan rahsia. Telefon kawan itu pada nombor lama."]
    ]
   },
   lab: {
    k: "ask",
    title: "Adakah video ini satu helah?",
    how: "Terangkan satu video atau panggilan. AI akan menyebut tanda-tanda amaran. Jangan taip nama atau nombor sebenar.",
    label: "Apa yang anda lihat?",
    btn: "Cari tanda amaran",
    examples: [
     ["Bintang dan aplikasi", "Video seorang pelakon terkenal berkata saya boleh mendapat 200,000 rupee sebulan jika saya menyertai aplikasi pelaburan hari ini dan membayar 5,000 rupee."],
     ["Video daripada bos", "Pengurus saya membuat panggilan video dari nombor baharu. Dia kata mesyuarat itu rahsia dan saya mesti membayar pembekal dalam 10 minit."],
     ["Panggilan keluarga", "Kakak saya membuat panggilan video dari nombor biasanya untuk menunjukkan dapur baharunya. Dia tidak meminta apa-apa."]
    ]
   },
   kitT: ["Semak video yang \"terlalu bagus\"", "Terangkan deepfake kepada ibu bapa saya"],
   project: {
    title: "Tiga soalan anda",
    brief: "Tulis tiga soalan yang boleh anda tanya dalam panggilan video yang pelik.",
    fields: [
     ["q", "Tiga soalan yang hanya boleh dijawab oleh orang sebenar", "cth. Apa yang kita makan semasa kamu datang dahulu?", 1]
    ]
   }
  },
  {
   id: 3,
   title: "Mesej yang sempurna",
   line: "Mesej scam kini tiada kesalahan ejaan.",
   intro: "Bertahun-tahun kita diberitahu, cari ejaan yang salah. AI menulis bahasa Inggeris, Tamil dan Melayu dengan sempurna. Jadi kita perlukan tanda yang lebih baik.",
   frames: [
    {
     cap: "Mesej scam lama mudah ditertawakan.",
     v: [
      [
       "chat",
       [
        ["model", "Pelangan yang dihormat akaun awak telah di sekat!!", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Kini AI menulisnya seperti bank sebenar, dalam apa-apa bahasa.",
     v: [
      [
       "chat",
       [
        ["model", "Pelanggan yang dihormati, sila kemas kini KYC anda hari ini untuk mengelakkan gangguan perkhidmatan.", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Jadi jangan semak ejaan. Semak tiga perkara: siapa, apa dan ke mana.",
     v: [
      [
       "cards",
       [
        ["Siapa", "yang menghantarnya?"],
        ["Apa", "yang mereka mahu?"],
        ["Ke mana", "pautan itu pergi?"]
       ]
      ]
     ]
    },
    {
     cap: "Pautan ialah mata kail. Ia membuka tiruan laman web sebenar, dan mencuri apa yang anda taip.",
     v: [
      [
       "cards",
       [
        ["yourbank.example", "yang sebenar", "good"],
        ["yourbank-kyc.example", "yang tiruan", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Jangan sekali-kali tekan pautan. Buka aplikasi sendiri, atau taip alamatnya sendiri.",
     v: [
      ["emo", "🚪"],
      ["big", "Guna pintu anda sendiri, bukan pintu mereka."]
     ]
    }
   ],
   outro: "Jangan buka pintu yang mereka tunjukkan. Guna pintu anda sendiri.",
   see: "Filem ini menunjukkan mesej scam lama yang penuh kesilapan, kemudian mesej sempurna yang dibuat AI, dan dua nama laman web yang nampak hampir sama.",
   points: [
    ["Tulisan yang baik tidak membuktikan apa-apa.", "AI menulis mesej yang kemas dan sopan dalam setiap bahasa.", "\"Kami mementingkan keselamatan anda. Sila sahkan akaun anda.\" Bunyinya rasmi. Ia mungkin scam."],
    ["Jangan tekan pautan dalam mesej.", "Pautan boleh membuka tiruan laman web sebenar. Apa yang anda taip di situ pergi kepada pencuri.", "Mesej bil elektrik? Tutup. Buka aplikasi elektrik anda sendiri dan lihat."],
    ["Jangan pasang fail daripada sembang.", "Fail yang berakhir dengan .apk ialah aplikasi. Ia boleh membaca mesej dan kod anda.", "\"Jemputan kahwin.apk\" bukan jemputan. Kad sebenar datang sebagai gambar atau PDF."],
    ["Pintu anda sendiri selamat.", "Guna aplikasi yang sudah ada, nombor pada kad bank anda, atau pergi ke cawangan.", "Telefon nombor yang tercetak di belakang kad anda, bukan nombor dalam mesej."]
   ],
   story: ["Amaran benar", "Kad kahwin yang sebenarnya aplikasi", "Polis di banyak negeri di India, termasuk Himachal Pradesh, Rajasthan dan Maharashtra, telah memberi amaran tentang kad kahwin yang dihantar di WhatsApp sebagai fail .apk. Apabila dibuka, ia memasang aplikasi tersembunyi yang boleh mencuri butiran bank."],
   idea: "Guna pintu anda sendiri, bukan pintu yang mereka hantar.",
   more: ["Semak siapa yang menghantarnya. Sesiapa pun boleh meletakkan logo bank sebagai gambar profil. Logo tidak membuktikan apa-apa.", "Semak apa yang ia mahu. Mesej sebenar memberi maklumat. Mesej scam mendesak anda: tekan sekarang, bayar sekarang, atau perkhidmatan dipotong malam ini.", "Di India, anda boleh melaporkan panggilan, SMS atau mesej WhatsApp yang mencurigakan di laman web atau aplikasi kerajaan Sanchar Saathi, di bawah nama Chakshu."],
   case: {
    year: "Senario",
    title: "Elektrik dipotong 9:30 malam ini",
    body: "Meena, 63, menerima SMS: \"Elektrik anda akan dipotong pada 9:30 malam. Telefon pegawai ini.\" Dia takut. Tetapi dia menggunakan pintunya sendiri. Dia membuka aplikasi elektriknya. Bil itu sudah pun dibayar.",
    lesson: "Rasa takut ialah sebahagian daripada mesej. Semak dalam aplikasi anda sendiri."
   },
   play: {
    k: "spot",
    title: "Cari tanda amaran",
    how: "Mesej ini scam. Tekan setiap bahagian yang menjadi tanda amaran.",
    from: "SMS daripada nombor tidak dikenali",
    parts: [
     ["Pelanggan yang dihormati,", 0, "Hanya sapaan. Tetapi perhatikan: ia tidak menyebut nama anda."],
     ["akaun anda akan disekat hari ini.", 1, "Takut dan tergesa-gesa."],
     ["Terima kasih kerana berurusan dengan kami.", 0, "Kata-kata sopan. Ia tidak membuktikan apa-apa."],
     ["Tekan bank-kyc-update.example", 1, "Pautan yang bukan alamat bank anda sendiri."],
     ["dan masukkan nombor kad serta PIN anda.", 1, "Tiada bank yang meminta PIN dalam mesej."],
     ["Jangan pergi ke cawangan, ia tutup.", 1, "Mereka mahu menjauhkan anda daripada bantuan sebenar."]
    ],
    done: "Anda telah menemui semua tanda amaran."
   },
   lab: {
    k: "ask",
    title: "Semak mesej dengan AI",
    how: "Tampal mesej yang pelik. Buang dahulu nama, nombor akaun dan kod. AI boleh terlepas pandang scam, jadi sentiasa guna pintu anda sendiri juga.",
    label: "Mesej itu",
    btn: "Semak mesej ini",
    examples: [
     ["Bungkusan", "Bungkusan anda ditahan di kastam. Bayar 25 rupee di pautan ini dalam masa 2 jam atau ia akan dipulangkan."],
     ["KYC", "Pelanggan yang dihormati, KYC anda telah tamat tempoh. Akaun anda akan disekat hari ini. Kemas kini sekarang melalui pautan."],
     ["Peringatan sebenar", "Janji temu anda esok jam 10 pagi. Sila bawa laporan lama anda."]
    ]
   },
   kitT: ["Semak mesej yang pelik", "Balasan sopan kepada saudara"],
   project: {
    title: "Pintu-pintu anda sendiri",
    brief: "Senaraikan cara selamat yang anda akan guna, supaya anda tidak perlukan pautan.",
    fields: [
     ["doors", "Untuk bank, elektrik dan syarikat telefon: bagaimana anda akan menyemak?", "cth. Bank: nombor pada kad saya. Elektrik: aplikasi saya.", 1]
    ]
   }
  },
  {
   id: 4,
   title: "Mengapa orang bijak tertipu",
   line: "Scam menyerang perasaan anda, bukan otak anda.",
   intro: "Doktor pernah tertipu. Pengurus bank pernah tertipu. Jurutera pernah tertipu. Ini bukan soal kebijaksanaan. Ini soal menjadi manusia.",
   frames: [
    {
     cap: "Penipu tidak melawan otak anda. Dia membangkitkan satu perasaan yang kuat.",
     v: [
      ["emo", "😨"],
      ["big", "Perasaan dahulu. Fikiran kemudian."]
     ]
    },
    {
     cap: "Takut: polis akan datang. Sayang: anak anda cedera.",
     v: [
      [
       "cards",
       [
        ["Takut", "\"Anda akan ditangkap.\"", "bad"],
        ["Sayang", "\"Anak anda cedera.\"", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Tamak: gandakan wang anda. Hormat: saya bos kamu, buat sekarang.",
     v: [
      [
       "cards",
       [
        ["Tamak", "\"Gandakan wang anda.\"", "bad"],
        ["Hormat", "\"Saya bos kamu.\"", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Kemudian datang desakan, supaya anda tidak sempat duduk dan berfikir.",
     v: [
      ["emo", "⏳"],
      ["big", "Sekarang! Sekarang! Sekarang!"]
     ]
    },
    {
     cap: "Apabila satu panggilan membuat jantung anda berdegup laju, itulah penggera anda. Tarik nafas. Minum air. Tunggu.",
     v: [
      ["emo", "🥛"],
      ["big", "Jantung laju? Tangan perlahan."]
     ]
    }
   ],
   outro: "Jantung laju bermakna tangan mesti perlahan. Jika anda mesti bertindak pada minit ini juga, ia mungkin satu helah.",
   see: "Filem ini menunjukkan wajah risau, empat kad bernama takut, sayang, tamak dan hormat, sebuah jam pasir, dan segelas air untuk mengingatkan anda supaya berhenti sejenak.",
   points: [
    ["Tertipu tidak bermakna bodoh.", "Penipu berlatih sepanjang hari. Mereka ada skrip. Anda baru mendengarnya kali pertama.", "Ramai mangsa ialah pegawai, guru dan jurutera."],
    ["Kenali empat perasaan itu.", "Takut, sayang, tamak dan hormat. Hampir setiap scam menggunakan salah satu.", "\"SIM anda akan disekat\" ialah takut. \"Anda menang kereta\" ialah tamak."],
    ["Desakan ialah gamnya.", "Tanpa desakan, anda akan bertanya kepada seseorang, dan helah itu gagal.", "\"Tinggal 10 minit sahaja.\" Pejabat sebenar memberi anda beberapa hari, dan surat."],
    ["Ambil masa lima minit.", "Fikiran anda kembali jernih apabila anda berhenti sejenak. Kecemasan sebenar tidak akan musnah dalam lima minit.", "Katakan: \"Nanti saya telefon semula.\" Kemudian minum segelas air."]
   ],
   story: ["2024", "Ahli perniagaan terkemuka pun tertipu", "Ketua sebuah syarikat tekstil besar di India yang berusia 82 tahun ditunjukkan perbicaraan mahkamah palsu dalam talian. Dia diberitahu bahawa dia sedang disiasat, dan kehilangan 70 juta rupee. Dia menceritakan kisahnya kepada umum supaya orang lain belajar. Polis kemudian mendapatkan semula sebahagian besar wang itu."],
   idea: "Jantung laju? Tangan perlahan.",
   more: ["Penipu menggunakan AI untuk memilih perasaan yang sesuai bagi anda. AI boleh membaca apa yang anda kongsi secara umum: keluarga, kerja, percutian terakhir. Kemudian ia menulis cerita yang sesuai dengan hidup anda.", "Jadi, berasa sesuatu dengan kuat bukan kelemahan. Ia berguna. Anggap ia seperti penggera asap. Henti dahulu, kemudian lihat."],
   case: {
    year: "Senario",
    title: "Segelas air",
    body: "Joseph, 71, diberitahu melalui telefon bahawa pencennya akan dihentikan hari itu. Tangannya menggigil. Dia teringat satu peraturan, dan berkata dia perlu minum segelas air. Semasa minum, dia memberitahu isterinya. Isterinya ketawa: \"Pejabat pencen tak telefon pukul 8 malam.\"",
    lesson: "Berhenti sejenak mengembalikan akal yang waras."
   },
   play: {
    k: "sort",
    title: "Namakan perasaan itu",
    how: "Perasaan mana yang digunakan penipu? Pilih satu untuk setiap ayat.",
    choices: ["Takut", "Sayang", "Tamak", "Hormat"],
    tones: ["", "", "", ""],
    items: [
     ["\"Ada kes polis atas nama anda.\"", 0, "Takut bermasalah dengan undang-undang."],
     ["\"Nenek, dompet saya hilang. Tolong saya.\"", 1, "Sayang kepada cucu."],
     ["\"Anda telah menang kereta. Bayar cukai sahaja.\"", 2, "Tamak: hadiah yang anda tidak pernah sertai."],
     ["\"Ini pengarah urusan. Saya mahu ini dibuat secara senyap.\"", 3, "Hormat kepada orang atasan."],
     ["\"Akaun bank anda akan ditutup malam ini.\"", 0, "Takut kehilangan wang."],
     ["\"Ahli kami mendapat 30% setiap bulan.\"", 2, "Tamak. Tiada sesiapa boleh menjanjikan ini."]
    ]
   },
   lab: {
    k: "ask",
    title: "Perasaan mana yang digunakannya?",
    how: "Taip satu ayat daripada panggilan atau mesej. AI akan menamakan perasaan itu dan memberi anda jawapan yang tenang.",
    label: "Apa yang mereka kata?",
    btn: "Namakan perasaan itu",
    examples: [
     ["Polis", "Puan, Aadhaar puan telah digunakan dalam jenayah. Jangan putuskan talian atau puan akan ditangkap."],
     ["Hadiah", "Tahniah! Anda memenangi loteri 2.5 juta rupee. Bayar 9,000 untuk pemprosesan."],
     ["Bos", "Saya dalam mesyuarat dan tak boleh bercakap. Beli kad hadiah untuk pelanggan dan hantar kodnya kepada saya. Cepat."]
    ]
   },
   kitT: ["Ayat tenang saya", "Terangkan tanpa rasa malu"],
   project: {
    title: "Titik lemah anda",
    brief: "Semua orang ada titik lemah. Mengetahuinya ialah perisai anda.",
    fields: [
     ["feel", "Perasaan mana yang akan mempengaruhi anda: takut, sayang, tamak atau hormat? Mengapa?", "cth. Sayang. Saya sanggup buat apa sahaja untuk cucu saya.", 1],
     ["say", "Apa yang anda akan kata untuk mendapat masa lima minit?", "cth. Saya akan telefon semula selepas bercakap dengan isteri saya."]
    ]
   }
  },
  {
   id: 5,
   title: "Henti, Semak, Beritahu",
   line: "Tiga perkataan kecil yang menewaskan hampir setiap scam.",
   intro: "Anda tidak perlu tahu semua scam. Terlalu banyak. Anda perlukan tiga perkataan. Henti. Semak. Beritahu.",
   frames: [
    {
     cap: "Henti. Jangan bayar, jangan tekan, jangan kongsi. Putuskan panggilan.",
     v: [
      ["emo", "✋"],
      ["big", "HENTI"]
     ]
    },
    {
     cap: "Semak. Guna nombor, aplikasi atau pejabat yang sudah anda tahu.",
     v: [
      ["emo", "🔎"],
      ["big", "SEMAK"]
     ]
    },
    {
     cap: "Beritahu. Bercakap dengan seorang yang anda percaya, sebelum anda buat apa-apa.",
     v: [
      ["emo", "🗣️"],
      ["big", "BERITAHU"]
     ]
    },
    {
     cap: "Setiap langkah mematahkan satu bahagian helah. Henti mematahkan desakan. Semak mematahkan pembohongan. Beritahu mematahkan rahsia.",
     v: [
      [
       "cards",
       [
        ["Henti", "mematahkan desakan", "good"],
        ["Semak", "mematahkan pembohongan", "good"],
        ["Beritahu", "mematahkan rahsia", "good"]
       ]
      ]
     ]
    },
    {
     cap: "Ia mengambil masa lima minit. Bank sebenar, bos sebenar dan anak sebenar semuanya sanggup menunggu lima minit.",
     v: [
      ["emo", "⏱️"],
      ["big", "Orang sebenar boleh menunggu."]
     ]
    }
   ],
   outro: "Henti. Semak. Beritahu. Tulis di atas kertas dan letakkan dekat telefon anda.",
   see: "Filem ini menunjukkan tangan yang diangkat untuk henti, kanta pembesar untuk semak, dan wajah yang bercakap untuk beritahu.",
   points: [
    ["HENTI: jangan buat apa-apa selama lima minit.", "Jangan bayar, jangan tekan, jangan kongsi kod. Anda dibenarkan memutuskan apa-apa panggilan. Ia bukan biadab.", "\"Nanti saya telefon semula.\" Kemudian tekan butang merah."],
    ["SEMAK: guna cara anda sendiri, bukan cara mereka.", "Nombor yang tersimpan, aplikasi anda sendiri, nombor yang tercetak pada kad anda, atau pejabat sebenar.", "\"Bank\" menelefon anda. Telefon nombor di belakang kad bank anda."],
    ["BERITAHU: sebutkannya kepada seorang.", "Scam bunyinya pelik apabila anda menyebutnya dengan kuat. Orang lain cepat nampak.", "\"Mereka mahu saya buka kamera sepanjang malam.\" Jiran anda berkata: \"Itu scam!\""]
   ],
   story: ["Cuba buat", "Kertas dekat telefon", "Tulis tiga perkataan pada kertas kecil: Henti, Semak, Beritahu. Di bawahnya tulis nombor seorang yang dipercayai, dan 1930. Tampalkannya dekat telefon anda. Pada saat takut, anda tidak akan ingat kursus. Anda akan nampak kertas itu."],
   idea: "Henti. Semak. Beritahu. Orang sebenar boleh menunggu lima minit.",
   more: ["Mengapa tiga langkah dan bukan satu? Scam berdiri di atas tiga kaki: desakan, pembohongan dan rahsia. Patahkan satu kaki dan ia jatuh.", "Di tempat kerja pun sama. Henti sebelum membayar. Semak dengan orang itu pada nombor yang diketahui. Beritahu pengurus atau pasukan IT anda.", "Pilih orang untuk \"beritahu\" hari ini, bukan pada hari panggilan itu. Tanya mereka: boleh saya telefon kalau saya terima panggilan pelik?"],
   case: {
    year: "Senario",
    title: "Kerja baharu, e-mel pelik",
    body: "Pada hari ketiga bekerja, Divya menerima e-mel daripada \"pengarah\" yang meminta senarai telefon kakitangan. Dia berhenti. Dia menyemak dengan ketua pasukannya. Dia memberitahu pasukan IT. Sembilan orang lain juga menerimanya. Pesanannya memberi amaran tepat pada masanya.",
    lesson: "Memberitahu seorang boleh melindungi seluruh pejabat."
   },
   play: {
    k: "order",
    title: "Susun langkah mengikut urutan",
    how: "Pemanggil berkata akaun anda akan disekat. Tekan langkah mengikut urutan yang betul, bermula dengan yang pertama.",
    items: [
     ["Tarik nafas. Katakan: \"Nanti saya telefon semula.\"", "Henti. Ini mematahkan desakan."],
     ["Putuskan panggilan.", "Anda dibenarkan. Ia bukan biadab."],
     ["Keluarkan kad bank anda dan cari nombor di belakangnya.", "Semak. Ini pintu anda sendiri."],
     ["Telefon nombor itu dan tanya sama ada ada masalah.", "Sekarang anda bercakap dengan bank sebenar."],
     ["Beritahu keluarga anda tentang panggilan itu.", "Beritahu. Kini mereka juga selamat."]
    ],
    done: "Itulah dia: Henti, Semak, Beritahu."
   },
   lab: {
    k: "ask",
    title: "Pelan Henti, Semak, Beritahu anda",
    how: "Terangkan panggilan atau mesej yang merisaukan. AI akan menulis tiga langkah anda.",
    label: "Apa yang berlaku?",
    btn: "Beri saya 3 langkah",
    examples: [
     ["Panggilan bank", "Seseorang dari bank saya berkata kad saya akan disekat hari ini kecuali saya membacakan kod yang saya terima."],
     ["E-mel kerja", "Bos saya menghantar e-mel dari alamat Gmail, meminta saya menukar akaun bank pembekal."],
     ["Jiran", "Jiran saya kata saya boleh dapat bonus pencen kerajaan jika saya beri Aadhaar dan satu kod kepada ejen."]
    ]
   },
   kitT: ["Pelan Henti, Semak, Beritahu saya", "Poster untuk dinding"],
   project: {
    title: "Kertas dekat telefon anda",
    brief: "Isi di sini, kemudian salin ke atas kertas sebenar.",
    fields: [
     ["person", "Siapa orang untuk anda \"beritahu\"? (nama pertama sahaja)", "cth. Kavitha, anak perempuan saya"],
     ["backup", "Siapa yang kedua, jika yang pertama tidak menjawab?", "cth. Anand, jiran saya"],
     ["place", "Di mana anda akan menampal kertas itu?", "cth. di peti sejuk"]
    ]
   }
  },
  {
   id: 6,
   title: "Panggilan polis palsu",
   line: "Tiada polis yang menangkap sesiapa melalui panggilan video.",
   intro: "Seorang lelaki beruniform muncul pada skrin anda. Di belakangnya ada bendera polis. Dia berkata anda di bawah tangkapan digital. Inilah kebenarannya. Perkara itu tidak wujud.",
   frames: [
    {
     cap: "Ia bermula dengan cerita kecil: bungkusan berisi dadah, atau Aadhaar anda digunakan dalam jenayah.",
     v: [
      [
       "chat",
       [
        ["model", "Bungkusan atas nama anda mengandungi dadah. Saya sambungkan anda kepada polis.", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Kemudian anda melihat pegawai palsu, mahkamah palsu dan dokumen palsu.",
     v: [
      [
       "cards",
       [
        ["Uniform", "palsu", "bad"],
        ["Mahkamah", "palsu", "bad"],
        ["Surat", "palsu", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Mereka mengarahkan anda membuka kamera, dan tidak memberitahu sesiapa. Kadang-kadang berhari-hari.",
     v: [
      ["emo", "📹"],
      ["big", "\"Terus di depan kamera. Jangan beritahu sesiapa.\""]
     ]
    },
    {
     cap: "Kemudian mereka meminta anda menghantar wang simpanan, untuk diperiksa. Wang itu tidak akan kembali.",
     v: [
      [
       "chat",
       [
        ["model", "Hantar wang simpanan anda ke akaun kerajaan yang selamat ini.", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Undang-undang di India tiada tangkapan digital. Putuskan panggilan. Kemudian telefon 1930.",
     v: [
      ["emo", "📵"],
      ["big", "Putuskan panggilan. Dail 1930."]
     ]
    }
   ],
   outro: "Polis sebenar datang ke pintu anda, dengan dokumen. Mereka tidak menangkap anda melalui telefon.",
   see: "Filem ini menunjukkan suasana malam yang gelap, kad yang mengatakan uniform, mahkamah dan surat semuanya palsu, dan telefon dengan garis merentasinya.",
   points: [
    ["\"Tangkapan digital\" tidak wujud.", "Polis, CBI, kastam, pejabat cukai dan hakim tidak menangkap orang melalui telefon atau panggilan video.", "\"Puan, anda di bawah tangkapan digital.\" Sebaik sahaja anda mendengar ini, anda tahu ia scam."],
    ["Tiada pegawai yang meminta wang.", "Tiada \"akaun kerajaan yang selamat\" untuk memeriksa wang simpanan anda.", "\"Pindahkan sekarang. Selepas diperiksa kami pulangkan.\" Ini sentiasa bohong."],
    ["Mereka memastikan anda bersendirian.", "Kamera terbuka, pintu tertutup, tiada panggilan kepada keluarga. Bersendirian, anda akan percaya mereka.", "Jika seseorang berkata \"jangan beritahu keluarga\", beritahu keluarga anda serta-merta."],
    ["Anda boleh memutuskan panggilan.", "Ia bukan satu jenayah. Tiada apa-apa akan berlaku kepada anda. Jika anda risau, pergi ke balai polis terdekat.", "Putuskan panggilan. Beritahu jiran. Dail 1930."]
   ],
   story: ["India", "Berbilion-bilion rupee", "Kerajaan India memberitahu Mahkamah Agung bahawa penjenayah telah mengambil kira-kira 30 bilion rupee melalui panggilan \"tangkapan digital\". Ramai mangsa ialah warga emas. Mahkamah telah meminta CBI menyiasat kes-kes ini di seluruh negara."],
   idea: "Jika mereka menangkap anda melalui skrin, mereka bukan polis.",
   more: ["AI membuat panggilan ini lebih meyakinkan. Ia boleh membuat uniform, pejabat, cap mahkamah dan suara dalam beberapa minit. Jadi jangan cuba menilai sama ada dokumen itu nampak benar.", "Tanya satu soalan sahaja: adakah saya ditangkap melalui telefon? Jika ya, ia scam. Anda tidak perlukan ujian lain.", "Jika pegawai polis sebenar perlukan anda, anda boleh bertanya nama dan balainya, memutuskan panggilan, dan pergi ke balai itu bersama ahli keluarga."],
   case: {
    year: "Senario",
    title: "Jiran di muka pintu",
    body: "Lakshmi, 69, berada dalam panggilan video selama enam jam. Dia diarahkan supaya tidak bergerak. Jirannya mengetuk pintu untuk memulangkan periuk dan nampak wajahnya. \"Siapa di telefon itu?\" Jiran itu mengambil telefon, memutuskan panggilan dan mendail 1930. Lakshmi belum sempat menghantar wang.",
    lesson: "Jenguklah orang yang tinggal sendirian. Satu ketukan boleh menyelamatkan mereka."
   },
   play: {
    k: "call",
    title: "Panggilan \"polis\"",
    how: "Ini panggilan latihan. Pilih jawapan paling selamat setiap kali.",
    steps: [
     {
      say: "Ini syarikat kurier. Bungkusan atas nama anda mengandungi dadah. Saya sambungkan anda kepada polis.",
      opts: [
       ["Itu bukan milik saya! Tolong sambungkan, saya akan jelaskan.", 0, "Kini mereka akan membawa anda kepada pegawai palsu. Lebih baik putuskan panggilan."],
       ["Saya tidak menghantar bungkusan. Saya putuskan panggilan ini.", 1, "Bagus. Masa terbaik untuk berhenti ialah pada minit pertama."]
      ]
     },
     {
      say: "(Mereka menelefon lagi melalui video.) Saya Inspektor Kumar. Anda di bawah tangkapan digital. Jangan tutup kamera.",
      opts: [
       ["Baik tuan. Tolong jangan tangkap saya.", 0, "Anda selamat. Tiada sesiapa boleh menangkap anda melalui video."],
       ["Tiada tangkapan digital di India. Selamat tinggal.", 1, "Betul. Anda sudah tahu kebenarannya."]
      ]
     },
     {
      say: "Kalau anda beritahu sesiapa, keluarga anda juga akan ditangkap!",
      opts: [
       ["Saya beritahu anak saya sekarang, dan telefon 1930.", 1, "Cemerlang. Memberitahu seseorang menamatkan kuasa mereka."],
       ["Baiklah, saya akan diam.", 0, "Inilah yang paling mereka mahu. Sentiasa beritahu seseorang."]
      ]
     }
    ],
    end: "Anda kekal tenang, memutuskan panggilan dan memberitahu seseorang. Begitulah scam ini berakhir."
   },
   lab: {
    k: "role",
    title: "Berlatih dengan pegawai palsu",
    how: "AI akan berlakon sebagai pegawai palsu. Berlatih berkata tidak. Ini hanya latihan, dan anda boleh berhenti bila-bila masa. Jangan taip butiran sebenar.",
    open: "Ini jabatan jenayah. Satu kes telah didaftarkan atas nama anda. Anda tidak boleh memutuskan panggilan ini. Faham?",
    ph: "Taip apa yang anda akan kata…"
   },
   kitT: ["Beri amaran kepada saudara yang lebih tua", "Notis untuk jalan kami"],
   project: {
    title: "Jenguk seseorang",
    brief: "Fikirkan seseorang yang tinggal sendirian atau berasa sunyi.",
    fields: [
     ["who", "Siapa yang anda akan beritahu tentang panggilan polis palsu?", "cth. mak cik saya, guru saya yang sudah bersara"],
     ["what", "Apa yang anda akan kata, dalam dua ayat?", "cth. Tiada sesiapa boleh menangkap anda melalui telefon. Kalau mereka telefon, putuskan dan telefon saya.", 1]
    ]
   }
  },
  {
   id: 7,
   title: "Wang, kod dan UPI",
   line: "PIN anda hanya untuk menghantar wang. Bukan untuk menerimanya.",
   intro: "Telefon anda kini ialah dompet anda. Tiga peraturan kecil memastikan dompet itu tertutup.",
   frames: [
    {
     cap: "Peraturan pertama. Taip PIN UPI hanya untuk menghantar wang. Bukan untuk menerimanya.",
     v: [
      [
       "cards",
       [
        ["Menghantar", "perlukan PIN anda"],
        ["Menerima", "tidak perlukan apa-apa", "good"]
       ]
      ]
     ]
    },
    {
     cap: "Jadi jika seseorang berkata, imbas ini dan masukkan PIN untuk mendapat bayaran balik, itu helah.",
     v: [
      [
       "chat",
       [
        ["model", "Imbas kod ini dan masukkan PIN anda untuk mendapat bayaran balik.", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Peraturan kedua. OTP ialah kunci kepada wang anda. Jangan sekali-kali membacakannya kepada sesiapa.",
     v: [
      ["emo", "🔑"],
      ["big", "OTP = kunci anda"]
     ]
    },
    {
     cap: "Peraturan ketiga. Jangan sekali-kali berkongsi skrin, atau memasang aplikasi, untuk pemanggil.",
     v: [
      ["emo", "📱"],
      ["big", "Mereka nampak semua yang anda nampak."]
     ]
    },
    {
     cap: "Bank anda tidak akan meminta PIN, OTP atau skrin anda.",
     v: [
      [
       "cards",
       [
        ["PIN", "jangan", "bad"],
        ["OTP", "jangan", "bad"],
        ["Skrin", "jangan", "bad"]
       ]
      ]
     ]
    }
   ],
   outro: "PIN untuk membayar. OTP bukan untuk sesiapa. Skrin untuk anda sahaja.",
   see: "Filem ini menunjukkan tangan menggunakan telefon, kad yang mengatakan menerima wang tidak perlukan apa-apa, kunci untuk OTP, dan tiga perkara yang bank tidak pernah minta.",
   points: [
    ["PIN bermakna wang keluar.", "Untuk menerima wang anda tidak perlu buat apa-apa. Tiada PIN, tiada imbasan, tiada kelulusan.", "Pembeli sofa lama anda menghantar kod QR \"untuk membayar anda\". Jika anda mengimbasnya dan memasukkan PIN, anda yang membayar pembeli."],
    ["OTP ialah kunci.", "Kod yang dihantar ke telefon anda membuka akaun anda. Bacakannya, dan anda menyerahkan kunci.", "\"Saya dari bank. Beri kod itu untuk menghentikan penipuan.\" Pemanggil itulah penipunya."],
    ["Jangan kongsi skrin anda.", "Aplikasi perkongsian skrin menunjukkan segalanya kepada pemanggil, termasuk kod anda.", "\"Pasang aplikasi ini dan saya akan uruskan bayaran balik.\" Kata tidak, dan putuskan panggilan."],
    ["Lihat nama sebelum membayar.", "Aplikasi UPI anda menunjukkan nama sebelum anda menaip PIN. Bacanya setiap kali.", "Anda membayar kedai susu, tetapi nama orang asing muncul. Henti."]
   ],
   story: ["Harian", "Penjual sofa", "Seorang penjual mengiklankan sofa lama dalam talian. Pembeli terus bersetuju tanpa melihatnya, dan menghantar kod QR \"untuk bayaran\". Penjual mengimbasnya, memasukkan PIN, dan kehilangan wang. NPCI, yang mengendalikan UPI, menyatakannya dengan jelas: PIN hanya diperlukan untuk menghantar wang, bukan menerimanya."],
   idea: "PIN untuk membayar. Bukan untuk menerima.",
   more: ["Dua lagi tabiat baik. Tetapkan had harian UPI yang rendah dalam aplikasi bank anda. Dan simpan wang simpanan besar dalam akaun yang tidak dipautkan kepada UPI.", "Bank di India kini membuat panggilan perkhidmatan dari nombor yang bermula dengan 1600. Ini membantu, tetapi tetap jangan kongsi kod dalam apa-apa panggilan. Jika tidak pasti, putuskan panggilan dan telefon nombor pada kad anda.", "Pejabat pencen tidak meminta OTP melalui telefon untuk \"memperbaharui\" sijil hayat anda. Buatlah di bank, di pejabat pos, atau dalam aplikasi rasmi dengan keluarga di sebelah anda."],
   case: {
    year: "Senario",
    title: "Ujian 10 rupee",
    body: "Seorang pemanggil memberitahu Selvam, pemilik kedai: \"Saya akan pulangkan ₹4,999. Mula-mula, ujian ₹10.\" Dia menghantar permintaan bayaran. Selvam membaca skrin dengan kuat: \"Bayar ₹4,999.\" Bukan terima. Bayar. Dia menekan Tolak.",
    lesson: "Baca perkataan pada skrin: Bayar, atau Diterima?"
   },
   play: {
    k: "sort",
    title: "Selamat, atau henti?",
    how: "Baca setiap satu. Pilih Selamat atau Henti.",
    choices: ["Selamat", "Henti"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["Anda mengimbas kod QR kedai, menyemak nama kedai dan membayar sayur.", 0, "Anda yang membayar, dan namanya betul."],
     ["Pembeli berkata: masukkan PIN anda untuk menerima bayaran saya.", 1, "Menerima wang tidak pernah perlukan PIN."],
     ["Pemanggil dari \"khidmat pelanggan\" meminta anda memasang aplikasi perkongsian skrin.", 1, "Dia akan nampak kod anda."],
     ["Anda menyemak baki dalam aplikasi bank anda sendiri di rumah.", 0, "Aplikasi anda sendiri, masa anda sendiri."],
     ["\"Pegawai bank\" meminta kod yang baru anda terima.", 1, "OTP bukan untuk sesiapa."],
     ["Anak saudara meminta ID UPI anda untuk menghantar hadiah hari jadi.", 0, "ID UPI hanya untuk menerima. Dia tidak perlukan PIN anda."],
     ["Anda mencari \"talian bayaran balik\" di internet dan menelefon nombor pertama yang anda nampak.", 1, "Penipu meletakkan nombor palsu di situ. Guna nombor dalam aplikasi atau pada kad."]
    ]
   },
   lab: {
    k: "ask",
    title: "Bayar, atau jangan bayar?",
    how: "Terangkan bayaran yang diminta seseorang. AI akan beritahu apa yang perlu disemak. Jangan taip PIN, OTP atau nombor kad anda.",
    label: "Apa yang mereka minta anda buat?",
    btn: "Apa yang perlu saya semak?",
    examples: [
     ["Pembeli sofa", "Saya menjual sofa lama. Pembeli menghantar kod QR dan berkata saya perlu mengimbasnya dan memasukkan PIN untuk mendapat wang."],
     ["Bayaran balik", "Khidmat pelanggan berkata mereka akan memulangkan 2,000 rupee jika saya memasang aplikasi dan berkongsi skrin."],
     ["Kedai", "Saya di kedai sayur yang biasa. Saya mengimbas kod QR dan ia menunjukkan nama kedai itu."]
    ]
   },
   kitT: ["Kad keselamatan bayaran", "Balas pembeli yang pelik"],
   project: {
    title: "Tutup dompet anda",
    brief: "Pilih dua tetapan untuk ditukar minggu ini. Minta ahli keluarga duduk bersama anda.",
    fields: [
     ["set", "Dua perkara yang anda akan buat", "cth. rendahkan had harian UPI, buang aplikasi yang saya tidak kenal", 1],
     ["help", "Siapa yang akan duduk bersama anda?", "cth. anak saya pada hari Ahad"]
    ]
   }
  },
  {
   id: 8,
   title: "Terlalu bagus untuk jadi benar",
   line: "Wang mudah, kerja idaman dan orang asing yang manis.",
   intro: "Bukan semua scam menakutkan anda. Ada yang membuat anda tersenyum. Selalunya inilah yang paling merugikan.",
   frames: [
    {
     cap: "Pelaburan. Satu kumpulan menunjukkan untung besar setiap hari. Untung itu hanya angka pada skrin.",
     v: [
      [
       "cards",
       [
        ["Hari 1", "₹5,000"],
        ["Hari 7", "₹50,000"],
        ["Untuk keluarkan", "\"Bayar cukai dahulu\"", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Kerja. Kerja dari rumah, tekan suka pada video, dapat 3,000 sehari. Kemudian mereka minta anda membayar.",
     v: [
      [
       "chat",
       [
        ["model", "Anda terpilih! Bayar 2,500 untuk kit latihan anda.", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Orang asing yang manis. Mesej baik selama berminggu-minggu. Kemudian masalah tiba-tiba, dan permintaan wang.",
     v: [
      ["emo", "💌"],
      ["big", "AI boleh bersembang sepanjang hari."]
     ]
    },
    {
     cap: "Mula-mula mereka memberi sedikit. Mereka bayar anda 500 rupee, supaya anda percayakan mereka dengan 50,000.",
     v: [
      [
       "cards",
       [
        ["Mereka beri", "₹500"],
        ["Mereka ambil", "₹50,000", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Kerja sebenar membayar anda. Pelaburan sebenar boleh turun. Kawan sebenar boleh bertemu anda.",
     v: [
      [
       "cards",
       [
        ["Kerja sebenar", "membayar anda", "good"],
        ["Pelaburan sebenar", "boleh rugi", "good"],
        ["Kawan sebenar", "boleh bertemu", "good"]
       ]
      ]
     ]
    }
   ],
   outro: "Kalau ia mudah, rahsia dan pasti untung, ia tidak benar.",
   see: "Filem ini menunjukkan lampu berkilauan, jadual untung yang semakin besar, mesej kerja yang meminta yuran, dan surat cinta.",
   points: [
    ["Tiada sesiapa boleh menjanjikan untung.", "Pelaburan sebenar naik dan turun. \"Pasti untung\" ialah tanda scam.", "\"30% setiap bulan, dijamin.\" Orang yang jujur tidak akan berkata begini."],
    ["Kerja sebenar tidak pernah meminta wang.", "Bukan untuk latihan, uniform, komputer riba atau surat tawaran.", "\"Bayar ₹2,500. Ia boleh dipulangkan.\" Henti. Semak halaman kerjaya syarikat itu sendiri."],
    ["Hadiah kecil membina kepercayaan besar.", "Mereka membiarkan anda menang dahulu. Ia umpan, seperti cacing pada mata kail.", "Anda dapat ₹500 kerana menyukai video. Selepas itu mereka minta ₹10,000 untuk \"membuka\" lebih banyak kerja."],
    ["Orang asing itu mungkin mesin.", "AI boleh menghantar mesej manis kepada beribu-ribu orang serentak, dengan foto seseorang yang tidak wujud.", "Tiga minggu mesej baik, tetapi kameranya sentiasa rosak."]
   ],
   story: ["Graduan baharu", "Surat tawaran untuk dijual", "Pelajar yang mencari kerja pertama menerima surat tawaran yang kemas selepas sembang yang sangat pendek, kemudian diminta membayar \"deposit yang boleh dipulangkan\". Syarikat besar seperti Amazon menyatakan dengan jelas bahawa mereka tidak mengenakan bayaran pada mana-mana peringkat pengambilan."],
   idea: "Mudah, rahsia dan pasti untung? Jadi ia tidak benar.",
   more: ["Sebelum melabur, semak bahawa syarikat itu berdaftar. Di India, laman web rasmi SEBI menyenaraikan penasihat dan broker berdaftar. Kumpulan WhatsApp atau Telegram bukan broker.", "Untuk pinjaman, guna bank atau pemberi pinjaman yang dikenali. Sesetengah aplikasi pinjaman menyalin kenalan dan foto anda, kemudian mengugut anda.", "Jika anda sudah membayar, henti sekarang. Jangan bayar \"cukai\" atau \"yuran pelepasan\" untuk mendapatkan wang anda semula. Itu scam yang sama, bersambung."],
   case: {
    year: "Senario",
    title: "Dua tawaran dalam satu hari",
    body: "Karthik, 22, menerima dua tawaran kerja. Satu meminta ₹3,000 untuk komputer riba. Satu lagi memintanya datang ke pejabat untuk temu duga. Dia menelefon syarikat pertama pada nombor di laman webnya sendiri. Mereka tidak pernah mendengar tentangnya.",
    lesson: "Telefon syarikat itu sendiri. Ia mengambil masa tiga minit."
   },
   play: {
    k: "flip",
    title: "Terbalikkan kad",
    how: "Setiap kad ada janji manis. Tekan untuk melihat kebenaran di sebaliknya.",
    cards: [
     ["📈", "Untung 5% dijamin setiap minggu", "Tiada sesiapa boleh menjamin untung. Aplikasi itu menunjukkan angka rekaan. Anda tidak akan dapat mengeluarkan wang."],
     ["💼", "Kerja dari rumah. Suka video. ₹3,000 sehari", "Mula-mula mereka bayar anda sedikit. Kemudian anda mesti membayar untuk teruskan. Wang bergerak sehala."],
     ["🎁", "Anda menang hadiah. Bayar cukai sahaja", "Anda tidak boleh menang peraduan yang tidak anda sertai. Cukai sebenar tidak dibayar ke UPI individu."],
     ["💌", "Seorang doktor asing mahu mengahwini anda", "Kemudian hadiah \"tersekat di kastam\" dan anda mesti membayar. Doktor itu tidak wujud."],
     ["🏦", "Pinjaman segera. Tiada dokumen", "Aplikasi itu mengambil kenalan dan foto anda, dan kemudian mengugut anda. Guna bank sebenar."],
     ["🔁", "Kami boleh dapatkan semula wang anda yang hilang", "Scam kedua untuk orang yang sudah tertipu. Bantuan sebenar, 1930, percuma."]
    ]
   },
   lab: {
    k: "ask",
    title: "Adakah tawaran ini benar?",
    how: "Taip tawaran yang anda terima: kerja, pelaburan atau kawan. AI akan menunjukkan apa yang pelik, dan cara menyemaknya.",
    label: "Tawaran itu",
    btn: "Periksa tawaran ini",
    examples: [
     ["Kerja", "Kerja kemasukan data, dari rumah, 35,000 sebulan. Tiada temu duga. Bayar deposit 1,999 yang boleh dipulangkan untuk kad ID."],
     ["Pelaburan", "Kumpulan WhatsApp mengajar jual beli saham. Ahli mendapat 10% seminggu. Saya mesti menghantar wang ke akaun peribadi."],
     ["Kerja biasa", "Syarikat yang saya mohon meminta saya datang ke pejabatnya pada hari Isnin untuk temu duga. Mereka tidak meminta wang."]
    ]
   },
   kitT: ["Semak tawaran kerja", "Tolak kawan \"pelaburan\""],
   project: {
    title: "Ujian \"terlalu bagus\" anda",
    brief: "Tulis tiga soalan anda sendiri untuk ditanya sebelum bersetuju dengan apa-apa tawaran.",
    fields: [
     ["q", "Tiga soalan", "cth. Siapa dapat wang itu? Boleh saya jumpa mereka? Sudahkah saya tanya abang saya?", 1]
    ]
   }
  },
  {
   id: 9,
   title: "Kerja pertama anda: scam di tempat kerja",
   line: "Pekerja baharu ialah sasaran pertama. Tanya sebelum bertindak.",
   intro: "Anda ada kerja baharu, e-mel baharu dan bos baharu yang jarang anda temui. Penipu suka minggu ini.",
   frames: [
    {
     cap: "Anda menulis, gembira menyertai syarikat baharu saya. Kini penipu tahu nama anda, syarikat anda dan bahawa anda orang baharu.",
     v: [
      [
       "chat",
       [
        ["user", "Teruja menyertai syarikat baharu saya!"]
       ]
      ]
     ]
    },
    {
     cap: "Kemudian datang mesej daripada bos. Awak lapang? Saya perlukan bantuan kecil, segera.",
     v: [
      [
       "chat",
       [
        ["model", "Hai, ini pengarah. Awak lapang? Saya perlukan bantuan kecil. Jangan hebohkan.", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Ia mungkin meminta kad hadiah, akaun bank yang ditukar, kata laluan atau senarai kakitangan.",
     v: [
      [
       "cards",
       [
        ["Kad hadiah", "", "bad"],
        ["Akaun bank baharu", "", "bad"],
        ["Kata laluan", "", "bad"],
        ["Senarai kakitangan", "", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Orang baharu takut bertanya. Itulah helah sebenarnya. Bertanya bukan kelemahan. Ia tugas anda.",
     v: [
      [
       "chat",
       [
        ["user", "Tuan, saya terima mesej ini. Adakah daripada tuan?", "good"]
       ]
      ]
     ]
    },
    {
     cap: "Dan jika anda tersalah klik, beritahu pasukan IT serta-merta. Cepat dan jujur sentiasa lebih baik daripada menyembunyikannya.",
     v: [
      ["emo", "🙋"],
      ["big", "Beritahu awal."]
     ]
    }
   ],
   outro: "Syarikat yang baik tidak menghukum soalan yang berhati-hati.",
   see: "Filem ini menunjukkan pejabat, hantaran gembira tentang kerja baharu, mesej daripada pengarah palsu, dan empat perkara yang diminta penipu di tempat kerja.",
   points: [
    ["Semak penghantar sebenar.", "Lihat alamat e-mel penuh, bukan nama sahaja. AI boleh meniru gaya penulisan bos anda.", "Nama: \"Pengarah\". Alamat: director.office@gmail.com. Syarikat anda tidak menggunakan Gmail."],
    ["Bayaran atau pertukaran bank perlukan orang kedua.", "Jangan sekali-kali menukar akaun pembekal atau membayar berdasarkan satu e-mel. Telefon nombor yang diketahui.", "\"Kami ada akaun bank baharu.\" Anda menelefon pembekal pada nombor lama. Mereka berkata: \"Tidak ada pun.\""],
    ["Jangan luluskan log masuk yang tidak anda mulakan.", "Jika telefon anda bertanya \"Adakah ini anda?\" dan anda tidak sedang log masuk, tekan Tidak.", "Sepuluh permintaan pada tengah malam? Seseorang ada kata laluan anda. Tekan Tidak, tukar kata laluan, dan beritahu IT."],
    ["Jangan tampal rahsia syarikat ke dalam AI.", "Senarai pelanggan, gaji, kata laluan dan kontrak jangan dimasukkan, kecuali syarikat anda telah meluluskan alat itu.", "Perlukan bantuan menulis e-mel? Buang nama dan nombor dahulu."],
    ["Lapor awal.", "Klik yang dilaporkan dalam lima minit ialah masalah kecil. Klik yang disembunyikan boleh menghentikan seluruh pejabat.", "\"Saya membuka fail pelik pada 10:15. Saya tidak menyentuh apa-apa lagi.\""]
   ],
   story: ["2024", "Kesilapan 15 pindahan", "Ingat pekerja Hong Kong dari pelajaran 2? Mula-mula dia menyangka mesej itu palsu. Kemudian mesyuarat video yang penuh dengan \"rakan sekerja\" menghilangkan keraguannya. Satu panggilan ke ibu pejabat pada nombor yang diketahui sudah cukup untuk menghentikannya."],
   idea: "Orang baharu? Tanya sebelum bertindak.",
   more: ["Banyak scam di tempat kerja bermula dengan hantaran anda sendiri. Tunggu beberapa minggu sebelum mengumumkan kerja baharu, dan jangan tunjukkan kad ID dalam foto.", "Pasukan HR tidak akan meminta kata laluan bank atau OTP anda. Jika \"HR\" meminta butiran bank melalui e-mel pada minggu pertama anda, pergi ke meja mereka atau telefon mereka.", "Kunci komputer apabila anda bangun. Jangan guna pemacu USB yang anda jumpa. Guna kata laluan yang berbeza untuk kerja."],
   case: {
    year: "Senario",
    title: "Kad hadiah",
    body: "Imran, pada hari keduanya, menerima mesej daripada \"pengurus\": beli lima kad hadiah untuk pelanggan, hantar kodnya, saya dalam mesyuarat. Dia pergi ke bilik mesyuarat dan bertanya. Pengurus itu tidak menghantar apa-apa. Dia mengucapkan terima kasih kepada Imran di hadapan pasukan.",
    lesson: "Pergi ke mejanya. Ia mengambil masa satu minit."
   },
   play: {
    k: "sort",
    title: "Minggu pertama anda",
    how: "Baca setiap mesej di tempat kerja. Pilih Buat atau Tanya dahulu.",
    choices: ["Buat", "Tanya dahulu"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["Ketua pasukan yang duduk di sebelah anda meminta anda menyertai mesyuarat jam 4 petang.", 0, "Bersemuka, dan tiada risiko."],
     ["E-mel daripada \"pengarah\" dari alamat Gmail mahukan senarai gaji.", 1, "Alamat salah, data peribadi."],
     ["Pembekal menghantar e-mel tentang akaun bank baharu dan mahukan bayaran hari ini.", 1, "Telefon pembekal pada nombor lama."],
     ["Telefon anda meminta anda meluluskan log masuk. Anda sedang makan tengah hari.", 1, "Tekan Tidak, kemudian beritahu pasukan IT."],
     ["Anda menggunakan AI untuk memperbaiki nota terima kasih biasa, tanpa nama di dalamnya.", 0, "Tiada maklumat peribadi, jadi tiada mudarat."],
     ["Pasukan IT \"perlukan\" kata laluan anda untuk membaiki komputer.", 1, "Pasukan IT sebenar tidak pernah perlukan kata laluan anda."],
     ["Anda membuka borang cuti di laman web kakitangan syarikat sendiri.", 0, "Tempat biasa, dibuka oleh anda sendiri."]
    ]
   },
   lab: {
    k: "role",
    title: "Berlatih dengan bos palsu",
    how: "AI akan berlakon sebagai bos palsu dalam sembang. Berlatih memberi jawapan yang sopan dan tegas. Ini hanya latihan. Jangan taip butiran syarikat sebenar.",
    open: "Hai. Ini pengarah. Awak ada di meja? Saya mahu sesuatu dibuat secara senyap, dan cepat.",
    ph: "Taip balasan anda…"
   },
   kitT: ["Cara sopan berkata \"biar saya semak\"", "Laporkan kesilapan kepada IT"],
   project: {
    title: "Kad minggu pertama anda",
    brief: "Cari jawapan ini di tempat kerja anda, atau rancang cara mencarinya.",
    fields: [
     ["it", "Bagaimana anda melaporkan e-mel pelik atau kesilapan?", "cth. Meja bantuan IT, nombor sambungan ada di laman web kakitangan", 1],
     ["pay", "Apa yang anda akan kata apabila seseorang meminta bayaran segera atau kata laluan?", "cth. Saya akan sahkan melalui telefon dahulu.", 1]
    ]
   }
  },
  {
   id: 10,
   title: "Jam pertama",
   line: "Jika ia berlaku: telefon 1930, telefon bank, beritahu seseorang.",
   intro: "Ia boleh berlaku kepada sesiapa. Jika ia berlaku kepada anda, satu jam seterusnya lebih penting daripada kesilapan itu.",
   frames: [
    {
     cap: "Wang yang dicuri bergerak pantas, dari satu akaun ke akaun seterusnya. Jadi anda juga mesti pantas.",
     v: [
      [
       "cards",
       [
        ["Bank anda", ""],
        ["Akaun 1", "", "bad"],
        ["Akaun 2", "", "bad"],
        ["Tunai", "", "bad"]
       ]
      ]
     ]
    },
    {
     cap: "Pertama, dail 1930. Ia talian bantuan jenayah siber kebangsaan India.",
     v: [
      ["emo", "☎️"],
      ["big", "1930"]
     ]
    },
    {
     cap: "Kedua, telefon bank anda. Katakan, ada penipuan, sila sekat akaun dan kad saya.",
     v: [
      [
       "chat",
       [
        ["user", "Ada penipuan pada akaun saya. Sila sekat sekarang.", "good"]
       ]
      ]
     ]
    },
    {
     cap: "Ketiga, tulis aduan di cybercrime.gov.in. Simpan setiap mesej dan tangkapan skrin.",
     v: [
      ["emo", "📝"],
      ["big", "cybercrime.gov.in"]
     ]
    },
    {
     cap: "Dan beritahu keluarga anda. Rasa malu hanya membantu penipu.",
     v: [
      ["emo", "🤝"],
      ["big", "Ini bukan salah anda."]
     ]
    }
   ],
   outro: "Telefon 1930. Telefon bank. Beritahu seseorang. Walaupun sudah berjam-jam, tetap telefon.",
   see: "Filem ini menunjukkan wang bergerak melalui deretan akaun, nombor 1930 dalam huruf besar, panggilan kepada bank, dan dua tangan bersalaman.",
   points: [
    ["Telefon 1930 serta-merta.", "Mereka boleh memaklumkan bank supaya menahan wang sebelum ia dikeluarkan. Lebih cepat anda telefon, lebih baik peluangnya.", "Sediakan: nama bank, jumlah, masa dan nombor bayaran."],
    ["Kemudian telefon bank anda.", "Minta mereka menyekat kad, UPI dan perbankan dalam talian. Tulis nombor aduan.", "Guna nombor pada kad anda. Jangan cari dalam internet."],
    ["Simpan bukti.", "Jangan padam sembang itu, walaupun ia membuat anda sedih. Ambil tangkapan skrin.", "Nombor pemanggil, mesej, skrin bayaran dan masa."],
    ["Buat aduan dalam talian juga.", "Pergi ke cybercrime.gov.in, atau ke balai polis atau unit siber terdekat. Minta ahli keluarga membantu.", "Taip alamat itu sendiri. Bantuan sebenar daripada kerajaan adalah percuma."],
    ["Jangan bayar untuk mendapatkan wang semula.", "\"Ejen pemulihan\" selalunya penipu yang sama juga.", "\"Bayar ₹5,000 dan kami pulangkan ₹50,000 anda.\" Tidak. Putuskan panggilan."]
   ],
   story: ["2023", "Dia menelefon, dan ia berhasil", "Lelaki di Kozhikode, dari pelajaran 1, membuat satu perkara yang betul selepas kesilapan itu. Dia melaporkannya. Polis mengesan ₹40,000 miliknya ke satu akaun bank di negeri lain dan membekukannya."],
   idea: "1930. Bank. Beritahu. Dalam jam pertama jika boleh, kemudian pun tetap buat.",
   more: ["Bagaimana jika anda berkongsi kod tetapi belum kehilangan wang? Telefon bank sekarang. Tukar PIN dan kata laluan. Jangan tunggu dan lihat.", "Bagaimana jika anda memasang aplikasi pelik? Hidupkan mod penerbangan supaya telefon terputus daripada talian. Guna telefon lain untuk menelefon bank. Kemudian minta bantuan membuang aplikasi itu.", "Jika orang yang anda sayang tertipu, jangan marah. Katakan: \"Terima kasih kerana beritahu saya. Mari kita telefon 1930 bersama.\""],
   case: {
    year: "Senario",
    title: "Dua belas minit",
    body: "Fathima, 58, membayar ₹85,000 kepada pegawai bayaran balik palsu. Dia berasa sangat sedih, tetapi dia teringat satu nombor. Dua belas minit kemudian dia sudah menelefon 1930 dan banknya. Sebahagian wang itu masih dalam akaun pertama, dan ia ditahan.",
    lesson: "Jangan duduk bersama rasa malu. Angkat telefon."
   },
   play: {
    k: "order",
    title: "Jam pertama, mengikut urutan",
    how: "Anda baru kehilangan wang kepada penipu. Tekan langkah mengikut urutan yang betul, bermula dengan yang pertama.",
    items: [
     ["Putuskan panggilan dengan penipu. Jangan bayar lagi.", "Hentikan kerugian dahulu."],
     ["Dail 1930 dan laporkan bayaran itu.", "Mereka boleh memaklumkan bank dengan cepat."],
     ["Telefon bank dan sekat kad serta UPI anda.", "Ini menutup pintu."],
     ["Ambil tangkapan skrin dan tulis masa serta jumlahnya.", "Bukti anda."],
     ["Buat aduan di cybercrime.gov.in bersama ahli keluarga.", "Kini ia sudah direkodkan, dan anda tidak bersendirian."]
    ],
    done: "Anda tahu apa yang perlu dibuat. Ajar seorang lagi."
   },
   lab: {
    k: "ask",
    title: "Tulis aduan anda",
    how: "Berlatih menulis aduan yang jelas. Guna cerita rekaan. AI akan menyusunnya dan menunjukkan apa yang kurang.",
    label: "Apa yang berlaku? (cerita rekaan)",
    btn: "Tulis aduan saya",
    examples: [
     ["Bayaran balik", "Semalam jam 4 petang seorang lelaki berkata dia dari khidmat pelanggan. Saya memasang satu aplikasi. 12,000 rupee keluar dari akaun saya dalam dua bayaran."],
     ["Kerja", "Saya membayar 2,500 rupee melalui UPI untuk kit latihan kerja pada hari Isnin. Kini mereka tidak menjawab."],
     ["Saudara palsu", "Pemanggil itu bunyinya seperti anak saudara saya dan meminta 20,000. Saya menghantarnya pada jam 11 pagi. Anak saudara saya kata dia tidak menelefon."]
    ]
   },
   kitT: ["Tulis aduan penipuan saya", "Bantu seseorang yang tertipu"],
   project: {
    title: "Simpan nombor-nombor ini sekarang",
    brief: "Buat ini pada telefon anda hari ini, kemudian tulis di sini.",
    fields: [
     ["done", "Sudahkah anda menyimpan 1930 dan nombor bank dari kad anda?", "cth. Sudah, disimpan sebagai \"Bantuan penipuan\" dan \"Bank saya\""],
     ["teach", "Siapa yang anda akan ajar?", "cth. isteri saya, dua kawan yang berjalan pagi dengan saya"]
    ]
   }
  }
 ],
 chapters: [
  {
   id: "d0",
   title: "Jadikan telefon dan keluarga anda selamat",
   sub: "Lapan tugas kecil untuk satu petang yang tenang",
   beats: [
    {
     t: "scene",
     clip: "c-elder-smart",
     line: "Satu petang yang tenang. Secawan teh. Lapan tugas kecil yang memastikan anda selamat sepanjang tahun."
    },
    {
     t: "say",
     big: "Duduk bersama orang yang anda percaya.",
     text: "Jika anda berumur lebih 60 tahun, minta anak atau cucu duduk bersama. Jika anda cucunya, buatlah teh. Jangan ambil telefon dan buat untuk mereka. Biar mereka sendiri menekan butang."
    },
    {
     t: "cards",
     numbered: true,
     title: "Pada telefon",
     items: [
      ["Simpan tiga nombor", "1930, nombor bank dari kad anda, dan orang untuk anda \"beritahu\"."],
      ["Kunci skrin", "Guna PIN atau cap jari. Bukan 1234, dan bukan tahun lahir anda."],
      ["Buang aplikasi yang tidak dikenali", "Tanya: adakah saya memasangnya? Adakah saya menggunakannya? Jika tidak, buang."],
      ["Kunci WhatsApp", "Dalam Tetapan, Akaun, hidupkan pengesahan dua langkah. Jangan sekali-kali berkongsi kod 6 digit."],
      ["Rendahkan had UPI anda", "Dalam aplikasi bank, tetapkan had harian yang kecil. Anda boleh menaikkannya bila-bila masa."]
     ]
    },
    {
     t: "cards",
     numbered: true,
     title: "Bersama keluarga",
     items: [
      ["Pilih kata rahsia", "Satu perkataan yang pelik. Sebut hanya secara bersemuka. Jangan taip dalam sembang."],
      ["Setuju dengan satu peraturan", "Tiada sesiapa dalam keluarga ini menghantar wang selepas satu panggilan tanpa menelefon semula."],
      ["Sembunyikan video keluarga", "Jadikan akaun media sosial peribadi, supaya orang asing tidak boleh meniru suara."]
     ]
    },
    {
     t: "compare",
     left: ["Lemah", "Ahad", "Mudah diteka."],
     right: ["Kuat", "Gajah jeruk", "Pelik, lucu dan mudah diingat."],
     caption: "Jangan guna contoh ini. Pilih perkataan anda sendiri."
    },
    {
     t: "note",
     text: "Jangan tulis kata rahsia dalam kursus ini, dalam sembang atau dalam telefon. Simpan dalam kepala."
    },
    {
     t: "say",
     big: "Janji tidak akan memarahi.",
     text: "Ramai orang menyembunyikan scam kerana takut anak-anak marah. Katakan ini hari ini: jika ia berlaku, beritahu saya serta-merta. Saya tidak akan marah."
    },
    {
     t: "scene",
     clip: "c-gold",
     line: "Keluarga yang selalu berbual amat sukar ditipu."
    }
   ]
  },
  {
   id: "d1",
   title: "Bulan pertama anda di tempat kerja",
   sub: "Senarai semak yang tenang untuk pekerja baharu",
   beats: [
    {
     t: "scene",
     clip: "c-team",
     line: "Pada bulan pertama, semua orang masih asing. Sebab itulah anda perlukan pelan yang mudah."
    },
    {
     t: "cards",
     numbered: true,
     title: "Sebelum anda mula",
     items: [
      ["Semak tawaran", "Cari laman web syarikat itu sendiri. Telefon nombor di situ. Tanya sama ada tawaran itu benar."],
      ["Jangan bayar apa-apa", "Tiada yuran untuk latihan, komputer riba, uniform atau semakan latar belakang."],
      ["Kongsi dokumen hanya dengan HR sebenar", "Hantar Aadhaar dan PAN anda hanya selepas anda menyemak syarikat itu, dan hanya dengan cara yang diberitahu HR pada nombor yang diketahui."]
     ]
    },
    {
     t: "cards",
     numbered: true,
     title: "Pada minggu pertama anda",
     items: [
      ["Kenali alamat sebenar", "Bagaimana rupa e-mel syarikat yang sebenar? Apa yang ada selepas tanda @?"],
      ["Cari meja bantuan IT", "Simpan nombornya sebelum anda perlukannya."],
      ["Tanya cara bayaran dibuat", "Siapa yang meluluskan? Dua orang mana yang mesti bersetuju?"],
      ["Tanya alat AI mana yang dibenarkan", "Guna yang itu sahaja untuk kerja, dan jangan masukkan data peribadi."]
     ]
    },
    {
     t: "compare",
     left: ["Berisiko", "\"Baik tuan, saya buat sekarang.\"", "Anda mempercayai satu nama pada skrin."],
     right: ["Selamat", "\"Baik tuan, saya akan telefon tuan untuk sahkan.\"", "Sopan, cepat dan profesional."]
    },
    {
     t: "say",
     big: "Pengurus yang baik suka soalan ini.",
     text: "\"Boleh saya sahkan ini dengan tuan melalui telefon?\" Ia menunjukkan anda berhati-hati dengan wang syarikat. Tiada sesiapa hilang kerja kerana bertanya."
    },
    {
     t: "note",
     warn: true,
     text: "Tersalah klik? Jangan matikan komputer, jangan sembunyikan, jangan padam. Telefon pasukan IT dan beritahu mereka masa serta apa yang anda nampak."
    },
    {
     t: "scene",
     clip: "c-skyline",
     line: "Jadilah orang baharu yang bertanya, dan menyelamatkan syarikat."
    }
   ]
  }
 ],
 packT: ["Untuk ibu bapa dan datuk nenek", "Untuk keluarga", "Untuk pekerja baharu", "Untuk kedai dan pejabat kecil"],
 trick: {
  name: "Suara yang lenyap",
  steps: [
   {
    say: "Dengar. Saya boleh bercakap dengan suara sesiapa pun. \"Helo, Mak!\"",
    show: "🎩 📞"
   },
   {
    say: "Tetapi minta satu perkara daripada saya: telefon saya semula pada nombor saya sendiri…",
    wave: true,
    show: "📵"
   },
   {
    say: "Dan saya lenyap! Suara tiruan tidak dapat menjawab telefon anak anda. Sebab itulah menelefon semula sentiasa berkesan.",
    show: "✅"
   }
  ]
 },
 final: {
  title: "Projek akhir: pelan keselamatan anda",
  sub: "Tulis pelan Henti, Semak, Beritahu anda sendiri. Minta Friend menyemaknya, perbaiki jika mahu, kemudian hantar. Inilah maksud sijil anda. Jangan tulis kata rahsia, PIN atau nombor akaun anda.",
  fields: [
   {
    id: "stop",
    tag: "HENTI",
    label: "Apa yang anda akan kata untuk menamatkan panggilan yang mendesak?",
    ph: "cth. Nanti saya telefon semula. Kemudian saya putuskan panggilan.",
    min: 4
   },
   {
    id: "check",
    tag: "SEMAK",
    label: "Bagaimana anda akan menyemak panggilan daripada bank, keluarga dan bos anda?",
    ph: "cth. Bank: nombor pada kad saya. Keluarga: nombor yang tersimpan. Bos: …",
    min: 8
   },
   {
    id: "tell",
    tag: "BERITAHU",
    label: "Siapa yang anda akan beritahu dahulu, dan apa yang anda akan buat jika wang hilang?",
    ph: "cth. Saya akan beritahu anak perempuan saya. Jika wang hilang saya akan telefon 1930 dan …",
    min: 8
   }
  ],
  need: "Isi ketiga-tiga bahagian dengan sedikit lagi butiran.",
  tryBtn: "Minta Friend semak pelan saya",
  submit: "Hantar pelan saya",
  result: "Nasihat Friend"
 },
 ui: {
  stepsIntro: "Setiap pelajaran ada 5 langkah",
  playbookSub: "Nota keselamatan anda sendiri",
  playbookH: "Buku nota keselamatan saya",
  certLeft: (d, t) => `Anda telah menamatkan ${d} daripada ${t} pelajaran. Setiap pelajaran berakhir dengan kuiz pendek (4 daripada 5 betul untuk lulus, cuba seberapa banyak kali yang anda mahu). Dua bab senarai semak tiada kuiz. Kemudian tulis satu pelan keselamatan pendek. Yang masih perlu dibuat:`,
  allDoneMsg: "Anda telah menamatkan semua pelajaran. Satu pelan keselamatan pendek, kemudian sijil anda.",
  fpDone: "Pelan keselamatan anda telah dihantar.",
  fpThanks: "Syabas. Pelan keselamatan anda telah disimpan. Sekarang taip nama anda untuk sijil.",
  fpAfter: "Selepas pelajaran",
  fbBestPh: "Contohnya: panggilan latihan, Henti Semak Beritahu, audio pada setiap skrin…",
  copyPrompt: "Mesej yang boleh ditulis AI untuk anda",
  copyPromptSub: "Salin ke dalam mana-mana aplikasi AI. Tukar bahagian dalam [kurungan].",
  restInFullSub: "Semua senarai semak, panggilan latihan dan kuiz. ₹99 untuk setahun penuh.",
  stop: "Henti",
  check: "Semak",
  tell: "Beritahu"
 },
 friend: {
  locked: n => `Ini pratonton percuma pelajaran ${n}. Buka semua pelajaran dengan ₹99.`,
  film: (n, t) => `Pelajaran ${n}: **${t}**. Tekan main. Ia mengambil masa kira-kira seminit.`,
  learn: "Beberapa perkara penting, setiap satu dengan contoh. Kemudian sebuah cerita, dan mesej yang boleh ditulis AI untuk anda.",
  lab: "Sekarang berlatih dengan AI. Jangan taip kod, PIN atau nombor akaun sebenar.",
  check: () => 'Kuiz pendek dengan soalan baharu setiap kali. Jangan tergesa-gesa. Tiada had masa.',
  welcome1: "Selamat datang. Saya **Friend**, pemandu anda. Kita akan belajar menghentikan penipu bersama-sama, dengan perlahan dan mudah.",
  welcome2: "Setiap pelajaran ada 5 langkah: **Tonton**, **Belajar**, **Main**, **Cuba dengan AI**, **Kuiz**. Tekan **Dengar** di bawah, dan saya akan membacakan mana-mana skrin kepada anda.",
  begin: "Mari mula",
  beginReply: "Mainkan filem itu. Saya di sini bila-bila anda perlukan saya."
 },
 audio: {
  film: (n, t) => `Pelajaran ${n}. ${t}. Skrin ini ada filem pendek dengan suara. Tekan butang main yang besar di tengah untuk memulakannya.`,
  learn: "Ini skrin Belajar. Ia mengandungi perkara penting pelajaran ini, setiap satu dengan contoh, kemudian sebuah cerita. Dengar, atau baca perlahan-lahan.",
  play: "Ini skrin Main. Ia ada permainan kecil. Tiada apa-apa di sini yang benar, jadi anda tidak boleh membuat kesilapan yang merugikan.",
  lab: "Ini skrin Cuba dengan AI. Anda menaip sesuatu, atau menekan contoh, dan AI menjawab. Jangan taip PIN, kod atau nombor akaun sebenar.",
  check: "Ini skrin Kuiz. Tekan satu jawapan untuk setiap soalan, kemudian tekan butang di hujung untuk menyemak.",
  locked: "Filem ini ialah pratonton percuma. Bahagian lain pelajaran ini dibuka dengan kursus penuh.",
  chapter: "Ini bab senarai semak. Tiada kuiz. Dengar, buat tugas kecil itu, dan tekan butang di hujung.",
  certificate: "Ini skrin sijil. Ia menunjukkan apa yang telah anda siapkan, dan apa yang tinggal sebelum sijil anda.",
  library: "Skrin ini ada mesej siap yang boleh anda salin ke dalam aplikasi AI.",
  playbook: "Ini buku nota anda. Jawapan yang anda tulis dalam pelajaran disimpan di sini, pada peranti ini."
 },
 landing: {
  h1: "Kesan scam AI sebelum ia sampai ke wang anda.",
  lede: "Untuk ibu bapa, datuk nenek dan orang yang memulakan kerja pertama. Tonton, dengar dan berlatih dengan panggilan olok-olok yang selamat. Setiap skrin boleh dibacakan.",
  trailer: "Tonton treler",
  tryFree: "Cuba 2 pelajaran percuma",
  noSignup: "Tidak perlu mendaftar untuk mencuba. Bayar hanya jika anda suka.",
  fLessons: "pelajaran pendek",
  fLangV: "4",
  fLang: "bahasa: English, தமிழ், 中文, Bahasa Melayu",
  fAIV: "Audio",
  fAI: "pada setiap skrin",
  fCert: "dengan sijil",
  trailerLines: ["Telefon anda berbunyi. Itu suara anak anda. Tetapi itu bukan anak anda.", "AI kini boleh meniru suara, wajah dan mesej bank.", "Kursus ini mengajar anda tiga perkataan kecil yang menghentikan hampir setiap scam.", "Henti. Semak. Beritahu.", "Suara Palsu. Belajar sekali. Lindungi seluruh keluarga."],
  outH: "Selepas kursus ini, anda boleh",
  out: [
   ["Mengenali suara atau panggilan video palsu", "Anda akan menilai permintaan, bukan suara atau wajah."],
   ["Memutuskan panggilan polis palsu dengan yakin", "Anda akan tahu bahawa \"tangkapan digital\" tidak wujud."],
   ["Menggunakan UPI tanpa rasa takut", "PIN untuk membayar. Bukan untuk menerima."],
   ["Menolak kerja palsu dan wang mudah", "Dan menyemak apa-apa tawaran dalam tiga minit."],
   ["Kekal selamat di tempat kerja baharu", "Bos palsu, pautan pelik dan akaun bank yang ditukar."],
   ["Bertindak dalam jam pertama", "1930, bank anda dan kata-kata yang tepat."]
  ],
  whoH: "Dibuat untuk orang yang tidak teknikal",
  who: ["Orang berumur lebih 60 tahun", "Ibu bapa dan keluarga", "Pelajar dan pencari kerja pertama", "Pekerja pejabat baharu", "Pemilik kedai", "Sesiapa yang menggunakan UPI"],
  howH: "Cara setiap pelajaran berjalan",
  how: [
   ["Tonton", "Filem satu minit dengan suara."],
   ["Belajar", "Beberapa perkara mudah dan sebuah cerita."],
   ["Main", "Panggilan olok-olok yang selamat atau permainan kecil."],
   ["Cuba dengan AI", "Berlatih dengan AI sebenar, langkah demi langkah."],
   ["Kuiz", "Soalan baharu setiap kali. Tiada had masa."]
  ],
  sylH: n => `${n} pelajaran pendek`,
  free: "Percuma",
  ruleH: "Satu peraturan untuk diingat",
  rule: [
   ["Henti", "Jangan buat apa-apa selama lima minit.", "\"Nanti saya telefon semula.\""],
   ["Semak", "Guna nombor tersimpan atau aplikasi anda sendiri.", "Nombor pada kad bank anda."],
   ["Beritahu", "Sebutkannya kepada seorang.", "\"Bunyinya betulkah pada awak?\""]
  ],
  certH: "Sijil yang boleh anda banggakan",
  certP: "Tamatkan semua pelajaran dan dapatkan sijil dengan nama anda, dikeluarkan oleh Aadhirai Innovations. Pekerja baharu boleh menambahkannya ke LinkedIn. Setiap sijil ada halamannya sendiri, jadi sesiapa pun boleh menyemak ketulenannya.",
  certF: ["Nama anda, nombor sijil, tarikh, mohor dan tandatangan", "Kod QR: sesiapa boleh mengimbasnya untuk menyemak ketulenannya", "Kongsi di LinkedIn, WhatsApp dan Instagram"],
  friendH: "Friend bersama anda sepanjang jalan",
  friendP: "Friend menjawab soalan anda dengan kata-kata mudah, dalam bahasa Inggeris, Tamil, Cina atau Melayu. Dan butang Dengar membacakan setiap skrin.",
  priceH: "Satu harga. Semuanya.",
  oneTime: "untuk 1 tahun",
  pAll: n => `Semua ${n} pelajaran, dalam bahasa Inggeris, Tamil, Cina dan Melayu`,
  plus: ["Audio pada setiap skrin", "Panggilan latihan yang selamat dengan AI", "Senarai semak untuk telefon, keluarga dan kerja", "Bantuan Friend, bila-bila masa", "Sijil yang boleh dikongsi dan disahkan"],
  getPlus: "Dapatkan Plus dengan ₹99",
  openCourse: "Buka kursus anda",
  safePay: "Bayaran selamat melalui Razorpay: UPI, kad, perbankan dalam talian. Tiada pembaharuan automatik. Kami tidak akan menelefon anda untuk meminta kod atau bayaran.",
  freeT: "Percuma",
  freeL: ["Pelajaran 1, Suara palsu, dan pelajaran 5, Henti, Semak, Beritahu", "Filem pratonton setiap pelajaran", "8 percubaan dengan AI"],
  startFree: "Mula percuma",
  navAll: "Semua kursus",
  navLessons: "Pelajaran",
  navPrice: "Harga",
  faqH: "Soalan",
  faq: [
   ["Saya berumur lebih 60 tahun dan tidak mahir dengan telefon. Bolehkah saya buat ini?", "Boleh. Jika anda boleh membuka WhatsApp, anda boleh mengikuti kursus ini. Tekan Dengar dan setiap skrin dibacakan. Tiada had masa dan anda boleh mengulang apa-apa sahaja."],
   ["Adakah ia berguna untuk orang yang baru mula bekerja?", "Ya. Ada pelajaran tentang scam di tempat kerja dan senarai semak bulan pertama, meliputi bos palsu, pertukaran akaun bank dan pautan pelik."],
   ["Adakah anda akan menelefon saya atau meminta kod?", "Tidak. Kami tidak pernah menelefon untuk meminta OTP, PIN atau wang. Anda log masuk dengan kod yang anda taip sendiri di laman web ini."],
   ["Bolehkah saya membelinya untuk ibu bapa saya?", "Boleh. Log masuk dengan e-mel ibu bapa anda, atau e-mel yang boleh mereka buka, dan bayar pada akaun itu. Kemudian duduk bersama mereka untuk pelajaran pertama."],
   ["Saya sudah ada Plus untuk kursus AI. Adakah ini termasuk?", "Ini kursus berasingan dengan harga ₹99 sendiri untuk setahun. Log masuk anda sama."],
   ["Saya baru kehilangan wang kepada scam. Apa yang patut saya buat?", "Jangan tunggu kursus. Telefon 1930 sekarang, kemudian telefon bank anda menggunakan nombor pada kad. Kemudian buat aduan di cybercrime.gov.in."]
  ],
  homeTitle: "Suara Palsu: Cara Mengesan Scam AI dan Kekal Selamat",
  homeLine: "Suara palsu, polis palsu, bos palsu dan helah UPI. Belajar henti, semak dan beritahu. Dengan audio pada setiap skrin, untuk orang berumur lebih 60 tahun dan pekerja pejabat baharu.",
  hours: "Kira-kira 2 jam",
  level: "Asas"
 }
};
