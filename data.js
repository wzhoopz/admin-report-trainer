const NICKNAMES = ["Muhammad_Tom", "Stich_Mortan", "Ilya_Domododedovo", "Artur_Black", "John_Wick", "Nikita_Belov", "Oleg_Tinkoff"];

const TEMPLATES = {
  start: { id: "start", name: "начало", text: "Здравствуйте! Приступаю к рассмотрению вашего обращения." },
  close: { id: "close", name: "конец", text: "Я закрываю ваше обращение, приятной игры!" },
  whatHappened: { id: "whatHappened", name: "Что случилось?", text: "Расскажите, что у вас случилось?" },
  questions: { id: "questions", name: "Вопросы", text: "У вас остались какие-то вопросы?" },
  sp: { id: "sp", name: "слежка", text: "Слежу за игроком." },
  noViolations: { id: "noViolations", name: "Нарушений нет", text: "При мне нарушений не выявлено. Если у вас есть доказательства, оставьте жалобу на форуме." },
  forumDispleased: { id: "forumDispleased", name: "Форум (недоволен)", text: "Если вы не довольны работой администрации, то напишите жалобу на форум." },
  forumPlayer: { id: "forumPlayer", name: "Форум (игрок)", text: "Данное нарушение рассматривается только на форуме. Оставьте жалобу там." },
  repair: { id: "repair", name: "чин", text: "Для решения проблемы воспользуйтесь игровыми системами call 090 или gps-Ближайшие места." },
  offTopic: { id: "offTopic", name: "Не по теме", text: "Ваше обращение составлено не по теме." },
  offTopic2: { id: "offTopic2", name: "Не по теме x2", text: "Повторяю: обращение не по теме. Если вы продолжите, то оно будет закрыто." },
  deal: { id: "deal", name: "сделка", text: "Фиксируйте сделку под фрапс, в случае обмана напишите жалобу на форум." }
};

// Теперь у каждого шага есть ответ игрока (playerReply), чтобы диалог был живым
const SCENARIOS = [
  { 
    id: 1, 
    title: "Помогите (игрок уехал)", 
    playerMessage: "Помогите пожалуйста", 
    steps: [
      { correct: "start", playerReply: "Привет, помогите, я не знаю что делать." },
      { correct: "whatHappened", playerReply: "Да у меня машина сломалась." },
      { correct: "close", playerReply: "Спасибо, поехал!" }
    ]
  },
  { 
    id: 2, 
    title: "Обманули", 
    playerMessage: "Меня обманули, помогите", 
    steps: [
      { correct: "start", playerReply: "Он забрал деньги и убежал." },
      { correct: "forumPlayer", playerReply: "Ага, понял, сейчас напишу." },
      { correct: "close", playerReply: "Спасибо." }
    ]
  },
  { 
    id: 3, 
    title: "Нарушитель", 
    playerMessage: "Помогите, 123 дм нарушает", 
    steps: [
      { correct: "start", playerReply: "Он гоняет по встречке и бьет машины." },
      { correct: "sp", playerReply: "Хорошо, жду." },
      { correct: "punished", playerReply: "Спасибо, что наказали." },
      { correct: "close", playerReply: "Приятной игры." }
    ]
  },
  { 
    id: 4, 
    title: "Читер", 
    playerMessage: "Он читер, сделайте что-нибудь", 
    steps: [
      { correct: "start", playerReply: "Летает по воздуху на машине." },
      { correct: "askId", playerReply: "Айди 456, вроде." },
      { correct: "sp", playerReply: "Ок, смотрю." },
      { correct: "noViolations", playerReply: "Понял, напишу на форум." },
      { correct: "close", playerReply: "Спасибо за помощь." }
    ]
  },
  { 
    id: 5, 
    title: "Починить", 
    playerMessage: "Почините машину пожалуйста", 
    steps: [
      { correct: "start", playerReply: "Она перевернулась." },
      { correct: "repair", playerReply: "Сейчас вызову." },
      { correct: "close", playerReply: "Спасибо, все работает." }
    ]
  },
  { 
    id: 6, 
    title: "Бред", 
    playerMessage: "Какой сегодня курс доллара?", 
    steps: [
      { correct: "start", playerReply: "Ну так что там с долларом?" },
      { correct: "offTopic", playerReply: "Почему не по теме? Я просто спросил." },
      { correct: "offTopic2", playerReply: "Ладно, понял." },
      { correct: "close", playerReply: "Пока." }
    ]
  }
];
