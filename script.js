function suaraKlik() {
    let suara = document.getElementById("suaraKlik");
    suara.currentTime = 0;
    suara.play();
}


function suaraBenar() {
    let suara = new Audio("audio/benar.mp3");
    suara.play();
}

function suaraSalah() {
    let suara = new Audio("audio/salah.mp3");
    suara.play();
}


function mulaiBelajar() {
    document.getElementById("beranda").style.display = "none";
    document.getElementById("menu").style.display = "block";

    let musik = document.getElementById("musikBeranda");

    musik.volume = 0.4;
    musik.loop = true;

    musik.play().catch(function(error) {
        console.log("Musik belum bisa diputar:", error);
    });
}

function kembaliBeranda() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("beranda").style.display = "flex";
}


function bukaMateri() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("materi").style.display = "block";
}

function kembaliMenu() {
    document.getElementById("materi").style.display = "none";
    document.getElementById("menu").style.display = "block";
}


function bukaKuis() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("kuis").style.display = "block";
}

let skor = 0;
let sudahMenjawab = 0;


function cekJawaban(tombol, benar) {
    let kartu = tombol.closest(".kartu-materi");

    if (kartu.dataset.dijawab === "ya") {
        return;
    }

    kartu.dataset.dijawab = "ya";
    sudahMenjawab++;

    if (benar) {
        skor++;
        tombol.style.setProperty("background-color", "#28a745", "important");
        tombol.style.setProperty("color", "white", "important");
        suaraBenar();
    } else {
        tombol.style.setProperty("background-color", "#dc3545", "important");
        tombol.style.setProperty("color", "white", "important");
        suaraSalah();
    }

    if (sudahMenjawab >= 10) {
        let pesan;

        if (skor === 10) {
            pesan = "LUAR BIASA! Kamu hebat!";
        } else if (skor >= 6) {
            pesan = "BAGUS! Terus belajar ya!";
        } else {
            pesan = "JANGAN MENYERAH! Ayo belajar lagi!";
        }

        document.getElementById("hasilKuis").innerHTML =
            "<h2>Skor kamu: " + skor + " dari 10</h2>" +
            "<h3>" + pesan + "</h3>";
    }
}

function kembaliDariKuis() {
    document.getElementById("kuis").style.display = "none";
    document.getElementById("menu").style.display = "block";

    skor = 0;
    sudahMenjawab = 0;

    document.querySelectorAll("#kuis .kartu-materi").forEach(kartu => {
        kartu.dataset.dijawab = "";

        kartu.querySelectorAll("button").forEach(tombol => {
            tombol.style.backgroundColor = "";
            tombol.style.color = "";
        });
    });

    document.getElementById("hasilKuis").innerHTML = "";
}
function bukaPakaian() {
    document.getElementById("materi").style.display = "none";
    document.getElementById("pakaian").style.display = "block";
}

function kembaliMateri() {
    document.getElementById("pakaian").style.display = "none";
    document.getElementById("materi").style.display = "block";
}
function sembunyikanSemuaMateri() {
    document.getElementById("materi").style.display = "none";
    document.getElementById("pakaian").style.display = "none";
    document.getElementById("rumah").style.display = "none";
    document.getElementById("tarian").style.display = "none";
    document.getElementById("makanan").style.display = "none";
    document.getElementById("alatmusik").style.display = "none";
    document.getElementById("lagu").style.display = "none";
    document.getElementById("wisata").style.display = "none";
}

function bukaRumah() {
    sembunyikanSemuaMateri();
    document.getElementById("rumah").style.display = "block";
}

function kembaliDariRumah() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}

function bukaTarian() {
    sembunyikanSemuaMateri();
    document.getElementById("tarian").style.display = "block";
}

function kembaliDariTarian() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}

function bukaMakanan() {
    sembunyikanSemuaMateri();
    document.getElementById("makanan").style.display = "block";
}

function kembaliDariMakanan() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}

function bukaAlatMusik() {
    sembunyikanSemuaMateri();
    document.getElementById("alatmusik").style.display = "block";
}

function kembaliDariAlatMusik() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}

function kembaliDariMateri() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}
document.querySelectorAll("button").forEach(function(tombol) {
    if (tombol.closest("#kuis")) return;

    tombol.addEventListener("click", function() {
        let suara = new Audio("audio/klik.mp3");
        suara.play();
    });
});
let musikAktif = true;

function toggleMusik() {
    let musik = document.getElementById("musikBeranda");
    let tombol = document.getElementById("tombolMusik");

    if (musik.paused) {
        musik.play();
        tombol.innerText = "♫ MATIKAN MUSIK";
    } else {
        musik.pause();
        tombol.innerText = "♫ HIDUPKAN MUSIK";
    }
}
function bukaLagu() {
    sembunyikanSemuaMateri();
    document.getElementById("lagu").style.display = "block";
}

function kembaliDariLagu() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}
function bukaWisata() {
    sembunyikanSemuaMateri();
    document.getElementById("wisata").style.display = "block";
}

function kembaliDariWisata() {
    sembunyikanSemuaMateri();
    document.getElementById("beranda").style.display = "none";
    document.getElementById("menu").style.display = "block";
}
function bukaLagu() {
    sembunyikanSemuaMateri();
    document.getElementById("lagu").style.display = "block";

    siapkanPemutarLagu();
}
// PEMUTAR LAGU DAERAH ACEH

let playerLaguAceh = null;
let laguYangDipilih = null;
let youtubeSiap = false;

// Menyiapkan YouTube API saat halaman lagu dibuka
function siapkanPemutarLagu() {

    if (window.YT && window.YT.Player) {
        buatPemutarLagu();
        return;
    }

    window.onYouTubeIframeAPIReady = function () {
        buatPemutarLagu();
    };

    if (!document.getElementById("youtube-api")) {
        let script = document.createElement("script");
        script.id = "youtube-api";
        script.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(script);
    }
}

// Membuat pemutar YouTube
function buatPemutarLagu() {

    if (playerLaguAceh) return;

    playerLaguAceh = new YT.Player("pemutarLagu", {
        width: "100%",
        height: "315",
        videoId: "raRdZfsEPnc",

        playerVars: {
            playsinline: 1,
            controls: 1,
            rel: 0
        },

        events: {
            onReady: function () {
                youtubeSiap = true;

                if (laguYangDipilih) {
                    playerLaguAceh.loadVideoById(laguYangDipilih);
                    laguYangDipilih = null;
                }
            }
        }
    });
}

// Tombol putar lagu
function putarLagu(id) {

    laguYangDipilih = id;

    if (!playerLaguAceh) {
        siapkanPemutarLagu();
        return;
    }

    if (youtubeSiap) {
        playerLaguAceh.loadVideoById(id);
        laguYangDipilih = null;
    }
}