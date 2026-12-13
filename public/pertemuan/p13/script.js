let nama = "Joko"; //string
let usia = 25; //number
let tinggiBadan = 172.2; //float
let beratBadan; //underline
let pacar = 1; //null

beratBadan = 20;

if (pacar == null) {
    pacar="jomblo";
} else {
    pacar = "punya pacar";
}

switch (pacar) {
    case 1:
        pacar = "punya pacar";
        break;
    case 2:
        pacar = "punya 2 pacar";
        break;
    case 3:
        pacar = "punya banyak pacar";
        break;
    default:
        pacar="jomblo";
        break;

}

// alert('hallo, nama saya ${nama}, umur saya adalah ${usia}, tinggi badan saya ${tinggiBadan} cm, berat badan saya ${beratBadan} dan untuk saat ini pacar saya ${pacar}');

console.log(`hallo, nama saya ${nama}, umur saya adalah ${usia}, tinggi badan saya ${tinggiBadan} cm, berat badan saya ${beratBadan} dan untuk saat ini pacar saya ${pacar}`);

let saldoAwal = 1200000;
let saldoTambahan = 2000000;
let cicilan = 700000;
let saldoAkhir = saldoAwal + saldoTambahan - cicilan;

console.log('uang dari gajian saya ${saldoAwal}, saldo tambahan saya ${saldoTambahan}, tetapi saya memiliki cicilan ${cicilan} jadi uang saya saat ini adalah ${saldoAkhir}');

let namaMhs = ["Joko", "Budi", "Agus", "Udin"];
namaMhs.push("Ghina","Devi");
namaMhs.shift();
namaMhs.pop();
console.log(namaMhs);

for (let i = 0; i <= 10; i++) {
    console.log(i);
}


function hitungNilai(){
    //mengambil data dari input
    let nama = document.getElementById("nama").value;
    let nilai = Number(document.getElementById("nilai").value);

    let hasil="";

    //validasi input
    if (nama ===""|| document.getElementById("nilai").value ===""){
        hasil = "Nama dan nilai wajib diisi!";
    }

    //periksa rentang nilai
    else if (nilai <0 || nilai >100) {
        hasil = "Nilai harus antara 0 sampai 100";
    }

    //Menentukan kelulusan
    else if (nilai >=75){
        hasil = nama + " dinyatakan Lulus ✅";
    } else {
        hasil = nama + " dinyatakan Tidak Lulus";
    }

    //menampilkan hasil ke halaman web
    document.getElementById("hasil").innerHTML = hasil;
}