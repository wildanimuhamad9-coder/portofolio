const tombol = document.getElementById("tombol");
const area = document.querySelector(".area");
const skor = document.getElementById("skor");
let percobaan = 0;

function pindah() {
    const posisiX = Math.random() * (area.clientWidth - tombol.offsetWidth);
    const posisiY = Math.random() * (area.clientHeight - tombol.offsetHeight);

    tombol.style.left = posisiX + "px";
    tombol.style.top = posisiY + "px";
    tombol.style.transform = "none";

    percobaan++;
    skor.textContent = percobaan;
}

tombol.addEventListener("mouseenter", pindah);
tombol.addEventListener("touchstart", function (e) {
    e.preventDefault();
    pindah();
});
tombol.addEventListener("click", function () {
    alert("Wah, ketangkap juga! 🎉");
});
