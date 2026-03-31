// ===== Teacher Dashboard JavaScript =====

const subjects = ['Computer Networks', 'Information Retrieval System', 'Machine Learning', 'Web Development'];

// Sample students data
let studentsData = JSON.parse(localStorage.getItem('teacherStudents')) || generateSampleStudents();
let notesData = JSON.parse(localStorage.getItem('teacherNotes')) || [];
let quizzesData = JSON.parse(localStorage.getItem('teacherQuizzes')) || [];
let attendanceRecords = JSON.parse(localStorage.getItem('attendanceRecords')) || [];

function generateSampleStudents() {
    const students = [];
    const names = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Williams', 'David Brown', 'Emily Davis', 'Chris Wilson', 'Lisa Anderson'];
    
    subjects.forEach((subject, subIndex) => {
        names.forEach((name, nameIndex) => {
            students.push({
                id: subIndex * 8 + nameIndex + 1,
                rollNumber: `R${String(subIndex * 8 + nameIndex + 1).padStart(3, '0')}`,
                name: name,
                email: `${name.toLowerCase().replace(' ', '.')}@student.edu`,
                subject: subject,
                attendance: Math.floor(Math.random() * 20) + 80
            });
        });
    });
    
    localStorage.setItem('teacherStudents', JSON.stringify(students));
    return students;
}

document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userDataStr = localStorage.getItem('userData');
    
    if (!isLoggedIn || !userDataStr) {
        window.location.href = 'login.html';
        return;
    }
    
    const userData = JSON.parse(userDataStr);
    if (userData.type !== 'teacher') {
        window.location.href = 'student-dashboard.html';
        return;
    }
    
    // Load user info
    loadUserInfo(userData);
    
    // Initialize tabs
    initTabs();
    
    // Load data
    loadStudents();
    loadNotes();
    loadQuizzes();
    
    // Set today's date as default
    document.getElementById('attendanceDate').valueAsDate = new Date();
    
    // Event listeners
    document.getElementById('attendanceForm').addEventListener('submit', (e) => {
        e.preventDefault();
        saveAttendance();
    });
    
    document.getElementById('uploadNotesForm').addEventListener('submit', (e) => {
        e.preventDefault();
        uploadNote();
    });
    
    document.getElementById('createQuizBtn').addEventListener('click', () => {
        document.getElementById('quizModal').classList.add('active');
    });
    
    document.getElementById('closeQuizModal').addEventListener('click', () => {
        document.getElementById('quizModal').classList.remove('active');
    });
    
    document.getElementById('cancelQuiz').addEventListener('click', () => {
        document.getElementById('quizModal').classList.remove('active');
    });
    
    document.getElementById('createQuizForm').addEventListener('submit', (e) => {
        e.preventDefault();
        createQuiz();
    });
    
    document.getElementById('studentsSubjectFilter').addEventListener('change', (e) => {
        loadStudents(e.target.value);
    });
    
    document.getElementById('attendanceSubject').addEventListener('change', () => {
        loadStudentsForAttendance();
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
    
    // Update stats
    updateStats();
});

function loadUserInfo(userData) {
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const teacherNameDisplay = document.getElementById('teacherNameDisplay');
    
    if (userName) {
        userName.textContent = userData.name || 'Teacher';
    }
    
    if (teacherNameDisplay) {
        teacherNameDisplay.textContent = userData.name || 'Teacher';
    }
    
    if (userAvatar) {
        const nameParts = (userData.name || 'Teacher').split(' ');
        let initials = '';
        if (nameParts.length >= 2) {
            initials = nameParts[0][0] + nameParts[1][0];
        } else {
            initials = (userData.name || 'T')[0].toUpperCase();
        }
        userAvatar.textContent = initials.toUpperCase();
    }
    
    if (welcomeMessage) {
        welcomeMessage.textContent = `Welcome back, ${userData.name.split(' ')[0]}! 👋`;
    }
}

function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(targetTab + 'Tab').classList.add('active');
            
            if (targetTab === 'attendance') {
                loadStudentsForAttendance();
            }
        });
    });
}

function loadStudentsForAttendance() {
    const subject = document.getElementById('attendanceSubject').value;
    if (!subject) return;
    
    const grid = document.getElementById('studentsAttendanceGrid');
    grid.innerHTML = '';
    
    const subjectStudents = studentsData.filter(s => s.subject === subject);
    
    subjectStudents.forEach(student => {
        const item = document.createElement('div');
        item.className = 'student-attendance-item';
        item.innerHTML = `
            <div class="student-info">
                <div class="student-name">${student.name}</div>
                <div class="student-roll">${student.rollNumber}</div>
            </div>
            <div class="attendance-toggle">
                <button type="button" class="toggle-btn present" data-student-id="${student.id}" data-status="present">
                    <i class="fas fa-check"></i> Present
                </button>
                <button type="button" class="toggle-btn" data-student-id="${student.id}" data-status="absent">
                    <i class="fas fa-times"></i> Absent
                </button>
            </div>
        `;
        grid.appendChild(item);
    });
    
    // Add toggle functionality
    grid.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const studentId = this.getAttribute('data-student-id');
            const status = this.getAttribute('data-status');
            
            // Update all buttons for this student
            grid.querySelectorAll(`[data-student-id="${studentId}"]`).forEach(b => {
                b.classList.remove('present', 'absent');
            });
            
            this.classList.add(status);
        });
    });
}

function saveAttendance() {
    const subject = document.getElementById('attendanceSubject').value;
    const date = document.getElementById('attendanceDate').value;
    
    if (!subject || !date) {
        alert('Please select subject and date');
        return;
    }
    
    const grid = document.getElementById('studentsAttendanceGrid');
    const records = [];
    
    grid.querySelectorAll('.student-attendance-item').forEach(item => {
        const studentId = item.querySelector('.toggle-btn').getAttribute('data-student-id');
        const presentBtn = item.querySelector('.toggle-btn.present');
        const status = presentBtn ? 'present' : 'absent';
        
        const student = studentsData.find(s => s.id == studentId);
        if (student) {
            records.push({
                studentId: student.id,
                rollNumber: student.rollNumber,
                name: student.name,
                subject: subject,
                date: date,
                status: status
            });
        }
    });
    
    attendanceRecords.push({
        subject,
        date,
        records
    });
    
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords));
    
    alert('Attendance saved successfully!');
    document.getElementById('attendanceForm').reset();
    document.getElementById('attendanceDate').valueAsDate = new Date();
    loadStudentsForAttendance();
}

function loadStudents(filter = 'all') {
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = '';
    
    let filteredStudents = studentsData;
    if (filter !== 'all') {
        filteredStudents = studentsData.filter(s => s.subject === filter);
    }
    
    filteredStudents.forEach(student => {
        let attendanceBadge = 'good';
        if (student.attendance < 75) attendanceBadge = 'poor';
        else if (student.attendance < 85) attendanceBadge = 'average';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${student.rollNumber}</strong></td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.subject}</td>
            <td><span class="attendance-badge ${attendanceBadge}">${student.attendance}%</span></td>
            <td>
                <button class="action-btn" onclick="viewStudent(${student.id})">
                    <i class="fas fa-eye"></i> View
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadNotes() {
    const list = document.getElementById('uploadedNotesList');
    list.innerHTML = '';
    
    if (notesData.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #64748B;">No notes uploaded yet.</p>';
        return;
    }
    
    notesData.slice().reverse().forEach((note, index) => {
        const item = document.createElement('div');
        item.className = 'note-item';
        item.innerHTML = `
            <div class="note-item-header">
                <div>
                    <div class="note-item-title">${note.title}</div>
                    <div class="note-item-subject">${note.subject}</div>
                </div>
                <div class="note-item-date">${new Date(note.date).toLocaleDateString()}</div>
            </div>
            ${note.description ? `<div class="note-item-description">${note.description}</div>` : ''}
            <div class="note-item-actions">
                <button class="note-action-btn" onclick="deleteNote(${notesData.length - 1 - index})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        list.appendChild(item);
    });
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
    localStorage.setItem('teacherNotes', JSON.stringify(notesData));
    
    // Also add to student notes (for students to see)
    let studentNotes = JSON.parse(localStorage.getItem('studentNotes')) || [];
    studentNotes.push(note);
    localStorage.setItem('studentNotes', JSON.stringify(studentNotes));
    
    document.getElementById('uploadNotesForm').reset();
    loadNotes();
    updateStats();
    
    alert('Note uploaded successfully!');
}

function deleteNote(index) {
    if (confirm('Are you sure you want to delete this note?')) {
        notesData.splice(index, 1);
        localStorage.setItem('teacherNotes', JSON.stringify(notesData));
        loadNotes();
        updateStats();
    }
}

function loadQuizzes() {
    const list = document.getElementById('quizzesList');
    list.innerHTML = '';
    
    if (quizzesData.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #64748B;">No quizzes created yet. Click "New Quiz" to create one.</p>';
        return;
    }
    
    quizzesData.slice().reverse().forEach((quiz, index) => {
        const card = document.createElement('div');
        card.className = 'quiz-card';
        card.innerHTML = `
            <div class="quiz-card-header">
                <div>
                    <div class="quiz-card-title">${quiz.title}</div>
                    <div class="quiz-card-subject">${quiz.subject}</div>
                </div>
                <span class="quiz-card-badge ${quiz.status || 'active'}">${quiz.status || 'Active'}</span>
            </div>
            <div class="quiz-card-info">
                <div class="quiz-info-item">
                    <div class="quiz-info-label">Duration</div>
                    <div class="quiz-info-value">${quiz.duration} min</div>
                </div>
                <div class="quiz-info-item">
                    <div class="quiz-info-label">Total Marks</div>
                    <div class="quiz-info-value">${quiz.marks}</div>
                </div>
            </div>
            ${quiz.instructions ? `<div style="color: #64748B; font-size: 0.9rem; margin-bottom: 1rem;">${quiz.instructions}</div>` : ''}
            <div class="quiz-card-actions">
                <button class="action-btn" onclick="editQuiz(${quizzesData.length - 1 - index})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn" onclick="deleteQuiz(${quizzesData.length - 1 - index})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

function createQuiz() {
    const subject = document.getElementById('quizSubject').value;
    const title = document.getElementById('quizTitle').value;
    const duration = document.getElementById('quizDuration').value;
    const marks = document.getElementById('quizMarks').value;
    const instructions = document.getElementById('quizInstructions').value;
    
    if (!subject || !title || !duration || !marks) {
        alert('Please fill all required fields');
        return;
    }
    
    const quiz = {
        id: Date.now(),
        subject,
        title,
        duration: parseInt(duration),
        marks: parseInt(marks),
        instructions,
        status: 'active',
        date: new Date().toISOString()
    };
    
    quizzesData.push(quiz);
    localStorage.setItem('teacherQuizzes', JSON.stringify(quizzesData));
    
    document.getElementById('createQuizForm').reset();
    document.getElementById('quizModal').classList.remove('active');
    loadQuizzes();
    updateStats();
    
    alert('Quiz created successfully!');
}

function editQuiz(index) {
    const quiz = quizzesData[index];
    document.getElementById('quizSubject').value = quiz.subject;
    document.getElementById('quizTitle').value = quiz.title;
    document.getElementById('quizDuration').value = quiz.duration;
    document.getElementById('quizMarks').value = quiz.marks;
    document.getElementById('quizInstructions').value = quiz.instructions || '';
    document.getElementById('quizModal').classList.add('active');
    
    // Update form to edit mode
    const form = document.getElementById('createQuizForm');
    form.onsubmit = (e) => {
        e.preventDefault();
        quiz.subject = document.getElementById('quizSubject').value;
        quiz.title = document.getElementById('quizTitle').value;
        quiz.duration = parseInt(document.getElementById('quizDuration').value);
        quiz.marks = parseInt(document.getElementById('quizMarks').value);
        quiz.instructions = document.getElementById('quizInstructions').value;
        
        localStorage.setItem('teacherQuizzes', JSON.stringify(quizzesData));
        document.getElementById('quizModal').classList.remove('active');
        loadQuizzes();
    };
}

function deleteQuiz(index) {
    if (confirm('Are you sure you want to delete this quiz?')) {
        quizzesData.splice(index, 1);
        localStorage.setItem('teacherQuizzes', JSON.stringify(quizzesData));
        loadQuizzes();
        updateStats();
    }
}

function viewStudent(id) {
    const student = studentsData.find(s => s.id === id);
    if (student) {
        alert(`Student Details:\n\nName: ${student.name}\nRoll Number: ${student.rollNumber}\nEmail: ${student.email}\nSubject: ${student.subject}\nAttendance: ${student.attendance}%`);
    }
}

function updateStats() {
    document.getElementById('totalStudents').textContent = studentsData.length;
    document.getElementById('activeSubjects').textContent = subjects.length;
    document.getElementById('notesUploaded').textContent = notesData.length;
    document.getElementById('activeQuizzes').textContent = quizzesData.length;
}

