const TEMPLATES = {
  start: { id: "start", name: "Начало", text: "Здравствуйте! Приступаю к рассмотрению вашего обращения." },
  close: { id: "close", name: "Закрытие / Конец", text: "Я закрываю ваше обращение, приятной игры!" },
  forumPlayer: { id: "forumPlayer", name: "Форум (игрок)", text: "Данное нарушение рассматривается только на форуме. Оставьте жалобу там." },
  sp: { id: "sp", name: "Слежка / sp", text: "Слежу за игроком." },
  askId: { id: "askId", name: "Уточнить ID", text: "Уточните ID нарушителя." },
  noViolations: { id: "noViolations", name: "Нарушений нет", text: "При мне нарушений не выявлено. Если у вас есть доказательства, оставьте жалобу на форуме." },
  punished: { id: "punished", name: "Игрок наказан", text: "Игрок был наказан. Приятной игры!" },
  repair: { id: "repair", name: "Чин", text: "Для решения проблемы воспользуйтесь игровыми системами call 090 или gps-Ближайшие места." }
};

const SCENARIOS = [
  { 
    id: 1, 
    title: "Помогите (игрок уехал)", 
    playerMessage: "Помогите", 
    correctSequence: ["start", "close"], 
    explanation: "Ответили «Начало», игрок сказал спасибо и уехал -> «Закрытие»." 
  },
  { 
    id: 2, 
    title: "Обманули", 
    playerMessage: "Меня обманули, помогите", 
    correctSequence: ["start", "forumPlayer", "close"], 
    explanation: "НРП обман -> Начало -> Форум (игрок) -> Закрытие." 
  },
  { 
    id: 3, 
    title: "Помогите 123 дм (нарушитель)", 
    playerMessage: "Помогите, 123 дм нарушает", 
    correctSequence: ["start", "sp", "punished", "close"], 
    explanation: "Жалоба на нарушителя -> Слежка -> Наказали -> Закрытие." 
  },
  { 
    id: 4, 
    title: "Он читер (без ID)", 
    playerMessage: "Он читер, сделайте что-нибудь", 
    correctSequence: ["start", "askId", "sp", "noViolations", "close"], 
    explanation: "Нет ID -> Уточняем ID -> Слежка -> Нарушений нет -> Закрытие." 
  },
  { 
    id: 5, 
    title: "Почините", 
    playerMessage: "Почините машину пожалуйста", 
    correctSequence: ["start", "repair", "close"], 
    explanation: "Просьба починить -> Начало -> Чин -> Закрытие." 
  },
  { 
    id: 6, 
    title: "Достаньте из воды (дальнобойщик)", 
    playerMessage: "Я дальнобойщик, застрял в воде, достаньте", 
    correctSequence: ["start", "close"], 
    explanation: "Дальнобойщика спавним сразу -> Начало -> Закрытие (после помощи)." 
  }
];
