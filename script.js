const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzQqg35X28boKA_xJy9RGhNFvme4EpM9SbPPwr4v-cT_-8VV7ffNJWP-7NicuISnox1/exec";

let currentNickname = "";
let currentScenarioIndex = 0;
let userSequence = [];
let isLocked = false;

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
      
      // Очищаем чат перед стартом
      document.getElementById('chat-area').innerHTML = '';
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
async function sendToGoogleSheets(scenarioTitle, userSeq, correctSeq, isCorrect) {
  if (!GOOGLE_SHEET_URL) return;
  const userSeqNames = userSeq.map(id => TEMPLATES[id].name).join(' -> ');
  const correctSeqNames = correctSeq.map(id => TEMPLATES[id].name).join(' -> ');

  const payload = {
    nickname: currentNickname,
    scenario: scenarioTitle,
    userSequence: userSeqNames || "Пусто",
    correctSequence: correctSeqNames,
    isCorrect: isCorrect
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
const inlineFeedback = document.getElementById('inline-feedback');
const drawer = document.getElementById('templates-drawer');

// Кнопка "..." открывает/закрывает панель
document.getElementById('btn-toggle-templates').onclick = () => {
  if (isLocked) return;
  drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
};

// Запуск сценария
function startScenario(index) {
  if (index >= SCENARIOS.length) {
    chatArea.innerHTML += `
      <div class="message">
        <div class="msg-avatar">👤</div>
        <div class="msg-bubble">
          <div class="msg-info"><span class="msg-name">Система</span></div>
          Поздравляем! Вы прошли все сценарии тренажёра. Можете обновить страницу, чтобы начать заново.
        </div>
      </div>`;
    drawer.style.display = 'none';
    return;
  }

  const sc = SCENARIOS[index];
  currentScenarioIndex = index;
  userSequence = [];
  isLocked = false;
  inlineFeedback.innerHTML = "";
  drawer.style.display = 'none';

  // Добавляем сообщение игрока
  addMessageToChat('Игрок', sc.playerMessage, false);
  
  // Рендерим кнопки шаблонов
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

function renderTemplates() {
  inlineGrid.innerHTML = '';
  Object.values(TEMPLATES).forEach(tpl => {
    const btn = document.createElement('button');
    btn.className = 'btn-quick';
    btn.style.margin = '2px';
    btn.textContent = tpl.name;
    btn.onclick = () => {
      if (isLocked) return;
      userSequence.push(tpl.id);
      updateInlineFeedback();
    };
    inlineGrid.appendChild(btn);
  });
}

function updateInlineFeedback() {
  const names = userSequence.map(id => TEMPLATES[id].name).join(' -> ');
  inlineFeedback.innerHTML = `<span style="color: #ff5e3a;">Ваш выбор:</span> ${names || 'пусто'}`;
}

// Кнопка "Отправить в чат" (Проверка ответа)
document.getElementById('btn-check-inline').onclick = () => {
  if (isLocked || userSequence.length === 0) return;
  
  const currentSc = SCENARIOS[currentScenarioIndex];
  const correct = currentSc.correctSequence;
  const isCorrect = userSequence.length === correct.length && 
                    userSequence.every((val, i) => val === correct[i]);

  // Отправляем в гугл таблицу
  sendToGoogleSheets(currentSc.title, userSequence, correct, isCorrect);
  
  // Закрываем панель выбора
  drawer.style.display = 'none';

  if (isCorrect) {
    isLocked = true;
    
    // Поочередно выводим ответы (шаблоны) в чат с задержкой
    userSequence.forEach((tplId, i) => {
      setTimeout(() => {
        addMessageToChat('Вы (Админ)', TEMPLATES[tplId].text, true);
      }, i * 800);
    });

    // Через пару секунд после последнего сообщения запускаем следующий сценарий
    setTimeout(() => {
      startScenario(currentScenarioIndex + 1);
    }, 2000 + userSequence.length * 800);

  } else {
    // Если ошибка — выводим сообщение и даем попробовать снова
    addMessageToChat('Система', '❌ Ошибка: неверная последовательность. Попробуйте еще раз.', false);
    userSequence = [];
    inlineFeedback.innerHTML = "";
  }
};
