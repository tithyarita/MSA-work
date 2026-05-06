const clickSound = document.getElementById('clickSound');

// Timer
let timerRunning = false;
let timerInterval;
let totalSeconds = 0;

// Pages
const mainPage = document.getElementById('mainPage');
const secondPage = document.getElementById('secondPage');
const thirdPage = document.getElementById('thirdPage');
const fourthPage = document.getElementById('fourthPage');
const imageSelectPage = document.getElementById('imageSelectPage');

// Modal
const workConfirmModal = document.getElementById('workConfirmModal');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Audio for images
let imageMusic = new Audio();
const imageMusicMap = {
    "img/img1.gif": "song/m8.mp3", 
    "img/img2.gif": "song/m1.mp3",
    "img/img3.gif": "song/m2.mp3",
    "img/img4.gif": "song/m3.mp3",
    "img/img5.gif": "song/m4.mp3",
    "img/img6.gif": "song/m5.mp3",
    "img/img7.gif": "song/m6.mp3",
    "img/img8.gif": "song/m7.mp3",
    "img/img9.gif": "song/m6.mp3",
    "img/img10.gif": "song/m9.mp3",
    "img/img11.gif": "song/m5.mp3",
    "img/img12.gif": "song/m9.mp3",
    "img/img13.gif": "song/m3.mp3"
};

// Play music for selected image (looped)
function playImageMusic(imgSrc) {
    if (!imageMusic.paused) {
        imageMusic.pause();
        imageMusic.currentTime = 0;
    }
    if (imageMusicMap[imgSrc]) {
        imageMusic.src = imageMusicMap[imgSrc];
        imageMusic.loop = true; // loop the music
        imageMusic.play();
    }
}

// Populate hour/minute selects
const hourSelect = document.getElementById('hourSelect');
const minuteSelect = document.getElementById('minuteSelect');
for (let i = 0; i <= 24; i++) hourSelect.innerHTML += `<option value="${i.toString().padStart(2,'0')}">${i.toString().padStart(2,'0')}</option>`;
for (let i = 0; i <= 59; i++) minuteSelect.innerHTML += `<option value="${i.toString().padStart(2,'0')}">${i.toString().padStart(2,'0')}</option>`;
hourSelect.addEventListener("change", () => clickSound.play());
minuteSelect.addEventListener("change", () => clickSound.play());

// ------------------ Page Navigation ------------------
document.getElementById('startBtn').onclick = () => {
    clickSound.play();
    if (timerRunning) {
        workConfirmModal.style.display = 'flex';
        return;
    }
    mainPage.style.display = 'none';
    secondPage.style.display = 'flex';
};

document.getElementById('setTimeBtn').onclick = () => {
    clickSound.play();
    secondPage.style.display = 'none';
    thirdPage.style.display = 'flex';
};

document.getElementById('cancelTimeBtn').onclick = () => {
    clickSound.play();
    thirdPage.style.display = 'none';
    secondPage.style.display = 'flex';
};

// ------------------ Timer Setup ------------------
document.getElementById('confirmTimeBtn').onclick = () => {
    clickSound.play();
    const hour = parseInt(hourSelect.value);
    const minute = parseInt(minuteSelect.value);
    totalSeconds = hour * 3600 + minute * 60;
    timerRunning = true;

    thirdPage.style.display = 'none';
    fourthPage.style.display = 'flex';

    // Play default image music
    playImageMusic("img/img1.gif");

    // Start countdown
    const timerElement = document.querySelector('#fourthPage .timer');
    function updateTimerDisplay() {
        const h = Math.floor(totalSeconds / 3600).toString().padStart(2,'0');
        const m = Math.floor((totalSeconds % 3600)/60).toString().padStart(2,'0');
        const s = (totalSeconds % 60).toString().padStart(2,'0');
        timerElement.textContent = `${h}:${m}:${s}`;
    }

    updateTimerDisplay();

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerRunning = false;
            alert("Time's up! Take a break!");
        }
    }, 1000);
};

// ------------------ Image Selection ------------------
function openImageSelect() {
    clickSound.play();
    fourthPage.style.display = 'none';
    imageSelectPage.style.display = 'flex';
}

function backToFourth() {
    clickSound.play();
    imageSelectPage.style.display = 'none';
    fourthPage.style.display = 'flex';
}

function selectImage(imgSrc) {
    clickSound.play();
    document.getElementById('selectedImage').src = imgSrc;
    playImageMusic(imgSrc);
    backToFourth();
}

// Back button in image select page
document.getElementById('backFromSelectBtn').onclick = backToFourth;

// ------------------ Finish Button ------------------
const finishBtn = document.getElementById('finishbtn');
finishBtn.onclick = () => {
    clickSound.play();
    if (timerRunning && totalSeconds > 0) {
        workConfirmModal.style.display = 'flex';
    } else {
        closeAll(true);
    }
};

// ------------------ Modal Buttons ------------------
yesBtn.onclick = () => closeAll(true);
noBtn.onclick = () => workConfirmModal.style.display = 'none';

// ------------------ Close/Exit ------------------
function stopAllAudio() {
    clickSound.pause();
    clickSound.currentTime = 0;
    if (imageMusic) {
        imageMusic.pause();
        imageMusic.currentTime = 0;
    }
}

function closeAll(tryClose = false) {
    clickSound.play();

    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRunning = false;
    }

    stopAllAudio();

    const pages = ['mainPage', 'secondPage', 'thirdPage', 'fourthPage', 'imageSelectPage', 'workConfirmModal'];
    pages.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    if (tryClose) {
        setTimeout(() => {
            window.open('', '_self');
            window.close();
        }, 100);
    }
}

// Ensure audio stops if user closes tab/window
window.addEventListener('beforeunload', stopAllAudio);
