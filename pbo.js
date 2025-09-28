// class pasien
class Pasien {
  constructor(nama, alamat, umur, jk, uang) {
    this.nama = nama;
    this.alamat = alamat;
    this.umur = umur;
    this.jk = jk;
    this.uang = uang;
  }

  info() {
    return `${this.nama}, ${this.umur} tahun, ${this.jk}, tinggal di ${this.alamat}.`;
  }
}

// class obat nya
class Obat {
  constructor(nama, harga, stok) {
    this.nama = nama;
    this.harga = harga;
    this.stok = stok;
  }

  info() {
    return `${this.nama} - Rp${formatUang(this.harga)} (Stok: ${this.stok})`;
  }
}

// class apotek nya
class Apotek {
  constructor(pasien) {
    this.pasien = pasien;
    this.daftarObat = [];
    this.keranjang = [];
  }

  tambahObat(obat) {
    this.daftarObat.push(obat);
  }

  beliObat(index) {
    let obat = this.daftarObat[index];
    if (obat.stok > 0) {
      if (this.pasien.uang >= obat.harga) {
        obat.stok--;
        this.keranjang.push(obat);
        this.pasien.uang -= obat.harga;
        this.tampilkanObat();
        this.tampilkanKeranjang();
      } else {
        alert("Uang tidak cukup untuk membeli obat ini!");
      }
    } else {
      alert("Stok habis!");
    }
  }

  tampilkanObat() {
    const container = document.getElementById("daftar-obat");
    container.innerHTML = "";
    this.daftarObat.forEach((obat, index) => {
      container.innerHTML += `
        <p>${obat.info()} 
        <button onclick="apotek.beliObat(${index})">Beli</button></p>
      `;
    });
  }
// bagian keranjang, supaya tau apa yang dibeli
  tampilkanKeranjang() {
    const keranjangDiv = document.getElementById("keranjang");
    keranjangDiv.innerHTML = "";
    let total = 0;

    this.keranjang.forEach((obat) => {
      keranjangDiv.innerHTML += `<li>${obat.nama} - Rp${formatUang(obat.harga)}</li>`;
      total += obat.harga;
    });

    document.getElementById("total").textContent = formatUang(total);
    document.getElementById("info-uang").textContent =
      `Sisa Uang: Rp${formatUang(this.pasien.uang)}`;
  }
//kita cetak struknya
  cetakStruk() {
    let total = this.keranjang.reduce((sum, obat) => sum + obat.harga, 0);
    let struk = `
      === Struk Belanja ===
      Nama Pasien : ${this.pasien.nama}
      Umur        : ${this.pasien.umur} tahun
      Jenis Kel   : ${this.pasien.jk}
      Alamat      : ${this.pasien.alamat}
      
      Daftar Obat:
    `;

    this.keranjang.forEach((obat) => {
      struk += `\n- ${obat.nama} : Rp${formatUang(obat.harga)}`;
    });

    struk += `
      -----------------------
      Total Bayar : Rp${formatUang(total)}
      Sisa Uang   : Rp${formatUang(this.pasien.uang)}
      =======================
    `;

    alert(struk);

    // simpan ke riwayat
    riwayat.push({
      pasien: this.pasien.info(),
      total: formatUang(total),
      sisa: formatUang(this.pasien.uang),
      obat: this.keranjang.map(o => o.nama).join(", ")
    });

    tampilkanRiwayat();
  }
}

// Variabel Global
let apotek;
let riwayat = [];

// Fungsi Awal
function mulaiBelanja() {
  // Ambil data pasien
  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;
  const umur = document.getElementById("umur").value;
  const jk = document.getElementById("jk").value;

  // Ambil input uang supaya bisa ditampilkan
  const uangInput = document.getElementById("uang").value;
  const uang = parseInt(uangInput.replace(/\D/g, ""));

  if (!nama || !alamat || !umur || isNaN(uang)) {
    alert("Lengkapi semua data pasien!");
    return;
  }

  // Buat variabel pasien
  const pasien = new Pasien(nama, alamat, umur, jk, uang);

  // Buat apotek dengan data pasien
  apotek = new Apotek(pasien);

  // Tambahkan 5 obat
  apotek.tambahObat(new Obat("Paracetamol", 5000, 5));
  apotek.tambahObat(new Obat("Amoxicillin", 8000, 3));
  apotek.tambahObat(new Obat("Vitamin C", 4000, 10));
  apotek.tambahObat(new Obat("OBH Syrup", 12000, 2));
  apotek.tambahObat(new Obat("Antasida", 3000, 7));

  // Tampilkan obat
  apotek.tampilkanObat();
  apotek.tampilkanKeranjang();
}

// format uang yang dipakai
function formatUang(angka) {
  const angkaFormat = angka.toLocaleString("id-ID");

  // Konversi sederhana ribuan, supaya ga bingung
  let kata = "";
  if (angka === 5000) kata = "lima ribu";
  else if (angka === 8000) kata = "delapan ribu";
  else if (angka === 4000) kata = "empat ribu";
  else if (angka === 12000) kata = "dua belas ribu";
  else if (angka === 3000) kata = "tiga ribu";
  else kata = angkaFormat;

  return `${angkaFormat} (${kata})`;
}

// tempat cetak struk
function cetakStruk() {
  if (apotek) {
    apotek.cetakStruk();
  } else {
    alert("Belum ada transaksi!");
  }
}

// tempat riwayat
function tampilkanRiwayat() {
  const div = document.getElementById("riwayat");
  div.innerHTML = "";
  riwayat.forEach((r, i) => {
    div.innerHTML += `
      <p><b>Pasien ${i + 1}:</b> ${r.pasien}<br>
      Obat: ${r.obat}<br>
      Total: Rp${r.total} | Sisa Uang: Rp${r.sisa}</p>
      <hr>
    `;
  });
}
