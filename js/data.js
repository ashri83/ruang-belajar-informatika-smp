/* Data materi, contoh soal, dan bank soal. Tambah/ubah isi di sini. */
const TOPIK=[
{id:"bk",ikon:"🧩",judul:"Berpikir Komputasional",ringkas:"Cara memecahkan masalah seperti ilmuwan komputer.",isi:`
<p>Berpikir komputasional adalah cara menyelesaikan masalah secara terstruktur sehingga solusinya bisa dijalankan manusia maupun komputer. Ada empat pilar:</p>
<ul><li><b>Dekomposisi</b>: memecah masalah besar menjadi bagian kecil. Contoh: acara perpisahan dipecah menjadi seksi acara, konsumsi, dan dokumentasi.</li>
<li><b>Pengenalan pola</b>: mencari kesamaan atau keteraturan. Contoh: semua soal pecahan diselesaikan dengan menyamakan penyebut.</li>
<li><b>Abstraksi</b>: mengambil hal penting dan membuang detail yang tidak perlu. Contoh: peta jalur bus hanya menampilkan halte dan garis rute.</li>
<li><b>Algoritma</b>: urutan langkah yang jelas dan berhingga untuk menyelesaikan masalah.</li></ul>
<h3>Ciri algoritma yang baik</h3>
<p>Memiliki awal dan akhir, langkahnya jelas dan berurutan, jumlah langkah berhingga, dan menghasilkan keluaran yang benar.</p>
<h3>Cara menyajikan algoritma</h3>
<p>Algoritma bisa ditulis sebagai kalimat (deskripsi), <b>pseudocode</b>, atau <b>flowchart</b> (bagan alir). Pada flowchart: oval = mulai/selesai, jajar genjang = input/output, persegi panjang = proses, belah ketupat = keputusan.</p>
<div class="key"><b>Ingat:</b> dekomposisi = memecah, pola = mencari kesamaan, abstraksi = menyaring, algoritma = menyusun langkah.</div>`},
{id:"sk",ikon:"💻",judul:"Sistem Komputer",ringkas:"Perangkat keras, perangkat lunak, dan pengguna.",isi:`
<p>Sistem komputer terdiri dari tiga unsur: <b>hardware</b> (perangkat keras), <b>software</b> (perangkat lunak), dan <b>brainware</b> (pengguna).</p>
<p>Alur kerja komputer: <b>Input → Proses → Output</b>, dengan penyimpanan sebagai tempat menyimpan data.</p>
<table><tr><th>Jenis</th><th>Fungsi</th><th>Contoh</th></tr>
<tr><td>Input</td><td>Memasukkan data</td><td>Keyboard, mouse, mikrofon, scanner</td></tr>
<tr><td>Proses</td><td>Mengolah data</td><td>CPU (prosesor)</td></tr>
<tr><td>Output</td><td>Menampilkan hasil</td><td>Monitor, printer, speaker, proyektor</td></tr>
<tr><td>Penyimpanan</td><td>Menyimpan data</td><td>Hard disk, SSD, flash disk</td></tr></table>
<h3>Memori</h3>
<p><b>RAM</b> menyimpan data sementara saat komputer bekerja dan isinya hilang ketika komputer mati. <b>ROM</b> dan penyimpanan seperti SSD menyimpan data secara tetap.</p>
<h3>Perangkat lunak</h3>
<p>Perangkat lunak <b>sistem operasi</b> (Windows, Linux, Android, iOS) mengatur kerja perangkat. Perangkat lunak <b>aplikasi</b> (pengolah kata, browser, game) dipakai untuk tugas tertentu.</p>
<div class="key"><b>Ingat:</b> CPU adalah "otak" komputer; pengguna disebut brainware.</div>`},
{id:"jr",ikon:"🌐",judul:"Jaringan dan Internet",ringkas:"Cara perangkat saling terhubung dan berbagi data.",isi:`
<p>Jaringan komputer adalah kumpulan perangkat yang saling terhubung untuk berbagi data dan sumber daya (misalnya printer atau internet).</p>
<h3>Jenis jaringan berdasarkan jangkauan</h3>
<ul><li><b>PAN</b>: sangat dekat, misalnya Bluetooth.</li><li><b>LAN</b> (Local Area Network): satu ruangan atau gedung, misalnya lab sekolah.</li><li><b>MAN</b>: satu kota.</li><li><b>WAN</b>: sangat luas. Internet adalah jaringan WAN terbesar.</li></ul>
<h3>Perangkat jaringan</h3>
<ul><li><b>Router</b>: menghubungkan jaringan lokal ke internet.</li><li><b>Switch / Hub</b>: menghubungkan banyak perangkat dalam satu LAN.</li><li><b>Access Point</b>: memancarkan Wi-Fi.</li></ul>
<h3>Istilah penting</h3>
<ul><li><b>IP address</b>: alamat unik perangkat di jaringan, contoh 192.168.1.5.</li><li><b>DNS</b>: mengubah nama situs (misalnya sekolah.sch.id) menjadi IP address.</li><li><b>HTTP/HTTPS</b>: aturan pengiriman halaman web. HTTPS dienkripsi sehingga lebih aman.</li></ul>
<div class="key"><b>Ingat:</b> cari gembok dan "https" di alamat situs sebelum memasukkan data pribadi.</div>`},
{id:"dt",ikon:"🔢",judul:"Data dan Bilangan Biner",ringkas:"Bagaimana komputer menyimpan dan mengolah data.",isi:`
<p><b>Data</b> adalah fakta mentah (angka, teks, gambar). Data yang sudah diolah sehingga bermakna disebut <b>informasi</b>.</p>
<p>Komputer hanya memahami dua keadaan: 0 dan 1 (sistem <b>biner</b>). Satu angka biner disebut <b>bit</b>. <b>1 byte = 8 bit</b>. 1 KB = 1.024 byte.</p>
<h3>Biner ke desimal</h3>
<p>Nilai tiap posisi dari kanan: 1, 2, 4, 8, 16, 32, ... Jumlahkan posisi yang bernilai 1. Contoh: <code>1011₂ = 8 + 2 + 1 = 11</code>.</p>
<h3>Desimal ke biner</h3>
<p>Bagi bilangan dengan 2 berulang kali, catat sisanya, lalu baca dari bawah ke atas.</p>
<h3>Spreadsheet</h3>
<p>Aplikasi seperti Excel dan Google Sheets mengolah data dalam sel. Rumus selalu diawali <code>=</code>. Contoh: <code>=SUM(A1:A5)</code> (jumlah), <code>=AVERAGE(A1:A5)</code> (rata-rata), <code>=MAX(A1:A5)</code> (terbesar), <code>=IF(B2>=75;"Lulus";"Remedial")</code>.</p>
<div class="key"><b>Ingat:</b> data → diolah → informasi. 1 byte = 8 bit.</div>`},
{id:"pg",ikon:"⚙️",judul:"Algoritma dan Pemrograman",ringkas:"Urutan, percabangan, perulangan, dan variabel.",isi:`
<p>Program adalah algoritma yang ditulis dalam bahasa yang dipahami komputer. Ada tiga struktur kontrol dasar:</p>
<ul><li><b>Urutan (sekuensial)</b>: perintah dijalankan satu per satu dari atas ke bawah.</li><li><b>Percabangan (seleksi)</b>: memilih jalur berdasarkan syarat. Contoh: <code>jika nilai ≥ 75 maka "Lulus", jika tidak "Remedial"</code>.</li><li><b>Perulangan</b>: mengulang perintah. Contoh: <code>ulangi 5 kali: tampilkan "Halo"</code>.</li></ul>
<h3>Variabel dan tipe data</h3>
<p><b>Variabel</b> adalah tempat menyimpan data yang nilainya bisa berubah, misalnya <code>umur = 13</code>. Tipe data umum: bilangan bulat, desimal, teks (string), dan benar/salah (boolean).</p>
<h3>Kesalahan program</h3>
<p>Kesalahan disebut <b>bug</b>. Mencari dan memperbaikinya disebut <b>debugging</b>. Cara mudah: telusuri program langkah demi langkah dan catat nilai variabel di tiap langkah (tabel penelusuran).</p>
<div class="key"><b>Ingat:</b> urutan, percabangan, perulangan adalah tiga bahan dasar semua program.</div>`},
{id:"et",ikon:"🛡️",judul:"Etika dan Keamanan Digital",ringkas:"Aman, bijak, dan bertanggung jawab di dunia maya.",isi:`
<p>Dunia digital punya aturan seperti dunia nyata. Gunakan teknologi dengan aman dan bertanggung jawab.</p>
<h3>Keamanan akun</h3>
<ul><li>Gunakan kata sandi panjang dengan kombinasi huruf besar, huruf kecil, angka, dan simbol.</li><li>Jangan memakai satu sandi untuk semua akun dan jangan membagikannya.</li><li>Aktifkan verifikasi dua langkah jika tersedia.</li></ul>
<h3>Phishing</h3>
<p>Phishing adalah penipuan untuk mencuri data lewat pesan atau situs palsu, misalnya "Selamat, Anda menang hadiah, klik tautan ini". Jangan klik, jangan isi data, dan laporkan.</p>
<h3>Hoaks dan literasi digital</h3>
<p>Sebelum membagikan berita: periksa sumbernya, baca isi lengkap, cek di situs terpercaya, dan tanya "siapa yang diuntungkan?".</p>
<h3>Hak cipta dan jejak digital</h3>
<p>Karya orang lain (tulisan, gambar, lagu) dilindungi hak cipta. Sebutkan sumber dan minta izin bila perlu. <b>Jejak digital</b> adalah data aktivitasmu di internet yang tersimpan lama, jadi pikirkan sebelum mengunggah.</p>
<div class="key"><b>Ingat:</b> berhenti, berpikir, lalu periksa sebelum klik atau bagikan.</div>`}
];

const CONTOH=[
{judul:"Mengubah biner ke desimal",topik:"dt",soal:"Ubahlah bilangan biner 1101₂ menjadi bilangan desimal.",langkah:["Tulis nilai posisi dari kanan: 1, 2, 4, 8.","Pasangkan dengan angka biner: 1 (nilai 8), 1 (nilai 4), 0 (nilai 2), 1 (nilai 1).","Jumlahkan nilai posisi yang bernilai 1: 8 + 4 + 1 = 13."],jawab:"1101₂ = 13"},
{judul:"Mengubah desimal ke biner",topik:"dt",soal:"Ubahlah bilangan desimal 25 menjadi biner.",langkah:["Bagi 25 dengan 2: hasil 12, sisa 1.","Bagi 12 dengan 2: hasil 6, sisa 0. Bagi 6: hasil 3, sisa 0. Bagi 3: hasil 1, sisa 1. Bagi 1: hasil 0, sisa 1.","Baca sisa dari bawah ke atas: 1, 1, 0, 0, 1."],jawab:"25 = 11001₂"},
{judul:"Menelusuri perulangan",topik:"pg",soal:"total = 0. Ulangi untuk i dari 1 sampai 4: total = total + i. Berapa nilai akhir total?",langkah:["Awal: total = 0.","i = 1 → total = 0 + 1 = 1. i = 2 → total = 1 + 2 = 3.","i = 3 → total = 3 + 3 = 6. i = 4 → total = 6 + 4 = 10.","Perulangan selesai setelah i = 4."],jawab:"total = 10"},
{judul:"Membaca percabangan",topik:"pg",soal:"Jika nilai ≥ 75 maka cetak \"Lulus\", jika tidak cetak \"Remedial\". Apa keluarannya untuk nilai = 70?",langkah:["Tulis syaratnya: nilai ≥ 75.","Masukkan nilai: 70 ≥ 75 → salah.","Karena syarat salah, program menjalankan bagian \"jika tidak\"."],jawab:"Keluaran: Remedial"},
{judul:"Memilih konsep berpikir komputasional",topik:"bk",soal:"Panitia lomba membagi pekerjaan menjadi seksi pendaftaran, juri, dan hadiah. Konsep apa yang dipakai?",langkah:["Perhatikan kegiatannya: satu pekerjaan besar dibagi menjadi bagian-bagian kecil.","Cocokkan dengan pilar: memecah masalah adalah dekomposisi.","Pola mencari kesamaan, abstraksi menyaring detail, algoritma menyusun langkah, sehingga tidak cocok."],jawab:"Dekomposisi"}
];

/* t=topik, q=soal, o=pilihan (o[0] selalu kunci; diacak saat dipakai), e=pembahasan */
const SOAL=[
{t:"bk",q:"Memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah diselesaikan disebut ....",o:["Dekomposisi","Abstraksi","Evaluasi","Simulasi"],e:"Memecah masalah menjadi bagian kecil adalah dekomposisi."},
{t:"bk",q:"Menemukan kesamaan atau keteraturan dari beberapa masalah disebut ....",o:["Pengenalan pola","Dekomposisi","Debugging","Enkripsi"],e:"Mencari kesamaan atau keteraturan adalah pengenalan pola."},
{t:"bk",q:"Menyaring informasi penting dan mengabaikan detail yang tidak diperlukan disebut ....",o:["Abstraksi","Algoritma","Dekomposisi","Kompilasi"],e:"Abstraksi memusatkan perhatian pada hal penting saja."},
{t:"bk",q:"Urutan langkah yang jelas dan berhingga untuk menyelesaikan masalah disebut ....",o:["Algoritma","Variabel","Protokol","Basis data"],e:"Definisi algoritma: langkah jelas, berurutan, dan berhingga."},
{t:"bk",q:"Berikut ciri algoritma yang baik, KECUALI ....",o:["Memiliki langkah yang tidak terbatas","Memiliki awal dan akhir","Langkahnya jelas","Menghasilkan keluaran"],e:"Algoritma harus berhingga. Langkah tak terbatas membuat program tidak pernah selesai."},
{t:"sk",q:"Komponen yang berfungsi sebagai otak komputer yang memproses data adalah ....",o:["CPU","Monitor","Keyboard","Speaker"],e:"CPU (prosesor) mengolah data dan menjalankan instruksi."},
{t:"sk",q:"Berikut yang termasuk sistem operasi adalah ....",o:["Android","Microsoft Word","Google Chrome","Adobe Reader"],e:"Android mengatur kerja perangkat sehingga termasuk sistem operasi. Lainnya perangkat lunak aplikasi."},
{t:"sk",q:"Berikut yang termasuk perangkat output adalah ....",o:["Proyektor","Mikrofon","Scanner","Webcam"],e:"Proyektor menampilkan hasil pengolahan, jadi output. Tiga lainnya memasukkan data (input)."},
{t:"sk",q:"Memori yang isinya hilang ketika komputer dimatikan adalah ....",o:["RAM","Hard disk","SSD","Flash disk"],e:"RAM menyimpan data sementara (volatile). Penyimpanan lain bersifat tetap."},
{t:"sk",q:"Pengguna komputer dalam sistem komputer disebut ....",o:["Brainware","Hardware","Software","Firmware"],e:"Tiga unsur sistem komputer: hardware, software, dan brainware (manusia)."},
{t:"jr",q:"LAN merupakan singkatan dari ....",o:["Local Area Network","Large Area Network","Long Access Network","Linked Area Node"],e:"LAN = Local Area Network, jaringan lokal seperti di lab sekolah."},
{t:"jr",q:"Perangkat yang menghubungkan jaringan lokal ke internet adalah ....",o:["Router","Keyboard","Printer","Flash disk"],e:"Router meneruskan data antarjaringan, termasuk ke internet."},
{t:"jr",q:"Alamat unik yang dimiliki setiap perangkat dalam jaringan disebut ....",o:["IP address","Username","Password","Nama file"],e:"IP address mengidentifikasi perangkat agar data sampai ke tujuan."},
{t:"jr",q:"Protokol web yang datanya dienkripsi sehingga lebih aman adalah ....",o:["HTTPS","HTTP","FTP","SMTP"],e:"HTTPS menambahkan enkripsi pada HTTP, ditandai gembok di browser."},
{t:"jr",q:"Layanan yang mengubah nama domain menjadi IP address adalah ....",o:["DNS","DHCP","LAN","URL"],e:"DNS bekerja seperti buku telepon internet."},
{t:"dt",q:"Bilangan biner 1011 sama dengan bilangan desimal ....",o:["11","9","13","7"],e:"1011₂ = 8 + 0 + 2 + 1 = 11."},
{t:"dt",q:"Bilangan desimal 13 jika diubah ke biner menjadi ....",o:["1101","1011","1110","1001"],e:"13 = 8 + 4 + 1, sehingga posisi 8, 4, dan 1 bernilai 1 dan posisi 2 bernilai 0: 1101."},
{t:"dt",q:"Satu byte sama dengan ....",o:["8 bit","4 bit","10 bit","16 bit"],e:"1 byte = 8 bit."},
{t:"dt",q:"Rumus spreadsheet untuk menjumlahkan isi sel A1 sampai A5 adalah ....",o:["=SUM(A1:A5)","=ADD(A1,A5)","=TOTAL(A1-A5)","SUM(A1:A5)"],e:"Rumus diawali tanda =. Fungsi penjumlahan adalah SUM dengan rentang A1:A5."},
{t:"dt",q:"Data yang sudah diolah sehingga memiliki makna disebut ....",o:["Informasi","Bit","Perangkat","Kode"],e:"Data mentah yang diolah menjadi informasi."},
{t:"pg",q:"Pada flowchart, simbol belah ketupat digunakan untuk ....",o:["Pengambilan keputusan","Mulai atau selesai","Input atau output","Proses"],e:"Belah ketupat menandai keputusan dengan cabang ya/tidak."},
{t:"pg",q:"x = 2. Ulangi 3 kali: x = x × 2. Nilai akhir x adalah ....",o:["16","8","12","6"],e:"2 → 4 → 8 → 16 setelah 3 kali dikalikan 2."},
{t:"pg",q:"Perintah \"jika nilai ≥ 75 maka Lulus\" termasuk struktur ....",o:["Percabangan","Perulangan","Urutan","Variabel"],e:"Memilih tindakan berdasarkan syarat adalah percabangan."},
{t:"pg",q:"Tempat menyimpan data yang nilainya dapat berubah dalam program disebut ....",o:["Variabel","Konstanta","Komentar","Kompiler"],e:"Variabel menyimpan nilai yang bisa diubah selama program berjalan."},
{t:"pg",q:"Kesalahan dalam program komputer disebut ....",o:["Bug","Bit","Byte","Browser"],e:"Bug adalah kesalahan program. Memperbaikinya disebut debugging."},
{t:"et",q:"Kata sandi yang paling kuat adalah ....",o:["Kombinasi huruf besar, kecil, angka, simbol yang panjang","Tanggal lahir","Nama sendiri","12345678"],e:"Sandi kuat panjang dan bervariasi, serta tidak mudah ditebak."},
{t:"et",q:"Kamu menerima pesan \"Anda menang hadiah, klik tautan dan isi data\". Tindakan yang tepat adalah ....",o:["Tidak mengklik dan melaporkan pesan itu","Mengklik tautan","Mengisi data agar hadiah cair","Meneruskan ke teman"],e:"Pesan tersebut ciri phishing. Jangan klik atau isi data."},
{t:"et",q:"Menerima berita mengejutkan di grup, langkah pertama yang tepat adalah ....",o:["Memeriksa kebenarannya di sumber terpercaya","Langsung membagikan","Menambah kalimat agar menarik","Mengabaikan sumbernya"],e:"Periksa sumber dulu sebelum membagikan agar tidak menyebarkan hoaks."},
{t:"et",q:"Menggunakan karya orang lain tanpa menyebut sumber dan izin merupakan pelanggaran ....",o:["Hak cipta","Hak asasi","Hak pilih","Hak waris"],e:"Karya dilindungi hak cipta. Sebutkan sumber dan minta izin."},
{t:"et",q:"Data aktivitas yang tertinggal saat kita memakai internet disebut ....",o:["Jejak digital","Cache printer","Memori ROM","Alamat MAC"],e:"Jejak digital bisa bertahan lama, jadi pikirkan sebelum mengunggah."}
];
