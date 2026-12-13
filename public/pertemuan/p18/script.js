const tombol = document.getElementById("tombol");
const area = document.querySelector(".area");

tombol.addEventListener("mouseenter", function () {

  
    const lebarArea = area.clientWidth;
    const tinggiArea = area.clientHeight;

    const lebarTombol = tombol.offsetWidth;
    const tinggiTombol = tombol.offsetHeight;

    const posisiX = Math.random() * (lebarArea - lebarTombol);
    const posisiY = Math.random() * (tinggiArea - tinggiTombol);

  
    tombol.style.left = posisiX + "px";
    tombol.style.top = posisiY + "px";

    
    tombol.style.transform = "none";

});