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
          { q: 'Pilih arti yang benar untuk "buy".', options: ['Menjual', 'Membeli', 'Membuat', 'Membawa'], answer: 1, explain: 'Buy = membeli (sell = menjual).' }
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
          { q: 'Struktur dasar kalimat Inggris adalah...', options: ['V-S-O', 'S-V-O', 'O-V-S', 'S-O-V'], answer: 1, explain: 'Pola dasar: Subject - Verb - Object.' }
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
          { q: 'Bentuk V2 dari "eat" adalah...', options: ['eated', 'eaten', 'ate', 'eating'], answer: 2, explain: 'eat → ate → eaten.' }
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
          }
        ],
        quiz: [
          { q: 'What time does Andi wake up?', options: ['4 a.m.', '5 a.m.', '6 a.m.', '7 a.m.'], answer: 1, explain: 'Teks: "wakes up at 5 a.m."' },
          { q: 'How does Andi go to school?', options: ['By bus', 'By car', 'By bicycle', 'On foot'], answer: 2, explain: 'Teks: "goes to school by bicycle".' },
          { q: 'What does Andi do after school?', options: ['Sleeps', 'Helps his mother', 'Plays games', 'Watches TV'], answer: 1, explain: 'Teks: "he helps his mother".' },
          { q: 'When does Andi sleep?', options: ['8 p.m.', '9 p.m.', '10 p.m.', '11 p.m.'], answer: 1, explain: 'Teks: "sleeping at 9 p.m."' },
          { q: 'The text is about...', options: ['Andi\'s hobby', 'Andi\'s daily routine', 'Andi\'s school', 'Andi\'s family'], answer: 1, explain: 'Teks menceritakan rutinitas harian Andi.' }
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
          { q: '"Open your book" berarti...', options: ['Tutup buku', 'Buka buku', 'Simpan buku', 'Beli buku'], answer: 1, explain: 'Open = buka.' }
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
          { q: 'Contoh sistem operasi adalah...', options: ['Photoshop', 'Linux', 'Chrome', 'Excel'], answer: 1, explain: 'Linux adalah sistem operasi.' }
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
          { q: 'Contoh alamat IP adalah...', options: ['www.google.com', '192.168.1.1', 'user@mail.com', 'C:/folder'], answer: 1, explain: 'IP berupa angka bertitik.' }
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
          { q: 'Nama variabel yang benar adalah...', options: ['1nama', 'nama siswa', 'namaSiswa', 'nama-siswa'], answer: 2, explain: 'Tanpa spasi/tanda hubung dan tidak diawali angka.' }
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
          { q: 'Tag untuk membuat tautan adalah...', options: ['<link>', '<a>', '<p>', '<h1>'], answer: 1, explain: '<a href="..."> membuat tautan.' }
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
          { q: 'Ciri algoritma yang baik adalah...', options: ['Berantakan', 'Jelas dan berurutan', 'Tak terbatas', 'Tanpa langkah'], answer: 1, explain: 'Harus jelas dan berurutan.' }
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
          { q: 'Contoh database adalah...', options: ['MySQL', 'Photoshop', 'Windows', 'Chrome'], answer: 0, explain: 'MySQL adalah sistem database.' }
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
          { q: 'Pusat pengaturan sel adalah...', options: ['Nukleus', 'Mitokondria', 'Dinding sel', 'Vakuola'], answer: 0, explain: 'Nukleus mengatur aktivitas sel.' }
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
          { q: 'Bola jatuh dari ketinggian: energi potensial berubah menjadi...', options: ['Energi kinetik', 'Energi kimia', 'Energi bunyi', 'Energi cahaya'], answer: 0, explain: 'Potensial → kinetik saat jatuh.' }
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
          { q: 'Contoh unsur adalah...', options: ['Air', 'Oksigen', 'Garam', 'Udara'], answer: 1, explain: 'Oksigen (O) adalah unsur.' }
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
          { q: 'Planet bercincin indah adalah...', options: ['Saturnus', 'Mars', 'Venus', 'Bumi'], answer: 0, explain: 'Saturnus terkenal dengan cincinnya.' }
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
          { q: 'Jika ular hilang dari rantai makanan, yang terjadi...', options: ['Padi bertambah', 'Tikus berkurang', 'Tikus bertambah', 'Tidak ada efek'], answer: 2, explain: 'Predator hilang → tikus bertambah.' }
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
          { q: 'Gas yang kita hirup saat bernapas adalah...', options: ['Karbon dioksida', 'Oksigen', 'Nitrogen', 'Helium'], answer: 1, explain: 'Kita menghirup oksigen (O₂).' }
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
          { q: 'Panel surya mengubah energi matahari menjadi...', options: ['Energi kimia', 'Energi listrik', 'Energi bunyi', 'Energi nuklir'], answer: 1, explain: 'Panel surya → listrik.' }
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
          { q: 'Eksperimen sebaiknya dilakukan...', options: ['Tanpa pengawasan', 'Di tempat aman', 'Di tempat tidur', 'Dengan bahan berbahaya'], answer: 1, explain: 'Keselamatan nomor satu.' }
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
          { q: 'Penemuan besar biasanya lahir dari...', options: ['Keberuntungan saja', 'Rasa ingin tahu & percobaan', 'Tidur', 'Menghafal'], answer: 1, explain: 'Butuh rasa ingin tahu dan percobaan.' }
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
          { q: 'Teknologi berkembang menuju...', options: ['Lebih sederhana', 'Lebih cerdas & otomatis', 'Lebih lambat', 'Lebih besar'], answer: 1, explain: 'Tren teknologi = cerdas & otomatis.' }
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
          { q: 'Usia alam semesta diperkirakan...', options: ['4,5 miliar tahun', '13,8 miliar tahun', '1 miliar tahun', '100 miliar tahun'], answer: 1, explain: '±13,8 miliar tahun.' }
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
          { q: 'Menghemat listrik termasuk upaya...', options: ['Merusak lingkungan', 'Menjaga lingkungan', 'Menambah polusi', 'Membuang energi'], answer: 1, explain: 'Hemat listrik = kurangi emisi.' }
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
          { q: 'Madu dapat bertahan...', options: ['1 hari', '1 tahun', 'Ribuan tahun', '1 jam'], answer: 2, explain: 'Madu bisa bertahan ribuan tahun.' }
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
