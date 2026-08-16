document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const nav = document.getElementById('navbar');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                // Keep scrolled on non-home pages if they already have it
                if (!window.location.pathname.endsWith('index.html') && window.location.pathname !== '/') {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
            }
        });
    }

    // Login Status Check
    const loginBtn = document.querySelector('.nav-btn');
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const user = JSON.parse(localStorage.getItem('user'));4

    if (isLoggedIn && user && loginBtn) {
        loginBtn.innerHTML = 'Logout';
        loginBtn.href = '#';
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            alert('Logged out successfully!');
            window.location.reload();
        });
        
        // Optionally add a welcome message
        const welcomeMsg = document.createElement('li');
        welcomeMsg.innerHTML = `<span style="color: var(--primary); font-weight: 600;">Hi, ${user.name.split(' ')[0]}!</span>`;
        welcomeMsg.style.display = 'flex';
        welcomeMsg.style.alignItems = 'center';
        loginBtn.parentElement.parentElement.insertBefore(welcomeMsg, loginBtn.parentElement);
    }
});
