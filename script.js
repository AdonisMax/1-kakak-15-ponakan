
// Mengambil tombol menu
const menuToggle = document.getElementById("menuToggle");

// Mengambil navigasi
const navMenu = document.getElementById("navMenu");

// Membuka dan menutup menu mobile
menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("show");
});

// Menutup menu setelah salah satu navigasi diklik
const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("show");
    });
});
