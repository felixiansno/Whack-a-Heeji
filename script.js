// Variabel DOM
const scoreDisplay = document.getElementById('score');
const timeLeftDisplay = document.getElementById('time-left');
const startButton = document.getElementById('start-button');
const gameGrid = document.querySelector('.game-grid');
const holes = document.querySelectorAll('.hole');
const gameMessage = document.getElementById('game-message');

// Variabel Game State
let score = 0;
let timeLeft = 30; // Waktu dalam detik
let hitHoleIndex = -1; // Indeks kotak yang menyala saat ini
let gameInterval;
let timerInterval;

// Fungsi untuk memilih kotak secara acak
function randomHole() {
    // 1. Hapus kelas 'active' dari semua kotak
    holes.forEach(hole => {
        hole.classList.remove('active');
    });

    // 2. Pilih kotak baru secara acak
    const randomIndex = Math.floor(Math.random() * 9);
    const selectedHole = holes[randomIndex];

    // 3. Tambahkan kelas 'active' ke kotak yang dipilih
    selectedHole.classList.add('active');

    // 4. Simpan indeks kotak yang menyala
    hitHoleIndex = randomIndex;
}

// Fungsi untuk menggerakkan kotak secara acak
function moveHeeji() {
    // Set interval untuk memanggil randomHole setiap 750ms
    gameInterval = setInterval(randomHole, 750);
}

// Fungsi hitung mundur
function countDown() {
    timeLeft--;
    timeLeftDisplay.textContent = timeLeft;

    if (timeLeft === 0) {
        clearInterval(timerInterval);
        clearInterval(gameInterval);
        gameMessage.textContent = `Waktu Habis! Skor Akhir Anda: ${score} poin! Keren!`;
        startButton.disabled = false; // Aktifkan tombol untuk bermain lagi
        startButton.textContent = 'Main Lagi?';
        
        // Hapus kotak yang menyala setelah game berakhir
        holes.forEach(hole => {
            hole.classList.remove('active');
        });
    }
}

// Fungsi penanganan klik pada kotak
holes.forEach(hole => {
    hole.addEventListener('click', () => {
        // Cek apakah klik dilakukan pada kotak yang aktif
        // Perhatikan bahwa data-index dalam HTML adalah string
        const clickedIndex = parseInt(hole.getAttribute('data-index'));

        if (clickedIndex === hitHoleIndex && timeLeft > 0) {
            score++; // Tambah skor
            scoreDisplay.textContent = score;

            // Hapus kelas active dan atur ulang hitHoleIndex agar tidak bisa diklik dua kali
            hole.classList.remove('active');
            hitHoleIndex = -1;

            // Secara opsional: tampilkan pesan sebentar
            gameMessage.textContent = "HYPE BOY! +1 Poin!";
        } else if (timeLeft > 0) {
            // Klik kotak yang salah
            gameMessage.textContent = "Ouch! Salah sasaran!";
        }
    });
});

// Fungsi utama untuk memulai game
function startGame() {
    // Reset state
    score = 0;
    timeLeft = 30;
    scoreDisplay.textContent = score;
    timeLeftDisplay.textContent = timeLeft;
    gameMessage.textContent = "Whack! Whack! Whack!";
    startButton.disabled = true; // Nonaktifkan tombol saat game berjalan

    // Bersihkan interval yang mungkin ada sebelumnya
    clearInterval(gameInterval);
    clearInterval(timerInterval);
    
    // Mulai timer
    timerInterval = setInterval(countDown, 1000);

    // Mulai pergerakan Heeji
    moveHeeji();
}

// Event listener untuk tombol mulai
startButton.addEventListener('click', startGame);

// Inisialisasi awal
gameMessage.textContent = "Siap untuk bertemu NewJeans di era Hype Boy?";