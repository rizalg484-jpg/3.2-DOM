// ===============================
// GET ELEMENT
// ===============================
var judul = document.getElementById("judul");
var paragraf = document.getElementsByTagName("p");
var intro = document.getElementsByClassName("intro");
var query = document.querySelector(".intro");

console.log(judul.innerHTML);
console.log(paragraf[0].innerHTML);
console.log(intro[0].innerHTML);
console.log(query.innerHTML);


// ===============================
// UBAH TEKS (innerHTML)
// ===============================
document.getElementById("btnTeks").onclick = function() {
    paragraf[0].innerHTML = "Teks berhasil diubah!";
};


// ===============================
// UBAH CSS
// ===============================
document.getElementById("btnCSS").onclick = function() {
    judul.style.color = "blue";
    judul.style.backgroundColor = "yellow";
};


// ===============================
// GET & SET ATTRIBUTE
// ===============================
document.getElementById("btnGambar").onclick = function() {

    var img = document.getElementById("gambar");

    if (img.src.includes("Logo-branding")) {
        img.setAttribute("src",
        "https://kesehatan.polije.ac.id/img/kesehatan/polijelogo.png");
    } else {
        img.setAttribute("src",
        "https://polije.ac.id/wp-content/uploads/elementor/thumbs/Logo-branding-pfusa8almjxsbxc0o275i2oe6089pc4oms8rkv5mgw.png");
    }
};


// ===============================
// CREATE & APPEND
// ===============================
document.getElementById("btnTambah").onclick = function() {

    var box = document.getElementById("box");

    var newPara = document.createElement("p");
    var text = document.createTextNode("Elemen baru ditambahkan");

    newPara.appendChild(text);
    box.appendChild(newPara);
};


// ===============================
// INSERT BEFORE
// ===============================
document.getElementById("btnInsert").onclick = function() {

    var box = document.getElementById("box");
    var target = document.getElementById("target");

    var newHeading = document.createElement("h3");
    newHeading.appendChild(document.createTextNode("Heading Baru"));

    box.insertBefore(newHeading, target);
};


// ===============================
// REPLACE CHILD
// ===============================
document.getElementById("btnReplace").onclick = function() {

    var box = document.getElementById("box");
    var target = document.getElementById("target");

    var newImg = document.createElement("img");
    newImg.setAttribute("src",
    "https://kesehatan.polije.ac.id/img/kesehatan/polijelogo.png");
    newImg.setAttribute("width", "150");

    box.replaceChild(newImg, target);
};


// ===============================
// REMOVE CHILD
// ===============================
document.getElementById("btnHapus").onclick = function() {

    var box = document.getElementById("box");

    if (box.lastChild) {
        box.removeChild(box.lastChild);
    }
};


// ===============================
// AMBIL NILAI INPUT
// ===============================
document.getElementById("btnAmbil").onclick = function() {

    var nama = document.getElementById("inputNama").value;

    if (nama === "") {
        alert("Nama tidak boleh kosong!");
    } else {
        alert("Halo " + nama);
    }
};


// ===============================
// EVENT LISTENER
// ===============================
judul.addEventListener("mouseover", function() {
    this.style.color = "red";
});

judul.addEventListener("mouseout", function() {
    this.style.color = "black";
});
