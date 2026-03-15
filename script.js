// Mengatur agar navigasi menyesuaikan saat di-scroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        // Saat di-scroll ke bawah, warna gradasi bisa dibuat sedikit lebih transparan atau tetap
        navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
    }
});

// Fungsi Interaktif untuk Tombol Pesan Online
function orderGoFood() {
    // Ini bisa diganti dengan link asli GoFood cafe Anda nantinya
    alert("Membuka aplikasi GoFood untuk Cafe Orange... 🛵🍔");
    // window.open('https://gofood.co.id/link-cafe-anda', '_blank');
}