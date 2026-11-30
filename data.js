const TEMPLATES = {
  start: { id: "start", name: "Начало", text: "Здравствуйте! Приступаю к рассмотрению вашего обращения.", triggers: ["любое обращение"] },
  close: { id: "close", name: "Закрытие / Конец", text: "Я закрываю ваше обращение, приятной игры!", triggers: ["завершение диалога"] },
  whatHappened: { id: "whatHappened", name: "Что случилось?", text: "Расскажите, что у вас случилось?", triggers: ["непонятное обращение"] },
  questions: { id: "questions", name: "Вопросы", text: "У вас остались какие-то вопросы?", triggers: ["вопрос решён"] },
  sp: { id: "sp", name: "Слежка / sp", text: "Слежу за игроком.", triggers: ["просьба проследить за нарушителем"] },
  noViolations: { id: "noViolations", name: "Нарушений нет", text: "При мне нарушений не выявлено. Если у вас есть доказательства, оставьте жалобу на форуме.", triggers: ["слежка без нарушений"] },
  forumDispleased: { id: "forumDispleased", name: "Форум (недоволен)", text: "Если вы не довольны работой администрации, то напишите жалобу на форум.", triggers: ["не согласен с наказанием"] },
  forumPlayer: { id: "forumPlayer", name: "Форум (игрок)", text: "Данное нарушение рассматривается только на форуме. Оставьте жалобу там.", triggers: ["нрп обман"] },
  repair: { id: "repair", name: "Чин", text: "Для решения проблемы воспользуйтесь игровыми системами call 090 или gps-Ближайшие места.", triggers: ["починить", "заправить"] },
  offTopic: { id: "offTopic", name: "Не по теме", text: "Ваше обращение составлено не по теме.", triggers: ["бред"] },
  offTopic2: { id: "offTopic2", name: "Не по теме x2", text: "Повторяю: обращение не по теме. Если вы продолжите, то оно будет закрыто.", triggers: ["игнор"] },
  deal: { id: "deal", name: "Сделка", text: "Фиксируйте сделку под фрапс, в случае обмана напишите жалобу на форум.", triggers: ["проследить за сделкой"] }
};

const SCENARIOS = [
  { 
    id: 1, 
    title: "Игрок пишет: «Помогите» (без контекста)", 
    playerMessage: "Помогите", 
    correctSequence: ["start", "whatHappened", "close"], 
    explanation: "Сначала «Начало». Так как непонятно, что нужно, спрашиваем «Что случилось?» и закрываем." 
  },
  { 
    id: 2, 
    title: "Игрок пишет: «Меня обманули при сделке»", 
    playerMessage: "Меня обманули при сделке, помогите", 
    correctSequence: ["start", "deal", "close"], 
    explanation: "Просьба по сделке → «Сделка», затем закрываем." 
  },
  { 
    id: 3, 
    title: "Игрок пишет: «Хочу починить машину»", 
    playerMessage: "Хочу починить машину", 
    correctSequence: ["start", "repair", "close"], 
    explanation: "Просьба починить → «Чин», затем закрываем." 
  },
  { 
    id: 4, 
    title: "Жалоба на нарушителя с просьбой проследить", 
    playerMessage: "Игрок ID 123 нарушает правила, проследите за ним", 
    correctSequence: ["start", "sp", "close"], 
    explanation: "Просьба проследить → «Слежка / sp», затем закрываем." 
  },
  { 
    id: 5, 
    title: "Слежка не выявила нарушений", 
    playerMessage: "Он читерит! Проверьте его", 
    correctSequence: ["start", "sp", "noViolations", "close"], 
    explanation: "Слежка без нарушений → «Нарушений нет», затем закрываем." 
  },
  { 
    id: 6, 
    title: "Игрок недоволен наказанием", 
    playerMessage: "Почему меня забанили? Я не согласен!", 
    correctSequence: ["start", "forumDispleased", "close"], 
    explanation: "Не согласен с наказанием → «Форум (недоволен)», затем закрываем." 
  },
  { 
    id: 7, 
    title: "НРП обман", 
    playerMessage: "Он меня нрп обманул", 
    correctSequence: ["start", "forumPlayer", "close"], 
    explanation: "НРП обман → «Форум (игрок)», затем закрываем." 
  },
  { 
    id: 8, 
    title: "Непонятное обращение", 
    playerMessage: "У меня проблема", 
    correctSequence: ["start", "whatHappened", "close"], 
    explanation: "Непонятное обращение → «Что случилось?», затем закрываем." 
  },
  { 
    id: 9, 
    title: "Вопрос решён", 
    playerMessage: "Спасибо, помогли", 
    correctSequence: ["start", "questions", "close"], 
    explanation: "Вопрос решён → «Вопросы», затем закрываем." 
  },
  { 
    id: 10, 
    title: "Бред в адекватной формулировке", 
    playerMessage: "Расскажите мне про курс доллара", 
    correctSequence: ["start", "offTopic", "close"], 
    explanation: "Бред → «Не по теме», затем закрываем." 
  },
  { 
    id: 11, 
    title: "Игрок продолжает не по теме", 
    playerMessage: "Ну расскажите, пожалуйста", 
    correctSequence: ["start", "offTopic", "offTopic2", "close"], 
    explanation: "Игнор → «Не по теме x2», затем закрываем." 
  },
  { 
    id: 12, 
    title: "Игрок не отвечает", 
    playerMessage: "… (молчание)", 
    correctSequence: ["start", "close"], 
    explanation: "Игрок не отвечает → сразу закрываем." 
  }
];
