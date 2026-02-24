// Atur tanggal pernikahan di sini (Format: Tahun-Bulan-Tanggal Jam:Menit:Detik)
// Ingat: Bulan dimulai dari 0 (Januari) sampai 11 (Desember) jika pakai new Date(y,m,d), 
// tapi string lebih aman.
const weddingDate = new Date("Feb 20, 2027 08:00:00").getTime();

const countdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Hitung waktu
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Tampilkan hasil di HTML
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    // Jika waktu habis
    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countdown").innerHTML = "<h2>Acara Telah Dimulai!</h2>";
    }
}, 1000);