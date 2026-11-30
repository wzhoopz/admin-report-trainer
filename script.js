const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzQqg35X28boKA_xJy9RGhNFvme4EpM9SbPPwr4v-cT_-8VV7ffNJWP-7NicuISnox1/exec";

let currentNickname = "";
let currentScenarioIndex = 0;
let currentStepIndex = 0; // На каком шаге диалога мы находимся
let isFinished = false;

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
async function sendToGoogleSheets(scenarioTitle, isCorrect) {
  if (!GOOGLE_SHEET_URL) return;
  const payload = {
    nickname: currentNickname,
    scenario: scenarioTitle,
    isCorrect: isCorrect ? "Прошел" : "Ошибся"
  };

  try {
    await fetch(GOOGLE_SHEET_URL, {
      method: 'POST',
      mode: 'no-cors', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.error("Ошибка:", error);
  }
}

// ==== ЛОГИКА ТРЕНАЖЁРА ====
const chatArea = document.getElementById('chat-area');
const inlineGrid = document.getElementById('inline-templates-grid');
const drawer = document.getElementById('templates-drawer');
const stepTitle = document.getElementById('step-title');

document.getElementById('btn-toggle-templates').onclick = () => {
  if (isFinished) return;
  drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
};

document.getElementById('btn-undo-step').onclick = () => {
  if (isFinished || currentStepIndex === 0) return;
  // Удаляем последнее сообщение админа из чата
  const msgs = chatArea.querySelectorAll('.message.admin');
  if (msgs.length > 0) {
    msgs[msgs.length - 1].remove();
  }
  currentStepIndex--;
  updateStepTitle();
  renderTemplates();
};

// Запуск нового обращения (очищает чат)
function startScenario(index) {
  if (index >= SCENARIOS.length) {
    chatArea.innerHTML = `
      <div class="message">
        <div class="msg-avatar">👤</div>
        <div class="msg-bubble">
          <div class="msg-info"><span class="msg-name">Система</span></div>
          Поздравляем! Вы прошли все обращения. Нажмите «НАЧАТЬ ТРЕНАЖЁР» справа, чтобы начать заново.
        </div>
      </div>`;
    drawer.style.display = 'none';
    isFinished = true;
    return;
  }

  const sc = SCENARIOS[index];
  currentScenarioIndex = index;
  currentStepIndex = 0;
  isFinished = false;
  drawer.style.display = 'none';

  // ОЧИЩАЕМ ЧАТ (новое окно)
  chatArea.innerHTML = '';
  
  // Пишем сообщение от игрока
  addMessageToChat('Игрок', sc.playerMessage, false);
  
  // Показываем шаблоны для первого шага
  updateStepTitle();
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
      <div class="msg-info">
        <span class="msg-name">${author}</span>
        <span class="msg-time">${timeStr}</span>
      </div>
      ${text}
    </div>
  `;
  chatArea.appendChild(msgDiv);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function updateStepTitle() {
  stepTitle.textContent = `Шаг ${currentStepIndex + 1} (выберите ответ)`;
}

function renderTemplates() {
  inlineGrid.innerHTML = '';
  Object.values(TEMPLATES).forEach(tpl => {
    const btn = document.createElement('button');
    btn.className = 'btn-quick';
    btn.style.margin = '2px';
    btn.textContent = tpl.name;
    btn.onclick = () => handleUserChoice(tpl);
    inlineGrid.appendChild(btn);
  });
}

// Обработка нажатия на шаблон
function handleUserChoice(tpl) {
  if (isFinished) return;
  
  const sc = SCENARIOS[currentScenarioIndex];
  const correctId = sc.correctSequence[currentStepIndex];

  if (tpl.id === correctId) {
    // ОТВЕТ ВЕРНЫЙ
    addMessageToChat('Вы (Админ)', tpl.text, true);
    currentStepIndex++;
    
    // Если это был последний шаг
    if (currentStepIndex >= sc.correctSequence.length) {
      drawer.style.display = 'none';
      sendToGoogleSheets(sc.title, true);
      
      // Ждем 2 секунды и запускаем новый сценарий (новое окно)
      setTimeout(() => {
        startScenario(currentScenarioIndex + 1);
      }, 2000);
      
    } else {
      // Иначе готовим следующий шаг
      updateStepTitle();
    }
  } else {
    // ОТВЕТ НЕВЕРНЫЙ
    addMessageToChat('Система', '❌ Ошибка! Этот шаблон здесь не подходит. Попробуйте другой.', false);
    sendToGoogleSheets(sc.title, false);
  }
}

// Кнопка сброса/старта справа
document.getElementById('btn-watch').onclick = () => {
  startScenario(0);
};
