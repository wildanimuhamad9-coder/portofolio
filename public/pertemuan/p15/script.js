const form = document.getElementById("formBelanja");
const hasil = document.getElementById("hasil");

function rupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function hitungDiskon(total) {
  if (total >= 1000000) return 20;
  if (total >= 500000) return 10;
  if (total >= 250000) return 5;
  return 0;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const total = parseFloat(document.getElementById("total").value);

  if (nama === "" || isNaN(total) || total < 0) {
    hasil.innerHTML = '<p class="error">Isi nama dan total belanja dengan benar.</p>';
    return;
  }

  const diskon = hitungDiskon(total);
  const potongan = total * diskon / 100;
  const totalBayar = total - potongan;

  hasil.innerHTML = `
    <div class="kartu">
      <h2>Hasil Perhitungan</h2>
      <div class="baris"><span>Nama Pembeli</span><strong>${nama}</strong></div>
      <div class="baris"><span>Total Belanja</span><strong>${rupiah(total)}</strong></div>
      <div class="baris"><span>Diskon</span><span class="badge">${diskon}%</span></div>
      <div class="baris"><span>Potongan</span><strong>- ${rupiah(potongan)}</strong></div>
      <div class="total-bayar"><span>Total Bayar</span><strong>${rupiah(totalBayar)}</strong></div>
    </div>
  `;
});