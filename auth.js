// Authentication and navigation management
class AuthManager {
    constructor() {
        this.init();
    }

    init() {
        this.checkAuth();
        this.bindLogout();
        this.updateUserInfo();
    }

    checkAuth() {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const currentPage = window.location.pathname.split('/').pop();
        
        // Redirect to login if not authenticated (except on login page)
        if (isLoggedIn !== 'true' && currentPage !== 'login.html') {
            window.location.href = 'login.html';
            return;
        }
        
        // Redirect to home if already logged in and on login page
        if (isLoggedIn === 'true' && currentPage === 'login.html') {
            window.location.href = 'home.html';
            return;
        }
    }

    bindLogout() {
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }
    }

    logout() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    }

    updateUserInfo() {
        const username = localStorage.getItem('username');
        if (username) {
            // Update any user info displays if needed
            const userElements = document.querySelectorAll('.username');
            userElements.forEach(el => {
                el.textContent = username;
            });
        }
    }
}

// Initialize auth manager
const authManager = new AuthManager();