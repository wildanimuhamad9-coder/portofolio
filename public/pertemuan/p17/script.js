
// D0M SELECTION

const judul = document.getElementById ("judul");

// Manipulasi
judul.style.backgroundColor="pink";
judul.innerHTML = "ini diubah dengan apa ?";
judul.style.color ="purple";

// paragraf tag name (p)
const p = document.getElementsByTagName ("p");

p[0].style.backgroundColor="red";
p[1].style.backgroundColor="green";
p[2].style.backgroundColor="blue";
p[3].style.backgroundColor="yellow";
p[0].innerHTML="paragraf pertama dari tagName p";

for (let i=0; i<p.length; i++){
    p[i].style.color="white";
    p[i].innerHTML="paragraf" + (i + 1);
}

// tag name (li)
const li = document.getElementByTagName ("li");
li[0].style.backgroundColor="orange";
li[1].style.backgroundColor="purple";
li[2].style.backgroundColor="grey";

// class name
const p2 = document.getElementsByClassName("p2");
p2[0].innerHTML="ini diubah dengan DOM className";

//selector
const sectionA = document.querySelector ("section#a");
sectionA.style.backgroundColor ="Light grey";

const sectionB = document.querySelector ("section#b");
sectionB.style.backgroundColor ="Light blue";