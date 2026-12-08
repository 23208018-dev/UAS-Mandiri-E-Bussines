// Interaksi halaman detail: pengatur jumlah dan tombol tambah ke keranjang.
const idProduk = new URLSearchParams(window.location.search).get("id");
const produk = cariProduk(idProduk);
const wadahDetail = document.getElementById("detail");

if (!produk) {
  wadahDetail.innerHTML = '<div class="kosong"><strong>Produk tidak ditemukan.</strong><br><a href="index.html">Kembali ke katalog</a></div>';
} else {
  document.title = produk.nama + " | Koperasi Sekolah";
  const habis = produk.stok === 0;

  wadahDetail.innerHTML = '<div class="detail">' +
    '<div>' + ikon(produk.kategori) + '</div>' +
    '<div>' +
      '<span class="kat">' + produk.kategori + '</span>' +
      '<h1>' + produk.nama + '</h1>' +
      '<div class="harga">' + rupiah(produk.harga) + ' <small style="font:400 .9rem var(--isi)">per ' + produk.satuan + '</small></div>' +
      '<p>' + produk.deskripsi + '</p>' +
      '<p class="stok ' + (habis ? "habis" : "") + '">' + (habis ? "Stok habis" : "Stok tersedia: " + produk.stok + " " + produk.satuan) + '</p>' +
      '<div class="baris">' +
        '<div class="qty" role="group" aria-label="Jumlah">' +
          '<button type="button" id="kurang" aria-label="Kurangi"' + (habis ? " disabled" : "") + '>&minus;</button>' +
          '<input id="jml" type="number" value="1" min="1" max="' + produk.stok + '" step="1" inputmode="numeric" aria-label="Jumlah"' + (habis ? " disabled" : "") + '>' +
          '<button type="button" id="tambah" aria-label="Tambah"' + (habis ? " disabled" : "") + '>+</button>' +
        '</div>' +
        '<span>Subtotal: <strong id="sub" aria-live="polite">' + rupiah(produk.harga) + '</strong></span>' +
      '</div>' +
      '<div class="galat" id="galat" role="alert"></div>' +
      '<div class="baris">' +
        '<button class="btn" type="button" id="masuk"' + (habis ? " disabled" : "") + '>Tambah ke keranjang</button>' +
        '<a class="btn garis" href="pesan.html">Lihat pesanan</a>' +
      '</div>' +
    '</div>' +
  '</div>';

  const inputJumlah = document.getElementById("jml");
  const elemenGalat = document.getElementById("galat");
  const elemenSubtotal = document.getElementById("sub");

  function bacaJumlah() {
    return Number(inputJumlah.value);
  }

  function periksaJumlah() {
    const jumlah = bacaJumlah();
    let pesan = "";

    if (!Number.isInteger(jumlah) || jumlah < 1) pesan = "Jumlah minimal 1 dan harus berupa bilangan bulat.";
    else if (jumlah > produk.stok) pesan = "Jumlah melebihi stok (" + produk.stok + ").";

    elemenGalat.textContent = pesan;
    elemenSubtotal.textContent = rupiah(produk.harga * (Number.isInteger(jumlah) && jumlah > 0 ? jumlah : 0));
    return pesan === "";
  }

  document.getElementById("kurang").addEventListener("click", function () {
    inputJumlah.value = String(Math.max(1, (bacaJumlah() || 1) - 1));
    periksaJumlah();
  });

  document.getElementById("tambah").addEventListener("click", function () {
    inputJumlah.value = String(Math.min(produk.stok, (bacaJumlah() || 0) + 1));
    periksaJumlah();
  });

  inputJumlah.addEventListener("input", periksaJumlah);
  document.getElementById("masuk").addEventListener("click", function () {
    if (!periksaJumlah()) return;
    const hasil = tambahKeKeranjang(produk.id, bacaJumlah());
    toast(hasil.pesan, hasil.ok ? "ok" : "salah");
    if (!hasil.ok) elemenGalat.textContent = hasil.pesan;
  });
}
