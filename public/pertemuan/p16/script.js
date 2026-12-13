// tanpa perulangan
console.log("belajar perulangan");
console.log("belajar perulangan");
console.log("belajar perulangan");
console.log("belajar perulangan");
console.log("belajar perulangan");

// dengan perulangan for
for (i = 1; i <= 5; i++) {
    console.log("belajar perulangan dengan for");
}

// perulangan dengan while
let angka = 1;
while (angka <= 5) {
    console.log("angka ini dengan while : " + angka);
    angka++;
}

//perulangan dengan do while
let x = 1;
do {
    console.log("angka ini dengan do while : " + x);
    x++;
} while (x <= 5);

//perulangan array
let mahasiswa = ["andi", "wahyu", "budi", "sinta"];
for (let i = 0; i < 4; i++) {
    console.log(mahasiswa[i]);
}

//perulangan for..of digunakan untuk membaca stiap nilai array secara langsung
let buah = ["mangga", "apel", "durian"];
for (let item of buah) {
    console.log(item);
}
//perulangan for..in digunakan untuk membaca isi dari property/key pada object
let motor = {
    merek: "honda",
    model: "vakrio",
    warna: "biru",
    tahun: "2024",
}
for (let data in motor) {
    console.log(data);
}

// menghitung nilai mahasiswa
let nilai = [80, 100, 90, 70, 85];
let totalNilai = 0;
for (let i = 0; i < nilai.length; i++) {
    totalNilai += nilai[i];
}
let raaRata = totalNilai / nilai.length;

console.log("Total Nilai : " + totalNilai);
console.log("Nilai Rata-rata : " + rataRata);

//kasus perulangan dalam belanja
let barang = ["sepatu", "baju", "jam tangan"];
let hargaBarang = [750000, 230000, 1500000];

let totalPembelian = 0;

//menambahkan daftar barang
console.log("=====DAFTAR BARANG=====");

for (let i = 0; i < barang.length; i++) {
    console.log(barang[i] + ": Rp." + hargaBarang[i]);

    totalPembelian += hargaBarang[i];
}
// menampilkan total
console.log("---------------");
console.log("TOTAL BELANJA : Rp." + totalPembelian);

// tabungan
let saldoAwal = 530000;
let tabunganBulanan = 100000;
let jumlahBulan = 12;

//perulangan dengan for
console.log("===SIMULASI TABUNGAN DENGAN FOR===");

let saldo = saldoAwal;

for (let bulan = 1; bulan <= jumlahBulan; bulan++) {
    saldo = saldo + tabunganBulanan;

    console.log("Bulan ke-" + bulam + "saldo: Rp." + saldo);
}
console.log("total tabungan : Rp." + saldo);

//perulangan dengan while
//perulangan dengan do while