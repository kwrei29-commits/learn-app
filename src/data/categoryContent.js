// ============ CATEGORY CONTENT (materi + kuis per kategori) ============

export const CATEGORY_CONTENT = {
  'bahasa-inggris': {
    name: 'Bahasa Inggris',
    icon: '🇬🇧',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    description: 'Vocabulary, grammar, tenses, reading, listening',
    modules: {
      vocabulary: {
        name: 'Vocabulary',
        icon: '📚',
        desc: 'Kosakata penting sehari-hari: sapaan, kata kerja, benda, sifat, dan frasa umum',
        materials: [
          {
            title: 'Sapaan & Frasa Dasar (Greetings & Basic Phrases)',
            content: `Frasa ini dipakai setiap hari saat bertemu atau berbicara:
- hello (he-LOH) = halo
- good morning (gud MOR-ning) = selamat pagi
- good afternoon (gud af-ter-NOON) = selamat siang/sore
- good evening (gud IV-ning) = selamat malam (saat bertemu)
- good night (gud NAIT) = selamat malam (saat berpisah/tidur)
- thank you (THENK yu) = terima kasih
- you're welcome (yor WEL-kum) = sama-sama
- excuse me (eks-KYUZ mi) = permisi/maaf
- I'm sorry (aim SOR-i) = maaf
- please (pliz) = tolong/silakan`,
            tip: 'Latih sapaan sesuai waktu: morning (pagi), afternoon (siang), evening (malam).'
          },
          {
            title: 'Kata Kerja Umum (Common Verbs)',
            content: `Kata kerja penting untuk aktivitas sehari-hari:
- go (go) = pergi
- eat (it) = makan
- drink (drink) = minum
- sleep (slip) = tidur
- read (rid) = membaca
- write (rait) = menulis
- study (STA-di) = belajar
- play (plei) = bermain
- help (help) = membantu
- make (meik) = membuat
- buy (bai) = membeli
- clean (klin) = membersihkan`,
            tip: 'Buat kalimat sederhana: "I read a book", "I drink water".'
          },
          {
            title: 'Kata Benda Sehari-hari (Everyday Nouns)',
            content: `Benda yang sering kamu temui di rumah dan sekolah:
- book (buk) = buku
- bag (beg) = tas
- table (TEI-bel) = meja
- chair (cher) = kursi
- phone (fon) = telepon/HP
- water (WO-ter) = air
- food (fud) = makanan
- money (MA-ni) = uang
- teacher (TI-cher) = guru
- friend (frend) = teman
- family (FEM-i-li) = keluarga
- school (skul) = sekolah`,
            tip: 'Kelompokkan kosakata per tempat: rumah, sekolah, atau tempat umum.'
          },
          {
            title: 'Kata Sifat Dasar (Basic Adjectives)',
            content: `Kata sifat dipakai untuk mendeskripsikan orang/benda:
- big (big) = besar
- small (smol) = kecil
- happy (HE-pi) = senang
- sad (sed) = sedih
- hot (hot) = panas
- cold (kold) = dingin
- fast (fast) = cepat
- slow (slo) = lambat
- new (nyu) = baru
- old (old) = lama/tua
- easy (I-zi) = mudah
- difficult (DI-fi-kult) = sulit`,
            tip: 'Lawan kata membantu mengingat: big-small, hot-cold, fast-slow.'
          }
        ],
        quiz: [
          { q: 'Apa arti kata "read"?', options: ['Menulis', 'Membaca', 'Berlari', 'Minum'], answer: 1, explain: '"Read" berarti membaca.' },
          { q: 'Sapaan yang tepat untuk pagi hari adalah...', options: ['Good night', 'Good afternoon', 'Good morning', 'Good evening'], answer: 2, explain: 'Good morning digunakan pada pagi hari.' },
          { q: 'Kata "friend" berarti...', options: ['Guru', 'Teman', 'Keluarga', 'Tetangga'], answer: 1, explain: 'Friend = teman.' },
          { q: 'Mana yang termasuk kata kerja (verb)?', options: ['Chair', 'Happy', 'Study', 'Water'], answer: 2, explain: 'Study (belajar) adalah kata kerja.' },
          { q: 'Lawan kata dari "hot" adalah...', options: ['Big', 'Cold', 'Fast', 'New'], answer: 1, explain: 'Hot (panas) lawannya cold (dingin).' },
          { q: '"Thank you" artinya...', options: ['Permisi', 'Maaf', 'Terima kasih', 'Sama-sama'], answer: 2, explain: 'Thank you = terima kasih.' },
          { q: 'Kata "difficult" berarti...', options: ['Mudah', 'Cepat', 'Sulit', 'Baru'], answer: 2, explain: 'Difficult = sulit, lawannya easy (mudah).' },
          { q: 'Pilih arti yang benar untuk "buy".', options: ['Menjual', 'Membeli', 'Membuat', 'Membawa'], answer: 1, explain: 'Buy = membeli (sell = menjual).' },
          { q: 'Kata "expensive" berarti...', options: ['Murah', 'Mahal', 'Cepat', 'Berat'], answer: 1, explain: 'Expensive = mahal, lawannya cheap (murah).' },
          { q: 'Pilih kata benda (noun).', options: ['Run', 'Beautiful', 'Table', 'Quickly'], answer: 2, explain: 'Table (meja) adalah kata benda.' },
          { q: 'Lawan kata "open" adalah...', options: ['Close', 'Start', 'Push', 'Lift'], answer: 0, explain: 'Open (buka) lawannya close (tutup).' },
          { q: '"Goodbye" digunakan saat...', options: ['Bertemu', 'Berpisah', 'Makan', 'Tidur'], answer: 1, explain: 'Goodbye = selamat tinggal, dipakai saat berpisah.' },
          { q: 'Kata "always" berarti...', options: ['Tidak pernah', 'Kadang-kadang', 'Selalu', 'Sering'], answer: 2, explain: 'Always = selalu.' },
          { q: 'Mana yang termasuk kata sifat (adjective)?', options: ['Happy', 'Sing', 'Book', 'Slowly'], answer: 0, explain: 'Happy (senang) adalah kata sifat.' },
          { q: '"I am hungry" artinya...', options: ['Saya haus', 'Saya lapar', 'Saya lelah', 'Saya marah'], answer: 1, explain: 'Hungry = lapar (thirsty = haus).' },
          { q: 'Kata "teacher" berarti...', options: ['Murid', 'Dokter', 'Guru', 'Petani'], answer: 2, explain: 'Teacher = guru.' },
          { q: 'Pilih arti "borrow".', options: ['Meminjam', 'Meminjamkan', 'Membeli', 'Membuang'], answer: 0, explain: 'Borrow = meminjam (lend = meminjamkan).' },
          { q: 'Lawan kata "before" adalah...', options: ['After', 'Again', 'Already', 'Around'], answer: 0, explain: 'Before (sebelum) lawannya after (sesudah).' },
          { q: 'Arti kata "cheap" adalah...', options: ['Mahal', 'Murah', 'Cepat', 'Berat'], answer: 1, explain: 'Cheap = murah, lawannya expensive.' },
          { q: 'Kata "fast" berarti...', options: ['Lambat', 'Cepat', 'Kuat', 'Panjang'], answer: 1, explain: 'Fast = cepat, lawannya slow.' },
          { q: 'Pilih kata ganti (pronoun).', options: ['They', 'Run', 'Happy', 'Table'], answer: 0, explain: 'They adalah kata ganti orang.' },
          { q: 'Lawan kata "big" adalah...', options: ['Small', 'Tall', 'Cold', 'Old'], answer: 0, explain: 'Big (besar) lawannya small (kecil).' },
          { q: 'Arti kata "listen" adalah...', options: ['Melihat', 'Mendengar', 'Berbicara', 'Menulis'], answer: 1, explain: 'Listen = mendengar.' }
        ]
      },
      grammar: {
        name: 'Grammar',
        icon: '📝',
        desc: 'Struktur kalimat, artikel, dan kata depan',
        materials: [
          {
            title: 'Subject + Verb + Object',
            content: `Pola dasar kalimat Inggris adalah S-V-O:
• I eat rice. (Saya makan nasi)
• She reads a book. (Dia membaca buku)
• They play football. (Mereka bermain bola)

Ingat: kata kerja berubah sesuai subjek.
• I / You / We / They + verb (eat)
• He / She / It + verb+s (eats)`,
            tip: 'Untuk subjek He/She/It, tambahkan -s pada kata kerja di present tense.'
          },
          {
            title: 'Article: a, an, the',
            content: `• a → sebelum kata benda yang diawali bunyi konsonan (a book, a car)
• an → sebelum bunyi vokal (an apple, an hour)
• the → untuk benda yang sudah spesifik/diketahui (the book on the table)

Contoh:
• I have a cat. The cat is white.`,
            tip: 'Perhatikan bunyi, bukan huruf. "an hour" karena h tidak diucapkan.'
          }
        ],
        quiz: [
          { q: 'Kalimat yang benar adalah...', options: ['She eat rice', 'She eats rice', 'She eating rice', 'She ate rice every day'], answer: 1, explain: 'Subjek She memakai verb+s: eats.' },
          { q: 'Pilih artikel yang tepat: ___ apple', options: ['a', 'an', 'the', '—'], answer: 1, explain: '"Apple" diawali bunyi vokal, jadi pakai "an".' },
          { q: '___ sun rises in the east.', options: ['A', 'An', 'The', 'Some'], answer: 2, explain: 'Benda unik/tunggal memakai "the".' },
          { q: 'I ___ to school every day.', options: ['go', 'goes', 'going', 'gone'], answer: 0, explain: 'Subjek I memakai bentuk dasar "go".' },
          { q: 'Struktur dasar kalimat Inggris adalah...', options: ['V-S-O', 'S-V-O', 'O-V-S', 'S-O-V'], answer: 1, explain: 'Pola dasar: Subject - Verb - Object.' },
          { q: 'Pilih artikel yang tepat: ___ hour', options: ['a', 'an', 'the', 'some'], answer: 1, explain: '"Hour" berbunyi vokal (h tidak diucapkan), jadi "an".' },
          { q: 'She ___ football every Sunday.', options: ['play', 'plays', 'playing', 'played'], answer: 1, explain: 'Subjek She → verb+s: plays.' },
          { q: 'They ___ students.', options: ['is', 'am', 'are', 'be'], answer: 2, explain: 'Subjek They memakai "are".' },
          { q: 'I have ___ cat. ___ cat is white.', options: ['a / The', 'an / A', 'the / A', 'a / An'], answer: 0, explain: 'Pertama "a" (baru), lalu "the" (sudah spesifik).' },
          { q: 'Pilih kalimat yang benar untuk subjek "He".', options: ['He go to school', 'He goes to school', 'He going to school', 'He gone school'], answer: 1, explain: 'He → goes (verb+s).' },
          { q: '___ book on the table is mine.', options: ['A', 'An', 'The', 'Some'], answer: 2, explain: 'Benda yang sudah spesifik memakai "the".' },
          { q: 'We ___ English now.', options: ['study', 'studies', 'are studying', 'studied'], answer: 2, explain: '"Now" → present continuous: are studying.' },
          { q: 'Pada kalimat "I eat rice", object-nya adalah...', options: ['I', 'eat', 'rice', 'tidak ada'], answer: 2, explain: 'Object adalah yang dikenai aksi: rice.' },
          { q: 'He ___ not like coffee.', options: ['do', 'does', 'is', 'are'], answer: 1, explain: 'Subjek He memakai "does" pada kalimat negatif.' },
          { q: 'Artikel "an" dipakai sebelum kata yang diawali...', options: ['Bunyi konsonan', 'Bunyi vokal', 'Huruf kapital', 'Angka'], answer: 1, explain: '"an" untuk bunyi vokal: an apple, an hour.' },
          { q: 'Pilih artikel yang tepat: ___ umbrella', options: ['a', 'an', 'the', 'some'], answer: 1, explain: '"Umbrella" diawali bunyi vokal → an.' },
          { q: 'My sister ___ to music every night.', options: ['listen', 'listens', 'listening', 'listened'], answer: 1, explain: 'Subjek My sister (she) → listens.' },
          { q: 'We ___ happy today.', options: ['is', 'am', 'are', 'be'], answer: 2, explain: 'Subjek We memakai "are".' },
          { q: '___ students in the class are smart.', options: ['A', 'An', 'The', 'Some'], answer: 2, explain: 'Kelompok yang spesifik memakai "the".' },
          { q: 'I ___ a student.', options: ['is', 'am', 'are', 'be'], answer: 1, explain: 'Subjek I memakai "am".' }
        ]
      },
      tenses: {
        name: 'Tenses',
        icon: '⏰',
        desc: 'Present, past, future, dan present perfect',
        materials: [
          {
            title: 'Simple Present vs Present Continuous',
            content: `Simple Present → kebiasaan/fakta
• I work every day.
• Water boils at 100°C.

Present Continuous → sedang terjadi sekarang
• I am working now.
• She is reading a book.

Rumus:
• Simple Present: S + V1 (+s)
• Present Continuous: S + am/is/are + V-ing`,
            tip: 'Cari kata penanda: "every day" → simple present, "now" → continuous.'
          },
          {
            title: 'Simple Past & Simple Future',
            content: `Simple Past → kejadian selesai di masa lalu
• I visited Bali last year.
• She ate pizza yesterday.
Rumus: S + V2

Simple Future → rencana/kejadian yang akan datang
• I will study tomorrow.
• They are going to travel next week.
Rumus: S + will + V1`,
            tip: 'Hafalkan bentuk V2 kata kerja umum: go→went, eat→ate, see→saw.'
          }
        ],
        quiz: [
          { q: 'She ___ a book right now.', options: ['reads', 'is reading', 'read', 'reading'], answer: 1, explain: '"Right now" menandakan present continuous.' },
          { q: 'I ___ to Bali last year.', options: ['go', 'goes', 'went', 'will go'], answer: 2, explain: '"Last year" → simple past (went).' },
          { q: 'They ___ travel next week.', options: ['will', 'are', 'was', 'were'], answer: 0, explain: 'Future: will + V1.' },
          { q: 'Water ___ at 100°C.', options: ['boil', 'boils', 'boiling', 'boiled'], answer: 1, explain: 'Fakta umum → simple present, subjek Water → boils.' },
          { q: 'Bentuk V2 dari "eat" adalah...', options: ['eated', 'eaten', 'ate', 'eating'], answer: 2, explain: 'eat → ate → eaten.' },
          { q: 'I ___ TV when you called.', options: ['watch', 'watched', 'was watching', 'am watching'], answer: 2, explain: 'Kejadian sedang berlangsung di masa lalu → past continuous.' },
          { q: 'She has ___ her homework.', options: ['finish', 'finished', 'finishing', 'finishes'], answer: 1, explain: 'Present perfect: has + V3 (finished).' },
          { q: 'They ___ to the beach last weekend.', options: ['go', 'goes', 'went', 'will go'], answer: 2, explain: '"Last weekend" → simple past (went).' },
          { q: 'Look! It ___ outside.', options: ['rains', 'rained', 'is raining', 'will rain'], answer: 2, explain: '"Look!" menandakan kejadian sekarang → is raining.' },
          { q: 'He ___ in Jakarta since 2020.', options: ['lives', 'lived', 'has lived', 'will live'], answer: 2, explain: '"Since" → present perfect: has lived.' },
          { q: 'Tomorrow we ___ a test.', options: ['have', 'had', 'will have', 'having'], answer: 2, explain: '"Tomorrow" → future: will have.' },
          { q: 'My father ___ coffee every morning.', options: ['drink', 'drinks', 'drinking', 'drank'], answer: 1, explain: 'Kebiasaan → simple present; My father → drinks.' },
          { q: 'They were playing when it ___ to rain.', options: ['start', 'starts', 'started', 'starting'], answer: 2, explain: 'Kejadian tiba-tiba di masa lalu → simple past (started).' },
          { q: 'I have ___ this movie twice.', options: ['see', 'saw', 'seen', 'seeing'], answer: 2, explain: 'Present perfect: have + V3 (seen).' },
          { q: 'She ___ dinner right now.', options: ['cooks', 'cooked', 'is cooking', 'will cook'], answer: 2, explain: '"Right now" → present continuous: is cooking.' },
          { q: 'She ___ TV when I arrived.', options: ['watches', 'was watching', 'is watching', 'will watch'], answer: 1, explain: 'Kejadian sedang berlangsung di masa lalu → was watching.' },
          { q: 'I have ___ my homework.', options: ['do', 'did', 'done', 'doing'], answer: 2, explain: 'Present perfect: have + V3 (done).' },
          { q: 'We ___ to the museum last week.', options: ['go', 'goes', 'went', 'will go'], answer: 2, explain: '"Last week" → simple past (went).' },
          { q: 'Listen! The baby ___ .', options: ['cries', 'cried', 'is crying', 'will cry'], answer: 2, explain: '"Listen!" menandakan kejadian sekarang → is crying.' },
          { q: 'Next year, I ___ 15 years old.', options: ['am', 'was', 'will be', 'have been'], answer: 2, explain: '"Next year" → future: will be.' }
        ]
      },
      reading: {
        name: 'Reading',
        icon: '📚',
        desc: 'Pemahaman bacaan pendek',
        materials: [
          {
            title: 'My Daily Routine',
            content: `Every morning, Andi wakes up at 5 a.m. He takes a shower and has breakfast. At 6:30, he goes to school by bicycle. He studies until 1 p.m. After school, he helps his mother and does his homework. In the evening, he reads a book before sleeping at 9 p.m.

Pertanyaan kunci:
• What time does Andi wake up? → At 5 a.m.
• How does he go to school? → By bicycle.
• What does he do before sleeping? → He reads a book.`,
            tip: 'Baca pertanyaan dulu, lalu cari kata kuncinya di teks.'
          },
          {
            title: 'The Lost Kite',
            content: `Last Sunday, Sari went to the park with her brother. They flew a red kite. Suddenly the wind blew it into a tree. Sari's brother climbed the tree and got it back. They laughed and flew the kite again until sunset.`,
            tip: 'Perhatikan kata waktu (last Sunday, suddenly, until sunset) untuk menjawab pertanyaan.'
          }
        ],
        quiz: [
          { q: 'What time does Andi wake up?', options: ['4 a.m.', '5 a.m.', '6 a.m.', '7 a.m.'], answer: 1, explain: 'Teks: "wakes up at 5 a.m."' },
          { q: 'How does Andi go to school?', options: ['By bus', 'By car', 'By bicycle', 'On foot'], answer: 2, explain: 'Teks: "goes to school by bicycle".' },
          { q: 'What does Andi do after school?', options: ['Sleeps', 'Helps his mother', 'Plays games', 'Watches TV'], answer: 1, explain: 'Teks: "he helps his mother".' },
          { q: 'When does Andi sleep?', options: ['8 p.m.', '9 p.m.', '10 p.m.', '11 p.m.'], answer: 1, explain: 'Teks: "sleeping at 9 p.m."' },
          { q: 'The text is about...', options: ['Andi\'s hobby', 'Andi\'s daily routine', 'Andi\'s school', 'Andi\'s family'], answer: 1, explain: 'Teks menceritakan rutinitas harian Andi.' },
          { q: 'What does Andi do at 6:30?', options: ['Wakes up', 'Has breakfast', 'Goes to school', 'Sleeps'], answer: 2, explain: 'Teks: "At 6:30, he goes to school".' },
          { q: 'How long does Andi study at school?', options: ['Until 1 p.m.', 'Until 3 p.m.', 'Until noon', 'Until 5 p.m.'], answer: 0, explain: 'Teks: "He studies until 1 p.m."' },
          { q: 'What does Andi have before going to school?', options: ['Dinner', 'Breakfast', 'Lunch', 'Nothing'], answer: 1, explain: 'Teks: "has breakfast" di pagi hari.' },
          { q: 'Before going to school, Andi...', options: ['Takes a shower', 'Watches TV', 'Cleans his room', 'Cooks breakfast'], answer: 0, explain: 'Teks: "He takes a shower and has breakfast."' },
          { q: 'What does Andi do in the evening?', options: ['Plays football', 'Reads a book', 'Studies at school', 'Goes to bed at 7'], answer: 1, explain: 'Teks: "In the evening, he reads a book".' },
          { q: 'Which statement is TRUE according to the text?', options: ['Andi goes to school by bus', 'Andi wakes up at 6 a.m.', 'Andi goes to school by bicycle', 'Andi sleeps at 10 p.m.'], answer: 2, explain: 'Teks: "goes to school by bicycle".' },
          { q: 'Which activity is NOT mentioned in the text?', options: ['Taking a shower', 'Having breakfast', 'Doing homework', 'Watching TV'], answer: 3, explain: 'Menonton TV tidak disebutkan.' },
          { q: 'The word "homework" means...', options: ['Pekerjaan rumah', 'Rumah sekolah', 'Pekerjaan kantor', 'Tugas kelompok'], answer: 0, explain: 'Homework = tugas/pekerjaan rumah.' },
          { q: '"He studies until 1 p.m." artinya Andi belajar...', options: ['Mulai jam 1', 'Sampai jam 1 siang', 'Selama 1 jam', 'Jam 1 malam'], answer: 1, explain: 'Until 1 p.m. = sampai pukul 13.00.' },
          { q: 'Andi wakes up at 5 a.m. and sleeps at...', options: ['8 p.m.', '9 p.m.', '10 p.m.', '11 p.m.'], answer: 1, explain: 'Teks: "sleeping at 9 p.m."' },
          { q: 'When did Sari go to the park?', options: ['Last Sunday', 'Yesterday', 'Last Monday', 'This morning'], answer: 0, explain: 'Teks: "Last Sunday, Sari went to the park".' },
          { q: 'What color was the kite?', options: ['Blue', 'Red', 'Green', 'Yellow'], answer: 1, explain: 'Teks: "They flew a red kite."' },
          { q: 'What happened to the kite?', options: ['It flew away', 'It got stuck in a tree', 'It broke', 'It fell in water'], answer: 1, explain: 'Teks: "the wind blew it into a tree".' },
          { q: 'Who climbed the tree?', options: ['Sari', 'Her brother', 'Her father', 'A stranger'], answer: 1, explain: 'Teks: "Sari\'s brother climbed the tree".' },
          { q: 'How long did they fly the kite?', options: ['Until sunset', 'One hour', 'Until noon', 'All night'], answer: 0, explain: 'Teks: "until sunset".' }
        ]
      },
      listening: {
        name: 'Listening',
        icon: '👂',
        desc: 'Latihan mendengar frasa umum',
        materials: [
          {
            title: 'Common Classroom Phrases',
            content: `Frasa yang sering didengar di kelas:
• "Open your book to page ten." — Buka buku halaman sepuluh.
• "Listen carefully." — Dengarkan dengan seksama.
• "Raise your hand." — Angkat tanganmu.
• "Work in pairs." — Bekerja berpasangan.
• "Submit your assignment." — Kumpulkan tugasmu.

Cara berlatih: baca frasa dengan suara keras, rekam, lalu dengarkan ulang.`,
            tip: 'Ucapkan perlahan lalu percepat. Telinga terbiasa dengan pola bunyi.'
          }
        ],
        quiz: [
          { q: '"Raise your hand" berarti...', options: ['Turunkan tangan', 'Angkat tangan', 'Tepuk tangan', 'Cuci tangan'], answer: 1, explain: 'Raise = angkat.' },
          { q: '"Submit your assignment" artinya...', options: ['Baca tugas', 'Kumpulkan tugas', 'Tulis tugas', 'Hapus tugas'], answer: 1, explain: 'Submit = kumpulkan.' },
          { q: '"Work in pairs" berarti bekerja...', options: ['Sendiri', 'Berpasangan', 'Kelompok besar', 'Di rumah'], answer: 1, explain: 'Pairs = berpasangan.' },
          { q: '"Listen carefully" artinya...', options: ['Bicara keras', 'Dengarkan seksama', 'Tulis cepat', 'Baca pelan'], answer: 1, explain: 'Carefully = dengan seksama.' },
          { q: '"Open your book" berarti...', options: ['Tutup buku', 'Buka buku', 'Simpan buku', 'Beli buku'], answer: 1, explain: 'Open = buka.' },
          { q: '"Take out your notebook" berarti...', options: ['Keluarkan buku catatan', 'Simpan buku catatan', 'Beli buku catatan', 'Bakar buku catatan'], answer: 0, explain: 'Take out = keluarkan.' },
          { q: '"Repeat after me" artinya...', options: ['Ulangi setelah saya', 'Tinggalkan saya', 'Dengarkan musik', 'Tulis namamu'], answer: 0, explain: 'Repeat = ulangi.' },
          { q: '"Turn to page five" berarti...', options: ['Buka halaman lima', 'Tutup buku', 'Putar halaman', 'Hitung lima'], answer: 0, explain: 'Turn to page five = buka halaman lima.' },
          { q: '"Pay attention" artinya...', options: ['Bayar uang', 'Perhatikan', 'Tidur', 'Bermain'], answer: 1, explain: 'Pay attention = perhatikan.' },
          { q: '"See you tomorrow" berarti...', options: ['Sampai jumpa besok', 'Sampai jumpa kemarin', 'Selamat pagi', 'Terima kasih'], answer: 0, explain: 'See you tomorrow = sampai jumpa besok.' },
          { q: '"How are you?" artinya...', options: ['Berapa umurmu?', 'Apa kabar?', 'Kamu di mana?', 'Siapa namamu?'], answer: 1, explain: 'How are you? = apa kabar?' },
          { q: '"Excuse me" biasanya diucapkan saat...', options: ['Permisi', 'Berterima kasih', 'Marah', 'Tidur'], answer: 0, explain: 'Excuse me = permisi/maaf.' },
          { q: '"Speak louder, please" artinya...', options: ['Bicara lebih pelan', 'Bicara lebih keras', 'Berhenti bicara', 'Tulis saja'], answer: 1, explain: 'Louder = lebih keras.' },
          { q: '"I don\'t understand" berarti...', options: ['Saya mengerti', 'Saya tidak mengerti', 'Saya setuju', 'Saya lapar'], answer: 1, explain: 'Don\'t understand = tidak mengerti.' },
          { q: '"Could you repeat that?" artinya...', options: ['Bisa diulangi?', 'Bisa dibayar?', 'Bisa dihapus?', 'Bisa dilihat?'], answer: 0, explain: 'Repeat = ulangi.' },
          { q: '"Open the window, please" artinya...', options: ['Tolong buka jendela', 'Tolong tutup jendela', 'Tolong nyalakan lampu', 'Tolong bersihkan meja'], answer: 0, explain: 'Open = buka, window = jendela.' },
          { q: '"Close the door" berarti...', options: ['Buka pintu', 'Tutup pintu', 'Kunci pintu', 'Ketuk pintu'], answer: 1, explain: 'Close = tutup, door = pintu.' },
          { q: '"May I come in?" artinya...', options: ['Boleh saya masuk?', 'Boleh saya keluar?', 'Saya mau pulang', 'Saya sudah datang'], answer: 0, explain: 'Come in = masuk.' },
          { q: '"Good luck!" diucapkan saat...', options: ['Mendoakan keberhasilan', 'Berpisah selamanya', 'Marah', 'Tidur'], answer: 0, explain: 'Good luck = semoga berhasil.' },
          { q: '"I am fine, thank you" artinya...', options: ['Saya baik, terima kasih', 'Saya sakit', 'Saya lapar', 'Saya sibuk'], answer: 0, explain: 'Fine = baik.' }
        ]
      }
    }
  },

  'informatika': {
    name: 'Informatika',
    icon: '💻',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    description: 'Komputer, pemrograman, web, algoritma, dan database',
    modules: {
      'computer-basics': {
        name: 'Dasar Komputer',
        icon: '🖥️',
        desc: 'Bagian komputer dan cara kerjanya',
        materials: [
          {
            title: 'Apa Itu Komputer?',
            content: `Komputer adalah mesin yang menerima input, memproses data, menghasilkan output, dan menyimpan informasi.

Siklus kerja komputer:
1. Input → keyboard, mouse, kamera
2. Proses → CPU mengolah data
3. Output → monitor, speaker, printer
4. Penyimpanan → HDD, SSD, flashdisk

Komputer hanya menjalankan instruksi (program) yang diberikan manusia.`,
            tip: 'Ingat pola: Input → Proses → Output → Simpan.'
          },
          {
            title: 'Hardware dan Software',
            content: `Hardware = bagian fisik yang bisa disentuh.
• CPU (otak komputer)
• RAM (memori sementara)
• Motherboard (papan utama)
• Monitor, keyboard, mouse

Software = program yang menjalankan hardware.
• Sistem operasi (Windows, Linux, macOS, Android)
• Aplikasi (browser, editor, game)

Hardware tanpa software tidak bisa digunakan.`,
            tip: 'Hardware = benda, Software = instruksi.'
          }
        ],
        quiz: [
          { q: 'Bagian komputer yang disebut "otak" adalah...', options: ['RAM', 'CPU', 'Monitor', 'Keyboard'], answer: 1, explain: 'CPU memproses semua instruksi.' },
          { q: 'Yang termasuk hardware adalah...', options: ['Windows', 'Microsoft Word', 'RAM', 'Google Chrome'], answer: 2, explain: 'RAM adalah komponen fisik.' },
          { q: 'Urutan kerja komputer yang benar...', options: ['Output → Input → Proses', 'Input → Proses → Output', 'Proses → Output → Input', 'Simpan → Proses → Input'], answer: 1, explain: 'Input diproses lalu menghasilkan output.' },
          { q: 'Software yang mengelola hardware disebut...', options: ['Aplikasi', 'Sistem operasi', 'Firmware', 'Driver'], answer: 1, explain: 'Sistem operasi mengelola hardware dan aplikasi.' },
          { q: 'Contoh sistem operasi adalah...', options: ['Photoshop', 'Linux', 'Chrome', 'Excel'], answer: 1, explain: 'Linux adalah sistem operasi.' },
          { q: 'RAM termasuk...', options: ['Software', 'Hardware', 'Sistem operasi', 'Aplikasi'], answer: 1, explain: 'RAM adalah komponen fisik (hardware).' },
          { q: 'Fungsi utama CPU adalah...', options: ['Menampilkan gambar', 'Memproses instruksi', 'Menyimpan file permanen', 'Mencetak dokumen'], answer: 1, explain: 'CPU memproses instruksi program.' },
          { q: 'Memori sementara yang hilang saat komputer mati adalah...', options: ['SSD', 'HDD', 'RAM', 'Flashdisk'], answer: 2, explain: 'RAM bersifat sementara (volatile).' },
          { q: 'Alat input adalah...', options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'], answer: 2, explain: 'Keyboard memasukkan data ke komputer.' },
          { q: 'Alat output adalah...', options: ['Mouse', 'Monitor', 'Keyboard', 'Scanner'], answer: 1, explain: 'Monitor menampilkan hasil (output).' },
          { q: 'Penyimpanan permanen contohnya...', options: ['RAM', 'SSD', 'CPU', 'Cache'], answer: 1, explain: 'SSD menyimpan data secara permanen.' },
          { q: 'Hardware tanpa software...', options: ['Tetap berjalan normal', 'Tidak bisa digunakan', 'Lebih cepat', 'Menjadi software'], answer: 1, explain: 'Hardware butuh software untuk berjalan.' },
          { q: 'Microsoft Word termasuk...', options: ['Hardware', 'Sistem operasi', 'Aplikasi', 'Jaringan'], answer: 2, explain: 'Word adalah aplikasi pengolah kata.' },
          { q: 'Contoh perangkat mobile dengan sistem operasi adalah...', options: ['Android', 'Motherboard', 'RAM', 'Monitor'], answer: 0, explain: 'Android adalah sistem operasi ponsel.' },
          { q: 'Perangkat yang menyimpan data sementara saat program berjalan adalah...', options: ['RAM', 'Monitor', 'Keyboard', 'Printer'], answer: 0, explain: 'RAM menyimpan data sementara saat program berjalan.' },
          { q: 'Bit adalah...', options: ['Satuan data terkecil', 'Nama aplikasi', 'Jenis monitor', 'Bagian keyboard'], answer: 0, explain: 'Bit = 0 atau 1, satuan data terkecil.' },
          { q: '1 byte = ... bit', options: ['8', '4', '16', '2'], answer: 0, explain: 'Satu byte terdiri dari 8 bit.' },
          { q: 'CPU adalah singkatan dari...', options: ['Central Processing Unit', 'Computer Power Unit', 'Central Program User', 'Control Panel Unit'], answer: 0, explain: 'CPU = Central Processing Unit.' },
          { q: 'Mouse termasuk perangkat...', options: ['Input', 'Output', 'Penyimpanan', 'Jaringan'], answer: 0, explain: 'Mouse memasukkan perintah ke komputer.' },
          { q: 'Software dibagi menjadi...', options: ['Sistem operasi & aplikasi', 'Hardware & RAM', 'Monitor & CPU', 'Input & output'], answer: 0, explain: 'Software = sistem operasi + aplikasi.' }
        ]
      },
      networking: {
        name: 'Jaringan Komputer',
        icon: '🌐',
        desc: 'Internet, IP, dan cara perangkat terhubung',
        materials: [
          {
            title: 'Dasar Jaringan',
            content: `Jaringan komputer menghubungkan perangkat agar bisa berkomunikasi dan berbagi data.

Jenis jaringan:
• LAN (Local Area Network) → jaringan kecil, misal sekolah/rumah
• WAN (Wide Area Network) → jaringan luas, misal internet
• WLAN → jaringan nirkabel (Wi-Fi)

Alamat IP adalah "nomor rumah" perangkat di jaringan. Contoh: 192.168.1.1`,
            tip: 'LAN = lokal, WAN = luas. Internet adalah WAN terbesar.'
          }
        ],
        quiz: [
          { q: 'LAN adalah singkatan dari...', options: ['Large Area Network', 'Local Area Network', 'Long Access Network', 'Link Area Node'], answer: 1, explain: 'LAN = Local Area Network.' },
          { q: 'Internet termasuk jenis jaringan...', options: ['LAN', 'WAN', 'PAN', 'MAN'], answer: 1, explain: 'Internet adalah WAN (jaringan luas).' },
          { q: 'Alamat IP berfungsi sebagai...', options: ['Nama pengguna', 'Nomor identitas perangkat di jaringan', 'Sandi Wi-Fi', 'Jenis kabel'], answer: 1, explain: 'IP mengidentifikasi perangkat di jaringan.' },
          { q: 'Wi-Fi termasuk jaringan...', options: ['Kabel', 'Nirkabel', 'Satelit', 'Serat optik'], answer: 1, explain: 'Wi-Fi = WLAN = nirkabel.' },
          { q: 'Contoh alamat IP adalah...', options: ['www.google.com', '192.168.1.1', 'user@mail.com', 'C:/folder'], answer: 1, explain: 'IP berupa angka bertitik.' },
          { q: 'WAN adalah singkatan dari...', options: ['Wireless Area Network', 'Wide Area Network', 'Web Area Node', 'Wired Access Network'], answer: 1, explain: 'WAN = Wide Area Network (jaringan luas).' },
          { q: 'Perangkat yang menghubungkan jaringan ke internet disebut...', options: ['Router', 'Printer', 'Monitor', 'Keyboard'], answer: 0, explain: 'Router mengarahkan lalu lintas data antar jaringan.' },
          { q: 'Wi-Fi menggunakan media...', options: ['Kabel tembaga', 'Gelombang radio', 'Serat optik', 'Air'], answer: 1, explain: 'Wi-Fi = nirkabel lewat gelombang radio.' },
          { q: 'Kecepatan internet biasanya diukur dalam...', options: ['Mbps', 'Kg', 'Lux', 'Hz'], answer: 0, explain: 'Mbps = megabit per detik.' },
          { q: 'Alamat "www.example.com" termasuk...', options: ['Alamat IP', 'Nama domain', 'MAC address', 'Nomor telepon'], answer: 1, explain: 'Itu nama domain, diterjemahkan DNS ke IP.' },
          { q: 'Fungsi DNS adalah...', options: ['Menerjemahkan nama domain ke IP', 'Menghapus file', 'Menambah RAM', 'Mencetak dokumen'], answer: 0, explain: 'DNS = buku telepon internet.' },
          { q: 'Contoh jaringan lokal di rumah/sekolah adalah...', options: ['LAN', 'WAN', 'Internet', 'Satelit'], answer: 0, explain: 'LAN mencakup area kecil.' },
          { q: 'Perangkat untuk mengirim data dalam jaringan disebut...', options: ['Perangkat jaringan', 'Monitor', 'Speaker', 'Mouse'], answer: 0, explain: 'Router, switch, access point = perangkat jaringan.' },
          { q: 'Jaringan komputer berfungsi untuk...', options: ['Berkomunikasi & berbagi data', 'Mencetak warna', 'Menambah baterai', 'Mendinginkan komputer'], answer: 0, explain: 'Tujuan utama: komunikasi dan berbagi data.' },
          { q: 'Kabel yang menghubungkan komputer ke jaringan disebut...', options: ['Kabel jaringan', 'Kabel charger', 'Kabel HDMI', 'Kabel audio'], answer: 0, explain: 'Kabel jaringan (LAN) menghubungkan perangkat.' },
          { q: 'IP adalah singkatan dari...', options: ['Internet Protocol', 'Internal Program', 'Input Process', 'Internet Page'], answer: 0, explain: 'IP = Internet Protocol.' },
          { q: 'Server adalah...', options: ['Komputer penyedia layanan', 'Kabel jaringan', 'Layar monitor', 'Alat cetak'], answer: 0, explain: 'Server melayani permintaan client.' },
          { q: 'Client adalah...', options: ['Perangkat yang meminta layanan', 'Penyedia internet', 'Kabel listrik', 'Tempat menyimpan data'], answer: 0, explain: 'Client meminta, server melayani.' },
          { q: 'HTTP dipakai untuk...', options: ['Mengakses halaman web', 'Mencetak dokumen', 'Menambah RAM', 'Menghitung angka'], answer: 0, explain: 'HTTP protokol transfer halaman web.' },
          { q: 'Modem berfungsi untuk...', options: ['Menghubungkan ke internet', 'Menampilkan gambar', 'Menyimpan file', 'Mencetak'], answer: 0, explain: 'Modem menghubungkan perangkat ke internet.' }
        ]
      },
      programming: {
        name: 'Dasar Pemrograman',
        icon: '💻',
        desc: 'Variabel, percabangan, perulangan, fungsi',
        materials: [
          {
            title: 'Variabel dan Tipe Data',
            content: `Variabel adalah wadah untuk menyimpan nilai.

Contoh JavaScript:
let nama = "Budi";      // string (teks)
let umur = 15;          // number (angka)
let lulus = true;       // boolean (benar/salah)

Aturan: nama variabel tidak boleh diawali angka dan tidak boleh memakai spasi.`,
            tip: 'Beri nama variabel yang jelas: "umurSiswa" lebih baik dari "x".'
          },
          {
            title: 'Percabangan dan Perulangan',
            content: `Percabangan (if/else) → memilih jalan berdasarkan kondisi.
if (nilai >= 75) {
  console.log("Lulus");
} else {
  console.log("Belum lulus");
}

Perulangan (for) → mengulang perintah.
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
Output: 1 2 3 4 5`,
            tip: 'if = pilihan, for = pengulangan.'
          }
        ],
        quiz: [
          { q: 'Variabel adalah...', options: ['Wadah menyimpan nilai', 'Perintah mencetak', 'Jenis jaringan', 'Alat input'], answer: 0, explain: 'Variabel menyimpan nilai/data.' },
          { q: 'Tipe data "true" atau "false" disebut...', options: ['String', 'Number', 'Boolean', 'Array'], answer: 2, explain: 'Boolean hanya bernilai benar/salah.' },
          { q: 'Perintah if digunakan untuk...', options: ['Mengulang', 'Memilih berdasarkan kondisi', 'Menyimpan data', 'Menghapus file'], answer: 1, explain: 'if membuat percabangan kondisi.' },
          { q: 'Hasil dari for (let i = 1; i <= 3; i++) console.log(i) adalah...', options: ['1 2 3', '0 1 2', '1 2', '3 2 1'], answer: 0, explain: 'Loop dari 1 sampai 3.' },
          { q: 'Nama variabel yang benar adalah...', options: ['1nama', 'nama siswa', 'namaSiswa', 'nama-siswa'], answer: 2, explain: 'Tanpa spasi/tanda hubung dan tidak diawali angka.' },
          { q: 'Tipe data untuk teks adalah...', options: ['Number', 'String', 'Boolean', 'Array'], answer: 1, explain: 'String menyimpan teks.' },
          { q: 'Nilai 42 termasuk tipe data...', options: ['String', 'Number', 'Boolean', 'Object'], answer: 1, explain: '42 adalah number.' },
          { q: 'Hasil dari if (5 > 3) { "A" } else { "B" } adalah...', options: ['A', 'B', 'AB', 'error'], answer: 0, explain: '5 > 3 benar, jadi "A".' },
          { q: 'Perulangan for digunakan untuk...', options: ['Mengulang perintah', 'Memilih kondisi', 'Menyimpan data', 'Menghapus variabel'], answer: 0, explain: 'for mengulang blok kode.' },
          { q: 'Operator untuk membandingkan sama dengan adalah...', options: ['=', '==', '+', '!'], answer: 1, explain: '== membandingkan nilai.' },
          { q: 'let umur = 15; umur termasuk...', options: ['Nama variabel', 'Nilai string', 'Nilai boolean', 'Fungsi'], answer: 0, explain: 'umur adalah nama variabel.' },
          { q: 'Kode console.log("Halo") akan...', options: ['Menampilkan Halo', 'Menghapus Halo', 'Menyimpan Halo', 'Error'], answer: 0, explain: 'console.log mencetak ke konsol.' },
          { q: 'Boolean hanya memiliki nilai...', options: ['0 dan 1', 'true dan false', 'teks', 'angka acak'], answer: 1, explain: 'Boolean = true/false.' },
          { q: 'Fungsi dalam pemrograman berguna untuk...', options: ['Mengelompokkan kode yang bisa dipakai ulang', 'Menambah warna', 'Memperbesar layar', 'Menghapus internet'], answer: 0, explain: 'Fungsi = kode yang bisa dipakai ulang.' },
          { q: 'Nilai yang dikirim ke fungsi disebut...', options: ['Parameter/argumen', 'Variabel global', 'Loop', 'Kondisi'], answer: 0, explain: 'Argumen dikirim saat memanggil fungsi.' },
          { q: 'String biasanya diapit oleh...', options: ['Tanda kutip', 'Kurung kurawal', 'Titik dua', 'Tanda hubung'], answer: 0, explain: 'String ditulis di antara tanda kutip.' },
          { q: 'Operator + pada angka berarti...', options: ['Penjumlahan', 'Penggabungan teks', 'Pengurangan', 'Pembagian'], answer: 0, explain: 'Pada angka, + menjumlahkan.' },
          { q: 'Perulangan berjalan selama kondisi...', options: ['Bernilai benar', 'Bernilai salah', 'Kosong', 'Berhenti'], answer: 0, explain: 'Loop berlanjut selama kondisi true.' },
          { q: 'if/else memilih berdasarkan...', options: ['Kondisi', 'Warna', 'Ukuran file', 'Nama variabel'], answer: 0, explain: 'Percabangan berdasar kondisi.' },
          { q: 'Array digunakan untuk menyimpan...', options: ['Banyak nilai', 'Satu angka saja', 'Gambar', 'Koneksi internet'], answer: 0, explain: 'Array menyimpan kumpulan nilai.' }
        ]
      },
      'web-basics': {
        name: 'HTML & CSS',
        icon: '🌐',
        desc: 'Membuat halaman web pertama',
        materials: [
          {
            title: 'Struktur HTML',
            content: `HTML adalah kerangka halaman web.

<!DOCTYPE html>
<html>
  <head>
    <title>Web Pertama</title>
  </head>
  <body>
    <h1>Halo Dunia</h1>
    <p>Ini paragraf pertama saya.</p>
  </body>
</html>

Tag penting: <h1> judul, <p> paragraf, <img> gambar, <a> tautan.`,
            tip: 'Setiap tag pembuka harus punya penutup: <p> ... </p>.'
          },
          {
            title: 'Dasar CSS',
            content: `CSS mengatur tampilan halaman.

p {
  color: blue;
  font-size: 18px;
}

• color → warna teks
• font-size → ukuran huruf
• background → latar belakang
• margin → jarak luar
• padding → jarak dalam

CSS bisa ditulis di dalam <style> atau file terpisah.`,
            tip: 'CSS memilih elemen lalu memberi aturan: selector { property: value; }.'
          }
        ],
        quiz: [
          { q: 'HTML adalah...', options: ['Bahasa pemrograman', 'Kerangka halaman web', 'Sistem operasi', 'Database'], answer: 1, explain: 'HTML membentuk struktur halaman.' },
          { q: 'Tag untuk judul utama adalah...', options: ['<p>', '<h1>', '<a>', '<img>'], answer: 1, explain: '<h1> adalah heading utama.' },
          { q: 'CSS digunakan untuk...', options: ['Mengatur tampilan', 'Menyimpan data', 'Menghitung', 'Mengirim email'], answer: 0, explain: 'CSS mengatur gaya/tampilan.' },
          { q: 'Property CSS untuk warna teks adalah...', options: ['background', 'color', 'margin', 'padding'], answer: 1, explain: 'color mengatur warna teks.' },
          { q: 'Tag untuk membuat tautan adalah...', options: ['<link>', '<a>', '<p>', '<h1>'], answer: 1, explain: '<a href="..."> membuat tautan.' },
          { q: 'Tag untuk menampilkan gambar adalah...', options: ['<img>', '<image>', '<pic>', '<photo>'], answer: 0, explain: '<img src="..."> menampilkan gambar.' },
          { q: 'Tag untuk paragraf adalah...', options: ['<p>', '<h1>', '<a>', '<div>'], answer: 0, explain: '<p> = paragraf.' },
          { q: 'CSS ditulis dengan format...', options: ['selector { property: value; }', 'property = selector', '<css>value</css>', 'value: selector'], answer: 0, explain: 'Format CSS: selector { property: value; }.' },
          { q: 'Property CSS untuk jarak dalam elemen adalah...', options: ['margin', 'padding', 'border', 'display'], answer: 1, explain: 'Padding = jarak dalam; margin = jarak luar.' },
          { q: 'Property CSS untuk jarak luar elemen adalah...', options: ['margin', 'padding', 'color', 'font'], answer: 0, explain: 'Margin = jarak luar.' },
          { q: 'File HTML biasanya berekstensi...', options: ['.html', '.css', '.js', '.txt'], answer: 0, explain: 'Halaman HTML memakai .html.' },
          { q: 'File CSS biasanya berekstensi...', options: ['.html', '.css', '.js', '.png'], answer: 1, explain: 'Gaya ditulis di file .css.' },
          { q: 'Kegunaan <head> dalam HTML adalah...', options: ['Isi tampilan halaman', 'Informasi halaman (judul, meta)', 'Menyimpan gambar', 'Menampilkan paragraf'], answer: 1, explain: 'head berisi info halaman seperti <title>.' },
          { q: 'Elemen yang tidak butuh tag penutup adalah...', options: ['<p>', '<h1>', '<img>', '<div>'], answer: 2, explain: '<img> adalah tag kosong (self-closing).' },
          { q: 'Atribut src pada <img> berisi...', options: ['Alamat gambar', 'Warna teks', 'Ukuran huruf', 'Judul halaman'], answer: 0, explain: 'src menunjuk lokasi gambar.' },
          { q: 'HTML singkatan dari...', options: ['HyperText Markup Language', 'High Text Machine Language', 'Hyper Tool Multi Language', 'Home Text Markup Layout'], answer: 0, explain: 'HTML = HyperText Markup Language.' },
          { q: 'CSS singkatan dari...', options: ['Cascading Style Sheets', 'Computer Style System', 'Creative Style Source', 'Color Style Sheet'], answer: 0, explain: 'CSS = Cascading Style Sheets.' },
          { q: 'Atribut href terdapat pada tag...', options: ['<a>', '<p>', '<h1>', '<img>'], answer: 0, explain: 'href dipakai pada tautan <a>.' },
          { q: 'Property CSS untuk latar belakang adalah...', options: ['background', 'color', 'margin', 'padding'], answer: 0, explain: 'background mengatur latar belakang.' },
          { q: 'File CSS dihubungkan dengan tag...', options: ['<link>', '<a>', '<img>', '<p>'], answer: 0, explain: '<link rel="stylesheet"> menghubungkan CSS.' }
        ]
      },
      algorithms: {
        name: 'Algoritma & Logika',
        icon: '🔄',
        desc: 'Urutan langkah menyelesaikan masalah',
        materials: [
          {
            title: 'Apa Itu Algoritma?',
            content: `Algoritma adalah urutan langkah logis untuk menyelesaikan masalah.

Contoh algoritma membuat teh:
1. Siapkan gelas dan teh
2. Didihkan air
3. Masukkan teh ke gelas
4. Tuang air panas
5. Tunggu 3 menit
6. Teh siap diminum

Ciri algoritma: jelas, berurutan, terbatas, dan menghasilkan solusi.`,
            tip: 'Algoritma yang baik bisa diikuti orang lain tanpa bingung.'
          },
          {
            title: 'Logika Boolean',
            content: `Logika boolean memakai nilai benar (true) dan salah (false).

• AND → benar jika SEMUA benar. (true AND true = true)
• OR → benar jika SALAH SATU benar. (true OR false = true)
• NOT → membalik nilai. (NOT true = false)

Contoh: "Saya lulus jika nilai ≥ 75 DAN hadir ≥ 90%."`,
            tip: 'AND = ketat (semua harus benar), OR = longgar (salah satu cukup).'
          }
        ],
        quiz: [
          { q: 'Algoritma adalah...', options: ['Urutan langkah menyelesaikan masalah', 'Jenis komputer', 'Bahasa pemrograman', 'Alat input'], answer: 0, explain: 'Algoritma = langkah logis penyelesaian.' },
          { q: 'true AND false = ...', options: ['true', 'false', 'kadang', 'error'], answer: 1, explain: 'AND butuh semua benar.' },
          { q: 'true OR false = ...', options: ['true', 'false', 'kadang', 'error'], answer: 0, explain: 'OR cukup salah satu benar.' },
          { q: 'NOT true = ...', options: ['true', 'false', 'true dan false', 'tidak ada'], answer: 1, explain: 'NOT membalik nilai.' },
          { q: 'Ciri algoritma yang baik adalah...', options: ['Berantakan', 'Jelas dan berurutan', 'Tak terbatas', 'Tanpa langkah'], answer: 1, explain: 'Harus jelas dan berurutan.' },
          { q: 'false AND true = ...', options: ['true', 'false', 'kadang', 'error'], answer: 1, explain: 'AND butuh semua benar.' },
          { q: 'false OR true = ...', options: ['true', 'false', 'kadang', 'error'], answer: 0, explain: 'OR cukup salah satu benar.' },
          { q: 'NOT false = ...', options: ['true', 'false', 'error', 'kadang'], answer: 0, explain: 'NOT membalik nilai.' },
          { q: 'true AND true = ...', options: ['true', 'false', 'error', 'kadang'], answer: 0, explain: 'Keduanya benar → true.' },
          { q: 'false OR false = ...', options: ['true', 'false', 'error', 'kadang'], answer: 1, explain: 'Tidak ada yang benar → false.' },
          { q: 'Algoritma harus bersifat terbatas, artinya...', options: ['Punya akhir', 'Tak pernah selesai', 'Sangat panjang', 'Berantakan'], answer: 0, explain: 'Terbatas = punya jumlah langkah dan berakhir.' },
          { q: 'Langkah algoritma sebaiknya...', options: ['Acak', 'Berurutan', 'Dihilangkan', 'Dirahasiakan'], answer: 1, explain: 'Urutan langkah harus logis.' },
          { q: 'Flowchart adalah...', options: ['Diagram alur algoritma', 'Jenis komputer', 'Bahasa pemrograman', 'Database'], answer: 0, explain: 'Flowchart menggambarkan alur logika.' },
          { q: '"Saya lulus jika nilai ≥ 75 DAN hadir ≥ 90%". Jika nilai 80 dan hadir 80%, saya...', options: ['Lulus', 'Tidak lulus', 'Mungkin', 'Error'], answer: 1, explain: 'Kehadiran 80% < 90% → kondisi DAN gagal.' },
          { q: '"Saya lulus jika nilai ≥ 75 DAN hadir ≥ 90%". Jika nilai 80 dan hadir 95%, saya...', options: ['Lulus', 'Tidak lulus', 'Mungkin', 'Error'], answer: 0, explain: 'Kedua kondisi terpenuhi → lulus.' },
          { q: 'Contoh algoritma sehari-hari adalah...', options: ['Resep masakan', 'Warna cat', 'Nama jalan', 'Judul lagu'], answer: 0, explain: 'Resep = langkah berurutan.' },
          { q: 'Mengurutkan angka disebut...', options: ['Sorting', 'Searching', 'Looping', 'Coding'], answer: 0, explain: 'Sorting = pengurutan.' },
          { q: 'Mencari data dalam daftar disebut...', options: ['Searching', 'Sorting', 'Printing', 'Saving'], answer: 0, explain: 'Searching = pencarian.' },
          { q: 'Urutan 3, 1, 2 diurutkan naik menjadi...', options: ['1, 2, 3', '3, 2, 1', '2, 1, 3', '1, 3, 2'], answer: 0, explain: 'Urut naik dari terkecil.' },
          { q: 'Simbol belah ketupat pada flowchart berarti...', options: ['Keputusan', 'Proses', 'Input', 'Selesai'], answer: 0, explain: 'Belah ketupat = percabangan/keputusan.' }
        ]
      },
      database: {
        name: 'Database',
        icon: '🗄️',
        desc: 'Menyimpan dan mengelola data',
        materials: [
          {
            title: 'Pengenalan Database',
            content: `Database adalah kumpulan data terorganisir yang bisa diakses dengan cepat.

Istilah penting:
• Tabel → kumpulan data berbentuk baris & kolom
• Baris (row) → satu data/record
• Kolom (column) → satu jenis informasi
• Primary Key → kolom unik pengenal data

Contoh tabel siswa:
| id | nama  | kelas |
| 1  | Budi  | 7A    |
| 2  | Sari  | 7B    |`,
            tip: 'Bayangkan tabel seperti spreadsheet: baris = data, kolom = atribut.'
          }
        ],
        quiz: [
          { q: 'Database adalah...', options: ['Kumpulan data terorganisir', 'Jenis monitor', 'Bahasa pemrograman', 'Sistem operasi'], answer: 0, explain: 'Database menyimpan data terstruktur.' },
          { q: 'Satu data dalam tabel disebut...', options: ['Kolom', 'Baris/record', 'File', 'Folder'], answer: 1, explain: 'Satu data = satu baris/record.' },
          { q: 'Primary Key berfungsi sebagai...', options: ['Warna tabel', 'Pengenal unik tiap data', 'Nama database', 'Ukuran tabel'], answer: 1, explain: 'Primary key unik untuk tiap baris.' },
          { q: 'Kolom pada tabel mewakili...', options: ['Satu jenis informasi', 'Satu pengguna', 'Satu file', 'Satu komputer'], answer: 0, explain: 'Kolom = atribut/jenis informasi.' },
          { q: 'Contoh database adalah...', options: ['MySQL', 'Photoshop', 'Windows', 'Chrome'], answer: 0, explain: 'MySQL adalah sistem database.' },
          { q: 'Kumpulan baris dan kolom dalam database disebut...', options: ['Tabel', 'File', 'Folder', 'Aplikasi'], answer: 0, explain: 'Data disimpan dalam tabel.' },
          { q: 'Perintah SQL untuk mengambil data adalah...', options: ['SELECT', 'DELETE', 'UPDATE', 'DROP'], answer: 0, explain: 'SELECT mengambil data.' },
          { q: 'Perintah SQL untuk menambah data adalah...', options: ['INSERT', 'SELECT', 'DELETE', 'ALTER'], answer: 0, explain: 'INSERT menambah baris.' },
          { q: 'Perintah SQL untuk mengubah data adalah...', options: ['UPDATE', 'SELECT', 'INSERT', 'CREATE'], answer: 0, explain: 'UPDATE mengubah data.' },
          { q: 'Perintah SQL untuk menghapus data adalah...', options: ['DELETE', 'SELECT', 'INSERT', 'UPDATE'], answer: 0, explain: 'DELETE menghapus data.' },
          { q: 'Primary key harus bersifat...', options: ['Unik', 'Boleh sama', 'Kosong', 'Berwarna'], answer: 0, explain: 'Primary key unik tiap baris.' },
          { q: 'Spreadsheet mirip dengan...', options: ['Tabel database', 'Monitor', 'Keyboard', 'Router'], answer: 0, explain: 'Baris dan kolom mirip tabel database.' },
          { q: 'Contoh data pada tabel siswa adalah...', options: ['Budi, 7A', 'Kolom', 'Primary key', 'Database'], answer: 0, explain: 'Satu baris berisi data siswa.' },
          { q: 'Relasi antar tabel biasanya memakai...', options: ['Foreign key', 'Warna', 'Ukuran huruf', 'Gambar'], answer: 0, explain: 'Foreign key menghubungkan tabel.' },
          { q: 'Perintah SQL untuk membuat tabel adalah...', options: ['CREATE', 'SELECT', 'DELETE', 'INSERT'], answer: 0, explain: 'CREATE TABLE membuat tabel.' },
          { q: 'SQL digunakan untuk...', options: ['Mengelola database', 'Menggambar', 'Mencetak', 'Memutar video'], answer: 0, explain: 'SQL = bahasa query database.' },
          { q: 'Database relasional menyimpan data dalam...', options: ['Tabel', 'Gambar', 'Video', 'Lagu'], answer: 0, explain: 'Data relasional berbentuk tabel.' },
          { q: 'Primary key tidak boleh...', options: ['Duplikat', 'Angka', 'Teks', 'Pendek'], answer: 0, explain: 'Primary key harus unik.' },
          { q: 'SELECT * mengambil...', options: ['Semua kolom', 'Satu kolom', 'Tidak ada', 'Hanya baris pertama'], answer: 0, explain: '* berarti semua kolom.' },
          { q: 'Perintah SQL untuk menghapus tabel adalah...', options: ['DROP TABLE', 'SELECT', 'INSERT', 'UPDATE'], answer: 0, explain: 'DROP TABLE menghapus tabel.' }
        ]
      }
    }
  },

  'ipa': {
    name: 'IPA',
    icon: '🔬',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
    description: 'Biologi, fisika, kimia, tata surya, ekosistem, tubuh manusia',
    modules: {
      biology: {
        name: 'Biologi',
        icon: '🧬',
        desc: 'Sel, makhluk hidup, dan ciri kehidupan',
        materials: [
          {
            title: 'Ciri-Ciri Makhluk Hidup',
            content: `Makhluk hidup memiliki ciri:
1. Bernapas (respirasi)
2. Memerlukan makanan (nutrisi)
3. Bergerak
4. Tumbuh dan berkembang
5. Berkembang biak (reproduksi)
6. Peka terhadap rangsangan (iritabilitas)
7. Mengeluarkan zat sisa (ekskresi)

Benda tak hidup tidak memiliki ciri-ciri di atas.`,
            tip: 'Hafalkan 7 ciri ini dengan singkatan: B-M-B-T-B-P-M.'
          },
          {
            title: 'Sel: Unit Terkecil Kehidupan',
            content: `Sel adalah unit terkecil penyusun makhluk hidup.

Bagian sel:
• Membran sel → pelindung
• Sitoplasma → cairan tempat organel
• Inti sel (nukleus) → pusat pengaturan
• Mitokondria → menghasilkan energi

Sel tumbuhan punya dinding sel dan kloroplas (untuk fotosintesis), sel hewan tidak.`,
            tip: 'Mitokondria = pembangkit energi sel.'
          }
        ],
        quiz: [
          { q: 'Unit terkecil penyusun makhluk hidup adalah...', options: ['Jaringan', 'Sel', 'Organ', 'Sistem organ'], answer: 1, explain: 'Sel adalah unit terkecil kehidupan.' },
          { q: 'Bagian sel penghasil energi adalah...', options: ['Nukleus', 'Mitokondria', 'Membran', 'Sitoplasma'], answer: 1, explain: 'Mitokondria = pembangkit energi.' },
          { q: 'Yang dimiliki sel tumbuhan tetapi tidak dimiliki sel hewan adalah...', options: ['Nukleus', 'Kloroplas', 'Sitoplasma', 'Membran'], answer: 1, explain: 'Kloroplas untuk fotosintesis hanya di tumbuhan.' },
          { q: 'Berikut yang BUKAN ciri makhluk hidup...', options: ['Bernapas', 'Tumbuh', 'Berbentuk kotak', 'Berkembang biak'], answer: 2, explain: 'Bentuk bukan ciri makhluk hidup.' },
          { q: 'Pusat pengaturan sel adalah...', options: ['Nukleus', 'Mitokondria', 'Dinding sel', 'Vakuola'], answer: 0, explain: 'Nukleus mengatur aktivitas sel.' },
          { q: 'Membran sel berfungsi sebagai...', options: ['Pelindung & pengatur keluar-masuk zat', 'Penghasil energi', 'Pusat pengaturan', 'Penyimpan air'], answer: 0, explain: 'Membran melindungi dan mengatur transport zat.' },
          { q: 'Fotosintesis terjadi di...', options: ['Kloroplas', 'Nukleus', 'Mitokondria', 'Membran'], answer: 0, explain: 'Kloroplas mengandung klorofil.' },
          { q: 'Ciri makhluk hidup yang berarti peka rangsangan adalah...', options: ['Iritabilitas', 'Respirasi', 'Ekskresi', 'Reproduksi'], answer: 0, explain: 'Iritabilitas = kepekaan terhadap rangsang.' },
          { q: 'Proses mengeluarkan zat sisa disebut...', options: ['Ekskresi', 'Respirasi', 'Reproduksi', 'Nutrisi'], answer: 0, explain: 'Ekskresi = pembuangan zat sisa.' },
          { q: 'Berkembang biak termasuk ciri...', options: ['Reproduksi', 'Respirasi', 'Iritabilitas', 'Ekskresi'], answer: 0, explain: 'Reproduksi = berkembang biak.' },
          { q: 'Kumpulan sel sejenis membentuk...', options: ['Jaringan', 'Organ', 'Sistem organ', 'Organisme'], answer: 0, explain: 'Sel → jaringan → organ → sistem organ.' },
          { q: 'Dinding sel dimiliki oleh sel...', options: ['Tumbuhan', 'Hewan', 'Manusia', 'Semua sel'], answer: 0, explain: 'Sel tumbuhan punya dinding sel.' },
          { q: 'Organel tempat cairan sel berada adalah...', options: ['Sitoplasma', 'Nukleus', 'Mitokondria', 'Dinding sel'], answer: 0, explain: 'Sitoplasma = cairan tempat organel.' },
          { q: 'Urutan organisasi kehidupan yang benar...', options: ['Sel → jaringan → organ', 'Organ → sel → jaringan', 'Jaringan → sel → organ', 'Organ → jaringan → sel'], answer: 0, explain: 'Dari terkecil: sel, jaringan, organ.' },
          { q: 'Vakuola besar umumnya dimiliki oleh sel...', options: ['Tumbuhan', 'Hewan', 'Manusia', 'Bakteri'], answer: 0, explain: 'Sel tumbuhan punya vakuola besar.' },
          { q: 'Klorofil berfungsi untuk...', options: ['Menyerap cahaya', 'Menyimpan air', 'Menghasilkan darah', 'Mengatur suhu'], answer: 0, explain: 'Klorofil menyerap cahaya untuk fotosintesis.' },
          { q: 'Contoh makhluk hidup bersel satu adalah...', options: ['Bakteri', 'Manusia', 'Pohon mangga', 'Ikan'], answer: 0, explain: 'Bakteri adalah makhluk hidup bersel satu.' },
          { q: 'Jantung termasuk tingkat organisasi...', options: ['Organ', 'Sel', 'Jaringan', 'Sistem organ'], answer: 0, explain: 'Jantung adalah organ.' },
          { q: 'Proses bernapas pada makhluk hidup disebut...', options: ['Respirasi', 'Ekskresi', 'Reproduksi', 'Iritabilitas'], answer: 0, explain: 'Respirasi = proses bernapas.' },
          { q: 'Tumbuhan menghasilkan makanan melalui...', options: ['Fotosintesis', 'Respirasi', 'Ekskresi', 'Reproduksi'], answer: 0, explain: 'Fotosintesis memakai cahaya, air, dan CO₂.' }
        ]
      },
      physics: {
        name: 'Fisika',
        icon: '⚛️',
        desc: 'Gerak, gaya, energi, dan hukum dasar',
        materials: [
          {
            title: 'Gaya dan Gerak',
            content: `Gaya adalah dorongan atau tarikan yang mempengaruhi gerak benda.

Jenis gaya:
• Gaya otot → dari otot manusia
• Gaya gesek → antara dua permukaan
• Gaya magnet → tarikan/ dorongan magnet
• Gaya gravitasi → tarikan bumi ke bawah

Hukum Newton I: benda diam tetap diam, benda bergerak tetap bergerak jika tidak ada gaya.`,
            tip: 'Semakin besar gaya, semakin cepat perubahan gerak.'
          },
          {
            title: 'Energi dan Perubahannya',
            content: `Energi adalah kemampuan melakukan kerja. Energi tidak bisa diciptakan atau dimusnahkan, hanya berubah bentuk (Hukum Kekekalan Energi).

Bentuk energi:
• Energi kinetik → energi gerak
• Energi potensial → energi karena posisi
• Energi panas → dari gesekan/api
• Energi listrik → dari aliran elektron

Contoh: bola jatuh → energi potensial berubah jadi energi kinetik.`,
            tip: 'Ingat: energi hanya berubah bentuk, tidak hilang.'
          }
        ],
        quiz: [
          { q: 'Gaya yang menarik benda ke bawah adalah...', options: ['Gaya otot', 'Gaya gesek', 'Gaya gravitasi', 'Gaya magnet'], answer: 2, explain: 'Gravitasi menarik ke pusat bumi.' },
          { q: 'Energi yang dimiliki benda bergerak disebut...', options: ['Energi potensial', 'Energi kinetik', 'Energi panas', 'Energi listrik'], answer: 1, explain: 'Kinetik = energi gerak.' },
          { q: 'Hukum Kekekalan Energi menyatakan energi...', options: ['Bisa dimusnahkan', 'Hanya berubah bentuk', 'Bisa diciptakan', 'Selalu hilang'], answer: 1, explain: 'Energi berubah bentuk, tidak hilang.' },
          { q: 'Gaya yang timbul saat dua permukaan bersentuhan adalah...', options: ['Gravitasi', 'Magnet', 'Gesek', 'Listrik'], answer: 2, explain: 'Gesek terjadi antar permukaan.' },
          { q: 'Bola jatuh dari ketinggian: energi potensial berubah menjadi...', options: ['Energi kinetik', 'Energi kimia', 'Energi bunyi', 'Energi cahaya'], answer: 0, explain: 'Potensial → kinetik saat jatuh.' },
          { q: 'Hukum Newton I menyatakan benda diam akan...', options: ['Tetap diam jika tidak ada gaya', 'Langsung bergerak', 'Berubah massa', 'Hilang'], answer: 0, explain: 'Tanpa gaya, benda tetap diam.' },
          { q: 'Gaya magnet dihasilkan oleh...', options: ['Magnet', 'Air', 'Cahaya', 'Angin'], answer: 0, explain: 'Magnet menarik/menolak benda logam tertentu.' },
          { q: 'Contoh gaya otot adalah...', options: ['Mendorong meja', 'Besi berkarat', 'Air mendidih', 'Lampu menyala'], answer: 0, explain: 'Mendorong memakai gaya otot.' },
          { q: 'Satuan gaya dalam SI adalah...', options: ['Newton', 'Meter', 'Kilogram', 'Detik'], answer: 0, explain: 'Gaya diukur dalam Newton (N).' },
          { q: 'Energi panas juga disebut...', options: ['Energi termal', 'Energi kinetik', 'Energi listrik', 'Energi potensial'], answer: 0, explain: 'Panas = energi termal.' },
          { q: 'Energi listrik berasal dari...', options: ['Aliran elektron', 'Gerak benda', 'Posisi benda', 'Gesekan'], answer: 0, explain: 'Listrik = aliran elektron.' },
          { q: 'Semakin besar gaya pada benda, maka perubahan gerak...', options: ['Semakin besar', 'Semakin kecil', 'Tidak berubah', 'Hilang'], answer: 0, explain: 'Gaya besar → perubahan gerak besar.' },
          { q: 'Gesekan pada permukaan kasar lebih...', options: ['Besar', 'Kecil', 'Sama saja', 'Tidak ada'], answer: 0, explain: 'Permukaan kasar → gesekan lebih besar.' },
          { q: 'Energi tidak bisa diciptakan atau dimusnahkan adalah inti...', options: ['Hukum Kekekalan Energi', 'Hukum Newton I', 'Hukum Gravitasi', 'Hukum Ohm'], answer: 0, explain: 'Energi hanya berubah bentuk.' },
          { q: 'Satuan energi dalam SI adalah...', options: ['Joule', 'Newton', 'Meter', 'Kilogram'], answer: 0, explain: 'Energi diukur dalam Joule (J).' },
          { q: 'Kecepatan adalah...', options: ['Jarak per waktu', 'Massa per volume', 'Gaya per luas', 'Waktu per jarak'], answer: 0, explain: 'Kecepatan = jarak ÷ waktu.' },
          { q: 'Satuan waktu dalam SI adalah...', options: ['Sekon', 'Meter', 'Newton', 'Joule'], answer: 0, explain: 'Waktu diukur dalam sekon (detik).' },
          { q: 'Massa benda diukur menggunakan...', options: ['Neraca', 'Termometer', 'Penggaris', 'Stopwatch'], answer: 0, explain: 'Neraca mengukur massa.' },
          { q: 'Hukum Newton II dirumuskan F = ...', options: ['m × a', 'm / a', 'a / m', 'm + a'], answer: 0, explain: 'Gaya = massa × percepatan.' },
          { q: 'Bola diam di atas meja memiliki energi...', options: ['Potensial', 'Kinetik', 'Listrik', 'Bunyi'], answer: 0, explain: 'Energi karena posisi = potensial.' }
        ]
      },
      chemistry: {
        name: 'Kimia',
        icon: '⚗️',
        desc: 'Atom, unsur, dan perubahan materi',
        materials: [
          {
            title: 'Materi dan Perubahannya',
            content: `Materi adalah segala sesuatu yang memiliki massa dan menempati ruang.

Wujud materi: padat, cair, gas.

Perubahan materi:
• Perubahan fisika → tidak mengubah zat (es mencair, air mendidih)
• Perubahan kimia → menghasilkan zat baru (kertas terbakar, besi berkarat)

Ciri perubahan kimia: warna berubah, timbul gas, endapan, atau panas.`,
            tip: 'Kalau muncul zat baru → perubahan kimia.'
          },
          {
            title: 'Atom dan Unsur',
            content: `Atom adalah bagian terkecil materi.

Bagian atom:
• Proton → bermuatan positif (+)
• Elektron → bermuatan negatif (−)
• Neutron → tidak bermuatan

Unsur adalah zat tunggal yang tidak bisa diuraikan lagi. Contoh: oksigen (O), besi (Fe), emas (Au).`,
            tip: 'Proton (+), Elektron (−), Neutron (0).'
          }
        ],
        quiz: [
          { q: 'Bagian atom bermuatan positif adalah...', options: ['Elektron', 'Neutron', 'Proton', 'Molekul'], answer: 2, explain: 'Proton bermuatan positif.' },
          { q: 'Es mencair termasuk perubahan...', options: ['Kimia', 'Fisika', 'Biologi', 'Nuklir'], answer: 1, explain: 'Hanya berubah wujud, bukan zat baru.' },
          { q: 'Ciri perubahan kimia adalah...', options: ['Hanya berubah bentuk', 'Terbentuk zat baru', 'Tidak berubah', 'Selalu membeku'], answer: 1, explain: 'Perubahan kimia menghasilkan zat baru.' },
          { q: 'Bagian atom yang tidak bermuatan adalah...', options: ['Proton', 'Elektron', 'Neutron', 'Ion'], answer: 2, explain: 'Neutron netral (tidak bermuatan).' },
          { q: 'Contoh unsur adalah...', options: ['Air', 'Oksigen', 'Garam', 'Udara'], answer: 1, explain: 'Oksigen (O) adalah unsur.' },
          { q: 'Bagian atom bermuatan negatif adalah...', options: ['Proton', 'Neutron', 'Elektron', 'Molekul'], answer: 2, explain: 'Elektron bermuatan negatif.' },
          { q: 'Besi berkarat termasuk perubahan...', options: ['Fisika', 'Kimia', 'Biologi', 'Nuklir'], answer: 1, explain: 'Menghasilkan zat baru (karat).' },
          { q: 'Air mendidih termasuk perubahan...', options: ['Fisika', 'Kimia', 'Biologi', 'Nuklir'], answer: 0, explain: 'Hanya berubah wujud, tidak ada zat baru.' },
          { q: 'Tiga wujud materi adalah...', options: ['Padat, cair, gas', 'Panas, dingin, hangat', 'Keras, lunak, cair', 'Besar, kecil, sedang'], answer: 0, explain: 'Padat, cair, dan gas.' },
          { q: 'Materi adalah segala sesuatu yang...', options: ['Memiliki massa & menempati ruang', 'Bercahaya', 'Bergerak', 'Berwarna'], answer: 0, explain: 'Definisi materi: punya massa dan volume.' },
          { q: 'Kertas terbakar termasuk perubahan...', options: ['Fisika', 'Kimia', 'Biologi', 'Nuklir'], answer: 1, explain: 'Menghasilkan zat baru (abu, gas).' },
          { q: 'Inti atom terdiri dari...', options: ['Proton & neutron', 'Elektron saja', 'Proton & elektron', 'Neutron saja'], answer: 0, explain: 'Inti atom = proton + neutron.' },
          { q: 'Contoh senyawa adalah...', options: ['Air (H₂O)', 'Oksigen (O)', 'Besi (Fe)', 'Emas (Au)'], answer: 0, explain: 'Air tersusun dari H dan O.' },
          { q: 'Endapan pada reaksi kimia menandakan...', options: ['Perubahan kimia', 'Perubahan fisika', 'Tidak ada perubahan', 'Pembekuan'], answer: 0, explain: 'Endapan = ciri perubahan kimia.' },
          { q: 'Partikel terkecil unsur yang masih memiliki sifat unsur adalah...', options: ['Atom', 'Molekul', 'Sel', 'Elektron'], answer: 0, explain: 'Atom adalah bagian terkecil unsur.' },
          { q: 'Perubahan kimia selalu menghasilkan...', options: ['Zat baru', 'Warna putih', 'Air', 'Gas oksigen'], answer: 0, explain: 'Ciri utamanya terbentuk zat baru.' },
          { q: 'Es adalah wujud...', options: ['Padat', 'Cair', 'Gas', 'Plasma'], answer: 0, explain: 'Es = air berwujud padat.' },
          { q: 'Uap air adalah wujud...', options: ['Gas', 'Padat', 'Cair', 'Beku'], answer: 0, explain: 'Uap = wujud gas dari air.' },
          { q: 'Contoh perubahan fisika adalah...', options: ['Es mencair', 'Kertas terbakar', 'Besi berkarat', 'Kayu menjadi abu'], answer: 0, explain: 'Es mencair tidak menghasilkan zat baru.' },
          { q: 'Jumlah proton menentukan...', options: ['Jenis unsur', 'Warna zat', 'Berat meja', 'Suhu ruangan'], answer: 0, explain: 'Jumlah proton menentukan unsur.' }
        ]
      },
      'solar-system': {
        name: 'Tata Surya',
        icon: '🪐',
        desc: 'Matahari, planet, dan benda langit',
        materials: [
          {
            title: 'Planet-Planet Tata Surya',
            content: `Tata surya terdiri dari Matahari sebagai pusat dan 8 planet:
1. Merkurius → terdekat dari Matahari
2. Venus → terpanas
3. Bumi → satu-satunya berpenghuni
4. Mars → planet merah
5. Jupiter → terbesar
6. Saturnus → bercincin indah
7. Uranus → biru kehijauan
8. Neptunus → terjauh

Matahari adalah bintang, sumber energi utama.`,
            tip: 'Urutan dari Matahari: Me-Ve-Bu-Ma-Ju-Sa-Ur-Ne.'
          }
        ],
        quiz: [
          { q: 'Planet terdekat dari Matahari adalah...', options: ['Venus', 'Bumi', 'Merkurius', 'Mars'], answer: 2, explain: 'Merkurius paling dekat.' },
          { q: 'Planet terbesar di tata surya adalah...', options: ['Saturnus', 'Jupiter', 'Bumi', 'Neptunus'], answer: 1, explain: 'Jupiter planet terbesar.' },
          { q: 'Planet yang dikenal sebagai planet merah adalah...', options: ['Venus', 'Mars', 'Merkurius', 'Uranus'], answer: 1, explain: 'Mars tampak merah.' },
          { q: 'Pusat tata surya adalah...', options: ['Bumi', 'Bulan', 'Matahari', 'Jupiter'], answer: 2, explain: 'Matahari pusat tata surya.' },
          { q: 'Planet bercincin indah adalah...', options: ['Saturnus', 'Mars', 'Venus', 'Bumi'], answer: 0, explain: 'Saturnus terkenal dengan cincinnya.' },
          { q: 'Planet terpanas di tata surya adalah...', options: ['Merkurius', 'Venus', 'Mars', 'Bumi'], answer: 1, explain: 'Venus terpanas karena efek rumah kaca.' },
          { q: 'Planet terjauh dari Matahari adalah...', options: ['Neptunus', 'Uranus', 'Saturnus', 'Jupiter'], answer: 0, explain: 'Neptunus planet terluar.' },
          { q: 'Matahari termasuk...', options: ['Planet', 'Bintang', 'Satelit', 'Komet'], answer: 1, explain: 'Matahari adalah bintang.' },
          { q: 'Satu-satunya planet yang dihuni makhluk hidup adalah...', options: ['Mars', 'Venus', 'Bumi', 'Jupiter'], answer: 2, explain: 'Bumi satu-satunya yang berpenghuni.' },
          { q: 'Satelit alami Bumi adalah...', options: ['Bulan', 'Matahari', 'Mars', 'Venus'], answer: 0, explain: 'Bulan mengorbit Bumi.' },
          { q: 'Urutan planet dari Matahari yang benar...', options: ['Merkurius, Venus, Bumi', 'Venus, Merkurius, Bumi', 'Bumi, Venus, Merkurius', 'Merkurius, Bumi, Venus'], answer: 0, explain: 'Me-Ve-Bu...' },
          { q: 'Planet berwarna biru kehijauan adalah...', options: ['Uranus', 'Mars', 'Venus', 'Jupiter'], answer: 0, explain: 'Uranus tampak biru kehijauan.' },
          { q: 'Jumlah planet di tata surya adalah...', options: ['7', '8', '9', '10'], answer: 1, explain: 'Ada 8 planet.' },
          { q: 'Benda langit yang mengelilingi planet disebut...', options: ['Satelit', 'Bintang', 'Galaksi', 'Nebula'], answer: 0, explain: 'Satelit mengorbit planet.' },
          { q: 'Planet yang dikenal sebagai "planet biru" adalah...', options: ['Bumi', 'Mars', 'Venus', 'Merkurius'], answer: 0, explain: 'Bumi tampak biru karena lautan.' },
          { q: 'Matahari menjadi sumber energi utama karena...', options: ['Menghasilkan cahaya & panas', 'Berwarna kuning', 'Paling besar', 'Dekat Bumi'], answer: 0, explain: 'Matahari memancarkan cahaya dan panas.' },
          { q: 'Bumi bergerak mengelilingi...', options: ['Matahari', 'Bulan', 'Mars', 'Jupiter'], answer: 0, explain: 'Bumi mengorbit Matahari.' },
          { q: 'Komet tersusun dari...', options: ['Es dan debu', 'Besi dan air', 'Emas', 'Gas oksigen saja'], answer: 0, explain: 'Komet = bola es dan debu.' },
          { q: 'Asteroid banyak berada di antara orbit...', options: ['Mars dan Jupiter', 'Bumi dan Mars', 'Venus dan Bumi', 'Saturnus dan Uranus'], answer: 0, explain: 'Sabuk asteroid ada antara Mars dan Jupiter.' },
          { q: 'Venus menjadi planet terpanas karena...', options: ['Efek rumah kaca', 'Lebih dekat Matahari dari Merkurius', 'Punya api', 'Banyak gunung'], answer: 0, explain: 'Atmosfer tebal menahan panas.' }
        ]
      },
      ecosystem: {
        name: 'Ekosistem',
        icon: '🌿',
        desc: 'Rantai makanan dan keseimbangan alam',
        materials: [
          {
            title: 'Komponen Ekosistem',
            content: `Ekosistem = hubungan makhluk hidup dengan lingkungannya.

Komponen:
• Biotik (hidup) → tumbuhan, hewan, manusia
• Abiotik (tak hidup) → air, tanah, udara, cahaya

Peran dalam ekosistem:
• Produsen → tumbuhan (membuat makanan)
• Konsumen → hewan (memakan)
• Pengurai → bakteri/jamur (menguraikan sisa)`,
            tip: 'Produsen = tumbuhan, Konsumen = hewan, Pengurai = jamur/bakteri.'
          },
          {
            title: 'Rantai Makanan',
            content: `Rantai makanan menunjukkan aliran energi dari produsen ke konsumen.

Contoh: Padi → Tikus → Ular → Elang

• Padi = produsen
• Tikus = konsumen I
• Ular = konsumen II
• Elang = konsumen puncak

Jika ular hilang, tikus meledak jumlahnya dan padi berkurang. Ini menunjukkan keseimbangan ekosistem.`,
            tip: 'Panah berarti "dimakan oleh".'
          }
        ],
        quiz: [
          { q: 'Tumbuhan dalam ekosistem berperan sebagai...', options: ['Konsumen', 'Produsen', 'Pengurai', 'Dekomposer'], answer: 1, explain: 'Tumbuhan membuat makanan sendiri = produsen.' },
          { q: 'Contoh pengurai adalah...', options: ['Padi', 'Jamur', 'Ular', 'Elang'], answer: 1, explain: 'Jamur menguraikan sisa makhluk hidup.' },
          { q: 'Komponen tak hidup disebut...', options: ['Biotik', 'Abiotik', 'Produsen', 'Konsumen'], answer: 1, explain: 'Abiotik = tak hidup (air, tanah, udara).' },
          { q: 'Pada rantai "Padi → Tikus → Ular", tikus adalah...', options: ['Produsen', 'Konsumen I', 'Konsumen II', 'Pengurai'], answer: 1, explain: 'Tikus memakan produsen = konsumen I.' },
          { q: 'Jika ular hilang dari rantai makanan, yang terjadi...', options: ['Padi bertambah', 'Tikus berkurang', 'Tikus bertambah', 'Tidak ada efek'], answer: 2, explain: 'Predator hilang → tikus bertambah.' },
          { q: 'Komponen hidup dalam ekosistem disebut...', options: ['Biotik', 'Abiotik', 'Produsen', 'Dekomposer'], answer: 0, explain: 'Biotik = komponen hidup.' },
          { q: 'Pada rantai "Padi → Tikus → Ular → Elang", elang adalah...', options: ['Produsen', 'Konsumen I', 'Konsumen II', 'Konsumen puncak'], answer: 3, explain: 'Elang di ujung rantai = konsumen puncak.' },
          { q: 'Contoh komponen abiotik adalah...', options: ['Air', 'Jamur', 'Ular', 'Padi'], answer: 0, explain: 'Air adalah komponen tak hidup.' },
          { q: 'Aliran energi pada rantai makanan dimulai dari...', options: ['Produsen', 'Konsumen', 'Pengurai', 'Elang'], answer: 0, explain: 'Energi masuk lewat produsen.' },
          { q: 'Panah pada rantai makanan berarti...', options: ['Dimakan oleh', 'Memakan', 'Hidup bersama', 'Berteman dengan'], answer: 0, explain: 'Panah menunjukkan arah "dimakan oleh".' },
          { q: 'Bakteri dan jamur berperan sebagai...', options: ['Produsen', 'Konsumen', 'Pengurai', 'Predator'], answer: 2, explain: 'Mereka menguraikan sisa makhluk hidup.' },
          { q: 'Ketidakseimbangan ekosistem bisa terjadi jika...', options: ['Satu komponen hilang', 'Semua komponen ada', 'Air cukup', 'Tumbuhan tumbuh'], answer: 0, explain: 'Hilangnya satu komponen mengganggu keseimbangan.' },
          { q: 'Ekosistem adalah hubungan makhluk hidup dengan...', options: ['Lingkungannya', 'Komputernya', 'Gurunya', 'Bukunya'], answer: 0, explain: 'Ekosistem = makhluk hidup + lingkungan.' },
          { q: 'Tikus pada rantai "Padi → Tikus → Ular" memakan...', options: ['Padi', 'Ular', 'Elang', 'Jamur'], answer: 0, explain: 'Tikus makan padi (produsen).' },
          { q: 'Pada rantai "Padi → Tikus → Ular", ular adalah...', options: ['Produsen', 'Konsumen I', 'Konsumen II', 'Pengurai'], answer: 2, explain: 'Ular memakan tikus = konsumen II.' },
          { q: 'Contoh komponen biotik adalah...', options: ['Tumbuhan', 'Air', 'Tanah', 'Cahaya'], answer: 0, explain: 'Tumbuhan adalah komponen hidup.' },
          { q: 'Energi pada rantai makanan berasal dari...', options: ['Matahari', 'Bulan', 'Angin', 'Tanah'], answer: 0, explain: 'Matahari sumber energi utama.' },
          { q: 'Predator puncak pada rantai "Padi → Tikus → Ular → Elang" adalah...', options: ['Elang', 'Tikus', 'Padi', 'Ular'], answer: 0, explain: 'Elang berada di ujung rantai.' },
          { q: 'Jika padi habis dimakan tikus, maka ular...', options: ['Kekurangan makanan', 'Bertambah banyak', 'Tidak terpengaruh', 'Menjadi produsen'], answer: 0, explain: 'Ular makan tikus; tikus bergantung pada padi.' },
          { q: 'Ekosistem seimbang jika...', options: ['Semua komponen saling mendukung', 'Hanya hewan yang ada', 'Hanya tumbuhan yang ada', 'Tidak ada pengurai'], answer: 0, explain: 'Keseimbangan butuh semua komponen.' }
        ]
      },
      'human-body': {
        name: 'Sistem Tubuh Manusia',
        icon: '🫀',
        desc: 'Organ dan sistem organ tubuh',
        materials: [
          {
            title: 'Sistem Pencernaan',
            content: `Urutan sistem pencernaan:
1. Mulut → gigi mengunyah, ludah mencerna
2. Kerongkongan → menyalurkan makanan
3. Lambung → mencerna dengan asam
4. Usus halus → menyerap sari makanan
5. Usus besar → menyerap air
6. Anus → mengeluarkan sisa

Enzim di mulut: amilase (memecah karbohidrat).`,
            tip: 'Urutan: Mulut → Kerongkongan → Lambung → Usus halus → Usus besar.'
          },
          {
            title: 'Sistem Pernapasan',
            content: `Urutan sistem pernapasan:
1. Hidung → menyaring udara
2. Tenggorokan (trakea)
3. Bronkus → cabang ke paru-paru
4. Paru-paru → pertukaran oksigen & karbon dioksida
5. Alveolus → tempat pertukaran gas

Kita menghirup O₂ dan mengeluarkan CO₂.`,
            tip: 'Alveolus = tempat pertukaran gas di paru-paru.'
          }
        ],
        quiz: [
          { q: 'Organ yang menyerap sari makanan adalah...', options: ['Lambung', 'Usus halus', 'Usus besar', 'Kerongkongan'], answer: 1, explain: 'Usus halus menyerap sari makanan.' },
          { q: 'Pertukaran gas di paru-paru terjadi di...', options: ['Bronkus', 'Trakea', 'Alveolus', 'Hidung'], answer: 2, explain: 'Alveolus tempat pertukaran O₂/CO₂.' },
          { q: 'Enzim amilase di mulut memecah...', options: ['Protein', 'Lemak', 'Karbohidrat', 'Air'], answer: 2, explain: 'Amilase memecah karbohidrat.' },
          { q: 'Urutan pencernaan yang benar...', options: ['Mulut → Lambung → Kerongkongan', 'Mulut → Kerongkongan → Lambung', 'Lambung → Mulut → Usus', 'Usus → Lambung → Mulut'], answer: 1, explain: 'Makanan lewat kerongkongan sebelum lambung.' },
          { q: 'Gas yang kita hirup saat bernapas adalah...', options: ['Karbon dioksida', 'Oksigen', 'Nitrogen', 'Helium'], answer: 1, explain: 'Kita menghirup oksigen (O₂).' },
          { q: 'Gas yang kita keluarkan saat bernapas adalah...', options: ['Oksigen', 'Karbon dioksida', 'Helium', 'Hidrogen'], answer: 1, explain: 'Kita mengeluarkan CO₂.' },
          { q: 'Organ pertama pada sistem pernapasan adalah...', options: ['Hidung', 'Paru-paru', 'Lambung', 'Jantung'], answer: 0, explain: 'Udara masuk lewat hidung.' },
          { q: 'Fungsi gigi di mulut adalah...', options: ['Mengunyah makanan', 'Menyerap air', 'Menghasilkan oksigen', 'Memompa darah'], answer: 0, explain: 'Gigi mengunyah makanan menjadi lebih halus.' },
          { q: 'Lambung mencerna makanan dengan bantuan...', options: ['Asam', 'Air garam', 'Oksigen', 'Cahaya'], answer: 0, explain: 'Lambung memakai asam lambung.' },
          { q: 'Organ yang menyerap air pada pencernaan adalah...', options: ['Usus besar', 'Usus halus', 'Lambung', 'Mulut'], answer: 0, explain: 'Usus besar menyerap air.' },
          { q: 'Trakea adalah...', options: ['Tenggorokan', 'Paru-paru', 'Lambung', 'Ginjal'], answer: 0, explain: 'Trakea = tenggorokan.' },
          { q: 'Pertukaran O₂ dan CO₂ terjadi di...', options: ['Alveolus', 'Kerongkongan', 'Lambung', 'Mulut'], answer: 0, explain: 'Alveolus tempat pertukaran gas.' },
          { q: 'Organ yang memompa darah ke seluruh tubuh adalah...', options: ['Jantung', 'Paru-paru', 'Lambung', 'Ginjal'], answer: 0, explain: 'Jantung memompa darah.' },
          { q: 'Ginjal berfungsi untuk...', options: ['Menyaring darah & membentuk urin', 'Mencerna makanan', 'Menghirup udara', 'Memompa darah'], answer: 0, explain: 'Ginjal menyaring zat sisa menjadi urin.' },
          { q: 'Enzim di lambung yang mencerna protein adalah...', options: ['Pepsin', 'Amilase', 'Lipase', 'Ptialin'], answer: 0, explain: 'Pepsin memecah protein.' },
          { q: 'Organ pernapasan utama manusia adalah...', options: ['Paru-paru', 'Jantung', 'Lambung', 'Ginjal'], answer: 0, explain: 'Paru-paru tempat pertukaran gas.' },
          { q: 'Hati menghasilkan...', options: ['Empedu', 'Oksigen', 'Urin', 'Ludah'], answer: 0, explain: 'Empedu membantu mencerna lemak.' },
          { q: 'Pencernaan makanan dimulai di...', options: ['Mulut', 'Lambung', 'Usus halus', 'Kerongkongan'], answer: 0, explain: 'Mulut: mengunyah dan mencerna awal.' },
          { q: 'Kulit berfungsi sebagai...', options: ['Pelindung tubuh', 'Pompa darah', 'Pencerna makanan', 'Penghasil oksigen'], answer: 0, explain: 'Kulit melindungi dari luar.' },
          { q: 'Otot yang membuat kita bergerak disebut...', options: ['Otot rangka', 'Otot jantung', 'Otot polos', 'Otot mata'], answer: 0, explain: 'Otot rangka melekat pada tulang.' }
        ]
      },
      'energy-force': {
        name: 'Energi & Gaya',
        icon: '⚡',
        desc: 'Sumber energi dan penerapan gaya',
        materials: [
          {
            title: 'Sumber Energi',
            content: `Sumber energi terbarukan (tidak habis):
• Matahari → energi surya
• Angin → pembangkit listrik
• Air → PLTA
• Biomassa → dari tumbuhan

Sumber energi tak terbarukan (bisa habis):
• Minyak bumi
• Batu bara
• Gas alam

Menghemat energi = menjaga lingkungan.`,
            tip: 'Terbarukan = terus ada; tak terbarukan = bisa habis.'
          }
        ],
        quiz: [
          { q: 'Yang termasuk energi terbarukan adalah...', options: ['Batu bara', 'Minyak bumi', 'Matahari', 'Gas alam'], answer: 2, explain: 'Matahari selalu tersedia.' },
          { q: 'PLTA memanfaatkan energi...', options: ['Angin', 'Air', 'Surya', 'Biomassa'], answer: 1, explain: 'PLTA = Pembangkit Listrik Tenaga Air.' },
          { q: 'Contoh energi tak terbarukan adalah...', options: ['Angin', 'Matahari', 'Batu bara', 'Air'], answer: 2, explain: 'Batu bara bisa habis.' },
          { q: 'Menghemat energi bertujuan...', options: ['Mempercepat kerusakan', 'Menjaga lingkungan', 'Menambah polusi', 'Membuang listrik'], answer: 1, explain: 'Hemat energi = lingkungan terjaga.' },
          { q: 'Panel surya mengubah energi matahari menjadi...', options: ['Energi kimia', 'Energi listrik', 'Energi bunyi', 'Energi nuklir'], answer: 1, explain: 'Panel surya → listrik.' },
          { q: 'Contoh energi terbarukan adalah...', options: ['Angin', 'Batu bara', 'Minyak bumi', 'Gas alam'], answer: 0, explain: 'Angin selalu tersedia.' },
          { q: 'Pembangkit listrik tenaga angin disebut...', options: ['PLTB', 'PLTA', 'PLTS', 'PLTU'], answer: 0, explain: 'PLTB = Pembangkit Listrik Tenaga Bayu/angin.' },
          { q: 'PLTS memanfaatkan energi...', options: ['Surya', 'Air', 'Angin', 'Batu bara'], answer: 0, explain: 'PLTS = tenaga surya.' },
          { q: 'Energi tak terbarukan akan...', options: ['Habis', 'Bertambah', 'Kekal', 'Menjadi terbarukan'], answer: 0, explain: 'Sumbernya terbatas dan bisa habis.' },
          { q: 'Biomassa berasal dari...', options: ['Tumbuhan', 'Batu', 'Logam', 'Angin'], answer: 0, explain: 'Biomassa = bahan organik/tumbuhan.' },
          { q: 'Contoh energi terbarukan dari air adalah...', options: ['PLTA', 'PLTU', 'PLTG', 'PLTN'], answer: 0, explain: 'PLTA = tenaga air.' },
          { q: 'Membiarkan lampu menyala saat tidak dipakai adalah...', options: ['Pemborosan energi', 'Penghematan', 'Energi terbarukan', 'Efisiensi'], answer: 0, explain: 'Itu pemborosan listrik.' },
          { q: 'Energi panas dari dalam bumi disebut...', options: ['Geotermal', 'Surya', 'Angin', 'Biomassa'], answer: 0, explain: 'Panas bumi = energi geotermal.' },
          { q: 'Bensin berasal dari...', options: ['Minyak bumi', 'Angin', 'Matahari', 'Air'], answer: 0, explain: 'Bensin diolah dari minyak bumi.' },
          { q: 'Sumber energi terbesar bagi Bumi adalah...', options: ['Matahari', 'Bulan', 'Batu bara', 'Angin'], answer: 0, explain: 'Matahari sumber energi utama.' },
          { q: 'PLTA adalah singkatan dari...', options: ['Pembangkit Listrik Tenaga Air', 'Pembangkit Lampu Tenaga Angin', 'Penghemat Listrik Tenaga Air', 'Pusat Listrik Tata Air'], answer: 0, explain: 'PLTA = Pembangkit Listrik Tenaga Air.' },
          { q: 'Lampu yang tidak dipakai sebaiknya...', options: ['Dimatikan', 'Dinyalakan', 'Dibiarkan', 'Ditambah'], answer: 0, explain: 'Mematikan lampu menghemat energi.' },
          { q: 'Energi angin dimanfaatkan oleh...', options: ['Kincir angin', 'Panel surya', 'Bendungan', 'Tungku'], answer: 0, explain: 'Kincir angin mengubah angin menjadi energi.' },
          { q: 'Gas alam termasuk sumber energi...', options: ['Tak terbarukan', 'Terbarukan', 'Abadi', 'Gratis'], answer: 0, explain: 'Gas alam bisa habis.' },
          { q: 'Panel surya dipasang di atap untuk...', options: ['Menangkap cahaya matahari', 'Menahan hujan', 'Menyimpan air', 'Memantulkan angin'], answer: 0, explain: 'Panel surya menangkap sinar matahari.' }
        ]
      }
    }
  },

  'sains': {
    name: 'Sains',
    icon: '🔭',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    description: 'Eksperimen, penemuan, teknologi, astronomi, lingkungan',
    modules: {
      experiments: {
        name: 'Eksperimen Sederhana',
        icon: '🧪',
        desc: 'Percobaan aman di rumah',
        materials: [
          {
            title: 'Eksperimen Gunung Berapi',
            content: `Alat & bahan:
• Soda kue (baking soda)
• Cuka
• Pewarna makanan
• Wadah kecil

Langkah:
1. Taruh soda kue di wadah
2. Tambahkan pewarna
3. Tuang cuka perlahan
4. Terjadi buih seperti gunung meletus!

Penjelasan: cuka (asam) + soda kue (basa) menghasilkan gas CO₂ yang membentuk buih.`,
            tip: 'Lakukan di tempat mudah dibersihkan.'
          },
          {
            title: 'Eksperimen Telur Mengapung',
            content: `Alat & bahan:
• Telur
• Air
• Garam
• Gelas bening

Langkah:
1. Isi gelas dengan air, masukkan telur → tenggelam
2. Tambahkan garam sambil diaduk
3. Telur akan mengapung!

Penjelasan: garam membuat air lebih padat (massa jenis naik), sehingga telur terdorong ke atas.`,
            tip: 'Semakin banyak garam, semakin mudah telur mengapung.'
          }
        ],
        quiz: [
          { q: 'Gas yang dihasilkan dari cuka + soda kue adalah...', options: ['Oksigen', 'Karbon dioksida', 'Nitrogen', 'Hidrogen'], answer: 1, explain: 'Reaksi asam-basa menghasilkan CO₂.' },
          { q: 'Telur mengapung di air garam karena...', options: ['Telur lebih ringan', 'Air garam lebih padat', 'Garam menyerap telur', 'Air menjadi panas'], answer: 1, explain: 'Air garam lebih padat (massa jenis tinggi).' },
          { q: 'Cuka bersifat...', options: ['Basa', 'Asam', 'Netral', 'Garam'], answer: 1, explain: 'Cuka mengandung asam asetat.' },
          { q: 'Soda kue bersifat...', options: ['Asam', 'Basa', 'Netral', 'Logam'], answer: 1, explain: 'Soda kue (baking soda) bersifat basa.' },
          { q: 'Eksperimen sebaiknya dilakukan...', options: ['Tanpa pengawasan', 'Di tempat aman', 'Di tempat tidur', 'Dengan bahan berbahaya'], answer: 1, explain: 'Keselamatan nomor satu.' },
          { q: 'Reaksi cuka + soda kue menghasilkan...', options: ['Buih/gas', 'Api', 'Es', 'Logam'], answer: 0, explain: 'Gas CO₂ membentuk buih.' },
          { q: 'Pewarna makanan pada eksperimen gunung berapi berfungsi...', options: ['Mempercantik efek', 'Menambah gas', 'Membuat panas', 'Mengurangi buih'], answer: 0, explain: 'Hanya untuk efek visual.' },
          { q: 'Massa jenis air garam lebih...', options: ['Besar dari air biasa', 'Kecil dari air biasa', 'Sama', 'Nol'], answer: 0, explain: 'Garam menambah massa jenis.' },
          { q: 'Telur tenggelam di air biasa karena...', options: ['Massa jenisnya lebih besar dari air', 'Air lebih padat', 'Telur kosong', 'Air terlalu hangat'], answer: 0, explain: 'Telur lebih padat dari air biasa.' },
          { q: 'Air menjadi lebih padat jika...', options: ['Ditambah garam', 'Ditambah telur', 'Dipanaskan', 'Ditambah udara'], answer: 0, explain: 'Garam menaikkan massa jenis.' },
          { q: 'Eksperimen sebaiknya dilakukan di tempat...', options: ['Mudah dibersihkan', 'Berantakan', 'Gelap', 'Rumah tetangga'], answer: 0, explain: 'Agar aman dan mudah dibersihkan.' },
          { q: 'Reaksi asam + basa menghasilkan...', options: ['Garam & air (netralisasi)', 'Api', 'Es', 'Besi'], answer: 0, explain: 'Netralisasi menghasilkan garam dan air.' },
          { q: 'Reaksi asam + basa disebut...', options: ['Netralisasi', 'Oksidasi', 'Pembekuan', 'Penguapan'], answer: 0, explain: 'Asam dan basa saling menetralkan.' },
          { q: 'Bahan alami pengganti pewarna makanan adalah...', options: ['Kunyit', 'Batu', 'Pasir', 'Kaca'], answer: 0, explain: 'Kunyit memberi warna kuning alami.' },
          { q: 'Setelah eksperimen selesai, alat dan bahan sebaiknya...', options: ['Dibersihkan & disimpan', 'Ditinggal berantakan', 'Dibuang sembarangan', 'Disembunyikan'], answer: 0, explain: 'Rapikan dan bersihkan setelah percobaan.' },
          { q: 'Percobaan sebaiknya diulang untuk...', options: ['Memastikan hasil konsisten', 'Membuang waktu', 'Menambah kotoran', 'Mengubah tujuan'], answer: 0, explain: 'Pengulangan meningkatkan kepercayaan hasil.' },
          { q: 'Variabel yang sengaja diubah disebut...', options: ['Variabel bebas', 'Variabel terikat', 'Variabel kontrol', 'Konstanta'], answer: 0, explain: 'Variabel bebas = yang diubah peneliti.' },
          { q: 'Hasil pengamatan sebaiknya...', options: ['Dicatat', 'Dilupakan', 'Ditebak', 'Dibuang'], answer: 0, explain: 'Pencatatan membuat data bisa dianalisis.' },
          { q: 'Semakin banyak garam, telur semakin...', options: ['Mudah mengapung', 'Cepat tenggelam', 'Berat', 'Hilang'], answer: 0, explain: 'Air garam lebih padat sehingga telur terdorong naik.' }
        ]
      },
      discoveries: {
        name: 'Penemuan Ilmiah',
        icon: '💡',
        desc: 'Penemuan besar yang mengubah dunia',
        materials: [
          {
            title: 'Penemuan yang Mengubah Dunia',
            content: `• Roda → transportasi
• Listrik (Michael Faraday) → penerangan & teknologi
• Telepon (Alexander Graham Bell) → komunikasi jarak jauh
• Bola lampu (Thomas Edison) → cahaya malam
• Penisilin (Alexander Fleming) → antibiotik pertama
• Internet → koneksi global

Setiap penemuan lahir dari rasa ingin tahu dan percobaan berulang.`,
            tip: 'Penemuan besar butuh kegagalan berkali-kali.'
          }
        ],
        quiz: [
          { q: 'Penemu bola lampu adalah...', options: ['Faraday', 'Edison', 'Bell', 'Fleming'], answer: 1, explain: 'Thomas Edison menyempurnakan bola lampu.' },
          { q: 'Penisilin ditemukan oleh...', options: ['Alexander Fleming', 'Isaac Newton', 'Albert Einstein', 'Nikola Tesla'], answer: 0, explain: 'Fleming menemukan penisilin (antibiotik).' },
          { q: 'Telepon ditemukan oleh...', options: ['Edison', 'Bell', 'Faraday', 'Newton'], answer: 1, explain: 'Alexander Graham Bell.' },
          { q: 'Penemuan roda bermanfaat untuk...', options: ['Komunikasi', 'Transportasi', 'Penerangan', 'Pengobatan'], answer: 1, explain: 'Roda merevolusi transportasi.' },
          { q: 'Penemuan besar biasanya lahir dari...', options: ['Keberuntungan saja', 'Rasa ingin tahu & percobaan', 'Tidur', 'Menghafal'], answer: 1, explain: 'Butuh rasa ingin tahu dan percobaan.' },
          { q: 'Listrik modern berkaitan dengan penemuan...', options: ['Michael Faraday', 'Thomas Edison', 'Bell', 'Fleming'], answer: 0, explain: 'Faraday banyak berkontribusi pada kelistrikan.' },
          { q: 'Penisilin termasuk jenis...', options: ['Antibiotik', 'Vitamin', 'Vaksin', 'Minuman'], answer: 0, explain: 'Penisilin adalah antibiotik pertama.' },
          { q: 'Internet bermanfaat untuk...', options: ['Koneksi global', 'Memasak', 'Penerangan', 'Menanam'], answer: 0, explain: 'Internet menghubungkan dunia.' },
          { q: 'Roda pertama kali membantu bidang...', options: ['Transportasi', 'Kedokteran', 'Komputer', 'Komunikasi'], answer: 0, explain: 'Roda memudahkan perpindahan.' },
          { q: 'Dampak bola lampu terhadap kehidupan...', options: ['Aktivitas di malam hari', 'Penerbangan', 'Komunikasi suara', 'Pengobatan'], answer: 0, explain: 'Lampu memungkinkan aktivitas malam.' },
          { q: 'Penemuan telepon mengubah...', options: ['Komunikasi jarak jauh', 'Transportasi', 'Penerangan', 'Pertanian'], answer: 0, explain: 'Telepon merevolusi komunikasi.' },
          { q: 'Sikap penting seorang penemu adalah...', options: ['Pantang menyerah', 'Cepat bosan', 'Takut gagal', 'Malas mencoba'], answer: 0, explain: 'Penemuan butuh ketekunan.' },
          { q: 'Penemu teori gravitasi adalah...', options: ['Isaac Newton', 'Edison', 'Bell', 'Fleming'], answer: 0, explain: 'Newton merumuskan hukum gravitasi.' },
          { q: 'Albert Einstein dikenal karena...', options: ['Teori relativitas', 'Bola lampu', 'Telepon', 'Penisilin'], answer: 0, explain: 'Einstein terkenal dengan teori relativitas.' },
          { q: 'Nikola Tesla banyak berkontribusi pada...', options: ['Listrik', 'Telepon', 'Antibiotik', 'Roda'], answer: 0, explain: 'Tesla mengembangkan sistem arus bolak-balik.' },
          { q: 'Isaac Newton merumuskan...', options: ['Hukum gravitasi', 'Bola lampu', 'Telepon', 'Penisilin'], answer: 0, explain: 'Newton terkenal dengan hukum gravitasi.' },
          { q: 'Albert Einstein dikenal dengan...', options: ['Teori relativitas', 'Bola lampu', 'Telepon', 'Penisilin'], answer: 0, explain: 'Relativitas adalah kontribusi utama Einstein.' },
          { q: 'Penisilin bermanfaat untuk...', options: ['Mengobati infeksi bakteri', 'Menerangi rumah', 'Menghubungkan internet', 'Memutar roda'], answer: 0, explain: 'Penisilin antibiotik pertama.' },
          { q: 'Internet menghubungkan...', options: ['Seluruh dunia', 'Satu komputer', 'Hanya satu sekolah', 'Hanya telepon'], answer: 0, explain: 'Internet = jaringan global.' }
        ]
      },
      technology: {
        name: 'Teknologi',
        icon: '🤖',
        desc: 'Perkembangan teknologi modern',
        materials: [
          {
            title: 'Revolusi Teknologi',
            content: `Perkembangan teknologi:
1. Mesin uap → revolusi industri
2. Listrik → era modern
3. Komputer → era digital
4. Internet → era koneksi global
5. AI (kecerdasan buatan) → era otomatisasi

AI adalah program yang bisa belajar dari data, seperti asisten suara dan rekomendasi video.`,
            tip: 'Teknologi berkembang dari sederhana ke cerdas.'
          }
        ],
        quiz: [
          { q: 'AI adalah singkatan dari...', options: ['Automatic Internet', 'Artificial Intelligence', 'Advanced Input', 'Auto Information'], answer: 1, explain: 'AI = Artificial Intelligence (kecerdasan buatan).' },
          { q: 'Revolusi industri dimulai dengan penemuan...', options: ['Komputer', 'Mesin uap', 'Internet', 'AI'], answer: 1, explain: 'Mesin uap memicu revolusi industri.' },
          { q: 'Contoh penerapan AI adalah...', options: ['Asisten suara', 'Kunci pintu biasa', 'Lilin', 'Sepeda'], answer: 0, explain: 'Asisten suara memakai AI.' },
          { q: 'Internet menghubungkan...', options: ['Hanya satu komputer', 'Komputer di seluruh dunia', 'Hanya ponsel', 'Hanya printer'], answer: 1, explain: 'Internet = jaringan global.' },
          { q: 'Teknologi berkembang menuju...', options: ['Lebih sederhana', 'Lebih cerdas & otomatis', 'Lebih lambat', 'Lebih besar'], answer: 1, explain: 'Tren teknologi = cerdas & otomatis.' },
          { q: 'Era setelah internet disebut era...', options: ['Koneksi global', 'Mesin uap', 'Listrik', 'Batu'], answer: 0, explain: 'Internet = era koneksi global.' },
          { q: 'AI belajar dari...', options: ['Data', 'Air', 'Angin', 'Tanah'], answer: 0, explain: 'AI belajar dari data.' },
          { q: 'Komputer membawa kita ke era...', options: ['Digital', 'Industri', 'Batu', 'Uap'], answer: 0, explain: 'Komputer = era digital.' },
          { q: 'Contoh teknologi komunikasi modern adalah...', options: ['Ponsel pintar', 'Lilin', 'Roda kayu', 'Cangkul'], answer: 0, explain: 'Ponsel = teknologi komunikasi modern.' },
          { q: 'Otomatisasi berarti...', options: ['Dikerjakan mesin otomatis', 'Dikerjakan manual', 'Tidak dikerjakan', 'Dikerjakan hewan'], answer: 0, explain: 'Otomatisasi = proses otomatis.' },
          { q: 'Listrik membuka jalan bagi era...', options: ['Modern', 'Batu', 'Uap', 'Pertanian awal'], answer: 0, explain: 'Listrik mendorong era modern.' },
          { q: 'Rekomendasi video di YouTube memakai...', options: ['AI', 'Mesin uap', 'Roda', 'Magnet'], answer: 0, explain: 'Rekomendasi memakai AI.' },
          { q: 'Ponsel pintar menggabungkan fungsi...', options: ['Komunikasi, kamera, komputer', 'Hanya telepon', 'Hanya kamera', 'Hanya kalkulator'], answer: 0, explain: 'Ponsel pintar multifungsi.' },
          { q: 'Internet memungkinkan komunikasi...', options: ['Cepat ke seluruh dunia', 'Hanya lokal', 'Hanya lewat surat', 'Tanpa perangkat'], answer: 0, explain: 'Internet = komunikasi global cepat.' },
          { q: 'Robot di pabrik termasuk penerapan...', options: ['Otomatisasi', 'Manual', 'Tradisional', 'Alami'], answer: 0, explain: 'Robot mengotomatiskan pekerjaan.' },
          { q: 'Kecerdasan buatan disebut juga...', options: ['AI', 'HTML', 'CSS', 'SQL'], answer: 0, explain: 'AI = Artificial Intelligence.' },
          { q: 'Contoh teknologi komunikasi adalah...', options: ['Ponsel', 'Cangkul', 'Lilin', 'Kursi'], answer: 0, explain: 'Ponsel memungkinkan komunikasi.' },
          { q: 'Mesin uap memicu...', options: ['Revolusi industri', 'Revolusi internet', 'Era AI', 'Era listrik'], answer: 0, explain: 'Mesin uap memulai revolusi industri.' },
          { q: 'AI dapat belajar dari...', options: ['Data', 'Air', 'Tanah', 'Angin'], answer: 0, explain: 'AI dilatih dengan data.' }
        ]
      },
      astronomy: {
        name: 'Astronomi',
        icon: '🔭',
        desc: 'Bintang, galaksi, dan alam semesta',
        materials: [
          {
            title: 'Mengenal Alam Semesta',
            content: `• Bintang → bola gas raksasa yang memancarkan cahaya (Matahari)
• Galaksi → kumpulan miliaran bintang (Bima Sakti)
• Nebula → awan gas & debu tempat bintang lahir
• Lubang hitam → gravitasi sangat kuat
• Tahun cahaya → jarak yang ditempuh cahaya dalam 1 tahun (±9,46 triliun km)

Alam semesta diperkirakan berusia ±13,8 miliar tahun.`,
            tip: 'Tahun cahaya mengukur JARAK, bukan waktu.'
          }
        ],
        quiz: [
          { q: 'Galaksi tempat Bumi berada adalah...', options: ['Andromeda', 'Bima Sakti', 'Sombrero', 'Triangulum'], answer: 1, explain: 'Bumi ada di galaksi Bima Sakti.' },
          { q: 'Tahun cahaya mengukur...', options: ['Waktu', 'Jarak', 'Suhu', 'Massa'], answer: 1, explain: 'Tahun cahaya = satuan jarak.' },
          { q: 'Bintang terdekat dari Bumi adalah...', options: ['Sirius', 'Matahari', 'Polaris', 'Alpha Centauri'], answer: 1, explain: 'Matahari adalah bintang terdekat.' },
          { q: 'Awan gas tempat bintang lahir disebut...', options: ['Nebula', 'Galaksi', 'Komet', 'Asteroid'], answer: 0, explain: 'Nebula = awan gas & debu.' },
          { q: 'Usia alam semesta diperkirakan...', options: ['4,5 miliar tahun', '13,8 miliar tahun', '1 miliar tahun', '100 miliar tahun'], answer: 1, explain: '±13,8 miliar tahun.' },
          { q: 'Bintang adalah...', options: ['Bola gas yang memancarkan cahaya', 'Batu yang berputar', 'Planet kecil', 'Satelit buatan'], answer: 0, explain: 'Bintang = bola gas bercahaya.' },
          { q: 'Bima Sakti adalah...', options: ['Galaksi', 'Planet', 'Bintang', 'Komet'], answer: 0, explain: 'Bima Sakti = galaksi kita.' },
          { q: 'Lubang hitam memiliki...', options: ['Gravitasi sangat kuat', 'Cahaya terang', 'Air', 'Kehidupan'], answer: 0, explain: 'Gravitasinya sangat kuat.' },
          { q: '1 tahun cahaya kira-kira...', options: ['9,46 triliun km', '1 km', '300 km', '1 juta km'], answer: 0, explain: '±9,46 triliun km.' },
          { q: 'Galaksi adalah kumpulan...', options: ['Miliaran bintang', 'Beberapa rumah', 'Planet saja', 'Debu meja'], answer: 0, explain: 'Galaksi berisi miliaran bintang.' },
          { q: 'Matahari termasuk jenis benda langit...', options: ['Bintang', 'Planet', 'Komet', 'Asteroid'], answer: 0, explain: 'Matahari adalah bintang.' },
          { q: 'Satuan jarak antar bintang sering memakai...', options: ['Tahun cahaya', 'Meter', 'Kilogram', 'Detik'], answer: 0, explain: 'Tahun cahaya untuk jarak sangat besar.' },
          { q: 'Planet di tata surya kita mengelilingi...', options: ['Matahari', 'Bulan', 'Bumi', 'Mars'], answer: 0, explain: 'Matahari menjadi pusat tata surya.' },
          { q: 'Nebula adalah...', options: ['Awan gas & debu', 'Planet', 'Bintang padat', 'Satelit'], answer: 0, explain: 'Nebula = awan gas dan debu.' },
          { q: 'Lubang hitam dapat terbentuk dari...', options: ['Bintang yang runtuh', 'Planet kecil', 'Komet', 'Debu meja'], answer: 0, explain: 'Bintang masif yang runtuh bisa membentuk lubang hitam.' },
          { q: 'Matahari termasuk benda langit...', options: ['Bintang', 'Planet', 'Komet', 'Asteroid'], answer: 0, explain: 'Matahari adalah bintang.' },
          { q: 'Bima Sakti termasuk...', options: ['Galaksi', 'Planet', 'Bintang', 'Komet'], answer: 0, explain: 'Bima Sakti adalah galaksi.' },
          { q: 'Galaksi terdekat dari Bima Sakti adalah...', options: ['Andromeda', 'Sombrero', 'Triangulum', 'Matahari'], answer: 0, explain: 'Andromeda galaksi besar terdekat.' },
          { q: 'Warna bintang menunjukkan...', options: ['Suhunya', 'Namanya', 'Umur pasti', 'Beratnya'], answer: 0, explain: 'Warna bintang berkaitan dengan suhu.' }
        ]
      },
      environment: {
        name: 'Lingkungan',
        icon: '🌍',
        desc: 'Pencemaran dan cara menjaga bumi',
        materials: [
          {
            title: 'Menjaga Lingkungan',
            content: `Masalah lingkungan:
• Pencemaran udara → asap kendaraan & pabrik
• Pencemaran air → limbah ke sungai
• Sampah plastik → sulit terurai

Cara menjaga:
1. Buang sampah pada tempatnya
2. Kurangi plastik sekali pakai
3. Tanam pohon (reboisasi)
4. Hemat listrik & air
5. Gunakan transportasi umum

3R: Reduce (kurangi), Reuse (pakai ulang), Recycle (daur ulang).`,
            tip: '3R = Reduce, Reuse, Recycle.'
          }
        ],
        quiz: [
          { q: '3R adalah...', options: ['Reduce, Reuse, Recycle', 'Read, Run, Rest', 'Red, Run, Race', 'Rain, River, Rock'], answer: 0, explain: 'Reduce, Reuse, Recycle.' },
          { q: 'Sampah plastik sulit terurai karena...', options: ['Terlalu kecil', 'Butuh waktu sangat lama', 'Berwarna', 'Ringan'], answer: 1, explain: 'Plastik butuh ratusan tahun terurai.' },
          { q: 'Reboisasi berarti...', options: ['Menebang pohon', 'Menanam pohon kembali', 'Membakar hutan', 'Mengaspal jalan'], answer: 1, explain: 'Reboisasi = penanaman pohon kembali.' },
          { q: 'Contoh pencemaran air adalah...', options: ['Asap pabrik', 'Limbah ke sungai', 'Suara bising', 'Sampah di jalan'], answer: 1, explain: 'Limbah di sungai mencemari air.' },
          { q: 'Menghemat listrik termasuk upaya...', options: ['Merusak lingkungan', 'Menjaga lingkungan', 'Menambah polusi', 'Membuang energi'], answer: 1, explain: 'Hemat listrik = kurangi emisi.' },
          { q: 'Reduce berarti...', options: ['Mengurangi', 'Menggunakan ulang', 'Mendaur ulang', 'Membuang'], answer: 0, explain: 'Reduce = mengurangi pemakaian.' },
          { q: 'Reuse berarti...', options: ['Memakai ulang', 'Mengurangi', 'Daur ulang', 'Membakar'], answer: 0, explain: 'Reuse = pakai ulang.' },
          { q: 'Recycle berarti...', options: ['Daur ulang', 'Mengurangi', 'Memakai ulang', 'Menimbun'], answer: 0, explain: 'Recycle = daur ulang.' },
          { q: 'Asap kendaraan menyebabkan pencemaran...', options: ['Udara', 'Air', 'Tanah', 'Suara'], answer: 0, explain: 'Asap = polusi udara.' },
          { q: 'Menanam pohon membantu...', options: ['Menyerap CO₂', 'Menambah polusi', 'Mengurangi oksigen', 'Memanaskan bumi'], answer: 0, explain: 'Pohon menyerap karbon dioksida.' },
          { q: 'Transportasi umum membantu...', options: ['Mengurangi emisi', 'Menambah asap', 'Menghabiskan energi', 'Merusak jalan'], answer: 0, explain: 'Lebih sedikit kendaraan pribadi → emisi turun.' },
          { q: 'Sampah plastik sebaiknya...', options: ['Didaur ulang', 'Dibuang ke sungai', 'Dibakar sembarangan', 'Dibuang ke laut'], answer: 0, explain: 'Daur ulang lebih ramah lingkungan.' },
          { q: 'Menebang hutan sembarangan dapat menyebabkan...', options: ['Banjir & erosi', 'Udara bersih', 'Tanah subur', 'Hujan teratur'], answer: 0, explain: 'Hutan gundul → banjir dan erosi.' },
          { q: 'Membuang sampah ke sungai menyebabkan...', options: ['Banjir & pencemaran', 'Air bersih', 'Ikan bertambah', 'Sungai jernih'], answer: 0, explain: 'Sampah menyumbat aliran dan mencemari air.' },
          { q: 'Polusi suara berasal dari...', options: ['Deru kendaraan & mesin', 'Pohon rindang', 'Air jernih', 'Udara segar'], answer: 0, explain: 'Suara bising kendaraan/mesin = polusi suara.' },
          { q: 'Sampah organik dapat dijadikan...', options: ['Kompos', 'Besi', 'Plastik', 'Kaca'], answer: 0, explain: 'Sampah organik diolah menjadi kompos.' },
          { q: 'Mengurangi plastik sekali pakai termasuk...', options: ['Reduce', 'Reuse', 'Recycle', 'Replace'], answer: 0, explain: 'Reduce = mengurangi pemakaian.' },
          { q: 'Pohon menghasilkan...', options: ['Oksigen', 'Plastik', 'Bensin', 'Besi'], answer: 0, explain: 'Pohon menghasilkan oksigen.' },
          { q: 'Pencemaran udara dapat menyebabkan...', options: ['Gangguan pernapasan', 'Penglihatan tajam', 'Tubuh kuat', 'Air bersih'], answer: 0, explain: 'Udara kotor mengganggu pernapasan.' }
        ]
      },
      'science-facts': {
        name: 'Fakta Sains',
        icon: '🧠',
        desc: 'Fakta menarik dunia sains',
        materials: [
          {
            title: 'Fakta Sains Menakjubkan',
            content: `• Madu tidak basi — bisa bertahan ribuan tahun.
• Gurita punya 3 jantung dan darah berwarna biru.
• Petir lebih panas dari permukaan Matahari.
• Sidik jari manusia unik, bahkan pada kembar identik.
• Air adalah satu-satunya zat alami yang ada dalam 3 wujud di Bumi.
• Tulang manusia lebih kuat dari beton (per berat yang sama).`,
            tip: 'Sains penuh kejutan — selalu bertanya "mengapa?".'
          }
        ],
        quiz: [
          { q: 'Makhluk yang punya 3 jantung adalah...', options: ['Gurita', 'Kucing', 'Ikan', 'Burung'], answer: 0, explain: 'Gurita punya 3 jantung.' },
          { q: 'Warna darah gurita adalah...', options: ['Merah', 'Biru', 'Hijau', 'Kuning'], answer: 1, explain: 'Darah gurita biru (hemosianin).' },
          { q: 'Zat yang ada dalam 3 wujud alami di Bumi adalah...', options: ['Besi', 'Air', 'Emas', 'Oksigen'], answer: 1, explain: 'Air: padat, cair, gas.' },
          { q: 'Petir lebih panas dibanding...', options: ['Es', 'Permukaan Matahari', 'Air mendidih', 'Api lilin'], answer: 1, explain: 'Petir bisa lebih panas dari permukaan Matahari.' },
          { q: 'Madu dapat bertahan...', options: ['1 hari', '1 tahun', 'Ribuan tahun', '1 jam'], answer: 2, explain: 'Madu bisa bertahan ribuan tahun.' },
          { q: 'Jumlah jantung gurita adalah...', options: ['1', '2', '3', '4'], answer: 2, explain: 'Gurita punya 3 jantung.' },
          { q: 'Sidik jari manusia...', options: ['Unik tiap orang', 'Semua sama', 'Tidak ada', 'Hanya di kaki'], answer: 0, explain: 'Sidik jari unik, bahkan pada kembar identik.' },
          { q: 'Tulang manusia, per berat yang sama, lebih kuat dari...', options: ['Beton', 'Kayu', 'Kaca', 'Kertas'], answer: 0, explain: 'Tulang lebih kuat dari beton per berat.' },
          { q: 'Air bisa berwujud padat, cair, dan gas. Wujud gasnya disebut...', options: ['Es', 'Uap', 'Embun', 'Salju'], answer: 1, explain: 'Gas dari air = uap air.' },
          { q: 'Warna darah hewan bertulang belakang umumnya...', options: ['Merah', 'Biru', 'Hijau', 'Kuning'], answer: 0, explain: 'Darah vertebrata merah karena hemoglobin.' },
          { q: 'Petir bisa lebih panas daripada...', options: ['Permukaan Matahari', 'Es', 'Air', 'Angin'], answer: 0, explain: 'Suhu petir bisa melampaui permukaan Matahari.' },
          { q: 'Madu tidak basi karena...', options: ['Kadar air rendah & sifat antibakteri', 'Berasal dari tumbuhan', 'Berwarna kuning', 'Manis'], answer: 0, explain: 'Kandungannya menghambat mikroba.' },
          { q: 'Hewan tercepat di darat adalah...', options: ['Cheetah', 'Kuda', 'Kucing', 'Gajah'], answer: 0, explain: 'Cheetah bisa berlari sangat cepat.' },
          { q: 'Jumlah tulang manusia dewasa adalah...', options: ['206', '100', '300', '500'], answer: 0, explain: 'Orang dewasa punya 206 tulang.' },
          { q: 'Planet terbesar di tata surya adalah...', options: ['Jupiter', 'Bumi', 'Mars', 'Venus'], answer: 0, explain: 'Jupiter planet terbesar.' },
          { q: 'Kecepatan cahaya kira-kira...', options: ['300.000 km/detik', '300 km/jam', '3.000 km/menit', '30 km/detik'], answer: 0, explain: 'Cahaya ±300.000 km per detik.' },
          { q: 'Hewan terbesar di Bumi adalah...', options: ['Paus biru', 'Gajah', 'Paus orca', 'Hiu'], answer: 0, explain: 'Paus biru hewan terbesar.' },
          { q: 'Gunung tertinggi di dunia adalah...', options: ['Everest', 'Semeru', 'Fuji', 'Kilimanjaro'], answer: 0, explain: 'Everest ±8.848 m.' },
          { q: 'Oksigen diperlukan manusia untuk...', options: ['Bernapas', 'Melihat warna', 'Mendengar', 'Menyentuh'], answer: 0, explain: 'Oksigen dipakai untuk respirasi.' }
        ]
      }
    }
  }
};

// Matematika uses the existing interactive Multiplication module + generated quizzes
export const MATH_MODULES = {
  multiplication: { name: 'Perkalian', icon: '✖️', desc: 'Perkalian 1-50 interaktif', special: 'multiplication' },
  division: { name: 'Pembagian', icon: '➗', desc: 'Latihan pembagian bertingkat', generator: 'division' },
  addition: { name: 'Penjumlahan', icon: '➕', desc: 'Latihan penjumlahan', generator: 'addition' },
  subtraction: { name: 'Pengurangan', icon: '➖', desc: 'Latihan pengurangan', generator: 'subtraction' },
  fractions: { name: 'Pecahan', icon: '⅟', desc: 'Operasi pecahan', generator: 'fraction' },
  algebra: { name: 'Aljabar Dasar', icon: '🔣', desc: 'Persamaan sederhana', generator: 'algebra' }
};
