const currentSubject = document.body.getAttribute('data-subject');

document.addEventListener('DOMContentLoaded', () => {
    if (currentSubject && currentSubject !== 'tools') loadItems();
});

function addItem() {
    const section = document.getElementById('sectionSelect').value;
    const input = document.getElementById('itemInput');
    const text = input.value.trim();

    if (text === '') return;

    const items = getStoredItems();
    items.push({ id: Date.now(), subject: currentSubject, section: section, text: text });
    
    localStorage.setItem('marawan_study_data', JSON.stringify(items));
    input.value = '';
    loadItems();
}

function getStoredItems() {
    const data = localStorage.getItem('marawan_study_data');
    return data ? JSON.parse(data) : [];
}

function loadItems() {
    const items = getStoredItems().filter(item => item.subject === currentSubject);
    const lists = {
        tricks: document.getElementById('tricksList'),
        questions: document.getElementById('questionsList'),
        notes: document.getElementById('notesList')
    };

    Object.values(lists).forEach(list => { if(list) list.innerHTML = ''; });

    items.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.innerHTML = `
            <span>${item.text}</span>
            <button onclick="deleteItem(${item.id})"><i class="fa-solid fa-trash"></i></button>
        `;
        if (lists[item.section]) lists[item.section].appendChild(itemCard);
    });
}

function deleteItem(id) {
    let items = getStoredItems();
    items = items.filter(item => item.id !== id);
    localStorage.setItem('marawan_study_data', JSON.stringify(items));
    loadItems();
}

// Pomodoro Timer Logic
let timerInterval = null;
let timeLeft = 25 * 60;

function updateTimerDisplay() {
    const timerElem = document.getElementById('timer');
    if(!timerElem) return;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElem.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert('انتهت جلسة المذاكرة! خذ استراحة قصيرة.');
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateTimerDisplay();
}