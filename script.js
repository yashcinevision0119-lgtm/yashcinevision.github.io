
// YASHCINEVISION - WEBSITE INTERACTIONS

// THEME SWITCHING

const themeButton = document.getElementById("themeToggle");

const themes = ["dark", "vintage", "light"];

let currentTheme = 0;

themeButton.addEventListener("click", function () {

    currentTheme = (currentTheme + 1) % themes.length;

    const selectedTheme = themes[currentTheme];

    if (selectedTheme === "dark") {
        document.body.removeAttribute("data-theme");
    } else {
        document.body.setAttribute("data-theme", selectedTheme);
    }

    localStorage.setItem("yashcinevision-theme", selectedTheme);

});

// REMEMBER USER'S THEME

const savedTheme = localStorage.getItem("yashcinevision-theme");

if (savedTheme && themes.includes(savedTheme)) {

    if (savedTheme === "dark") {
        document.body.removeAttribute("data-theme");
        currentTheme = 0;
    } else {
        document.body.setAttribute("data-theme", savedTheme);
        currentTheme = themes.indexOf(savedTheme);
    }

}

// GALLERY FOUNDATION

const gallery = document.getElementById("photoGallery");

console.log("YASHCINEVISION website loaded successfully!");
console.log("Photography gallery is ready for integration.");
