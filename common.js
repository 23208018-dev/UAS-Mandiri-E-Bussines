// Fungsi bersama: keranjang, format rupiah, notifikasi, dan ikon produk.
const KUNCI = "kopsis_keranjang";
let memori = [];

function cariProduk(id) {
  return PRODUK.find(function (p) { return p.id === Number(id); });
}

// Bersihkan data keranjang agar data lama/rusak di localStorage tidak merusak halaman.
function rapikanKeranjang(data) {
  if (!Array.isArray(data)) return [];

  const hasil = [];
  data.forEach(function (item) {
    if (!item || typeof item !== "object") return;
    const produk = cariProduk(item.id);
    const jumlah = Number(item.jumlah);
    if (!produk || !Number.isInteger(jumlah) || jumlah < 1 || produk.stok < 1) return;

    const sudahAda = hasil.find(function (baris) { return baris.id === produk.id; });
    if (sudahAda) {
      sudahAda.jumlah = Math.min(produk.stok, sudahAda.jumlah + jumlah);
    } else {
      hasil.push({ id: produk.id, jumlah: Math.min(produk.stok, jumlah) });
    }
  });
  return hasil;
}

function ambilKeranjang() {
  try {
    const tersimpan = localStorage.getItem(KUNCI);
    if (tersimpan === null) return rapikanKeranjang(memori);
    return rapikanKeranjang(JSON.parse(tersimpan));
  } catch (e) {
    // Tetap dapat digunakan selama halaman terbuka apabila penyimpanan browser diblokir.
    return rapikanKeranjang(memori);
  }
}

function simpanKeranjang(keranjang) {
  memori = rapikanKeranjang(keranjang);
  try {
    localStorage.setItem(KUNCI, JSON.stringify(memori));
  } catch (e) {
    // Mode memori menjadi cadangan ketika localStorage tidak tersedia.
  }
  perbaruiLencana();
}

function rupiah(nilai) {
  return "Rp" + Number(nilai).toLocaleString("id-ID");
}

function tambahKeKeranjang(id, jumlah) {
  const produk = cariProduk(id);
  if (!produk) return { ok: false, pesan: "Produk tidak ditemukan." };
  if (produk.stok === 0) return { ok: false, pesan: produk.nama + " sedang kosong." };
  if (!Number.isInteger(jumlah) || jumlah < 1) return { ok: false, pesan: "Jumlah minimal 1." };

  const keranjang = ambilKeranjang();
  const ada = keranjang.find(function (item) { return item.id === produk.id; });
  const jumlahBaru = (ada ? ada.jumlah : 0) + jumlah;
  if (jumlahBaru > produk.stok) {
    return { ok: false, pesan: "Stok " + produk.nama + " tersisa " + produk.stok + " " + produk.satuan + "." };
  }

  if (ada) ada.jumlah = jumlahBaru;
  else keranjang.push({ id: produk.id, jumlah: jumlah });
  simpanKeranjang(keranjang);
  return { ok: true, pesan: jumlah + " " + produk.nama + " ditambahkan ke keranjang." };
}

function perbaruiLencana() {
  const elemen = document.getElementById("lencana");
  if (!elemen) return;
  const jumlah = ambilKeranjang().reduce(function (total, item) { return total + item.jumlah; }, 0);
  elemen.textContent = String(jumlah);
  elemen.hidden = jumlah === 0;
}

function toast(pesan, jenis) {
  let elemen = document.getElementById("toast");
  if (!elemen) {
    elemen = document.createElement("div");
    elemen.id = "toast";
    elemen.setAttribute("role", "status");
    elemen.setAttribute("aria-live", "polite");
    document.body.appendChild(elemen);
  }
  elemen.className = "toast " + (jenis === "salah" ? "salah" : "ok") + " tampil";
  elemen.textContent = pesan;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(function () { elemen.classList.remove("tampil"); }, 3000);
}

const WARNA = {
  "Buku": "#2F6F8F",
  "Alat Tulis": "#C8372D",
  "Perlengkapan": "#1E7A4F",
  "Atribut": "#5B4B8A"
};

function ikon(kategori) {
  const warna = WARNA[kategori] || "#10343F";
  const gambar = {
    "Buku": '<rect x="22" y="16" width="36" height="48" rx="3" fill="#fff"/><rect x="22" y="16" width="7" height="48" fill="#FFC629"/><path d="M34 28h18M34 36h18M34 44h12" stroke="' + warna + '" stroke-width="3" stroke-linecap="round"/>',
    "Alat Tulis": '<g transform="rotate(40 40 40)"><rect x="35" y="10" width="10" height="46" fill="#fff"/><polygon points="35,56 45,56 40,68" fill="#FFC629"/><rect x="35" y="10" width="10" height="7" fill="#10343F"/></g>',
    "Perlengkapan": '<rect x="10" y="30" width="60" height="20" rx="2" fill="#fff"/><path d="M20 30v8M30 30v12M40 30v8M50 30v12M60 30v8" stroke="' + warna + '" stroke-width="2.5"/>',
    "Atribut": '<path d="M16 50c0-18 10-28 24-28s24 10 24 28z" fill="#fff"/><rect x="12" y="50" width="56" height="8" rx="3" fill="#FFC629"/>'
  }[kategori] || "";

  return '<svg viewBox="0 0 80 80" role="img" aria-label="Ikon ' + kategori + '"><rect width="80" height="80" fill="' + warna + '"/>' + gambar + '</svg>';
}

document.addEventListener("DOMContentLoaded", function () {
  perbaruiLencana();
  document.querySelectorAll("[data-sekolah]").forEach(function (elemen) {
    elemen.textContent = NAMA_SEKOLAH;
  });
});

// Perbarui angka keranjang apabila pengguna mengubahnya dari tab browser lain.
window.addEventListener("storage", function (event) {
  if (event.key === KUNCI) perbaruiLencana();
});
