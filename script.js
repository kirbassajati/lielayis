let paperIndex = 0;

const messages = [
    "Selamat menempuh hidupmu yang baru, teteh 🤍",
    "Semoga jiwa ragamu dan sekeluarga selalu diberi-Nya bahagia 🌷",
    "Semoga dirimu selalu dikelilingi cinta yang tiada habisnya 💗",
    "Semoga segera diberi-Nya momongan 🤍"
];

const welcomePage = document.getElementById("welcomePage");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");

const envelope = document.getElementById("envelope");
const paper = document.getElementById("paper");
const bgm = document.getElementById("bgm");

welcomePage.onclick = function(){
    welcomePage.classList.remove("active");
    page1.classList.add("active");
};

envelope.onclick = function(){
    playMusic();
    envelope.classList.add("open");
    paper.classList.add("show");
};

document.getElementById("nextPaperBtn").onclick = function(){
    playMusic();

    envelope.classList.add("open");
    paper.classList.add("show");

    paperIndex++;

    if(paperIndex >= messages.length){
        paperIndex = 0;
    }

    paper.textContent = messages[paperIndex];
};

document.getElementById("goDislikeBtn").onclick = function(){
    paper.classList.remove("show");
    envelope.classList.remove("open");

    page1.classList.remove("active");
    page2.classList.add("active");

    document.body.className = "page2";
};

document.getElementById("goKesanBtn").onclick = function(){
    page2.classList.remove("active");
    page3.classList.add("active");

    document.body.className = "page3";
};

document.getElementById("goEndBtn").onclick = function(){
    page3.classList.remove("active");
    page4.classList.add("active");

    document.body.className = "page4";
};

document.getElementById("sendWaBtn").onclick = function(){
    const pesan = document.getElementById("replyText").value;

    if(pesan.trim() === ""){
        alert("Tulis pesan dulu ya Teh 🤍");
        return;
    }

    const nomorAyis = "6285199257042";
    const teks = "Halo Ayis 🤍\n\n" + pesan;

    window.open(
        `https://wa.me/${nomorAyis}?text=${encodeURIComponent(teks)}`,
        "_blank"
    );
};

function playMusic(){
    if(bgm){
        bgm.play().catch(function(){});
    }
}