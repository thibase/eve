// Create floating hearts
function createHearts() {
    const heartsContainer = document.querySelector('.hearts');
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heartsContainer.appendChild(heart);
    }
}

// ============================================
// 📷 รูปภาพ 📷
// ============================================
// ใส่ชื่อไฟล์รูปภาพหรือ URL รูปภาพที่นี่
// 
// ถ้ารูปอยู่ในโฟลเดอร์เดียวกับ index.html:
//   const BIRTHDAY_IMAGE_URL = 'image.jpg';
//   หรือ: const BIRTHDAY_IMAGE_URL = './image.jpg';
//
// ถ้ารูปอยู่ในโฟลเดอร์ย่อย:
//   const BIRTHDAY_IMAGE_URL = './images/birthday.jpg';
//   หรือ: const BIRTHDAY_IMAGE_URL = 'images/photo.png';
//
// หรือใช้ URL จากอินเทอร์เน็ต:
//   const BIRTHDAY_IMAGE_URL = 'https://example.com/image.jpg';
// ============================================
const BIRTHDAY_IMAGE_URL = './eve.jpg'; // ⬅️ ใส่ชื่อไฟล์หรือ URL รูปภาพที่นี่! (เช่น 'image.jpg' หรือ './images/photo.jpg')

// ============================================
// 💌 ข้อความอวยพร 💌
// ============================================
// ใส่ข้อความอวยพรที่นี่
// ============================================
const BIRTHDAY_MESSAGE = `Happy Birthday To Eve ! 🎂
ขอให้มีความสุขมากๆ สุขภาพแข็งแรง
มีแต่เรื่องดีๆ เข้ามาในชีวิต
และขอให้สมหวังในสิ่งที่ตั้งใจไว้ทุกอย่าง
ขอให้เป็นอายุ23ที่ดี eiei 
`; // ⬅️ ใส่ข้อความอวยพรที่นี่!

// ตั้งค่าข้อความอวยพร
const messageInput = document.getElementById('messageInput');
const headerImageContainer = document.getElementById('headerImageContainer');

// Audio Player Controls
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.getElementById('progressBar');
const audioProgress = document.getElementById('audioProgress');
const volumeSlider = document.getElementById('volumeSlider');
const volumeUpBtn = document.getElementById('volumeUpBtn');
const volumeDownBtn = document.getElementById('volumeDownBtn');
const currentTimeDisplay = document.getElementById('currentTime');
const totalTimeDisplay = document.getElementById('totalTime');

// Format time to mm:ss
function formatTime(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Play/Pause functionality
playPauseBtn.addEventListener('click', () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playPauseBtn.querySelector('.play-icon').style.display = 'none';
        playPauseBtn.querySelector('.pause-icon').style.display = 'inline';
    } else {
        audioPlayer.pause();
        playPauseBtn.querySelector('.play-icon').style.display = 'inline';
        playPauseBtn.querySelector('.pause-icon').style.display = 'none';
    }
});

// Update progress bar and time
audioPlayer.addEventListener('timeupdate', () => {
    if (audioPlayer.duration) {
        const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBar.value = percent;
        audioProgress.style.width = percent + '%';
        currentTimeDisplay.textContent = formatTime(audioPlayer.currentTime);
    }
});

// Update total time when metadata is loaded
audioPlayer.addEventListener('loadedmetadata', () => {
    if (audioPlayer.duration) {
        totalTimeDisplay.textContent = formatTime(audioPlayer.duration);
    }
});

audioPlayer.addEventListener('durationchange', () => {
    if (audioPlayer.duration) {
        totalTimeDisplay.textContent = formatTime(audioPlayer.duration);
    }
});

// Seek when clicking on progress bar
progressBar.addEventListener('input', (e) => {
    if (audioPlayer.duration) {
        const percent = e.target.value;
        audioPlayer.currentTime = (percent / 100) * audioPlayer.duration;
        audioProgress.style.width = percent + '%';
    }
});

// Volume controls
volumeSlider.addEventListener('input', (e) => {
    const volume = e.target.value / 100;
    audioPlayer.volume = volume;
    updateVolumeIcons(volume);
});

volumeUpBtn.addEventListener('click', () => {
    let newVolume = Math.min(1, audioPlayer.volume + 0.1);
    audioPlayer.volume = newVolume;
    volumeSlider.value = newVolume * 100;
    updateVolumeIcons(newVolume);
});

volumeDownBtn.addEventListener('click', () => {
    let newVolume = Math.max(0, audioPlayer.volume - 0.1);
    audioPlayer.volume = newVolume;
    volumeSlider.value = newVolume * 100;
    updateVolumeIcons(newVolume);
});

function updateVolumeIcons(volume) {
    if (volume === 0) {
        volumeUpBtn.textContent = '🔇';
        volumeDownBtn.textContent = '🔇';
    } else if (volume < 0.5) {
        volumeUpBtn.textContent = '🔉';
        volumeDownBtn.textContent = '🔉';
    } else {
        volumeUpBtn.textContent = '🔊';
        volumeDownBtn.textContent = '🔊';
    }
}

// When audio ends
audioPlayer.addEventListener('ended', () => {
    playPauseBtn.querySelector('.play-icon').style.display = 'inline';
    playPauseBtn.querySelector('.pause-icon').style.display = 'none';
    progressBar.value = 0;
    audioProgress.style.width = '0%';
});

// Initialize volume
audioPlayer.volume = 1;
volumeSlider.value = 100;

// Confetti animation
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    confettiContainer.innerHTML = '';
    
    const colors = ['#ff69b4', '#ffb3d9', '#ffc8e5', '#ff9ec7', '#ff85b3'];
    
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        confettiContainer.appendChild(confetti);
    }
    
    setTimeout(() => {
        confettiContainer.innerHTML = '';
    }, 5000);
}

// Create confetti on click
document.addEventListener('click', (e) => {
    if (e.target.closest('.birthday-card')) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '8px';
    sparkle.style.height = '8px';
    sparkle.style.background = '#ff69b4';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.boxShadow = '0 0 15px #ff69b4, 0 0 30px #ffb3d9';
    sparkle.style.animation = 'sparkleAnim 0.8s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 800);
}

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleAnim {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: scale(3) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ตั้งค่าเมื่อโหลดหน้า
window.addEventListener('load', () => {
    // ตั้งค่ารูปภาพใน header (แทนที่เค้ก)
    if (BIRTHDAY_IMAGE_URL && BIRTHDAY_IMAGE_URL.trim() && headerImageContainer) {
        const img = document.createElement('img');
        img.src = BIRTHDAY_IMAGE_URL.trim();
        img.alt = 'Birthday Image';
        img.className = 'header-birthday-image';
        img.onerror = () => {
            headerImageContainer.innerHTML = '<p style="color: white; text-align: center;">ไม่สามารถโหลดรูปภาพได้</p>';
        };
        headerImageContainer.appendChild(img);
    }
    
    // ตั้งค่าข้อความอวยพร
    if (BIRTHDAY_MESSAGE && messageInput) {
        messageInput.textContent = BIRTHDAY_MESSAGE;
    }
    
    // Create hearts
    createHearts();
    
    // Initial confetti
    setTimeout(() => {
        createConfetti();
    }, 500);
});

// Auto-create confetti periodically
setInterval(() => {
    if (Math.random() > 0.7) {
        createConfetti();
    }
}, 10000);
