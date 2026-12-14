
/* =========================================
   LEARNENGLISH APP AI
   APPLICATION JAVASCRIPT
   ========================================= */

// Récupération des éléments
const themeButton = document.getElementById("themeButton");
const startButton = document.getElementById("startButton");
const robotAvatar = document.getElementById("robotAvatar");


/* =========================================
   GESTION DU THÈME
   ========================================= */

// Fonction pour appliquer le thème
function applyTheme(theme) {

    const darkMode = theme === "dark";

    document.body.classList.toggle("dark", darkMode);

    // Icône uniquement
    themeButton.textContent = darkMode ? "☀" : "☾";

    // Accessibilité
    themeButton.setAttribute(
        "aria-label",
        darkMode
            ? "Activer le thème clair"
            : "Activer le thème sombre"
    );

    themeButton.setAttribute(
        "title",
        darkMode
            ? "Activer le thème clair"
            : "Activer le thème sombre"
    );

    themeButton.setAttribute(
        "aria-pressed",
        String(darkMode)
    );

    // Mémoriser le choix
    localStorage.setItem(
        "learnenglish-theme",
        theme
    );
}


// Restaurer le thème enregistré
const savedTheme = localStorage.getItem("learnenglish-theme");

applyTheme(savedTheme === "dark" ? "dark" : "light");


// Écouter le clic sur le bouton
themeButton.addEventListener("click", () => {

    const darkMode = document.body.classList.contains("dark");

    applyTheme(darkMode ? "light" : "dark");

});


/* =========================================
   BOUTON COMMENCER À APPRENDRE
   ========================================= */

startButton.addEventListener("click", () => {

    alert(
        "Bienvenue sur LearnEnglish App AI !\n\n" +
        "Ton professeur intelligent se prépare à te recevoir. " +
        "L'espace d'apprentissage sera bientôt disponible."
    );

    // Animation de bienvenue du professeur
    robotAvatar.textContent = "👋";

    robotAvatar.setAttribute(
        "aria-label",
        "Ton professeur virtuel te salue"
    );

});
