// Vérifier que l'utilisateur est admin
const user = checkAuth();
if (user && user.role !== 'admin') {
    alert("⛔ Accès réservé aux administrateurs");
    window.location.href = "login.html";
}

// Base de données des membres (à remplacer par votre système actuel)
let members = [
    { id: 1, name: "Jean Dupont", status: "present" },
    { id: 2, name: "Marie Martin", status: "absent" },
    { id: 3, name: "Pierre Durand", status: "present" },
    { id: 4, name: "Sophie Lambert", status: "absent" }
];

// Afficher la liste des membres
function displayMembers() {
    const membersList = document.getElementById('membersList');
    const totalMembers = members.length;
    const presentCount = members.filter(m => m.status === 'present').length;
    const absentCount = totalMembers - presentCount;

    document.getElementById('totalMembers').textContent = totalMembers;
    document.getElementById('presentCount').textContent = presentCount;
    document.getElementById('absentCount').textContent = absentCount;

    membersList.innerHTML = members.map(member => `
        <div class="member-item">
            <div>
                <strong>${member.name}</strong>
            </div>
            <div>
                <span class="member-status ${member.status === 'present' ? 'present' : 'absent'}">
                    ${member.status === 'present' ? '✅ Présent' : '❌ Absent'}
                </span>
                <button onclick="updateStatus(${member.id}, 'present')">Présent</button>
                <button onclick="updateStatus(${member.id}, 'absent')">Absent</button>
            </div>
        </div>
    `).join('');
}

// Mettre à jour le statut d'un membre
function updateStatus(memberId, status) {
    const member = members.find(m => m.id === memberId);
    if (member) {
        member.status = status;
        displayMembers();
        saveMembersToLocalStorage();
    }
}

// Sauvegarder dans localStorage
function saveMembersToLocalStorage() {
    localStorage.setItem('members', JSON.stringify(members));
}

// Charger depuis localStorage
function loadMembersFromLocalStorage() {
    const saved = localStorage.getItem('members');
    if (saved) {
        members = JSON.parse(saved);
    }
}

// Initialisation
loadMembersFromLocalStorage();
displayMembers();