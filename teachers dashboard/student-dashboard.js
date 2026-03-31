// ===== Student Dashboard JavaScript =====

// Sample data
const subjects = ['Computer Networks', 'Information Retrieval System', 'Machine Learning', 'Web Development'];

// Attendance data (sample)
const attendanceData = {
    1: { overall: 85, present: 85, absent: 15, total: 100, subjects: {} },
    2: { overall: 88, present: 88, absent: 12, total: 100, subjects: {} },
    3: { overall: 82, present: 82, absent: 18, total: 100, subjects: {} },
    4: { overall: 90, present: 90, absent: 10, total: 100, subjects: {} },
    5: { overall: 87, present: 87, absent: 13, total: 100, subjects: {} },
    6: { overall: 85, present: 85, absent: 15, total: 100, subjects: {} },
    7: { overall: 89, present: 89, absent: 11, total: 100, subjects: {} },
    8: { overall: 86, present: 86, absent: 14, total: 100, subjects: {} }
};

// Initialize subject attendance
subjects.forEach(subject => {
    for (let sem = 1; sem <= 8; sem++) {
        if (!attendanceData[sem].subjects[subject]) {
            attendanceData[sem].subjects[subject] = {
                present: Math.floor(Math.random() * 20) + 80,
                total: 100
            };
        }
    }
});

// Results data (sample)
const resultsData = {
    1: { gpa: 8.5, subjects: {} },
    2: { gpa: 8.7, subjects: {} },
    3: { gpa: 8.3, subjects: {} },
    4: { gpa: 8.9, subjects: {} },
    5: { gpa: 8.6, subjects: {} },
    6: { gpa: 8.4, subjects: {} },
    7: { gpa: 8.8, subjects: {} },
    8: { gpa: 8.5, subjects: {} }
};

// Initialize subject results
subjects.forEach(subject => {
    for (let sem = 1; sem <= 8; sem++) {
        if (!resultsData[sem].subjects[subject]) {
            const internal = Math.floor(Math.random() * 20) + 30;
            const external = Math.floor(Math.random() * 30) + 40;
            const total = internal + external;
            let grade = 'A';
            if (total < 60) grade = 'D';
            else if (total < 70) grade = 'C';
            else if (total < 80) grade = 'B';
            
            resultsData[sem].subjects[subject] = {
                internal,
                external,
                total,
                grade
            };
        }
    }
});

// Notes data
let notesData = JSON.parse(localStorage.getItem('studentNotes')) || [];

document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userDataStr = localStorage.getItem('userData');
    
    if (!isLoggedIn || !userDataStr) {
        window.location.href = 'login.html';
        return;
    }
    
    const userData = JSON.parse(userDataStr);
    
    // Load user info
    loadUserInfo(userData);
    
    // Initialize tabs
    initTabs();
    
    // Load attendance
    loadAttendance(1);
    
    // Load results
    loadResults(1);
    
    // Load notes
    loadNotes();
    
    // Load assignments
    loadAssignments();
    
    // Load subjects
    loadSubjects();
    
    // Event listeners
    document.getElementById('attendanceSemester').addEventListener('change', (e) => {
        loadAttendance(parseInt(e.target.value));
    });
    
    document.getElementById('resultsSemester').addEventListener('change', (e) => {
        loadResults(parseInt(e.target.value));
    });
    
    document.getElementById('notesSubjectFilter').addEventListener('change', (e) => {
        loadNotes(e.target.value);
    });
    
    document.getElementById('assignmentsSubjectFilter').addEventListener('change', (e) => {
        loadAssignments(e.target.value);
    });
    
    // Upload note
    document.getElementById('uploadNoteBtn').addEventListener('click', () => {
        document.getElementById('uploadModal').classList.add('active');
    });
    
    document.getElementById('closeModal').addEventListener('click', () => {
        document.getElementById('uploadModal').classList.remove('active');
    });
    
    document.getElementById('cancelUpload').addEventListener('click', () => {
        document.getElementById('uploadModal').classList.remove('active');
    });
    
    document.getElementById('uploadNoteForm').addEventListener('submit', (e) => {
        e.preventDefault();
        uploadNote();
    });
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userData');
            window.location.href = 'login.html';
        }
    });
    
    // Generate daily attendance calendar
    generateAttendanceCalendar();
});

function loadUserInfo(userData) {
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const rollNumber = document.getElementById('rollNumber');
    const userNameDisplay = document.getElementById('userNameDisplay');
    
    if (userName) {
        userName.textContent = userData.name || 'Student';
    }
    
    if (userNameDisplay) {
        userNameDisplay.textContent = userData.name || 'Student';
    }
    
    if (userAvatar) {
        const nameParts = (userData.name || 'Student').split(' ');
        let initials = '';
        if (nameParts.length >= 2) {
            initials = nameParts[0][0] + nameParts[1][0];
        } else {
            initials = (userData.name || 'S')[0].toUpperCase();
        }
        userAvatar.textContent = initials.toUpperCase();
    }
    
    if (welcomeMessage) {
        welcomeMessage.textContent = `Welcome back, ${userData.name.split(' ')[0]}! 👋`;
    }
    
    if (rollNumber && userData.rollNumber) {
        rollNumber.textContent = userData.rollNumber;
    }
    
    // Calculate overall CGPA
    let totalGPA = 0;
    for (let sem = 1; sem <= 8; sem++) {
        totalGPA += resultsData[sem].gpa;
    }
    const overallCGPA = (totalGPA / 8).toFixed(2);
    
    // Calculate overall attendance
    let totalPresent = 0;
    let totalDays = 0;
    for (let sem = 1; sem <= 8; sem++) {
        totalPresent += attendanceData[sem].present;
        totalDays += attendanceData[sem].total;
    }
    const overallAttendance = Math.round((totalPresent / totalDays) * 100);
    
    // Update stats
    document.getElementById('overallAttendance').textContent = overallAttendance + '%';
    document.getElementById('cgpa').textContent = overallCGPA;
    document.getElementById('activeSubjects').textContent = subjects.length;
    
    // Update overall CGPA in results tab
    const overallCGPAElement = document.getElementById('overallCGPA');
    if (overallCGPAElement) {
        overallCGPAElement.textContent = overallCGPA;
    }
}

function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active class from all
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked
            btn.classList.add('active');
            document.getElementById(targetTab + 'Tab').classList.add('active');
        });
    });
}

function loadAttendance(semester) {
    const data = attendanceData[semester];
    
    document.getElementById('semAttendance').textContent = data.overall + '%';
    document.getElementById('presentDays').textContent = data.present;
    document.getElementById('absentDays').textContent = data.absent;
    document.getElementById('totalDays').textContent = data.total;
    
    // Subject-wise attendance
    const grid = document.getElementById('subjectAttendanceGrid');
    grid.innerHTML = '';
    
    subjects.forEach(subject => {
        const subData = data.subjects[subject];
        const percentage = Math.round((subData.present / subData.total) * 100);
        
        const card = document.createElement('div');
        card.className = 'subject-attendance-card';
        card.innerHTML = `
            <h4>${subject}</h4>
            <div class="attendance-progress">
                <div class="attendance-progress-bar">
                    <div class="attendance-progress-fill" style="width: ${percentage}%"></div>
                </div>
                <div class="attendance-progress-text">
                    <span>${subData.present}/${subData.total}</span>
                    <span>${percentage}%</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function loadResults(semester) {
    const data = resultsData[semester];
    
    document.getElementById('semesterGPA').textContent = data.gpa.toFixed(1);
    
    const tbody = document.getElementById('resultsTableBody');
    tbody.innerHTML = '';
    
    subjects.forEach(subject => {
        const subData = data.subjects[subject];
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${subject}</strong></td>
            <td>${subData.internal}</td>
            <td>${subData.external}</td>
            <td><strong>${subData.total}</strong></td>
            <td><span class="grade-badge ${subData.grade}">${subData.grade}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function loadNotes(filter = 'all') {
    const grid = document.getElementById('notesGrid');
    grid.innerHTML = '';
    
    let filteredNotes = notesData;
    if (filter !== 'all') {
        filteredNotes = notesData.filter(note => note.subject === filter);
    }
    
    if (filteredNotes.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: #64748B; grid-column: 1/-1;">No notes found. Upload your first note!</p>';
        return;
    }
    
    filteredNotes.forEach((note, index) => {
        const card = document.createElement('div');
        card.className = 'note-card';
        card.innerHTML = `
            <div class="note-card-header">
                <div>
                    <div class="note-card-title">${note.title}</div>
                    <div class="note-card-subject">${note.subject}</div>
                </div>
                <div class="note-card-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
            </div>
            ${note.description ? `<div class="note-card-description">${note.description}</div>` : ''}
            <div class="note-card-footer">
                <span>${new Date(note.date).toLocaleDateString()}</span>
                <div class="note-card-actions">
                    <button class="note-action-btn" onclick="downloadNote(${index})">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="note-action-btn" onclick="deleteNote(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function loadAssignments(filter = 'all') {
    const container = document.getElementById('assignmentsListContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Sample assignments data
    const assignmentsData = [
        {
            id: 1,
            title: 'Network Protocols Assignment',
            subject: 'Computer Networks',
            dueDate: '2024-12-20',
            status: 'pending',
            marks: 20
        },
        {
            id: 2,
            title: 'Search Algorithm Implementation',
            subject: 'Information Retrieval System',
            dueDate: '2024-12-18',
            status: 'pending',
            marks: 25
        },
        {
            id: 3,
            title: 'Neural Network Project',
            subject: 'Machine Learning',
            dueDate: '2024-12-25',
            status: 'pending',
            marks: 30
        },
        {
            id: 4,
            title: 'React Web Application',
            subject: 'Web Development',
            dueDate: '2024-12-22',
            status: 'submitted',
            marks: 25
        },
        {
            id: 5,
            title: 'Database Design Assignment',
            subject: 'Information Retrieval System',
            dueDate: '2024-12-15',
            status: 'submitted',
            marks: 20
        }
    ];
    
    let filteredAssignments = assignmentsData;
    if (filter !== 'all') {
        filteredAssignments = assignmentsData.filter(a => a.subject === filter);
    }
    
    if (filteredAssignments.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #64748B; padding: 2rem;">No assignments found.</p>';
        return;
    }
    
    filteredAssignments.forEach(assignment => {
        const dueDate = new Date(assignment.dueDate);
        const today = new Date();
        const daysLeft = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
        const isOverdue = daysLeft < 0;
        const isUrgent = daysLeft <= 2 && daysLeft >= 0;
        
        const item = document.createElement('div');
        item.className = 'assignment-item-card';
        item.innerHTML = `
            <div class="assignment-item-header">
                <div>
                    <h4>${assignment.title}</h4>
                    <span class="assignment-subject">${assignment.subject}</span>
                </div>
                <span class="assignment-status ${assignment.status}">${assignment.status === 'submitted' ? 'Submitted' : 'Pending'}</span>
            </div>
            <div class="assignment-item-info">
                <div class="info-item">
                    <i class="fas fa-calendar"></i>
                    <span>Due: ${dueDate.toLocaleDateString()}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-star"></i>
                    <span>Marks: ${assignment.marks}</span>
                </div>
                <div class="info-item ${isOverdue ? 'overdue' : isUrgent ? 'urgent' : ''}">
                    <i class="fas fa-clock"></i>
                    <span>${isOverdue ? 'Overdue' : daysLeft === 0 ? 'Due Today' : daysLeft === 1 ? 'Due Tomorrow' : `${daysLeft} days left`}</span>
                </div>
            </div>
            <div class="assignment-item-actions">
                ${assignment.status === 'pending' ? `
                    <button class="btn-primary" onclick="submitAssignment(${assignment.id})">
                        <i class="fas fa-paper-plane"></i> Submit
                    </button>
                ` : `
                    <button class="btn-secondary" disabled>
                        <i class="fas fa-check"></i> Submitted
                    </button>
                `}
                <button class="btn-secondary" onclick="viewAssignment(${assignment.id})">
                    <i class="fas fa-eye"></i> View
                </button>
            </div>
        `;
        container.appendChild(item);
    });
}

function submitAssignment(id) {
    if (confirm('Are you sure you want to submit this assignment?')) {
        alert('Assignment submitted successfully!');
        loadAssignments(document.getElementById('assignmentsSubjectFilter').value);
    }
}

function viewAssignment(id) {
    alert('Viewing assignment details...');
}

function loadSubjects() {
    const grid = document.getElementById('subjectsGrid');
    grid.innerHTML = '';
    
    const subjectIcons = {
        'Computer Networks': 'fa-network-wired',
        'Information Retrieval System': 'fa-search',
        'Machine Learning': 'fa-brain',
        'Web Development': 'fa-code'
    };
    
    subjects.forEach(subject => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.innerHTML = `
            <div class="subject-card-icon">
                <i class="fas ${subjectIcons[subject] || 'fa-book'}"></i>
            </div>
            <h3>${subject}</h3>
            <div class="subject-card-code">Code: ${subject.substring(0, 3).toUpperCase()}</div>
            <div class="subject-card-info">
                <span>Credits: 3</span>
                <span>Type: Core</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function generateAttendanceCalendar() {
    const calendar = document.getElementById('attendanceCalendar');
    if (!calendar) return;
    
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Add day headers
    days.forEach(day => {
        const header = document.createElement('div');
        header.className = 'calendar-day-header';
        header.textContent = day;
        calendar.appendChild(header);
    });
    
    // Generate calendar days
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const dayOfWeek = date.getDay();
        
        // Skip weekends for demo
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            const holiday = document.createElement('div');
            holiday.className = 'calendar-day holiday';
            holiday.innerHTML = `<div>${day}</div><small>Holiday</small>`;
            calendar.appendChild(holiday);
        } else {
            // Random attendance for demo
            const isPresent = Math.random() > 0.2;
            const dayEl = document.createElement('div');
            dayEl.className = `calendar-day ${isPresent ? 'present' : 'absent'}`;
            dayEl.innerHTML = `<div>${day}</div><small>${isPresent ? 'P' : 'A'}</small>`;
            calendar.appendChild(dayEl);
        }
    }
}

function uploadNote() {
    const subject = document.getElementById('noteSubject').value;
    const title = document.getElementById('noteTitle').value;
    const file = document.getElementById('noteFile').files[0];
    const description = document.getElementById('noteDescription').value;
    
    if (!subject || !title || !file) {
        alert('Please fill all required fields');
        return;
    }
    
    const note = {
        id: Date.now(),
        subject,
        title,
        fileName: file.name,
        description,
        date: new Date().toISOString()
    };
    
    notesData.push(note);
    localStorage.setItem('studentNotes', JSON.stringify(notesData));
    
    // Reset form
    document.getElementById('uploadNoteForm').reset();
    document.getElementById('uploadModal').classList.remove('active');
    
    // Reload notes
    loadNotes(document.getElementById('notesSubjectFilter').value);
    
    alert('Note uploaded successfully!');
}

function downloadNote(index) {
    const note = notesData[index];
    alert(`Downloading: ${note.fileName}`);
    // In real app, this would download the actual file
}

function deleteNote(index) {
    if (confirm('Are you sure you want to delete this note?')) {
        notesData.splice(index, 1);
        localStorage.setItem('studentNotes', JSON.stringify(notesData));
        loadNotes(document.getElementById('notesSubjectFilter').value);
    }
}

