// Interaksi katalog: pencarian, filter kategori, pengurutan, dan tambah ke keranjang.
let kategoriAktif = "Semua";
const grid = document.getElementById("grid");
const kotakCari = document.getElementById("cari");
const pilihUrut = document.getElementById("urut");

function buatChip() {
  const wadahKategori = document.getElementById("kategori");
  if (!wadahKategori) return;

  KATEGORI.forEach(function (kategori) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.textContent = kategori;
    tombol.setAttribute("aria-pressed", String(kategori === kategoriAktif));
    tombol.addEventListener("click", function () {
      kategoriAktif = kategori;
      wadahKategori.querySelectorAll("button").forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === tombol));
      });
      tampil();
    });
    wadahKategori.appendChild(tombol);
  });
}

function tampil() {
  if (!grid || !kotakCari || !pilihUrut) return;

  const kataKunci = kotakCari.value.trim().toLocaleLowerCase("id-ID");
  const hasil = PRODUK.filter(function (produk) {
    const cocokKategori = kategoriAktif === "Semua" || produk.kategori === kategoriAktif;
    const cocokNama = produk.nama.toLocaleLowerCase("id-ID").includes(kataKunci);
    return cocokKategori && cocokNama;
  });

  const urutan = pilihUrut.value;
  hasil.sort(function (a, b) {
    if (urutan === "murah") return a.harga - b.harga;
    if (urutan === "mahal") return b.harga - a.harga;
    return a.nama.localeCompare(b.nama, "id-ID");
  });

  document.getElementById("hitung").textContent = hasil.length + " produk ditampilkan";
  if (!hasil.length) {
    grid.innerHTML = '<div class="kosong"><strong>Produk tidak ditemukan.</strong><br>Coba kata kunci lain atau pilih kategori Semua.</div>';
    return;
  }

  grid.innerHTML = hasil.map(function (produk) {
    const habis = produk.stok === 0;
    return '<article class="kartu">' +
      '<a href="produk.html?id=' + encodeURIComponent(produk.id) + '" aria-label="Lihat ' + produk.nama + '">' + ikon(produk.kategori) + '</a>' +
      '<div class="isi">' +
        '<span class="kat">' + produk.kategori + '</span>' +
        '<h3>' + produk.nama + '</h3>' +
        '<span class="harga">' + rupiah(produk.harga) + '</span>' +
        '<span class="stok ' + (habis ? "habis" : "") + '">' + (habis ? "Stok habis" : "Stok " + produk.stok + " " + produk.satuan) + '</span>' +
        '<div class="aksi">' +
          '<a class="btn garis" href="produk.html?id=' + encodeURIComponent(produk.id) + '">Detail</a>' +
          '<button class="btn" type="button" data-id="' + produk.id + '"' + (habis ? " disabled" : "") + '>Tambah</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join("");
}

if (grid) {
  grid.addEventListener("click", function (event) {
    const tombol = event.target.closest("button[data-id]");
    if (!tombol || tombol.disabled) return;
    const hasil = tambahKeKeranjang(Number(tombol.dataset.id), 1);
    toast(hasil.pesan, hasil.ok ? "ok" : "salah");
  });
}

if (kotakCari) kotakCari.addEventListener("input", tampil);
if (pilihUrut) pilihUrut.addEventListener("change", tampil);
buatChip();
tampil();
