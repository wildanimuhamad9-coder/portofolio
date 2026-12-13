$(document).ready(function () {

    /* =================================
       SOAL 1: IF ELSE - CEK KELULUSAN
    ================================= */
    $("#cekNilai").click(function () {
        let inputNilai = $("#nilai").val();
        let nilai = Number(inputNilai);

        if (inputNilai.trim() === "" || nilai < 0 || nilai > 100) {
            $("#hasilNilai").text("Masukkan nilai yang valid (0-100)!").attr("class", "gagal");
        } else if (nilai >= 60) {
            $("#hasilNilai").text("Selamat, Anda LULUS!").attr("class", "lulus");
        } else {
            $("#hasilNilai").text("Maaf, Anda TIDAK LULUS!").attr("class", "gagal");
        }
    });

    // Tekan Enter di kolom nilai = klik tombol Cek Nilai
    $("#nilai").keypress(function (e) {
        if (e.which === 13) $("#cekNilai").click();
    });

    /* =================================
       SOAL 2: EACH - MENGUBAH WARNA KOTAK
    ================================= */
    $("#ubahWarna").click(function () {
        $(".kotak").each(function () {
            $(this).addClass("kuning");
        });
    });

    /* =================================
       SOAL 3: EACH DAN IF ELSE - CEK STOK
    ================================= */
    $("#cekStok").click(function () {
        $(".barang").each(function () {
            // Menghapus status sebelumnya
            $(this).find(".status-stok").remove();
            $(this).removeClass("habis menipis tersedia");

            // Mengambil jumlah stok
            let stok = Number($(this).data("stok"));

            // Percabangan IF ELSE
            if (stok === 0) {
                $(this).addClass("habis");
                $(this).append(' <span class="status-stok">Habis</span>');
            } else if (stok < 5) {
                $(this).addClass("menipis");
                $(this).append(' <span class="status-stok">Stok Menipis</span>');
            } else {
                $(this).addClass("tersedia");
                $(this).append(' <span class="status-stok">Tersedia</span>');
            }
        });

        // Pesan setelah pemeriksaan selesai
        $("#hasilStok").text("Pemeriksaan stok selesai!").attr("class", "lulus");
    });

});
