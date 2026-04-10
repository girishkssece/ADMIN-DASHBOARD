// ===============================
// THEME MANAGEMENT
// ===============================
function initTheme() {
    const savedTheme = localStorage.getItem('dashboardTheme') || 'dark';
    setTheme(savedTheme);
}

function setTheme(theme) {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');
    
    if (theme === 'light') {
        body.classList.add('light-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        body.classList.remove('light-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
    
    localStorage.setItem('dashboardTheme', theme);
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('dashboardTheme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}
let users = [
    { id: 1, name: "Arun", email: "arun@gmail.com", joinDate: "Jan 15, 2026" },
    { id: 2, name: "Priya", email: "priya@gmail.com", joinDate: "Jan 20, 2026" },
    { id: 3, name: "Rahul", email: "rahul@gmail.com", joinDate: "Feb 5, 2026" }
];

// Load data from localStorage
function loadData() {
    const savedUsers = localStorage.getItem('dashboardUsers');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        saveData();
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('dashboardUsers', JSON.stringify(users));
}

// ===============================
// SECTION NAVIGATION
// ===============================
function updateActiveNav(section) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    if (section === 'dashboard') document.querySelectorAll('.nav-item')[0].classList.add('active');
    else if (section === 'users') document.querySelectorAll('.nav-item')[1].classList.add('active');
    else if (section === 'reports') document.querySelectorAll('.nav-item')[2].classList.add('active');
    else if (section === 'settings') document.querySelectorAll('.nav-item')[3].classList.add('active');
}

function showSection(sectionId) {
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(sectionId).style.display = 'block';
}

function showDashboard() {
    updateActiveNav('dashboard');
    showSection('dashboardSection');
}

function showUsers() {
    updateActiveNav('users');
    showSection('usersSection');
    renderUsers();
}

function showReports() {
    updateActiveNav('reports');
    showSection('reportsSection');
}

function showSettings() {
    updateActiveNav('settings');
    showSection('settingsSection');
}

// ===============================
// RENDER USERS TABLE
// ===============================
function renderUsers() {
    const tableBody = document.getElementById('usersTableBody');
    tableBody.innerHTML = '';
    
    users.forEach((user, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${user.name}</strong></td>
            <td>${user.email}</td>
            <td>${user.joinDate}</td>
            <td>
                <button class="edit-btn" onclick="editUser(${index})"><i class="fas fa-edit"></i> Edit</button>
                <button class="delete-btn" onclick="deleteUser(${index})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // Update Users Count on Dashboard
    const usersCountEl = document.getElementById('usersCount');
    if (usersCountEl) {
        usersCountEl.innerText = users.length;
    }
}

// ===============================
// ADD USER
// ===============================
function addUser(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    // Validation
    if (name === '' || email === '') {
        showNotification('Please fill all fields', 'error');
        return false;
    }

    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email', 'error');
        return false;
    }

    if (users.some(u => u.email === email)) {
        showNotification('Email already exists', 'error');
        return false;
    }

    // Get current date
    const today = new Date();
    const joinDate = today.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

    users.push({
        id: Date.now(),
        name,
        email,
        joinDate
    });
    
    saveData();
    nameInput.value = '';
    emailInput.value = '';
    
    renderUsers();
    showNotification('User added successfully!', 'success');
    return false;
}

// ===============================
// EDIT USER
// ===============================
function editUser(index) {
    const user = users[index];
    const newName = prompt('Edit name:', user.name);
    
    if (newName === null) return;
    if (newName.trim() === '') {
        showNotification('Name cannot be empty', 'error');
        return;
    }
    
    users[index].name = newName.trim();
    saveData();
    renderUsers();
    showNotification('User updated successfully!', 'success');
}

// ===============================
// DELETE USER
// ===============================
function deleteUser(index) {
    if (confirm(`Are you sure you want to delete ${users[index].name}?`)) {
        users.splice(index, 1);
        saveData();
        renderUsers();
        showNotification('User deleted successfully!', 'success');
    }
}

// ===============================
// FILTER USERS BY SEARCH
// ===============================
function filterUsers() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase();
    const tableBody = document.getElementById('usersTableBody');
    
    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm) || 
        user.email.toLowerCase().includes(searchTerm)
    );
    
    tableBody.innerHTML = '';
    
    if (filteredUsers.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">No users found</td></tr>';
        return;
    }
    
    filteredUsers.forEach((user, index) => {
        const originalIndex = users.indexOf(user);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${originalIndex + 1}</td>
            <td><strong>${user.name}</strong></td>
            <td>${user.email}</td>
            <td>${user.joinDate}</td>
            <td>
                <button class="edit-btn" onclick="editUser(${originalIndex})"><i class="fas fa-edit"></i> Edit</button>
                <button class="delete-btn" onclick="deleteUser(${originalIndex})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ===============================
// UTILITY FUNCTIONS
// ===============================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // You can enhance this with a popup/toast notification later
}

function updateTime() {
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        const now = new Date();
        timeElement.textContent = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit',
            hour12: true 
        });
    }
}

function saveSettings() {
    showNotification('Settings saved successfully!', 'success');
}

// ===============================
// INITIALIZATION
// ===============================
window.addEventListener('DOMContentLoaded', function() {
    initTheme();
    loadData();
    updateTime();
    setInterval(updateTime, 1000);
    showDashboard();
    renderUsers();
    console.log('✅ Admin Dashboard loaded successfully');
    console.log('📊 Total Users:', users.length);
});


