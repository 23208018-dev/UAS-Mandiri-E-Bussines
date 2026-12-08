// Data produk SIMULASI (bukan data transaksi nyata).
// Ganti NAMA_SEKOLAH sesuai nama sekolah yang digunakan dalam prototipe.
const NAMA_UNIT = "Koperasi Sekolah";
const NAMA_SEKOLAH = "Sekolah Tempat PPL";

const PRODUK = [
  { id: 1, nama: "Buku Tulis 38 Lembar", kategori: "Buku", harga: 3500, stok: 40, satuan: "buah", deskripsi: "Buku tulis bergaris untuk catatan harian semua mata pelajaran. Sampul kuat dan kertas tidak mudah tembus tinta." },
  { id: 2, nama: "Buku Tulis 58 Lembar", kategori: "Buku", harga: 5000, stok: 30, satuan: "buah", deskripsi: "Versi lebih tebal untuk mata pelajaran dengan banyak catatan atau latihan soal." },
  { id: 3, nama: "Buku Gambar A4", kategori: "Buku", harga: 6000, stok: 15, satuan: "buah", deskripsi: "Kertas gambar putih ukuran A4 untuk prakarya, seni budaya, dan sketsa." },
  { id: 4, nama: "Pulpen Biru", kategori: "Alat Tulis", harga: 2500, stok: 60, satuan: "batang", deskripsi: "Pulpen tinta biru dengan ujung 0,5 mm, nyaman untuk menulis ujian dan tugas." },
  { id: 5, nama: "Pensil 2B", kategori: "Alat Tulis", harga: 2000, stok: 50, satuan: "batang", deskripsi: "Pensil 2B untuk lembar jawaban komputer dan menggambar. Tidak mudah patah." },
  { id: 6, nama: "Penghapus Putih", kategori: "Alat Tulis", harga: 1500, stok: 45, satuan: "buah", deskripsi: "Penghapus lembut yang tidak meninggalkan bekas pada kertas." },
  { id: 7, nama: "Spidol Papan Tulis", kategori: "Alat Tulis", harga: 8000, stok: 12, satuan: "buah", deskripsi: "Spidol tinta hitam untuk presentasi kelompok pada papan tulis putih." },
  { id: 8, nama: "Penggaris 30 cm", kategori: "Perlengkapan", harga: 3000, stok: 25, satuan: "buah", deskripsi: "Penggaris plastik bening 30 cm dengan skala cm dan inci." },
  { id: 9, nama: "Map Plastik", kategori: "Perlengkapan", harga: 2500, stok: 35, satuan: "buah", deskripsi: "Map plastik berkancing untuk menyimpan tugas dan lembar ujian." },
  { id: 10, nama: "Lem Kertas", kategori: "Perlengkapan", harga: 3500, stok: 0, satuan: "buah", deskripsi: "Lem cair untuk kertas dan karton. Stok sedang kosong, menunggu pasokan." },
  { id: 11, nama: "Topi Upacara", kategori: "Atribut", harga: 15000, stok: 10, satuan: "buah", deskripsi: "Topi atribut untuk upacara bendera, tersedia satu ukuran yang dapat disesuaikan." },
  { id: 12, nama: "Dasi Sekolah", kategori: "Atribut", harga: 12000, stok: 8, satuan: "buah", deskripsi: "Dasi atribut seragam dengan jepit karet yang mudah dipakai." }
];

const KATEGORI = ["Semua", "Buku", "Alat Tulis", "Perlengkapan", "Atribut"];
