const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzQqg35X28boKA_xJy9RGhNFvme4EpM9SbPPwr4v-cT_-8VV7ffNJWP-7NicuISnox1/exec";

let currentNickname = "";
let currentScenarioIndex = 0;
let currentStepIndex = 0;
let isFinished = false;
let isReadyToClose = false; 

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
const msgInput = document.getElementById('msg-input');
const btnSend = document.getElementById('btn-send');

document.getElementById('btn-toggle-templates').onclick = () => {
  if (isFinished) return;
  drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
};

// ==== ЛОГИКА ТРЕНАЖЁРА ====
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
  isReadyToClose = false;
  drawer.style.display = 'none';
  msgInput.value = '';

  chatArea.innerHTML = '';
  document.getElementById('report-id').textContent = Math.floor(100000 + Math.random() * 900000);
  playerNameDisplay.textContent = getRandomNickname();
  playerIdDisplay.textContent = Math.floor(100000 + Math.random() * 900000);
  
  addMessageToChat(playerNameDisplay.textContent, sc.playerMessage, false);
  renderTemplates();
}

function addMessageToChat(author, text, isAdmin = true) {
  if (!text) return; // Не пишем пустые сообщения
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

const WRONG_ANSWERS = ["Я вас не понял.", "Я не об этом просил.", "Вы меня не так поняли.", "Что? Это мне не помогает.", "Я не это имел в виду."];

function handleUserChoice(tpl) {
  if (isFinished) return;
  
  const sc = SCENARIOS[currentScenarioIndex];
  const currentStep = sc.steps[currentStepIndex];

  if (tpl.id === currentStep.correct) {
    addMessageToChat('Вы (Админ)', tpl.text, true);

    if (currentStepIndex === sc.steps.length - 1) {
      isReadyToClose = true;
      setTimeout(() => {
        // Если у последнего шага есть ответ, выводим его, если нет — просто закрываем
        if(currentStep.playerReply) {
          addMessageToChat(playerNameDisplay.textContent, currentStep.playerReply, false);
        }
        drawer.style.display = 'none';
      }, 800);
    } else {
      currentStepIndex++;
      setTimeout(() => {
        addMessageToChat(playerNameDisplay.textContent, currentStep.playerReply || "Хорошо.", false);
      }, 800);
    }
  } else {
    const err = WRONG_ANSWERS[Math.floor(Math.random() * WRONG_ANSWERS.length)];
    setTimeout(() => {
      addMessageToChat(playerNameDisplay.textContent, err, false);
    }, 800);
    sendToGoogleSheets(sc.title, `Ошибка (нажал ${tpl.name})`);
  }
}

// ==== РУЧНОЙ ВВОД ТЕКСТА ====
function handleManualInput() {
  const text = msgInput.value.trim();
  if (!text || isFinished) return;

  const sc = SCENARIOS[currentScenarioIndex];
  const currentStep = sc.steps[currentStepIndex];
  const correctTemplate = TEMPLATES[currentStep.correct];

  // Проверяем, совпадает ли введенный текст с правильным шаблоном (без учета регистра)
  const isCorrect = text.toLowerCase() === correctTemplate.text.toLowerCase() || text.toLowerCase() === correctTemplate.name.toLowerCase();

  // Отправляем в чат то, что написал пользователь
  addMessageToChat('Вы (Админ)', text, true);
  msgInput.value = '';

  if (isCorrect) {
    if (currentStepIndex === sc.steps.length - 1) {
      isReadyToClose = true;
      setTimeout(() => {
        if(currentStep.playerReply) {
          addMessageToChat(playerNameDisplay.textContent, currentStep.playerReply, false);
        }
        drawer.style.display = 'none';
      }, 800);
    } else {
      currentStepIndex++;
      setTimeout(() => {
        addMessageToChat(playerNameDisplay.textContent, currentStep.playerReply || "Хорошо.", false);
      }, 800);
    }
  } else {
    const err = WRONG_ANSWERS[Math.floor(Math.random() * WRONG_ANSWERS.length)];
    setTimeout(() => {
      addMessageToChat(playerNameDisplay.textContent, err, false);
    }, 800);
    sendToGoogleSheets(sc.title, `Ошибка (ввел вручную: ${text})`);
  }
}

btnSend.onclick = handleManualInput;
msgInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleManualInput();
});

// ==== РАБОТА КНОПКИ ЗАКРЫТИЯ ОБРАЩЕНИЯ ====
document.getElementById('btn-close-report').onclick = () => {
  if (!isReadyToClose) {
    alert("Вы еще не завершили диалог! Ответьте на все сообщения игрока, чтобы закрыть обращение.");
    return;
  }
  
  sendToGoogleSheets(SCENARIOS[currentScenarioIndex].title, "Успешно закрыто");
  startScenario(currentScenarioIndex + 1);
};

function quickSend(tplId) {
  const tpl = TEMPLATES[tplId];
  if (tpl) handleUserChoice(tpl);
}

document.getElementById('btn-watch').onclick = () => startScenario(0);

// ==== СПИСОК ОЧЕРЕДИ ====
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
