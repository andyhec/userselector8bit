const SIMPSONS = ['Homer', 'Marge', 'Bart', 'Lisa', 'Maggie'];

function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

function parseUsers() {
    const userParam = getQueryParam('users');
    if (userParam) {
        return userParam.split(',').map(u => u.trim()).filter(u => u);
    }
    return SIMPSONS;
}

let users = [];
let remaining = [];
let selected = [];

function initializeApp() {
    users = parseUsers();
    remaining = [...users];
    selected = [];
    updateDisplay();
}

function updateDisplay() {
    document.getElementById('totalCount').textContent = users.length;
    document.getElementById('selectedCount').textContent = selected.length;
    updateRemainingList();
    
    if (remaining.length === 0) {
        document.getElementById('userDisplay').textContent = 'ALL DONE!';
        document.getElementById('selectBtn').disabled = true;
    } else {
        //document.getElementById('userDisplay').textContent = '?';
        document.getElementById('selectBtn').disabled = false;
    }
}

function selectUser() {
    if (remaining.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * remaining.length);
    const selectedUser = remaining[randomIndex];
    
    selected.push(selectedUser);
    remaining.splice(randomIndex, 1);
    
    document.getElementById('userDisplay').textContent = selectedUser;
    updateDisplay();
}

function resetApp() {
    initializeApp();
}

function updateRemainingList() {
    const listContainer = document.getElementById('remainingList');
    listContainer.innerHTML = '';
    
    remaining.forEach(user => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        userItem.textContent = user;
        listContainer.appendChild(userItem);
    });
}

document.getElementById('selectBtn').addEventListener('click', selectUser);
document.getElementById('resetBtn').addEventListener('click', resetApp);

initializeApp();