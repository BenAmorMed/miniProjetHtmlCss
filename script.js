// Function for logout
function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        sessionStorage.clear();
        window.location.href = 'login.html';
    }
}

// Function to edit profile (placeholder)
function editProfile() {
    alert('Page de modification de profil - À développer');
}

// Function to change password (placeholder)
function changePassword() {
    alert('Page de changement de mot de passe - À développer');
}

// Check if user is logged in as student
window.addEventListener('load', function() {
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    if (user.role !== 'student') {
        window.location.href = 'login.html';
    }
});
