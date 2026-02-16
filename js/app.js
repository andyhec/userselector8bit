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
let isAnimating = false;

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
        // document.getElementById('userDisplay').innerHTML = '<div class="ufo-placeholder">?</div>';
        document.getElementById('selectBtn').disabled = false;
    }
}

function selectUser() {
    if (remaining.length === 0 || isAnimating) return;
    
    isAnimating = true;
    document.getElementById('selectBtn').disabled = true;
    
    const randomIndex = Math.floor(Math.random() * remaining.length);
    const selectedUser = remaining[randomIndex];
    
    selected.push(selectedUser);
    remaining.splice(randomIndex, 1);
    
    animateUFO(selectedUser);
}

function animateUFO(userName) {
    const display = document.getElementById('userDisplay');
    display.innerHTML = `
        <div class="ufo-container">
            <div class="ufo">
                <div class="ufo-top"></div>
                <div class="ufo-bottom"></div>
                <div class="ufo-beam"></div>
            </div>
            <div class="abductee">${userName}</div>
        </div>
    `;
    
    setTimeout(() => {
        display.classList.add('reveal-animation');
        
        setTimeout(() => {
            display.classList.remove('reveal-animation');
            display.innerHTML = `<div class="user-name-revealed">${userName}</div>`;
            updateDisplay();
            isAnimating = false;
            document.getElementById('selectBtn').disabled = false;
        }, 1500);
    }, 500);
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