
// ======================================
// YASHCINEVISION - WEBSITE INTERACTIONS
// ======================================


// 1. THEME SWITCHING

const themeButton = document.getElementById("themeToggle");

const themes = ["dark", "vintage", "light"];

let currentTheme = localStorage.getItem("yash-theme") || "dark";

function applyTheme(theme) {

    document.body.setAttribute("data-theme", theme);

    currentTheme = theme;

    localStorage.setItem("yash-theme", theme);

    if (themeButton) {
        themeButton.textContent =
            theme.charAt(0).toUpperCase() + theme.slice(1) + " Theme";
    }
}

applyTheme(currentTheme);

if (themeButton) {

    themeButton.addEventListener("click", () => {

        const currentIndex = themes.indexOf(currentTheme);

        const nextIndex = (currentIndex + 1) % themes.length;

        applyTheme(themes[nextIndex]);

    });

}


// 2. CINEMATIC LOADING SCREEN

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("loader-hidden");

        }, 700);

    }

});


// 3. PHOTO GALLERY

const photoGrid = document.getElementById("photoGrid");

// Add your photograph image URLs here later.
const photos = [];

function loadGallery() {

    if (!photoGrid) return;

    // Pinterest widget is present
    const pinterestWidget = photoGrid.querySelector(
        '[data-pin-do="embedUser"]'
    );

    if (pinterestWidget) {
        return;
    }

    photoGrid.innerHTML = `
        <div class="gallery-empty">
            <p>YOUR VISUAL WORLD</p>
            <span>Photography collection coming soon.</span>
        </div>
    `;

}

    photos.forEach((photo, index) => {

        const image = document.createElement("img");

        image.src = photo;
        image.alt = "YASHCINEVISION photograph";
        image.loading = "lazy";

        image.classList.add("gallery-image");

        image.style.animationDelay = `${index * 100}ms`;

        image.addEventListener("click", () => {
            openViewer(photo);
        });

        photoGrid.appendChild(image);

    });

}

loadGallery();


// 4. FULLSCREEN PHOTO VIEWER

const photoViewer = document.getElementById("photoViewer");

const viewerImage = document.getElementById("viewerImage");

const closeViewer = document.getElementById("closeViewer");

function openViewer(photo) {

    if (!photoViewer || !viewerImage) return;

    viewerImage.src = photo;

    photoViewer.classList.add("active");

    document.body.style.overflow = "hidden";

}

function hideViewer() {

    if (!photoViewer) return;

    photoViewer.classList.remove("active");

    document.body.style.overflow = "";

}

if (closeViewer) {

    closeViewer.addEventListener("click", hideViewer);

}

if (photoViewer) {

    photoViewer.addEventListener("click", (event) => {

        if (event.target === photoViewer) {
            hideViewer();
        }

    });

}

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        hideViewer();
    }

});


// 5. SMOOTH REVEAL ANIMATIONS

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".hero, .section-heading, .about-section"
).forEach((element) => {

    element.classList.add("reveal");

    observer.observe(element);

});


// WEBSITE READY

console.log("YASHCINEVISION is ready.");

