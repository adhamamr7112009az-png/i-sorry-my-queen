const pass = "Thank you for everything";

function unlock(){

    let value = document
        .getElementById('password')
        .value;

    if(value === pass){

        document.getElementById("login")
            .style.display = "none";

        document.getElementById("main")
            .style.display = "block";

    }else{
        alert("❌ كلمة السر غلط");
    }
}


function createHeart(){

    let heart = document.createElement('div');

    heart.classList.add('heart');

    heart.innerHTML = '💜';

    heart.style.left =
        Math.random()*100 + 'vw';

    heart.style.animationDuration =
        (Math.random()*5+5) + 's';

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);
}

setInterval(createHeart,400);


// حفظ موضع الأغنية قبل الانتقال لصفحة الذكريات حتى تكمل من نفس الثانية
function openMemories() {
    const song = document.getElementById("loveSong");
    if (song) {
        try { localStorage.setItem("loveSongTime", String(song.currentTime || 0)); } catch (e) {}
    }
    window.location.href = "memories.html";
}

const mainSong = document.getElementById("loveSong");
if (mainSong) {
    mainSong.addEventListener("timeupdate", () => {
        try { localStorage.setItem("loveSongTime", String(mainSong.currentTime || 0)); } catch (e) {}
    });
}
