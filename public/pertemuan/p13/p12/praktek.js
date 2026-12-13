function sapa() {
    let nama = document.getElementById("nama").value;

    if (nama.trim() === "") {
        nama = prompt("Masukkan nama kamu!");

        if (nama === null || nama.trim() === "") {
            alert("Nama belum diisi!");
            return;
        }
    }

    alert("Halo, " + nama + "!");

    console.log("Nama yang dimasukkan: " + nama);

    document.getElementById("hasil").innerHTML =
        "Selamat belajar JavaScript, " + nama + "!";
}