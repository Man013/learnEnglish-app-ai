
const themeButton = document.getElementById("themeButton");
const startButton = document.getElementById("startButton");
const robotAvatar = document.getElementById("robotAvatar");

// Gestion du thème
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");

    themeButton.textContent = darkMode
        ? "☀️ Mode clair"
        : "🌙 Mode sombre";

    localStorage.setItem(
        "learnenglish-theme",
        darkMode ? "dark" : "light"
    );
});

// Restaurer le thème
const savedTheme = localStorage.getItem("learnenglish-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "☀️ Mode clair";
}

// Bouton de démarrage provisoire
startButton.addEventListener("click", () => {
    alert("Bienvenue sur LearnEnglish App AI ! Notre professeur arrive bientôt.");

    robotAvatar.textContent = "👋";
});
