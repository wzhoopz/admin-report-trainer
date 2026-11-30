const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzQqg35X28boKA_xJy9RGhNFvme4EpM9SbPPwr4v-cT_-8VV7ffNJWP-7NicuISnox1/exec";

let currentNickname = "";

document.addEventListener('DOMContentLoaded', () => {
  const btnLogin = document.getElementById('btn-login');
  const loginInput = document.getElementById('login-nickname');

  if (btnLogin) {
    btnLogin.addEventListener('click', () => {
      const nick = loginInput.value.trim();
      if (!nick) {
        alert("Пожалуйста, введите никнейм!");
        return;
      }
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
    console.log("Данные отправлены");
  } catch (error) {
    console.error("Ошибка:", error);
  }
}

const modal = document.getElementById('trainer-modal');
const btnCloseModal = document.getElementById('modal-close');
const chatArea = document.getElementById('chat-area');
const tplGrid = document.getElementById('templates-grid');
const seqList = document.getElementById('sequence-list');
const feedback = document.getElementById('feedback');
const scenarioDesc = document.getElementById('scenario-desc');

let currentScenarioIndex = 0;
let userSequence = [];
let isLocked = false;

function startScenario(index) {
  if (index >= SCENARIOS.length) {
    chatArea.innerHTML = `
      <div class="message">
        <div class="msg-avatar">👤</div>
        <div class="msg-bubble">
          <div class="msg-info"><span class="msg-name">Система</span></div>
          Поздравляем! Вы прошли все сценарии тренажёра.
        </div>
      </div>`;
    return;
  }

  const sc = SCENARIOS[index];
  currentScenarioIndex = index;
  userSequence = [];
  isLocked = false;

  chatArea.innerHTML = '';
  addMessageToChat('Игрок', sc.playerMessage, false);
  scenarioDesc.textContent = sc.title + '. Выберите правильную последовательность действий.';
  renderTemplates();
  renderSequence();
  feedback.className = 'feedback hidden';
  modal.classList.add('active');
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
  tplGrid.innerHTML = '';
  Object.values(TEMPLATES).forEach(tpl => {
    const btn = document.createElement('button');
    btn.className = 'tpl-btn';
    btn.innerHTML = `<strong>${tpl.name}</strong> ${tpl.text}`;
    btn.onclick = () => {
      if (isLocked) return;
      userSequence.push(tpl.id);
      renderSequence();
    };
    tplGrid.appendChild(btn);
  });
}

function renderSequence() {
  seqList.innerHTML = '';
  userSequence.forEach(id => {
    const chip = document.createElement('span');
    chip.className = 'seq-chip';
    chip.textContent = TEMPLATES[id].name;
    seqList.appendChild(chip);
  });
}

document.getElementById('btn-undo').onclick = () => {
  if (isLocked) return;
  userSequence.pop();
  renderSequence();
};

document.getElementById('btn-check').onclick = () => {
  if (isLocked) return;
  const currentSc = SCENARIOS[currentScenarioIndex];
  const correct = currentSc.correctSequence;
  const isCorrect = userSequence.length === correct.length && 
                    userSequence.every((val, i) => val === correct[i]);

  feedback.classList.remove('hidden');
  sendToGoogleSheets(currentSc.title, userSequence, correct, isCorrect);

  if (isCorrect) {
    isLocked = true;
    feedback.className = 'feedback success';
    feedback.innerHTML = `✅ <b>Верно!</b> ${currentSc.explanation}`;

    userSequence.forEach((tplId, i) => {
      setTimeout(() => {
        addMessageToChat('Вы (Админ)', TEMPLATES[tplId].text, true);
      }, i * 800);
    });

    setTimeout(() => {
      modal.classList.remove('active');
      setTimeout(() => startScenario(currentScenarioIndex + 1), 500);
    }, 3000 + userSequence.length * 800);

  } else {
    feedback.className = 'feedback error';
    feedback.innerHTML = `❌ <b>Неверно.</b> Попробуйте другую комбинацию.`;
    userSequence = [];
    renderSequence();
  }
};

btnCloseModal.onclick = () => modal.classList.remove('active');

document.getElementById('btn-watch').onclick = () => {
  startScenario(0);
};
