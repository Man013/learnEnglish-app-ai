import { auth, db } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

/* =========================================
   LEARNENGLISH APP AI
   APPLICATION JAVASCRIPT
   ========================================= */

// Récupération des éléments
const themeButton = document.getElementById("themeButton");
const startButton = document.getElementById("startButton");
const robotAvatar = document.getElementById("robotAvatar");

const learningSection = document.getElementById("learningSection");
const closeLearning = document.getElementById("closeLearning");

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

// TABLEAU DE BORD DE L'ÉLÈVE
const dashboardSection = document.getElementById("dashboardSection");
const dashboardLogoutButton = document.getElementById("dashboardLogoutButton");
const openChatFromDashboard = document.getElementById("openChatFromDashboard");

// NAVIGATION DU TABLEAU DE BORD
const dashboardNavigation = document.getElementById("dashboardNavigation");

const dashboardCourses = document.getElementById("dashboardCourses");
const dashboardLibrary = document.getElementById("dashboardLibrary");
const dashboardExercises = document.getElementById("dashboardExercises");
const dashboardSkills = document.getElementById("dashboardSkills");

// Sections de la page d'accueil
const homeSection = document.getElementById("home");
const featuresSection = document.getElementById("features");
const librarySection = document.getElementById("library");

// AFFICHER LE TABLEAU DE BORD
function showDashboard() {
    homeSection.hidden = true;
    featuresSection.hidden = true;
    librarySection.hidden = true;
    learningSection.hidden = true;

    dashboardSection.hidden = false;

    dashboardSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// AFFICHER UNE SECTION DU TABLEAU DE BORD
function showDashboardSection(sectionToShow) {

    // Masquer les sections du tableau de bord
    dashboardCourses.hidden = true;
    dashboardLibrary.hidden = true;
    dashboardExercises.hidden = true;
    dashboardSkills.hidden = true;

    // Afficher la section sélectionnée
    sectionToShow.hidden = false;

    sectionToShow.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// NAVIGATION ENTRE LES RUBRIQUES DU TABLEAU DE BORD
dashboardNavigation.addEventListener("click", (event) => {

    const link = event.target.closest("a");

    if (!link) return;

    event.preventDefault();

    // Retirer la sélection de tous les menus
    dashboardNavigation.querySelectorAll("a").forEach(item => {
        item.classList.remove("active");
    });

    // Sélectionner le menu cliqué
    link.classList.add("active");

    // Afficher la rubrique correspondante
    const destination = link.getAttribute("href");

    if (destination === "#dashboardSection") {
        dashboardCourses.hidden = true;
        dashboardLibrary.hidden = true;
        dashboardExercises.hidden = true;
        dashboardSkills.hidden = false;

        dashboardSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else if (destination === "#dashboardCourses") {
        showDashboardSection(dashboardCourses);

    } else if (destination === "#dashboardLibrary") {
        showDashboardSection(dashboardLibrary);

    } else if (destination === "#dashboardExercises") {
        showDashboardSection(dashboardExercises);
    }
});

// REVENIR À L'ACCUEIL PUBLIC
function showPublicHome() {
    dashboardSection.hidden = true;
    learningSection.hidden = true;

    homeSection.hidden = false;
    homeSection.classList.remove("dashboard-mode");

    featuresSection.hidden = false;
    librarySection.hidden = false;

    homeSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// OUVRIR LA CONVERSATION AVEC ALEX
openChatFromDashboard.addEventListener("click", () => {
    dashboardSection.hidden = true;
    learningSection.hidden = false;

    learningSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    setTimeout(() => {
        chatInput.focus();
    }, 500);
});


/* =========================================
   MENU RESPONSIVE DU DASHBOARD
========================================= */

const dashboardMenuToggle = document.getElementById("dashboardMenuToggle");
const dashboardSidebar = document.querySelector(".dashboard-sidebar");

if (dashboardMenuToggle && dashboardNavigation && dashboardSidebar) {

    function closeDashboardMenu() {
        dashboardSidebar.classList.remove("active");

        dashboardMenuToggle.setAttribute("aria-expanded", "false");
        dashboardMenuToggle.setAttribute("aria-label", "Ouvrir le menu");
        dashboardMenuToggle.textContent = "☰";
    }

    dashboardMenuToggle.addEventListener("click", () => {

        const isOpen = dashboardSidebar.classList.toggle("active");

        dashboardMenuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        dashboardMenuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

        dashboardMenuToggle.textContent = isOpen ? "✕" : "☰";
    });

    dashboardNavigation.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {
            closeDashboardMenu();
        });

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {
            closeDashboardMenu();
        }

    });
}

/* =========================================
   GESTION DU THÈME
   ========================================= */

function applyTheme(theme) {

    const darkMode = theme === "dark";

    document.body.classList.toggle("dark", darkMode);

    themeButton.textContent = darkMode ? "☀" : "☾";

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

    localStorage.setItem("learnenglish-theme", theme);
}


// Restaurer le thème enregistré
const savedTheme = localStorage.getItem("learnenglish-theme");

applyTheme(savedTheme === "dark" ? "dark" : "light");


// Changer de thème
themeButton.addEventListener("click", () => {

    const darkMode = document.body.classList.contains("dark");

    applyTheme(darkMode ? "light" : "dark");

});


/* =========================================
   OUVRIR L'ESPACE D'APPRENTISSAGE
   ========================================= */


/* =========================================
   SURVEILLANCE DE LA CONNEXION FIREBASE
   ========================================= */

let currentUser = null;
// ÉLÉMENTS DU PROFIL
const dashboardProfileRole = document.getElementById("dashboardProfileRole");
const dashboardFirstName = document.getElementById("dashboardFirstName");
const dashboardLastName = document.getElementById("dashboardLastName");
const dashboardProfileInitials = document.getElementById("dashboardProfileInitials");
const dashboardProfileAvatar = document.getElementById("dashboardProfileAvatar");
const dashboardProfileImage = document.getElementById("dashboardProfileImage");
const dashboardProfileUpload = document.getElementById("dashboardProfileUpload");

// CHOISIR UNE PHOTO DE PROFIL
    dashboardProfileAvatar.addEventListener("click", () => {
    dashboardProfileUpload.click();
});


// AFFICHER ET SAUVEGARDER LA PHOTO DE PROFIL
const profilePhotoStorageKey = "learnEnglishProfilePhoto";

// Restaurer la photo enregistrée
const savedProfilePhoto = localStorage.getItem(profilePhotoStorageKey);

if (savedProfilePhoto) {
    dashboardProfileImage.src = savedProfilePhoto;
    dashboardProfileImage.hidden = false;
    dashboardProfileInitials.hidden = true;
}

dashboardProfileUpload.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (!file) return;

    // Vérifier que le fichier est une image
    if (!file.type.startsWith("image/")) {
        alert("Veuillez sélectionner une image.");
        dashboardProfileUpload.value = "";
        return;
    }

    // Limiter la taille à 5 Mo
    if (file.size > 5 * 1024 * 1024) {
        alert("La photo ne doit pas dépasser 5 Mo.");
        dashboardProfileUpload.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {

        const image = new Image();

        image.onload = () => {

            // Réduire la photo pour économiser l'espace
            const canvas = document.createElement("canvas");
            const maxSize = 800;

            const scale = Math.min(
                1,
                maxSize / Math.max(image.width, image.height)
            );

            canvas.width = Math.round(image.width * scale);
            canvas.height = Math.round(image.height * scale);

            const context = canvas.getContext("2d");

            context.drawImage(
                image,
                0,
                0,
                canvas.width,
                canvas.height
            );

            const compressedPhoto = canvas.toDataURL("image/jpeg", 0.8);

            try {
                localStorage.setItem(
                    profilePhotoStorageKey,
                    compressedPhoto
                );

                dashboardProfileImage.src = compressedPhoto;
                dashboardProfileImage.hidden = false;
                dashboardProfileInitials.hidden = true;

            } catch (error) {
                console.error("Erreur de sauvegarde :", error);
                alert("Impossible de sauvegarder cette photo. Essaie une image plus petite.");
            }
        };

        image.onerror = () => {
            alert("Impossible de lire cette image.");
        };

        image.src = reader.result;
    };

    reader.readAsDataURL(file);
});

let isAdmin = false;

onAuthStateChanged(auth, async (user) => {

    currentUser = user;
    
// AFFICHER ET SAUVEGARDER L'IDENTITÉ DE L'ÉLÈVE
if (user && user.uid) {

    const profileStorageKey = `learnEnglishProfile_${user.uid}`;

    let savedProfile = {};

    try {
        savedProfile = JSON.parse(
            localStorage.getItem(profileStorageKey) || "{}"
        );
    } catch (error) {
        console.error("Erreur de lecture du profil :", error);
    }

    // Restaurer le prénom et le nom
    dashboardFirstName.value = savedProfile.firstName || "";
    dashboardLastName.value = savedProfile.lastName || "";

    // Afficher les initiales
    function updateProfileInitials() {
        const firstName = dashboardFirstName.value.trim();
        const lastName = dashboardLastName.value.trim();

        const initials = (firstName.charAt(0) + lastName.charAt(0))
            .toUpperCase();

        dashboardProfileInitials.textContent =
            initials || user.email?.charAt(0).toUpperCase() || "?";
    }

    updateProfileInitials();

    // Sauvegarder automatiquement les modifications
    function saveStudentProfile() {
        const profile = {
            firstName: dashboardFirstName.value.trim(),
            lastName: dashboardLastName.value.trim()
        };

        try {
            localStorage.setItem(
                profileStorageKey,
                JSON.stringify(profile)
            );

            updateProfileInitials();
        } catch (error) {
            console.error("Erreur de sauvegarde du profil :", error);
            alert("Impossible de sauvegarder les informations.");
        }
    }

    dashboardFirstName.addEventListener("input", saveStudentProfile);
    dashboardLastName.addEventListener("input", saveStudentProfile);

    // Afficher le rôle du compte
}
 
    isAdmin = false;

    if (!user) {
        showPublicHome();
        document.body.classList.remove("auth-loading");
        return;
    }

    try {

        const tokenResult = await user.getIdTokenResult();

        isAdmin = tokenResult.claims.admin === true;

        console.log(
            "Utilisateur connecté :",
            user.email,
            "| Administrateur :",
            isAdmin
        );

    } catch (error) {

        console.error(
            "Vérification des autorisations impossible :",
            error
        );

        isAdmin = false;

    }

    // Afficher le rôle du compte
    dashboardProfileRole.textContent = isAdmin ? "Admin" : "Student";
    
    // Afficher directement le dashboard
    showDashboard();

    // Réafficher l'application après vérification
    document.body.classList.remove("auth-loading");

});

startButton.addEventListener("click", () => {

    if (!currentUser) {
        authMessage.textContent =
            "Connecte-toi pour accéder à ton espace d'apprentissage.";

        openAuthPage();
        return;
    }

    if (!isAdmin) {
        authMessage.textContent =
            "Ton compte ne possède pas encore l'autorisation d'accès.";

        openAuthPage();
        return;
    }

    learningSection.hidden = false;

    robotAvatar.textContent = "👋";

    robotAvatar.setAttribute(
        "aria-label",
        "Ton professeur virtuel te salue"
    );

});

// RETOUR AU TABLEAU DE BORD
closeLearning.addEventListener("click", () => {
    showDashboard();
});

/* =========================================
   DÉCONNEXION FIREBASE
   ========================================= */

const logoutButton = document.getElementById("logoutButton");

// DÉCONNEXION
async function handleLogout() {
    try {
        await signOut(auth);

        currentUser = null;
        isAdmin = false;

        document.getElementById("loginEmail").value = "";
        document.getElementById("loginPassword").value = "";

        authSection.hidden = true;
        document.body.classList.remove("auth-open");

        authMessage.textContent =
            "Tu as été déconnecté avec succès.";

        showPublicHome();

    } catch (error) {
        console.error("Erreur de déconnexion :", error);

        authMessage.textContent =
            "La déconnexion a échoué. Réessaie.";
    }
}

logoutButton.addEventListener("click", handleLogout);
dashboardLogoutButton.addEventListener("click", handleLogout);


/* =========================================
   AFFICHAGE DES MESSAGES
   ========================================= */

function addMessage(text, sender) {

    const message = document.createElement("div");

    message.className = sender === "user"
        ? "message user-message"
        : "message assistant-message";

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = sender === "user" ? "👤" : "🤖";

    const content = document.createElement("div");
    content.className = "message-content";

    const name = document.createElement("strong");
    name.textContent = sender === "user" ? "Toi" : "Alex";

    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    content.appendChild(name);
    content.appendChild(paragraph);

    message.appendChild(avatar);
    message.appendChild(content);

    chatMessages.appendChild(message);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


/* =========================================
   ENVOI DES MESSAGES
   ========================================= */

chatForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    // Afficher le message de l'étudiant
    addMessage(message, "user");

    // Vider le champ
    chatInput.value = "";

    // Information temporaire
    const notice = document.getElementById("chatNotice");

    notice.textContent =
        "Ton message est bien affiché. La connexion au professeur IA sera ajoutée lors de la prochaine étape.";

    chatInput.focus();

});


/* =========================================
   NAVIGATION CONNEXION
   ========================================= */

const authSection = document.getElementById("authSection");
const openAuthButton = document.getElementById("openAuthButton");
const closeAuthButton = document.getElementById("closeAuthButton");
const showSignupButton = document.getElementById("showSignupButton");
const authMessage = document.getElementById("authMessage");

function openAuthPage() {
    authSection.hidden = false;
    document.body.classList.add("auth-open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function closeAuthPage() {
    authSection.hidden = true;
    document.body.classList.remove("auth-open");

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
}

openAuthButton.addEventListener("click", openAuthPage);
closeAuthButton.addEventListener("click", closeAuthPage);

showSignupButton.addEventListener("click", () => {
    authMessage.textContent =
        "L'inscription est réservée aux personnes invitées par l'administrateur. Le formulaire d'inscription sera bientôt disponible.";
});


/* =========================================
   CONNEXION AVEC FIREBASE AUTHENTICATION
   ========================================= */

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const authMessage = document.getElementById("authMessage");
    const submitButton = loginForm.querySelector("button[type='submit']");

    authMessage.textContent = "Connexion en cours...";
    submitButton.disabled = true;

    try {

        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        currentUser = userCredential.user;

const tokenResult = await currentUser.getIdTokenResult(true);

isAdmin = tokenResult.claims.admin === true;


authMessage.textContent = "Bienvenue dans ton espace d'apprentissage !";
authSection.hidden = true;
document.body.classList.remove("auth-open");

learningSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
});

setTimeout(() => chatInput.focus(), 500);

    } catch (error) {

        console.error("Erreur de connexion :", error.code);

        if (
            error.code === "auth/invalid-credential" ||
            error.code === "auth/wrong-password" ||
            error.code === "auth/user-not-found"
        ) {
            authMessage.textContent =
                "Adresse e-mail ou mot de passe incorrect.";
        } else if (error.code === "auth/too-many-requests") {
            authMessage.textContent =
                "Trop de tentatives. Réessayez plus tard.";
        } else {
            authMessage.textContent =
                "Une erreur est survenue. Vérifiez votre connexion internet.";
        }

    } finally {

        submitButton.disabled = false;

    }

});


