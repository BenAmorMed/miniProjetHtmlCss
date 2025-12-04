// Simulated user database
const users = {
    'ahmed.benfoulen@isaas.tn': {
        email: 'ahmed.benfoulen@isaas.tn',
        password: 'password123',
        name: 'Ahmed Ben Foulen',
        role: 'student'
    },
    'taher.benfoulen@isaas.tn': {
        email: 'taher.benfoulen@isaas.tn',
        password: 'password123',
        name: 'Taher Ben Foulen',
        role: 'teacher'
    },
    'admin@isaas.tn': {
        email: 'admin@isaas.tn',
        password: 'password123',
        name: 'Administrator',
        role: 'admin'
    }
};

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    // Validate inputs
    if (!email || !password) {
        showError('Veuillez remplir tous les champs');
        return;
    }

    // Check if user exists
    const user = users[email];
    
    if (user && user.password === password) {
        // Successful login
        login(user);
    } else {
        showError('Email ou mot de passe incorrect');
    }
}





// Login function
function login(user) {
    // Save user to session storage
    sessionStorage.setItem('user', JSON.stringify(user));
    sessionStorage.setItem('loggedIn', 'true');

    showSuccess('Connexion réussie ! Redirection...');

    // Redirect based on role
    setTimeout(() => {
        if (user.role === 'student') {
            window.location.href = 'index.html';
        } else if (user.role === 'teacher') {
            window.location.href = 'teacher-dashboard.html';
        } else if (user.role === 'admin') {
            window.location.href = 'admin-dashboard.html';
        }
    }, 1500);
}

// Check if user is already logged in
window.addEventListener('load', function() {
    if (sessionStorage.getItem('loggedIn') === 'true') {
        // User is already logged in, redirect to appropriate dashboard
        const user = JSON.parse(sessionStorage.getItem('user'));
        if (user.role === 'student') {
            window.location.href = 'index.html';
        } else if (user.role === 'teacher') {
            window.location.href = 'teacher-dashboard.html';
        } else if (user.role === 'admin') {
            window.location.href = 'admin-dashboard.html';
        }
    }
});
