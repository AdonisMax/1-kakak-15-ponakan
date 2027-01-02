

/* =====================================
   GLOBAL SCROLL REVEAL
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(`
        .category-card,
        .villa-card,
        .simple-section,
        .catalog-section,
        .detail-information,
        .page-hero,
        .section-heading,
        .villa-photo,
        .detail-photo,
        .villa-info,
        .footer
    `);

    // Jika browser tidak mendukung observer,
    // tampilkan semua elemen secara normal.
    if (!("IntersectionObserver" in window)) {
        return;
    }

    revealElements.forEach(function (element, index) {

        element.classList.add("fade-in-up", "will-reveal");

        if (
            element.classList.contains("category-card") ||
            element.classList.contains("villa-card")
        ) {
            element.style.transitionDelay =
                (index % 3) * 100 + "ms";
        }

    });

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");
                entry.target.classList.remove("will-reveal");

                observer.unobserve(entry.target);

            }

            });

        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

});


/* =====================================
   CENTRAL WEBSITE NAVIGATION
===================================== */

// DAFTAR KOLEKSI WEBSITE
// Jika ada destinasi baru, tambahkan di sini.


const collections = [
    {
        name: "Trip Jogja",
        file: "trip-jogja.html",
        description: "Homestay, transportasi dan petualangan kota."
    },
    {
        name: "Glamping",
        file: "glamping.html",
        description: "Cabin, tenda dan pengalaman di alam terbuka."
    },
    {
        name: "Trip Solo",
        file: "trip-solo.html",
        description: "Wisata kota, kuliner, cafe dan pengalaman menarik di Solo."
    },
    {
        name: "Gunung Kembang",
        file: "gunung-kembang.html",
        description: "Gunung Kembang 2.340 MDPL via Lengkong."
    },
    {
        name: "Stand Up Paddle",
        file: "stand-up-paddle.html",
        description: "Referensi aktivitas stand up paddle di berbagai lokasi."
    },
    {
        name: "Rafting",
        file: "rafting.html",
        description: "Referensi aktivitas rafting di berbagai lokasi."
    },
    {
        name: "Canyoning",
        file: "canyoning.html",
        description: "Referensi aktivitas canyoning di berbagai lokasi."
    },
    {
        name: "Gunung Slamet",
        file: "gunung-slamet.html",
        description: "Gunung Slamet 3.428 MDPL via Permadi Guci."
    }
];


/* =====================================
   HOME COLLECTION CARDS
===================================== */

const categoryGrid = document.getElementById("categoryGrid");

if (categoryGrid) {
    categoryGrid.innerHTML = collections.map(function (item) {
        return `
            <a href="${item.file}" class="category-card">
                <span>${String(collections.indexOf(item) + 1).padStart(2, "0")} / COLLECTION</span>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <strong>EXPLORE →</strong>
            </a>
        `;
    }).join("");
}


/* =====================================
   MEMBUAT MENU OTOMATIS
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    // Menentukan halaman yang sedang dibuka
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const collectionLinks = collections.map(function (item, index) {

        const activeClass =
            currentPage === item.file ? "active" : "";

        const number = String(index + 1).padStart(2, "0");

        return `
            <a href="${item.file}" class="${activeClass}">
                ${number} — ${item.name}
            </a>
        `;

    }).join("");


    // Mengisi hamburger menu
    navMenu.innerHTML = `
        <p class="menu-label">MAIN MENU</p>

        <a href="index.html"
        class="${currentPage === "index.html" ? "active" : ""}">
            Home
        </a>

        <a href="index.html#upcoming">
            Upcoming Schedule
        </a>

        <p class="menu-label">OUR COLLECTIONS</p>

        ${collectionLinks}
    `;



    /* =====================================
       MENU INTERACTION
    ===================================== */

    // Membuat lapisan gelap
    const menuOverlay = document.createElement("div");
    menuOverlay.className = "menu-overlay";
    document.body.appendChild(menuOverlay);

    // Membuka menu
    function openMenu() {
        navMenu.classList.add("show");
        menuOverlay.classList.add("show");
        menuToggle.textContent = "×";
        menuToggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-open");
    }

    // Menutup menu
    function closeMenu() {
        navMenu.classList.remove("show");
        menuOverlay.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    // Klik tombol hamburger
    menuToggle.addEventListener("click", function () {
        if (navMenu.classList.contains("show")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Klik area gelap
    menuOverlay.addEventListener("click", closeMenu);

    // Klik link navigasi
    navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // Tombol Escape
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

}


/* =====================================
   FAMILY HEADS — CLICK SURPRISE
===================================== */

document.querySelectorAll(".photo-sticker").forEach(function (head) {

    head.addEventListener("click", function () {

        head.classList.remove("is-surprised");

        // Memulai ulang animasi setiap kali diklik
        void head.offsetWidth;

        head.classList.add("is-surprised");

        setTimeout(function () {
            head.classList.remove("is-surprised");
        }, 600);

    });

});
