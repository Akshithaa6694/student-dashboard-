// ===== Login Authentication =====

let currentUserType = 'student'; // Default to student

// Subjects list
const subjects = [
    'Computer Networks',
    'Information Retrieval System',
    'Machine Learning',
    'Web Development'
];

// User Type Selection
document.addEventListener('DOMContentLoaded', () => {
    const studentBtn = document.getElementById('studentBtn');
    const teacherBtn = document.getElementById('teacherBtn');
    const loginForm = document.getElementById('loginForm');
    const rollNumberGroup = document.getElementById('rollNumberGroup');
    const rollNumberInput = document.getElementById('rollNumber');
    
    // User type selection
    if (studentBtn && teacherBtn) {
        studentBtn.addEventListener('click', () => {
            currentUserType = 'student';
            studentBtn.classList.add('active');
            teacherBtn.classList.remove('active');
            // Show roll number for students
            if (rollNumberGroup) {
                rollNumberGroup.style.display = 'block';
                if (rollNumberInput) rollNumberInput.required = true;
            }
        });
        
        teacherBtn.addEventListener('click', () => {
            currentUserType = 'teacher';
            teacherBtn.classList.add('active');
            studentBtn.classList.remove('active');
            // Hide roll number for teachers
            if (rollNumberGroup) {
                rollNumberGroup.style.display = 'none';
                if (rollNumberInput) rollNumberInput.required = false;
            }
        });
    }
    
    // Show roll number initially for student
    if (rollNumberGroup && currentUserType === 'student') {
        rollNumberGroup.style.display = 'block';
        if (rollNumberInput) rollNumberInput.required = true;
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
    
    // Login form submission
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
                // For demo: accept any email/password
                if (email && password) {
                    const rollNumber = rollNumberInput ? rollNumberInput.value : '';
                    
                    // Store user data
                    const userData = {
                        type: currentUserType,
                        email: email,
                        name: getUserName(email, currentUserType),
                        rollNumber: rollNumber || null,
                        subjects: subjects,
                        rememberMe: rememberMe
                    };
                    
                    localStorage.setItem('userData', JSON.stringify(userData));
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('loginTime', new Date().getTime().toString());
                    localStorage.setItem('subjects', JSON.stringify(subjects));
                    
                    // Show success
                    loginBtn.innerHTML = '<i class="fas fa-check"></i> Success!';
                    loginBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #34D399 100%)';
                    
                    // Redirect to appropriate dashboard
                    setTimeout(() => {
                        if (currentUserType === 'student') {
                            window.location.href = 'student-dashboard.html';
                        } else {
                            window.location.href = 'teacher-dashboard.html';
                        }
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
    
    // Social login buttons (demo)
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const provider = btn.classList.contains('google-btn') ? 'Google' : 'Microsoft';
            alert(`${provider} login is for demonstration only. Use email/password to continue.`);
        });
    });
    
    // Fill email if remembered
    const savedData = localStorage.getItem('userData');
    if (savedData) {
        const userData = JSON.parse(savedData);
        if (userData.rememberMe) {
            const emailInput = document.getElementById('email');
            if (emailInput) {
                emailInput.value = userData.email;
                document.getElementById('rememberMe').checked = true;
                
                // Set user type
                if (userData.type === 'teacher') {
                    teacherBtn.click();
                } else {
                    studentBtn.click();
                }
            }
        }
    }
});

// Get user name based on email and type
function getUserName(email, type) {
    // Extract name from email or use default
    const emailName = email.split('@')[0];
    const capitalizedName = emailName.charAt(0).toUpperCase() + emailName.slice(1);
    
    if (type === 'teacher') {
        return `Prof. ${capitalizedName}`;
    } else {
        return capitalizedName;
    }
}

