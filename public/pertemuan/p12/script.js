const inputNama = document.getElementById("inputNama");
const tombol = document.getElementById("tombol");
const hasil = document.getElementById("hasil");

tombol.addEventListener("click", function () {
  const nama = inputNama.value;

  // alert: sapaan awal
  alert("Halo " + nama);

  // prompt: tanya kesukaan
  const kesukaan = prompt("Apa kesukaanmu?");

  // tampilkan di halaman
  hasil.innerHTML =
    "Halo " + nama + "<br>" +
    "Apa kesukaanmu?<br><br>" +
    "Nama: " + nama + "<br>" +
    "Kesukaan: " + kesukaan + "<br><br>" +
    "Selamat belajar JavaScript, " + nama + "!";

  // console.log: tampil di Console (F12)
  console.log("Nama: " + nama);
  console.log("Kesukaan: " + kesukaan);
});