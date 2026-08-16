document.addEventListener('DOMContentLoaded', () => {
    // Pre-seed admin account if it doesn't exist
    if (!localStorage.getItem('user')) {
        const adminUser = {
            name: 'Admin',
            email: 'admin@gmail.com',
            password: 'admin123'
        };
        localStorage.setItem('user', JSON.stringify(adminUser));
    }

    const loginSection = document.getElementById('login-section');
    const signupSection = document.getElementById('signup-section');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form-element');

    // Toggle between Login and Signup
    showSignup.addEventListener('click', () => {
        loginSection.style.display = 'none';
        signupSection.style.display = 'block';
        signupSection.classList.add('fade-in');
    });

    showLogin.addEventListener('click', () => {
        signupSection.style.display = 'none';
        loginSection.style.display = 'block';
        loginSection.classList.add('fade-in');
    });

    // Mock Signup Logic
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = signupForm.querySelectorAll('input')[0].value;
        const email = signupForm.querySelectorAll('input')[1].value;
        const password = signupForm.querySelectorAll('input')[2].value;

        const user = { name, email, password };
        localStorage.setItem('user', JSON.stringify(user));
        
        alert('Account created successfully! Please sign in.');
        showLogin.click();
    });

    // Mock Login Logic
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.querySelectorAll('input')[0].value;
        const password = loginForm.querySelectorAll('input')[1].value;

        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (storedUser && storedUser.email === email && storedUser.password === password) {
            localStorage.setItem('isLoggedIn', 'true');
            alert(`Welcome back, ${storedUser.name}!`);
            window.location.href = 'index.html';
        } else {
            alert('Invalid email or password. Please try again.');
        }
    });
});
