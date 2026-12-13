// Menunggu halaman selesai dimuat
$(document).ready(function () {
    // 1. Mengubah judul saat tombol diklik
    $("#ubah").click(function () {
        $("#judul").text("Website ini dengan jQuery");
    });

    // 2. Menyembunyikan deskripsi dan kotak
    $("#sembunyi").click(function () {
        $("#deskripsi").hide();
        $(".kotak").hide();
    });

    // 3. Menampilkan deskripsi dan kotak
    $("#tampil").click(function () {
        $("#deskripsi").show();
        $(".kotak").show();
    });

    // 4. Mengubah warna kotak saat mouse masuk
    $(".kotak").mouseenter(function () {
        $(this).addClass("aktif");
    });

    // 5. Mengembalikan warna saat mouse keluar
    $(".kotak").mouseleave(function () {
        $(this).removeClass("aktif");
    });

    // 6. Menampilkan nama saat input kehilangan fokus
    $("#nama").blur(function () {
        var nama = $(this).val().trim();

        if (nama === "") {
            $("#hasil").text("");
        } else {
            $("#hasil").text("Selamat Datang, " + nama + "!");
        }
    });
});
