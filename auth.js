// Base de données utilisateurs
const users = [
    { username: "admin", password: "1234", role: "admin" },
    { username: "membre1", password: "1234", role: "member" }
];

// Fonction de connexion
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Veuillez remplir tous les champs");
        return;
    }

    const user = users.find(u => 
        u.username === username && u.password === password
    );

    if (!user) {
        alert("❌ Identifiants incorrects");
        return;
    }

    // Stocker la session
    localStorage.setItem("user", JSON.stringify({
        username: user.username,
        role: user.role
    }));

    // Redirection selon le rôle
    if (user.role === "admin") {
        window.location.href = "admin-dashboard.html";
    } else {
        window.location.href = "member-dashboard.html";
    }
}

// Fonction de déconnexion
function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// Vérifier si l'utilisateur est connecté
function checkAuth() {
    const user = JSON.parse(localStorage.getItem("user"));
    
    if (!user) {
        window.location.href = "login.html";
        return null;
    }
    
    return user;
}

// Vérifier le rôle spécifique
function checkRole(allowedRole) {
    const user = checkAuth();
    
    if (user && user.role !== allowedRole) {
        alert("⛔ Accès non autorisé");
        window.location.href = "login.html";
        return false;
    }
    
    return true;
}