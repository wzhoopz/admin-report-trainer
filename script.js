const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzQqg35X28boKA_xJy9RGhNFvme4EpM9SbPPwr4v-cT_-8VV7ffNJWP-7NicuISnox1/exec";

let currentNickname = "";
let currentScenarioIndex = 0;
let currentStepIndex = 0;
let isFinished = false;

function getRandomNickname() {
  return NICKNAMES[Math.floor(Math.random() * NICKNAMES.length)];
}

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

const chatArea = document.getElementById('chat-area');
const inlineGrid = document.getElementById('inline-templates-grid');
const drawer = document.getElementById('templates-drawer');
const playerNameDisplay = document.getElementById('player-name-display');
const playerIdDisplay = document.getElementById('player-id-display');

document.getElementById('btn-toggle-templates').onclick = () => {
  if (isFinished) return;
  drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
};

function startScenario(index) {
  if (index >= SCENARIOS.length) {
    chatArea.innerHTML = `<div class="message"><div class="msg-bubble"><div class="msg-info"><span class="msg-name">Система</span></div>Вы прошли все обращения! Нажмите "НАБЛЮДАТЬ" для перезапуска.</div></div>`;
    drawer.style.display = 'none';
    isFinished = true;
    return;
  }

  const sc = SCENARIOS[index];
  currentScenarioIndex = index;
  currentStepIndex = 0;
  isFinished = false;
  drawer.style.display = 'none';

  chatArea.innerHTML = '';
  document.getElementById('report-id').textContent = Math.floor(100000 + Math.random() * 900000);
  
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

// Случайные ответы, если админ ошибся с шаблоном
const WRONG_ANSWERS = [
  "Я вас не понял.",
  "Я не об этом просил.",
  "Вы меня не так поняли.",
  "Что? Это мне не помогает.",
  "Я не это имел в виду."
];

function handleUserChoice(tpl) {
  if (isFinished) return;
  
  const sc = SCENARIOS[currentScenarioIndex];
  const currentStep = sc.steps[currentStepIndex];

  // Проверяем, правильный ли шаблон
  if (tpl.id === currentStep.correct) {
    
    // Выводим сообщение админа
    addMessageToChat('Вы (Админ)', tpl.text, true);

    // Если это последний шаг
    if (currentStepIndex === sc.steps.length - 1) {
      setTimeout(() => {
        addMessageToChat(playerNameDisplay.textContent, currentStep.playerReply || "Спасибо!", false);
        sendToGoogleSheets(sc.title, "Успешно завершено");
        drawer.style.display = 'none';
        
        // Запускаем следующий сценарий через 3 секунды
        setTimeout(() => { startScenario(currentScenarioIndex + 1); }, 3000);
      }, 800);
    } else {
      // Если это промежуточный шаг, игрок отвечает и мы ждем следующий шаг
      currentStepIndex++;
      setTimeout(() => {
        addMessageToChat(playerNameDisplay.textContent, currentStep.playerReply || "Хорошо.", false);
      }, 800);
    }

  } else {
    // Если шаблон неправильный — игрок просто пишет случайный ответ
    const err = WRONG_ANSWERS[Math.floor(Math.random() * WRONG_ANSWERS.length)];
    setTimeout(() => {
      addMessageToChat(playerNameDisplay.textContent, err, false);
    }, 800);
    sendToGoogleSheets(sc.title, `Ошибка (нажал ${tpl.name})`);
  }
}

// Биндер для кнопок внизу (Начало, Конец, Что случилось)
function quickSend(tplId) {
  const tpl = TEMPLATES[tplId];
  if (tpl) handleUserChoice(tpl);
}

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
