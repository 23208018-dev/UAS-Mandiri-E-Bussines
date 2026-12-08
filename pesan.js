// Interaksi halaman pesanan: ringkasan keranjang, ubah jumlah, hapus item, dan validasi.
const daftar = document.getElementById("daftar");
const form = document.getElementById("form");

function gambarKeranjang() {
  const keranjang = ambilKeranjang();
  if (!keranjang.length) {
    daftar.innerHTML = '<div class="kosong"><strong>Keranjang masih kosong.</strong><br><a class="btn" style="margin-top:10px" href="index.html">Pilih produk</a></div>';
    document.getElementById("total").textContent = rupiah(0);
    return;
  }

  let total = 0;
  daftar.innerHTML = keranjang.map(function (item) {
    const produk = cariProduk(item.id);
    // ambilKeranjang() sudah menyaring produk yang tidak valid.
    total += produk.harga * item.jumlah;
    return '<div class="item">' + ikon(produk.kategori) +
      '<div><strong>' + produk.nama + '</strong><br>' +
        '<span class="bantu">' + rupiah(produk.harga) + ' x ' + item.jumlah + ' = ' + rupiah(produk.harga * item.jumlah) + '</span><br>' +
        '<button class="hapus" type="button" data-hapus="' + produk.id + '">Hapus</button>' +
      '</div>' +
      '<div class="qty" role="group" aria-label="Jumlah ' + produk.nama + '">' +
        '<button type="button" data-min="' + produk.id + '" aria-label="Kurangi ' + produk.nama + '">&minus;</button>' +
        '<input value="' + item.jumlah + '" readonly aria-label="Jumlah ' + produk.nama + '">' +
        '<button type="button" data-plus="' + produk.id + '" aria-label="Tambah ' + produk.nama + '"' + (item.jumlah >= produk.stok ? " disabled" : "") + '>+</button>' +
      '</div>' +
    '</div>';
  }).join("");
  document.getElementById("total").textContent = rupiah(total);
}

if (daftar) {
  daftar.addEventListener("click", function (event) {
    const tombol = event.target.closest("button[data-hapus], button[data-min], button[data-plus]");
    if (!tombol || tombol.disabled) return;

    let keranjang = ambilKeranjang();
    const hapus = tombol.dataset.hapus;
    const kurang = tombol.dataset.min;
    const tambah = tombol.dataset.plus;

    if (hapus) {
      keranjang = keranjang.filter(function (item) { return item.id !== Number(hapus); });
    } else if (kurang) {
      keranjang.forEach(function (item) {
        if (item.id === Number(kurang)) item.jumlah = Math.max(1, item.jumlah - 1);
      });
    } else if (tambah) {
      const produk = cariProduk(tambah);
      if (!produk) return;
      const item = keranjang.find(function (baris) { return baris.id === produk.id; });
      if (!item) return;
      if (item.jumlah >= produk.stok) {
        toast("Stok " + produk.nama + " tersisa " + produk.stok + ".", "salah");
        return;
      }
      item.jumlah += 1;
    }

    simpanKeranjang(keranjang);
    gambarKeranjang();
  });
}

function validasiField(id) {
  const input = document.getElementById(id);
  const pesan = document.getElementById("e-" + id);
  if (!input || !pesan) return true;

  const nilai = input.value.trim();
  let kesalahan = "";

  if (id === "nama") {
    if (nilai.length < 3) kesalahan = "Nama panggilan minimal 3 huruf.";
    else if (!/^[\p{L} .'-]+$/u.test(nilai)) kesalahan = "Nama hanya boleh berisi huruf, spasi, titik, tanda petik, atau tanda hubung.";
  } else if (id === "kelas") {
    if (!/^(X|XI|XII)-[0-9]{1,2}$/i.test(nilai.toUpperCase())) {
      kesalahan = "Isi kelas dengan format seperti X-2 atau XI-3.";
    }
  } else if (id === "ambil" && !nilai) {
    kesalahan = "Pilih waktu pengambilan.";
  }

  pesan.textContent = kesalahan;
  input.classList.toggle("salah", Boolean(kesalahan));
  return !kesalahan;
}

function validasiForm() {
  const hasilNama = validasiField("nama");
  const hasilKelas = validasiField("kelas");
  const hasilAmbil = validasiField("ambil");
  return hasilNama && hasilKelas && hasilAmbil;
}

if (form) {
  ["nama", "kelas", "ambil"].forEach(function (id) {
    document.getElementById(id).addEventListener("blur", function () {
      validasiField(id);
    });
    document.getElementById(id).addEventListener("input", function () {
      const pesan = document.getElementById("e-" + id);
      if (pesan.textContent) validasiField(id);
    });
    document.getElementById(id).addEventListener("change", function () {
      const pesan = document.getElementById("e-" + id);
      if (pesan.textContent) validasiField(id);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const keranjang = ambilKeranjang();
    if (!keranjang.length) {
      toast("Keranjang masih kosong. Tambahkan produk terlebih dahulu.", "salah");
      return;
    }
    if (!validasiForm()) {
      toast("Periksa kembali isian yang bertanda merah.", "salah");
      return;
    }

    let total = 0;
    const daftarPesanan = keranjang.map(function (item) {
      const produk = cariProduk(item.id);
      const subtotal = produk.harga * item.jumlah;
      total += subtotal;
      return { nama: produk.nama, jumlah: item.jumlah, subtotal: subtotal };
    });

    const kode = "KP-" + String(Math.floor(Math.random() * 9000) + 1000);
    const waktuAmbil = document.getElementById("ambil").value;
    const catatan = document.getElementById("catatan").value.trim();
    const hasil = document.getElementById("hasil");

    // Bangun ringkasan dengan DOM/textContent agar input pemesan tidak diperlakukan sebagai HTML.
    const kartu = document.createElement("section");
    kartu.className = "sukses";
    kartu.setAttribute("role", "status");

    const judul = document.createElement("h2");
    judul.textContent = "Pesanan berhasil dikirim";
    kartu.appendChild(judul);

    const labelKode = document.createElement("p");
    labelKode.textContent = "Kode pesanan Anda:";
    kartu.appendChild(labelKode);

    const kodeElemen = document.createElement("div");
    kodeElemen.className = "kode";
    kodeElemen.textContent = kode;
    kartu.appendChild(kodeElemen);

    const daftarElemen = document.createElement("ul");
    daftarPesanan.forEach(function (item) {
      const baris = document.createElement("li");
      baris.textContent = item.nama + " x " + item.jumlah + " (" + rupiah(item.subtotal) + ")";
      daftarElemen.appendChild(baris);
    });
    kartu.appendChild(daftarElemen);

    const ringkasan = document.createElement("p");
    ringkasan.textContent = "Total " + rupiah(total) + ", diambil pada " + waktuAmbil.toLowerCase() + ". Tunjukkan kode ini ke petugas koperasi.";
    kartu.appendChild(ringkasan);

    if (catatan) {
      const catatanElemen = document.createElement("p");
      catatanElemen.textContent = "Catatan: " + catatan;
      kartu.appendChild(catatanElemen);
    }

    const kembali = document.createElement("a");
    kembali.className = "btn gelap";
    kembali.href = "index.html";
    kembali.textContent = "Kembali ke katalog";
    kartu.appendChild(kembali);

    hasil.replaceChildren(kartu);
    document.getElementById("area").hidden = true;
    simpanKeranjang([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

gambarKeranjang();
