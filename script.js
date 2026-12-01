const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzQqg35X28boKA_xJy9RGhNFvme4EpM9SbPPwr4v-cT_-8VV7ffNJWP-7NicuISnox1/exec";

let currentNickname = "";
let currentScenarioIndex = 0;
let currentStepIndex = 0;

function getRandomNickname() {
  return NICKNAMES[Math.floor(Math.random() * NICKNAMES.length)];
}

// ==== АВТОРИЗАЦИЯ ====
document.addEventListener('DOMContentLoaded', () => {
  const btnLogin = document.getElementById('btn-login');
  const loginInput = document.getElementById('login-nickname');

  if (btnLogin) {
    btnLogin.addEventListener('click', () => {
      const nick = loginInput.value.trim();
      if (!nick) return alert("Введите никнейм!");
      
      currentNickname = nick;
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('main-app').style.display = 'flex';
      
      startScenario(0);
    });
  }

  if (loginInput) {
    loginInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') btnLogin.click();
    });
  }
});

// ==== ОТПРАВКА В ТАБЛИЦУ ====
async function sendToGoogleSheets(scenarioTitle, status) {
  if (!GOOGLE_SHEET_URL) return;
  const payload = { nickname: currentNickname, scenario: scenarioTitle, isCorrect: status };
  try {
    await fetch(GOOGLE_SHEET_URL, {
      method: 'POST',
      mode: 'no-cors', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (error) {}
}

// ==== ИНТЕРФЕЙС ====
const chatArea = document.getElementById('chat-area');
const inlineGrid = document.getElementById('inline-templates-grid');
const drawer = document.getElementById('templates-drawer');
const playerNameDisplay = document.getElementById('player-name-display');
const playerIdDisplay = document.getElementById('player-id-display');

// Кнопка "..." открывает панель со всеми шаблонами
document.getElementById('btn-toggle-templates').onclick = () => {
  drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
};

// Функция быстрой отправки для 3 кнопок внизу (Начало, Конец, Что случилось?)
function quickSend(tplId) {
  const tpl = TEMPLATES[tplId];
  if(tpl) handleUserChoice(tpl);
}

// ==== ЛОГИКА ТРЕНАЖЁРА ====
function startScenario(index) {
  if (index >= SCENARIOS.length) {
    chatArea.innerHTML = `<div class="message"><div class="msg-bubble"><div class="msg-info"><span class="msg-name">Система</span></div>Вы прошли все обращения! Нажмите "НАБЛЮДАТЬ" для перезапуска.</div></div>`;
    drawer.style.display = 'none';
    return;
  }

  const sc = SCENARIOS[index];
  currentScenarioIndex = index;
  currentStepIndex = 0;
  drawer.style.display = 'none';

  // Обновляем левую панель (Репорт)
  chatArea.innerHTML = '';
  document.getElementById('report-id').textContent = Math.floor(100000 + Math.random() * 900000);
  
  // Обновляем правую панель (Игрок)
  playerNameDisplay.textContent = getRandomNickname();
  playerIdDisplay.textContent = Math.floor(100000 + Math.random() * 900000);
  
  addMessageToChat(playerNameDisplay.textContent, sc.playerMessage, false);
  renderTemplates();
}

function addMessageToChat(author, text, isAdmin = true) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${isAdmin ? 'admin' : ''}`;
  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  msgDiv.innerHTML = `
    <div class="msg-avatar">${isAdmin ? 'A' : '👤'}</div>
    <div class="msg-bubble">
      <div class="msg-info"><span class="msg-name">${author}</span><span class="msg-time">${timeStr}</span></div>
      ${text}
    </div>
  `;
  chatArea.appendChild(msgDiv);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function renderTemplates() {
  inlineGrid.innerHTML = '';
  Object.values(TEMPLATES).forEach(tpl => {
    const btn = document.createElement('button');
    btn.textContent = tpl.name;
    btn.onclick = () => handleUserChoice(tpl);
    inlineGrid.appendChild(btn);
  });
}

const PLAYER_ERROR_RESPONSES = ["Я вас не понял.", "Это не то, что мне нужно.", "Вы меня не так поняли.", "Что? Я не об этом."];

function handleUserChoice(tpl) {
  const sc = SCENARIOS[currentScenarioIndex];
  const correctId = sc.correctSequence[currentStepIndex];

  if (tpl.id === correctId) {
    // Верный шаг
    addMessageToChat('Вы (Админ)', tpl.text, true);
    currentStepIndex++;
    
    if (currentStepIndex >= sc.correctSequence.length) {
      // Конец сценария
      sendToGoogleSheets(sc.title, "Успешно");
      setTimeout(() => {
        addMessageToChat(playerNameDisplay.textContent, "Спасибо, все понял!", false);
      }, 800);
      setTimeout(() => startScenario(currentScenarioIndex + 1), 3000);
    }
  } else {
    // Неверный шаг
    const randomErr = PLAYER_ERROR_RESPONSES[Math.floor(Math.random() * PLAYER_ERROR_RESPONSES.length)];
    addMessageToChat(playerNameDisplay.textContent, randomErr, false);
    sendToGoogleSheets(sc.title, "Ошибка");
  }
}

// Перезапуск
document.getElementById('btn-watch').onclick = () => startScenario(0);

// Список очереди
const queueModal = document.getElementById('queue-modal');
const queueList = document.getElementById('queue-list');
document.getElementById('btn-queue').onclick = () => {
  queueList.innerHTML = '';
  SCENARIOS.forEach((sc, idx) => {
    const btn = document.createElement('button');
    btn.className = 'btn-dark';
    btn.style.textAlign = 'left';
    btn.style.padding = '15px';
    btn.innerHTML = `<strong>Жалоба №${1000 + idx}</strong><br><span style="color:var(--text-muted); font-size: 11px;">${sc.title}</span>`;
    btn.onclick = () => { queueModal.style.display = 'none'; startScenario(idx); };
    queueList.appendChild(btn);
  });
  queueModal.style.display = 'flex';
};
document.getElementById('btn-close-queue').onclick = () => queueModal.style.display = 'none';
