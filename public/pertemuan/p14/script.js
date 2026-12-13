//ex funcition 1
function sapa(nama){
    console.log("halo"+nama);
}
// menampilkan 
sapa("andi");
sapa("elsza");

//ex funcition 2
function perkenalan (nama, jurusan, kelas){
    console.log("nama"+nama);
    console.log("jurusan"+jurusan);
    console.log("kelas"+kelas);
}
//menampilkan 
perkenalan("joko","manajeman","05sism003");

//ex function dengan return
function hitungluas(panjang,lebar){
    return panjang * lebar ;
}
let hasil = hitungluas(10,5);
console.log("keliling luas :"+hasil);

//ex function with expresstion 
const tambah = function (a,b){
    return a+b;
}
console.log(tambah(10,5));

// objek
let dataMhs ={
    nama : "budi",
    nim : "24109290087",
    jurusan : "sistem informasi",
};
console.log(dataMhs);"5";
console.log(dataMhs); // pannggil semua
console.log(dataMhs.nama); //panggil spesific
console.log(dataMhs.jurusan);

// method
let mhs ={
    nama : "Ryan",
    perkenalan : function(){
        console.log ("halo, nama saya" + this.nama);
    },
};
// output
mhs.perkenalan();

//ex 2
let mobil ={
    merek :"honda",
    tipe :"civic",
    warna :"hitan",

    tampilkanInfo : function(){
        console.log("merek :"+ this.merek);
        console.log("tipe :"+thistipe);
    },
};
mobil.tampilkanInfo();

//ex 3 
let kalkulator ={
    tambah : function (a,b){
        return a + b;
    },
    kurang : function (a,b){
        return a-b;
    },
};
console.log(kalkulator.tambah(10,5));
console.log(kalkulator.tambah(10,5));

// object math
console.log(Math.PI);
console,log(Math.round(7.7));
console.log(Math.floor(7.7));
console.log(Math.ceil(7.2));
console.log(Math.max(18,20,30,40,50));
console.log(Math.min(18,20,30,40,48,60));

//object date
let waktu = new new date ();

console,log(waktu.getFullYear());
console.log(waktu.getMonth(+1));
console.log(waktu.getDate());

// full set function, object dan method
let mahasiswa ={
    nama : "M. Zharfan Naufal W",
    nim : "2893792730",
    jurusan : "SIstem informasi",
    nilaitugas : 70, //80,
    nilaiUTS : 80, //30%,
    nilaiUAS : 82, //40,
    //membuat method untuk menghitung nilai akhir
    hitungNilaiAkhir : function (){
        return this.nilaitugas * 0,3 + this.nilaiUTS * 0,3 +
         this.nilaiUAS * 0,4;
    },
//method untuk menampilkan data mahasiswa 
 tampilkanData : function () {
    console.log ("nama" + this.nama);
    console.log ("nim"+this);
    console.log ("jurusan"+ this.jurusan);
    console.log ("nilai Akhir"+this.hitungNilaiAkhir());
},
};
//membuat function untuk menentukan grade
function tentukanGrade (nilai) {
    if (nilai >=85){
        return"A";
    }else if (nilai >=75){
        return"B";
    }else if (nilai >=65){
        return"C";
    }else{
        return "D";
    }
}
//menampilkan method object
mahasiswa.tampilkandata();
// memanggil function 
let hitungNilaiAkhir = mahasiswa.hitungNilaiAkhir();
console.log("Grade :", tentukanGrade(nilaiAkhir));
