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

const SCENARIOS = [
  { id: 1, title: "Помогите (игрок уехал)", playerMessage: "Помогите пожалуйста", correctSequence: ["start", "close"], explanation: "Игрок поблагодарил и уехал." },
  { id: 2, title: "Обманули", playerMessage: "Меня обманули, помогите", correctSequence: ["start", "forumPlayer", "close"], explanation: "НРП обман." },
  { id: 3, title: "Помогите 123 дм", playerMessage: "Помогите, 123 дм нарушает", correctSequence: ["start", "sp", "punished", "close"], explanation: "Слежка за нарушителем." },
  { id: 4, title: "Он читер", playerMessage: "Он читер, сделайте что-нибудь", correctSequence: ["start", "askId", "sp", "noViolations", "close"], explanation: "Уточняем ID и следим." },
  { id: 5, title: "Почините", playerMessage: "Почините машину пожалуйста", correctSequence: ["start", "repair", "close"], explanation: "Вызов механика." },
  { id: 6, title: "Проблема (непонятно)", playerMessage: "У меня проблема", correctSequence: ["start", "whatHappened", "close"], explanation: "Уточняем детали." },
  { id: 7, title: "Сделка", playerMessage: "Хочу проследить за сделкой", correctSequence: ["start", "deal", "close"], explanation: "Просит проследить сделку." },
  { id: 8, title: "Недоволен админом", playerMessage: "Вы плохой админ, я недоволен", correctSequence: ["start", "forumDispleased", "close"], explanation: "Жалоба на администрацию." },
  { id: 9, title: "Бред", playerMessage: "А какой сегодня курс доллара?", correctSequence: ["start", "offTopic", "close"], explanation: "Не по теме." }
];
