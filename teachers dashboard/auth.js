// ===== Authentication and Page Flow Management =====

// Check if user is logged in (from localStorage)
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginTime = localStorage.getItem('loginTime');
    
    // Check if session expired (24 hours)
    if (isLoggedIn && loginTime) {
        const now = new Date().getTime();
        const login = parseInt(loginTime);
        const hoursPassed = (now - login) / (1000 * 60 * 60);
        
        if (hoursPassed > 24) {
            logout();
            return false;
        }
    }
    
    return isLoggedIn;
}

// Show loading screen
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    
    loadingScreen.classList.remove('hidden');
    loginPage.classList.add('hidden');
    dashboardPage.classList.add('hidden');
}

// Show login page
function showLoginPage() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    
    loadingScreen.classList.add('hidden');
    loginPage.classList.remove('hidden');
    dashboardPage.classList.add('hidden');
}

// Show dashboard
function showDashboard() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    
    loadingScreen.classList.add('hidden');
    loginPage.classList.add('hidden');
    dashboardPage.classList.remove('hidden');
}

// Login function
function login(email, password, rememberMe) {
    // Simulate authentication (in real app, this would be an API call)
    // For demo: accept any email/password
    if (email && password) {
        // Store login state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('loginTime', new Date().getTime().toString());
        localStorage.setItem('userEmail', email);
        
        if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
        }
        
        return true;
    }
    return false;
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('loginTime');
    localStorage.removeItem('rememberMe');
    showLoginPage();
}

// Initialize page flow
function initPageFlow() {
    // Show loading screen first
    showLoadingScreen();
    
    // Simulate loading time (2 seconds)
    setTimeout(() => {
        if (checkAuth()) {
            // User is logged in, show dashboard
            showDashboard();
        } else {
            // User not logged in, show login page
            showLoginPage();
        }
    }, 2000);
}

// ===== Login Form Handler =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize page flow
    initPageFlow();
    
    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // Show loading state
            const loginBtn = loginForm.querySelector('.login-btn');
            const originalText = loginBtn.innerHTML;
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
            loginBtn.disabled = true;
            
            // Simulate API call delay
            setTimeout(() => {
                if (login(email, password, rememberMe)) {
                    // Show success message briefly
                    loginBtn.innerHTML = '<i class="fas fa-check"></i> Success!';
                    loginBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #34D399 100%)';
                    
                    // Show dashboard after short delay
                    setTimeout(() => {
                        showDashboard();
                        // Reset button
                        loginBtn.innerHTML = originalText;
                        loginBtn.disabled = false;
                        loginBtn.style.background = '';
                    }, 500);
                } else {
                    // Show error
                    loginBtn.innerHTML = '<i class="fas fa-times"></i> Invalid credentials';
                    loginBtn.style.background = 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)';
                    
                    setTimeout(() => {
                        loginBtn.innerHTML = originalText;
                        loginBtn.disabled = false;
                        loginBtn.style.background = '';
                    }, 2000);
                }
            }, 1500);
        });
    }
    
    // Toggle password visibility
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = togglePassword.querySelector('i');
            if (type === 'password') {
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            } else {
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            }
        });
    }
    
    // Social login buttons (demo)
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const provider = btn.classList.contains('google-btn') ? 'Google' : 'Microsoft';
            alert(`${provider} login is for demonstration only. Use email/password to continue.`);
        });
    });
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                logout();
            }
        });
    }
    
    // Fill email if remembered
    const rememberedEmail = localStorage.getItem('userEmail');
    const rememberMe = localStorage.getItem('rememberMe') === 'true';
    
    if (rememberedEmail && rememberMe) {
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.value = rememberedEmail;
            document.getElementById('rememberMe').checked = true;
        }
    }
});

// Auto-logout on page close (optional - can be removed)
window.addEventListener('beforeunload', () => {
    // Only clear if not "remember me"
    if (localStorage.getItem('rememberMe') !== 'true') {
        // Keep session for demo purposes
    }
});

