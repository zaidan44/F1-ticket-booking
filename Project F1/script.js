let currentBg = 1;

const teams = {
 "Red Bull Racing":{color:"#1e3a8a",bg:"rbr1.jpg",logo:"rbr.png"},
 "Ferrari":{color:"#dc2626",bg:"gerobak1.jpg",logo:"gerobak.jpg"},
 "Mercedes":{color:"#14b8a6",bg:"merc1.jpg",logo:"merc.png"},
 "McLaren":{color:"#f97316",bg:"mcl1.jpg",logo:"mcl.jpeg"},
 "Aston Martin":{color:"#166534",bg:"amr1.jpg",logo:"amr.webp"},
 "Williams":{color:"#2f48ecff",bg:"williams1.jpeg",logo:"williams.webp"},
 "Racing Bulls":{color:"#8ecbdfff",bg:"rb1.jpg",logo:"rb.png"},
 "Alpine":{color:"#f22ad4ff",bg:"alpine1.avif",logo:"alpine.png"},
 "Haas F1 Team":{color:"#0d0e0dff",bg:"haas1.jpg",logo:"haas.png"},
 "Audi":{color:"#6f7170ff",bg:"audi1.jpg",logo:"audi.png"},
 "Cadillac":{color:"#b9c0bfff",bg:"cadillac1.webp",logo:"cadillac.jpg"}
};

const tracks = {
 monaco:"monaco.jpeg",
 silverstone:"silverstone.jpg",
 suzuka:"suzuka.jpg",
 monza:"monza.avif"
};

function crossFade(img){
 let a=document.getElementById("bg1");
 let b=document.getElementById("bg2");
 let top=currentBg===1?b:a;
 let bot=currentBg===1?a:b;
 top.style.backgroundImage=`url("assets/${img}")`;
 top.style.opacity=1;
 bot.style.opacity=0;
 currentBg=currentBg===1?2:1;
}

function changeTeam() {
    let t = document.getElementById("team").value;
    if (!t) return;

    let data = teams[t];
    let logo = document.getElementById("teamLogo");

    logo.style.opacity = "0";
    logo.style.transform = "scale(0.7)";

    setTimeout(() => {
        document.documentElement.style.setProperty("--team-color", data.color);

        logo.src = "assets/teams/" + data.logo;

        logo.style.opacity = "1";
        logo.style.transform = "scale(1)";
    }, 300);

    crossFade("teams/" + data.bg);
}

function changeTrack(){
 let t=document.getElementById("track").value;
 if(t) crossFade("tracks/"+tracks[t]);
}

function showPage(p){
 document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"));
 document.getElementById(p).classList.add("active");
}

function calculate(){
    let seat = document.getElementById("seat").value;
    let qty = Number(document.getElementById("qty").value);
    let currency = document.getElementById("currency").value;

    let usd = { VIP:500, Grandstand:250, Paddock:1000 }[seat];
    let total = usd * qty;

    if(currency === "IDR"){
        total = total * 16000;
        document.getElementById("total").innerText =
            "Rp " + total.toLocaleString("id-ID");
    } else {
        document.getElementById("total").innerText =
            "$ " + total.toLocaleString("en-US");
    }
}
