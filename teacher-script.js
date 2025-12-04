// Toggle submenu
function toggleSubmenu(event) {
    event.preventDefault();
    const submenu = event.target.nextElementSibling;
    if (submenu && submenu.classList.contains('submenu')) {
        submenu.classList.toggle('active');
    }
}

// Logout function
function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        sessionStorage.clear();
        window.location.href = 'login.html';
    }
}

// Edit profile (placeholder)
function editProfile() {
    alert('Page de modification de profil - À développer');
}

// Change password (placeholder)
function changePassword() {
    alert('Page de changement de mot de passe - À développer');
}

// Check if user is logged in as teacher
window.addEventListener('load', function() {
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    if (user.role !== 'teacher') {
        window.location.href = 'login.html';
    }
});
