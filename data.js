const TEMPLATES = {
  start: { id: "start", name: "Начало", text: "Здравствуйте! Приступаю к рассмотрению вашего обращения.", triggers: ["любое обращение"] },
  close: { id: "close", name: "Закрытие / Конец", text: "Я закрываю ваше обращение, приятной игры!", triggers: ["игрок не отвечает", "вопросов нет"] },
  whatHappened: { id: "whatHappened", name: "Что случилось?", text: "Расскажите, что у вас случилось?", triggers: ["непонятное обращение"] },
  questions: { id: "questions", name: "Вопросы", text: "У вас остались какие-то вопросы?", triggers: ["вопрос решён"] },
  sp: { id: "sp", name: "Слежка / sp", text: "Слежу за игроком.", triggers: ["жалоба на игрока", "просьба помочь"] },
  noViolations: { id: "noViolations", name: "Нарушений нет", text: "При мне нарушений не выявлено. Если у вас есть доказательства, оставьте жалобу на форуме.", triggers: ["слежка без нарушений"] },
  forumDispleased: { id: "forumDispleased", name: "Форум (недоволен)", text: "Если вы не довольны работой администрации, то напишите жалобу на форум.", triggers: ["не согласен с наказанием"] },
  forumPlayer: { id: "forumPlayer", name: "Форум (игрок)", text: "Данное нарушение рассматривается только на форуме. Оставьте жалобу там.", triggers: ["нрп обман"] },
  repair: { id: "repair", name: "Чин", text: "Для решения проблемы воспользуйтесь игровыми системами call 090 или gps-Ближайшие места.", triggers: ["починить", "заправить"] },
  offTopic: { id: "offTopic", name: "Не по теме", text: "Ваше обращение составлено не по теме.", triggers: ["бред"] },
  offTopic2: { id: "offTopic2", name: "Не по теме x2", text: "Повторяю: обращение не по теме. Если вы продолжите, то оно будет закрыто.", triggers: ["игнор"] },
  deal: { id: "deal", name: "Сделка", text: "Фиксируйте сделку под фрапс, в случае обмана напишите жалобу на форум.", triggers: ["проследить за сделкой"] }
};

const SCENARIOS = [
  { id: 1, title: "Игрок пишет: «Помогите»", playerMessage: "Помогите", correctSequence: ["start", "sp"], explanation: "После шаблона «Начало» сразу заходим в слежку." },
  { id: 2, title: "Игрок пишет: «Меня обманули при сделке»", playerMessage: "Меня обманули при сделке, помогите", correctSequence: ["start", "deal"], explanation: "Просьба проследить за сделкой → шаблон «Сделка»." },
  { id: 3, title: "Игрок пишет: «Хочу починить машину»", playerMessage: "Хочу починить машину", correctSequence: ["start", "repair"], explanation: "Просьба починить/заправить → шаблон «Чин»." },
  { id: 4, title: "Игрок жалуется на другого игрока", playerMessage: "Игрок ID 123 нарушает правила", correctSequence: ["start", "sp"], explanation: "Жалоба на игрока → шаблон «Слежка»." },
  { id: 5, title: "После слежки нарушений нет", playerMessage: "Он читерит!", correctSequence: ["start", "sp", "noViolations"], explanation: "Слежка без нарушений → шаблон «Нарушений нет»." },
  { id: 6, title: "Игрок недоволен наказанием", playerMessage: "Почему меня забанили? Я не согласен!", correctSequence: ["start", "forumDispleased"], explanation: "Не согласен с наказанием → шаблон «Форум (недоволен)»." },
  { id: 7, title: "НРП обман", playerMessage: "Он меня нрп обманул", correctSequence: ["start", "forumPlayer"], explanation: "НРП обман → шаблон «Форум (игрок)»." },
  { id: 8, title: "Непонятное обращение", playerMessage: "У меня проблема", correctSequence: ["start", "whatHappened"], explanation: "Непонятное обращение → шаблон «Что случилось?»." },
  { id: 9, title: "Вопрос решён", playerMessage: "Спасибо, помогли", correctSequence: ["start", "questions"], explanation: "Вопрос решён → шаблон «Вопросы»." },
  { id: 10, title: "Бред в адекватной формулировке", playerMessage: "Расскажите мне про курс доллара", correctSequence: ["start", "offTopic"], explanation: "Бред → шаблон «Не по теме»." },
  { id: 11, title: "Игрок продолжает не по теме", playerMessage: "Ну расскажите, пожалуйста", correctSequence: ["start", "offTopic", "offTopic2"], explanation: "Игнор → шаблон «Не по теме x2»." },
  { id: 12, title: "Игрок не отвечает", playerMessage: "… (молчание)", correctSequence: ["start", "close"], explanation: "Игрок не отвечает → шаблон «Закрытие»." }
];
