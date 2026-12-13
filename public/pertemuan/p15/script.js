function hitungTotal() {

    // Mengambil data dari input
    let nama = document.getElementById("nama").value;
    let belanja = document.getElementById("belanja").value;

    // Validasi input
    if (nama.trim() == "" || belanja == "") {
        alert("Nama pembeli dan total belanja harus diisi!");
        return;
    }

    // Mengubah total belanja menjadi angka
    belanja = Number(belanja);

    if (belanja < 0) {
        alert("Total belanja tidak boleh negatif!");
        return;
    }

    let diskon = 0;

    // Percabangan untuk menentukan diskon
    if (belanja >= 500000) {
        diskon = 20;
    }
    else if (belanja >= 300000) {
        diskon = 15;
    }
    else if (belanja >= 100000) {
        diskon = 10;
    }
    else {
        diskon = 0;
    }

    // Menghitung potongan dan total bayar
    let potongan = belanja * diskon / 100;
    let totalBayar = belanja - potongan;

    // Format angka menjadi Rupiah
    let formatRupiah = angka =>
        angka.toLocaleString("id-ID");

    // Menampilkan hasil perhitungan
    document.getElementById("hasil").innerHTML = `
        Nama Pembeli: ${nama}<br>
        Total Belanja: Rp ${formatRupiah(belanja)}<br>
        Diskon: ${diskon}%<br>
        Potongan: Rp ${formatRupiah(potongan)}<br>
        Total Bayar: Rp ${formatRupiah(totalBayar)}
    `;
}