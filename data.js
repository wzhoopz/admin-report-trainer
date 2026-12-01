const NICKNAMES = ["Muhammad_Tom", "Stich_Mortan", "Ilya_Domododedovo", "Artur_Black", "John_Wick", "Nikita_Belov", "Oleg_Tinkoff", "Vladimir_Putin", "Danil_Mironov", "Egor_Kreed", "Alex_Mercer", "Denis_Petrov", "Kirill_Smirnov", "Maxim_Kuznetsov"];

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
  deal: { id: "deal", name: "сделка", text: "Фиксируйте сделку под фрапс, в случае обмана напишите жалобу на форум." },
  askId: { id: "askId", name: "Уточнить ID", text: "Уточните ID нарушителя." },
  punished: { id: "punished", name: "Игрок наказан", text: "Нарушитель был наказан." },
  spawn: { id: "spawn", name: "Спавн", text: "Я вас заспавнил. Будьте аккуратнее." }
};

const SCENARIOS = [
  { 
    id: 1, title: "Помогите (игрок уехал)", playerMessage: "Помогите пожалуйста", 
    steps: [
      { correct: "start", playerReply: "Привет, у меня колесо спустило." },
      { correct: "close", playerReply: "Спасибо, я уже сам починил, поехал!" }
    ]
  },
  { 
    id: 2, title: "Обманули", playerMessage: "Меня обманули на деньги", 
    steps: [
      { correct: "start", playerReply: "Я дал ему 50к, а он скрылся." },
      { correct: "forumPlayer", playerReply: "Ага, понял, пойду писать на форум." },
      { correct: "close", playerReply: "Спасибо за информацию." }
    ]
  },
  { 
    id: 3, title: "ДМ (Нарушитель)", playerMessage: "Помогите, 123 дм нарушает", 
    steps: [
      { correct: "start", playerReply: "Он стреляет по всем без причины." },
      { correct: "sp", playerReply: "Хорошо, жду." },
      { correct: "punished", playerReply: "Спасибо, что разобрались." },
      { correct: "close", playerReply: "Приятной игры." }
    ]
  },
  { 
    id: 4, title: "Читер (без ID)", playerMessage: "Он читер, сделайте что-нибудь", 
    steps: [
      { correct: "start", playerReply: "Летает по воздуху на машине." },
      { correct: "askId", playerReply: "Айди 456 вроде, точно не помню." },
      { correct: "sp", playerReply: "Ок, смотрю за ним." },
      { correct: "noViolations", playerReply: "Понял, напишу на форум с видео." },
      { correct: "close", playerReply: "Спасибо за помощь." }
    ]
  },
  { 
    id: 5, title: "Починить", playerMessage: "Почините машину пожалуйста", 
    steps: [
      { correct: "start", playerReply: "Она перевернулась на трассе." },
      { correct: "repair", playerReply: "Сейчас вызову механика." },
      { correct: "close", playerReply: "Спасибо, все работает." }
    ]
  },
  { 
    id: 6, title: "Бред", playerMessage: "Какой сегодня курс доллара?", 
    steps: [
      { correct: "start", playerReply: "Ну так что там с долларом?" },
      { correct: "offTopic", playerReply: "Почему не по теме? Я просто спросил." },
      { correct: "offTopic2", playerReply: "Ладно, понял." },
      { correct: "close", playerReply: "Пока." }
    ]
  },
  { 
    id: 7, title: "Сделка", playerMessage: "Сделка на 1кк, обманут", 
    steps: [
      { correct: "start", playerReply: "Он обещал перевести, но кинул." },
      { correct: "deal", playerReply: "Ага, нужно было фрапсить..." },
      { correct: "close", playerReply: "Понял." }
    ]
  },
  { 
    id: 8, title: "Недоволен админом", playerMessage: "Почему меня забанили? Я не согласен!", 
    steps: [
      { correct: "start", playerReply: "Я ничего не нарушал!" },
      { correct: "forumDispleased", playerReply: "Ладно, напишу жалобу." },
      { correct: "close", playerReply: "До свидания." }
    ]
  },
  { 
    id: 9, title: "Вода (дальнобойщик)", playerMessage: "Я дальнобойщик, упал в воду, достаньте", 
    steps: [
      { correct: "start", playerReply: "Я с грузом, не могу выбраться." },
      { correct: "spawn", playerReply: "Спасибо!" },
      { correct: "close", playerReply: "Поехал дальше." }
    ]
  },
  { 
    id: 10, title: "Вода (обычный)", playerMessage: "Я в воде, помогите", 
    steps: [
      { correct: "start", playerReply: "Упал с моста." },
      { correct: "spawn", playerReply: "Спасибо, что вытащили." },
      { correct: "close", playerReply: "Приятной игры." }
    ]
  },
  { 
    id: 11, title: "Оскорбления", playerMessage: "Он меня оскорбляет в чате", 
    steps: [
      { correct: "start", playerReply: "Пишет всякие гадости." },
      { correct: "sp", playerReply: "Смотрю." },
      { correct: "punished", playerReply: "Спасибо, заблокировали." },
      { correct: "close", playerReply: "Хорошего дня." }
    ]
  },
  { 
    id: 12, title: "Спросил про вопросы", playerMessage: "У меня все", 
    steps: [
      { correct: "start", playerReply: "Спасибо за помощь." },
      { correct: "questions", playerReply: "Нет, вопросов больше нет." },
      { correct: "close", playerReply: "До свидания." }
    ]
  }
];
