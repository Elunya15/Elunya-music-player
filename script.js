const btn = document.getElementById('color-btn');

const bodys = document.body;



// クリックするたびに背景色をランダムに変える

btn.addEventListener('click', () => {

    const randomColor = `hsl(${Math.random() * 360}, 70%, 80%)`;

    body.style.background = randomColor;

});

// --- データの準備 ---
const songs = [
    { 
        title: "蜜月アン・ドゥ・トロワ", 
        artist: "DAZBEE", 
        url: "https://youtu.be/8-62aIc0nQ8?si=gMg1uHtGzJSTjlCK",
        videoId: "8-62aIc0nQ8",
        color: "#FFC0CB"
    },
    { 
        title: "VVS", 
        artist: "naqse × ローレン・イロアス", 
        url: "https://youtu.be/603ELd2HJ_I?si=POSGEqpu2pUYKg_t",
        videoId: "603ELd2HJ_I",
        color: "#DB7093"
    },
    { 
        title: "IT'SYOU feat keshi", 
        artist: "MAX",
        url: "https://youtu.be/zWxuc8L0W_Y?si=HlwFSwmhf3N-MxOk",
        videoId: "zWxuc8L0W_Y",
        color: "#B22222"
    }
];

let currentIndex = 0;

// --- 要素の取得 ---
const themeBtn = document.getElementById('color-btn'); 
const nextBtn = document.getElementById('next-btn');
const songTitleText = document.querySelector('.song-title');
const youtubeLink = document.getElementById('youtube-link');
const youtubeThumb = document.getElementById('youtube-thumb');
const body = document.body;

// --- 1. 背景色だけを変える命令 ---
themeBtn.addEventListener('click', () => {
    const randomColor = `hsl(${Math.random() * 360}, 70%, 80%)`;
    body.style.backgroundColor = randomColor;
});

// --- 2. すべて（曲・色・リンク・サムネ）を同時に変える命令 ---
nextBtn.addEventListener('click', () => {
    // インデックスを1回だけ更新
    currentIndex = (currentIndex + 1) % songs.length;
    const currentSong = songs[currentIndex];

    // 曲名とアーティストを更新
    songTitleText.innerText = `${currentSong.title} / ${currentSong.artist}`;
    songTitleText.style.color = currentSong.color;

    // YouTubeリンクの更新
    youtubeLink.href = currentSong.url;
    youtubeLink.style.color = currentSong.color;
    youtubeLink.style.borderColor = currentSong.color;

    // サムネイルの更新
    if (currentSong.videoId) {
        youtubeThumb.src = `https://img.youtube.com/vi/${currentSong.videoId}/mqdefault.jpg`;
        youtubeThumb.style.display = 'block';
    }

    // アニメーションの再起動
    songTitleText.style.animation = 'none';
    songTitleText.offsetHeight; 
    songTitleText.style.animation = 'flash 0.5s';
});

// 最初にページを開いた時に表示をリセット
const init = () => {
    const s = songs[0];
    songTitleText.innerText = `${s.title} / ${s.artist}`;
    songTitleText.style.color = s.color;
    youtubeLink.href = s.url;
    youtubeThumb.src = `https://img.youtube.com/vi/${s.videoId}/mqdefault.jpg`;
    youtubeThumb.style.display = 'block';
};
init();