// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// ===== Navigation Active State =====
const navLinks = document.querySelectorAll('.sidebar-nav a');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Remove active class from all links
        navLinks.forEach(l => l.parentElement.classList.remove('active'));
        // Add active class to clicked link
        link.parentElement.classList.add('active');
        
        // Prevent default navigation (for demo purposes)
        e.preventDefault();
    });
});

// ===== Performance Chart =====
const chartCanvas = document.getElementById('performanceChart');

if (chartCanvas) {
    const ctx = chartCanvas.getContext('2d');
    
    // Set canvas size
    chartCanvas.width = chartCanvas.offsetWidth;
    chartCanvas.height = 300;
    
    // Sample data
    const data = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        values: [85, 88, 90, 87, 92, 94]
    };
    
    // Draw chart
    function drawChart() {
        const canvas = ctx.canvas;
        const width = canvas.width;
        const height = canvas.height;
        const padding = 40;
        const chartWidth = width - (padding * 2);
        const chartHeight = height - (padding * 2);
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw grid lines
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        
        for (let i = 0; i <= 5; i++) {
            const y = padding + (chartHeight / 5) * i;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        }
        
        // Draw Y-axis labels
        ctx.fillStyle = '#64748B';
        ctx.font = '12px Inter';
        ctx.textAlign = 'right';
        for (let i = 0; i <= 5; i++) {
            const value = 100 - (i * 20);
            const y = padding + (chartHeight / 5) * i;
            ctx.fillText(value + '%', padding - 10, y + 4);
        }
        
        // Draw line chart
        ctx.strokeStyle = '#4F46E5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        const pointSpacing = chartWidth / (data.values.length - 1);
        const maxValue = 100;
        const minValue = 0;
        const valueRange = maxValue - minValue;
        
        data.values.forEach((value, index) => {
            const x = padding + (pointSpacing * index);
            const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.stroke();
        
        // Draw points
        ctx.fillStyle = '#4F46E5';
        data.values.forEach((value, index) => {
            const x = padding + (pointSpacing * index);
            const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
            
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw value labels
            ctx.fillStyle = '#1E293B';
            ctx.font = 'bold 12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(value + '%', x, y - 10);
            ctx.fillStyle = '#4F46E5';
        });
        
        // Draw X-axis labels
        ctx.fillStyle = '#64748B';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        data.labels.forEach((label, index) => {
            const x = padding + (pointSpacing * index);
            ctx.fillText(label, x, height - padding + 20);
        });
    }
    
    // Initial draw
    drawChart();
    
    // Redraw on window resize
    window.addEventListener('resize', () => {
        chartCanvas.width = chartCanvas.offsetWidth;
        drawChart();
    });
}

// ===== Notification Dropdown =====
const notificationBtn = document.querySelector('.notification-btn');

if (notificationBtn) {
    notificationBtn.addEventListener('click', () => {
        // Create notification dropdown (simplified)
        alert('You have 5 new notifications!');
    });
}

// ===== User Profile Dropdown =====
const userProfile = document.querySelector('.user-profile');

if (userProfile) {
    userProfile.addEventListener('click', () => {
        // Create profile dropdown (simplified)
        const action = confirm('Open profile settings?');
        if (action) {
            console.log('Opening profile settings...');
        }
    });
}

// ===== Search Functionality =====
const searchInput = document.querySelector('.search-box input');

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const searchTerm = e.target.value;
            if (searchTerm.trim()) {
                console.log('Searching for:', searchTerm);
                // Implement search functionality
                alert(`Searching for: ${searchTerm}`);
            }
        }
    });
}

// ===== Course Item Interactions =====
const courseItems = document.querySelectorAll('.course-item');

courseItems.forEach(item => {
    item.addEventListener('click', () => {
        const courseName = item.querySelector('h3').textContent;
        console.log('Opening course:', courseName);
        // Navigate to course page
    });
});

// ===== Assignment Submit Buttons =====
const submitButtons = document.querySelectorAll('.assignment-action .btn-primary');

submitButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const assignmentName = button.closest('.assignment-item').querySelector('h4').textContent;
        const confirmed = confirm(`Submit assignment: ${assignmentName}?`);
        if (confirmed) {
            button.textContent = 'Submitted';
            button.style.background = '#10B981';
            button.disabled = true;
        }
    });
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Animate Stats on Load =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe stat cards
document.querySelectorAll('.stat-card').forEach(card => {
    observer.observe(card);
});

// ===== Period Select Change =====
const periodSelect = document.querySelector('.period-select');

if (periodSelect) {
    periodSelect.addEventListener('change', (e) => {
        console.log('Period changed to:', e.target.value);
        // Update chart data based on selected period
        if (chartCanvas) {
            // Redraw chart with new data
            setTimeout(() => {
                drawChart();
            }, 300);
        }
    });
}

// ===== Add Loading Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Responsive Sidebar Handling =====
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
    }
});

// ===== Load User Data and Display Name =====
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        // Redirect to login if not logged in
        window.location.href = 'login.html';
        return;
    }
    
    // Get user data
    const userDataStr = localStorage.getItem('userData');
    
    // Check user type and redirect if needed
    if (userDataStr) {
        const userData = JSON.parse(userDataStr);
        if (userData.type === 'student' && !window.location.pathname.includes('student-dashboard')) {
            window.location.href = 'student-dashboard.html';
            return;
        }
        if (userData.type === 'teacher' && !window.location.pathname.includes('teacher-dashboard')) {
            window.location.href = 'teacher-dashboard.html';
            return;
        }
        
        // Display user name (for dashboard.html if it exists)
        const userName = document.getElementById('userName');
        const userRole = document.getElementById('userRole');
        const userAvatar = document.getElementById('userAvatar');
        const welcomeMessage = document.getElementById('welcomeMessage');
        
        if (userName) {
            userName.textContent = userData.name || 'User';
        }
        
        if (userRole) {
            userRole.textContent = userData.type === 'teacher' ? 'Teacher' : 'Student';
        }
        
        if (userAvatar) {
            // Get initials from name
            const nameParts = (userData.name || 'User').split(' ');
            let initials = '';
            if (nameParts.length >= 2) {
                initials = nameParts[0][0] + nameParts[1][0];
            } else {
                initials = (userData.name || 'U')[0].toUpperCase();
            }
            userAvatar.textContent = initials.toUpperCase();
        }
        
        if (welcomeMessage) {
            const greeting = userData.type === 'teacher' ? 'Welcome back, Professor!' : `Welcome back, ${userData.name.split(' ')[0]}!`;
            welcomeMessage.textContent = greeting + ' 👋';
        }
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('userData');
                localStorage.removeItem('loginTime');
                window.location.href = 'login.html';
            }
        });
    }
});

// ===== Console Welcome Message =====
console.log('%c🎓 Student Dashboard System', 'color: #4F46E5; font-size: 20px; font-weight: bold;');
console.log('%cWelcome to the dashboard!', 'color: #64748B; font-size: 14px;');

// ===== Animate Numbers in Stats =====
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animate stat numbers on load
const statNumbers = document.querySelectorAll('.stat-number');
statNumbers.forEach(stat => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                if (number && !isNaN(number)) {
                    entry.target.textContent = text.replace(number, '0');
                    setTimeout(() => {
                        animateValue(entry.target, 0, number, 1000);
                        setTimeout(() => {
                            entry.target.textContent = text;
                        }, 1000);
                    }, 100);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(stat);
});

// ===== Add Ripple Effect to Buttons =====
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);
}

// Add ripple to all buttons
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', createRipple);
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .btn-primary {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-animation 600ms linear;
        background-color: rgba(255, 255, 255, 0.6);
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Add Loading States =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    // Add fade-in animation to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.6s ease';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});

// ===== Enhanced Search with Debounce =====
let searchTimeout;
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const searchTerm = e.target.value;
        
        searchTimeout = setTimeout(() => {
            if (searchTerm.trim().length > 2) {
                // Highlight matching elements
                const allText = document.querySelectorAll('.course-content h3, .assignment-content h4');
                allText.forEach(element => {
                    const text = element.textContent;
                    if (text.toLowerCase().includes(searchTerm.toLowerCase())) {
                        element.style.background = 'rgba(79, 70, 229, 0.1)';
                        element.style.padding = '2px 4px';
                        element.style.borderRadius = '4px';
                        setTimeout(() => {
                            element.style.background = '';
                            element.style.padding = '';
                        }, 2000);
                    }
                });
            }
        }, 300);
    });
}

// ===== Add Tooltips =====
const tooltipElements = document.querySelectorAll('[data-tooltip]');
tooltipElements.forEach(element => {
    element.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = e.target.getAttribute('data-tooltip');
        document.body.appendChild(tooltip);
        
        const rect = e.target.getBoundingClientRect();
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        
        setTimeout(() => tooltip.classList.add('show'), 10);
    });
    
    element.addEventListener('mouseleave', () => {
        const tooltip = document.querySelector('.tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    });
});

