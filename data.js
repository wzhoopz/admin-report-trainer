const TEMPLATES = {
  start: { id: "start", name: "Начало", text: "Здравствуйте! Приступаю к рассмотрению вашего обращения." },
  close: { id: "close", name: "Закрытие / Конец", text: "Я закрываю ваше обращение, приятной игры!" },
  whatHappened: { id: "whatHappened", name: "Что случилось?", text: "Расскажите, что у вас случилось?" },
  questions: { id: "questions", name: "Вопросы", text: "У вас остались какие-то вопросы?" },
  sp: { id: "sp", name: "Слежка / sp", text: "Слежу за игроком." },
  noViolations: { id: "noViolations", name: "Нарушений нет", text: "При мне нарушений не выявлено. Если у вас есть доказательства, оставьте жалобу на форуме." },
  forumDispleased: { id: "forumDispleased", name: "Форум (недоволен)", text: "Если вы не довольны работой администрации, то напишите жалобу на форум." },
  forumPlayer: { id: "forumPlayer", name: "Форум (игрок)", text: "Данное нарушение рассматривается только на форуме. Оставьте жалобу там." },
  repair: { id: "repair", name: "Чин", text: "Для решения проблемы воспользуйтесь игровыми системами call 090 или gps-Ближайшие места." },
  offTopic: { id: "offTopic", name: "Не по теме", text: "Ваше обращение составлено не по теме." },
  offTopic2: { id: "offTopic2", name: "Не по теме x2", text: "Повторяю: обращение не по теме. Если вы продолжите, то оно будет закрыто." },
  deal: { id: "deal", name: "Сделка", text: "Фиксируйте сделку под фрапс, в случае обмана напишите жалобу на форум." }
};

const SCENARIOS = [
  { 
    id: 1, 
    title: "Игрок пишет: «Помогите» (без контекста)", 
    playerMessage: "Помогите", 
    correctSequence: ["start", "whatHappened", "close"], 
    explanation: "Начало -> Непонятно, что нужно (Что случилось?) -> Закрытие." 
  },
  { 
    id: 2, 
    title: "Игрок пишет: «Меня обманули при сделке»", 
    playerMessage: "Меня обманули при сделке, помогите", 
    correctSequence: ["start", "deal", "close"], 
    explanation: "Начало -> Сделка -> Закрытие." 
  },
  { 
    id: 3, 
    title: "Игрок пишет: «Хочу починить машину»", 
    playerMessage: "Хочу починить машину", 
    correctSequence: ["start", "repair", "close"], 
    explanation: "Начало -> Чин -> Закрытие." 
  },
  { 
    id: 4, 
    title: "Жалоба на нарушителя с просьбой проследить", 
    playerMessage: "Игрок ID 123 нарушает правила, проследите за ним", 
    correctSequence: ["start", "sp", "close"], 
    explanation: "Просит проследить -> Начало -> Слежка -> Закрытие." 
  },
  { 
    id: 5, 
    title: "Слежка не выявила нарушений", 
    playerMessage: "Он читерит! Проверьте его", 
    correctSequence: ["start", "sp", "noViolations", "close"], 
    explanation: "Начало -> Слежка -> Нарушений нет -> Закрытие." 
  },
  { 
    id: 6, 
    title: "Игрок недоволен наказанием", 
    playerMessage: "Почему меня забанили? Я не согласен!", 
    correctSequence: ["start", "forumDispleased", "close"], 
    explanation: "Начало -> Форум (недоволен) -> Закрытие." 
  },
  { 
    id: 7, 
    title: "НРП обман", 
    playerMessage: "Он меня нрп обманул", 
    correctSequence: ["start", "forumPlayer", "close"], 
    explanation: "Начало -> Форум (игрок) -> Закрытие." 
  },
  { 
    id: 8, 
    title: "Непонятное обращение", 
    playerMessage: "У меня проблема", 
    correctSequence: ["start", "whatHappened", "close"], 
    explanation: "Начало -> Что случилось? -> Закрытие." 
  },
  { 
    id: 9, 
    title: "Вопрос решён", 
    playerMessage: "Спасибо, помогли", 
    correctSequence: ["start", "questions", "close"], 
    explanation: "Начало -> Вопросы -> Закрытие." 
  },
  { 
    id: 10, 
    title: "Бред в адекватной формулировке", 
    playerMessage: "Расскажите мне про курс доллара", 
    correctSequence: ["start", "offTopic", "close"], 
    explanation: "Начало -> Не по теме -> Закрытие." 
  },
  { 
    id: 11, 
    title: "Игрок продолжает не по теме", 
    playerMessage: "Ну расскажите, пожалуйста", 
    correctSequence: ["start", "offTopic", "offTopic2", "close"], 
    explanation: "Начало -> Не по теме -> Не по теме x2 -> Закрытие." 
  },
  { 
    id: 12, 
    title: "Игрок не отвечает", 
    playerMessage: "… (молчание)", 
    correctSequence: ["start", "close"], 
    explanation: "Начало -> Закрытие." 
  }
];
