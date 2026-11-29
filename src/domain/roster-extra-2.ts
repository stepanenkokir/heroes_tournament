import type { ExtraHeroSpec } from "./roster-extra-1";

export const EXTRA_ROSTER_PART_2: readonly ExtraHeroSpec[] = [
  {
    id: "scheherazade",
    slug: "scheherazade",
    name: "Шахерезада",
    origin: "Сказки тысячи и одной ночи",
    epithet: "Останавливает сказку на самом интересном месте ровно тысячу и одну ночь подряд",
    emblemKey: "scroll-lamp",
    accentHex: "#9b3d62",
    corpora: ["arab"],
    motifs: ["trickster", "reason", "will"],
    dominants: [
      {
        title: "А что было дальше — расскажу завтра!",
        description: "Обрывает историю на самом захватывающем повороте, и судьи сами просят дать ей ещё один ход.",
        domain: "word",
        primary: 88,
        secondary: 89
      },
      {
        title: "Сказка внутри другой сказки",
        description: "Прячет свой главный аргумент как матрёшку: пока соперник спорит с первой историей, срабатывает третья!",
        domain: "reason",
        primary: 84,
        secondary: 86
      },
      {
        title: "Разговор, который лечит злость",
        description: "Рассказывает так тепло и мудро, что даже самый грозный султан перестаёт хмуриться.",
        domain: "heart",
        primary: 81,
        secondary: 84
      },
      {
        title: "Тысяча и одна бессонная ночь",
        description: "Ни разу не зевнула и не сбилась с мысли за три года сказок подряд.",
        domain: "will",
        primary: 78,
        secondary: 82
      },
      {
        title: "Вышла спорить за всех подруг",
        description: "Идёт на самый опасный бой не ради похвалы, а чтобы выручить остальных.",
        domain: "honor",
        primary: 75,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Ой, это ещё пустяки по сравнению с...",
        description: "Легко отводит удар в сторону, начиная ещё более удивительную историю.",
        domain: "word",
        primary: 66,
        secondary: 86
      },
      {
        title: "Тысяча прочитанных книг в голове",
        description: "На любую хитрую каверзу мгновенно вспоминает похожий случай из старых сказок.",
        domain: "reason",
        primary: 64,
        secondary: 83
      },
      {
        title: "Сестричка Дуньязада вовремя попросила",
        description: "Знакомый голос из зала подаёт сигнал, и раунд тут же поворачивается в её пользу.",
        domain: "heart",
        primary: 62,
        secondary: 81
      },
      {
        title: "Лампа горит до самого рассвета",
        description: "Держит ровный и спокойный голос, как бы громко ни шумел соперник.",
        domain: "will",
        primary: 60,
        secondary: 79
      },
      {
        title: "Волшебная развязка под утро",
        description: "Когда кажется, что выхода нет, достаёт из рукава счастливый финал.",
        domain: "luck",
        primary: 58,
        secondary: 78
      }
    ]
  },
  {
    id: "nasreddin",
    slug: "nasreddin",
    name: "Ходжа Насреддин",
    origin: "Восточные сказки и притчи",
    epithet: "Едет на ослике задом наперёд и умудряется перехитрить любого судью на базаре",
    emblemKey: "donkey-lantern",
    accentHex: "#b56a21",
    corpora: ["arab"],
    motifs: ["trickster", "voyage", "reason"],
    dominants: [
      {
        title: "Звон монет за запах плова!",
        description: "Если соперник требует очки за пустые слова, Ходжа платит ему звоном в кармане — всё по-честному!",
        domain: "reason",
        primary: 86,
        secondary: 88
      },
      {
        title: "И ты прав, и ты тоже прав!",
        description: "Соглашается со всеми сразу так хитро, что спорщики сами видят свою глупость.",
        domain: "word",
        primary: 84,
        secondary: 86
      },
      {
        title: "Ищу ключи под фонарём, тут светлее",
        description: "Показывает всему залу, что соперник ищет ответ не там, где правда, а где удобнее хвастаться.",
        domain: "luck",
        primary: 81,
        secondary: 84
      },
      {
        title: "Хохот на весь базар",
        description: "Одной весёлой шуткой сдувает напыщенную важность с самого грозного богача.",
        domain: "heart",
        primary: 78,
        secondary: 80
      },
      {
        title: "За двадцать лет или ишак заговорит...",
        description: "Берёт такой длинный разбег по времени, что у нетерпеливого соперника кончаются ходы.",
        domain: "will",
        primary: 75,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Кушай плов, мой дорогой халат!",
        description: "Высмеивает тех, кто судит по нарядной одёжке, а не по умной голове.",
        domain: "honor",
        primary: 63,
        secondary: 81
      },
      {
        title: "Верхом на ослике лицом к хвосту",
        description: "Едет задом наперёд, зато прекрасно видит все подножки у себя за спиной!",
        domain: "luck",
        primary: 65,
        secondary: 85
      },
      {
        title: "Прикинулся простачком",
        description: "Пока соперник думает, что перед ним чудак, Ходжа уже посчитал все очки.",
        domain: "reason",
        primary: 64,
        secondary: 83
      },
      {
        title: "Байка за пиалой чая",
        description: "Переводит заумный спор на простой человеческий язык.",
        domain: "word",
        primary: 62,
        secondary: 82
      },
      {
        title: "Заступник бедняков",
        description: "Никогда не шутит над слабыми, поэтому весь базар стоит за него горой.",
        domain: "heart",
        primary: 60,
        secondary: 79
      }
    ]
  },
  {
    id: "aladdin",
    slug: "aladdin",
    name: "Аладдин",
    origin: "Сказки тысячи и одной ночи",
    epithet: "Потёр старую пыльную лампу — и к утру построил дворец с золотыми окнами",
    emblemKey: "magic-lamp",
    accentHex: "#a35229",
    corpora: ["arab"],
    motifs: ["trickster", "voyage"],
    dominants: [
      {
        title: "Потереть пыльную лампу",
        description: "Из самой невзрачной мелочи вызывает огромного джинна, который переворачивает весь раунд!",
        domain: "luck",
        primary: 85,
        secondary: 86
      },
      {
        title: "Мраморный дворец за одну ночь",
        description: "Вчера на столе было пусто, а к утру стоит готовое доказательство в три этажа.",
        domain: "will",
        primary: 81,
        secondary: 82
      },
      {
        title: "Меняю старые лампы на новые!",
        description: "Замечает хитрую подмену соперника и возвращает ему его же фальшивку.",
        domain: "reason",
        primary: 79,
        secondary: 83
      },
      {
        title: "Двадцать четвёртое окошко",
        description: "Специально оставляет одну деталь для соперника — и тот сразу показывает, что ничего не умеет!",
        domain: "word",
        primary: 77,
        secondary: 80
      },
      {
        title: "Горсть золотых монет для прохожих",
        description: "Не жадничает и делится удачей со всеми, кто болеет за него в зале.",
        domain: "heart",
        primary: 74,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Запасное волшебное кольцо",
        description: "Даже если утащили лампу, на пальце всегда есть колечко для быстрого спасения!",
        domain: "luck",
        primary: 65,
        secondary: 85
      },
      {
        title: "Стекляшки оказались изумрудами",
        description: "То, над чем соперник смеялся в начале боя, в финале оказывается чистыми алмазами.",
        domain: "reason",
        primary: 62,
        secondary: 81
      },
      {
        title: "Честное слово перед султаном",
        description: "Держит обещание до последнего камешка, без отговорок.",
        domain: "honor",
        primary: 60,
        secondary: 78
      },
      {
        title: "Подсказка умной царевны",
        description: "Вместе с принцессой переигрывает любого коварного колдуна.",
        domain: "heart",
        primary: 61,
        secondary: 79
      },
      {
        title: "Не сдаваться в тёмной пещере",
        description: "Даже когда вход завалило камнями, спокойно ищет выход на свет.",
        domain: "will",
        primary: 59,
        secondary: 77
      }
    ]
  },
  {
    id: "puss-in-boots",
    slug: "puss-in-boots",
    name: "Кот в сапогах",
    origin: "Сказки Шарля Перро",
    epithet: "Выпросил пару сапог и за полчаса сделал своего хозяина маркизом де Карабасом",
    emblemKey: "cavalier-boot",
    accentHex: "#9e4424",
    corpora: ["letters"],
    motifs: ["trickster", "voyage"],
    dominants: [
      {
        title: "Эти луга принадлежат маркизу Карабасу!",
        description: "Заявляет права на половину очков раунда с таким важным видом, что никто не смеет перечить.",
        domain: "word",
        primary: 87,
        secondary: 88
      },
      {
        title: "А слабо превратиться в мышку?",
        description: "Берёт грозного великана на слабо — и ам! — проблема съедена за один укус.",
        domain: "reason",
        primary: 84,
        secondary: 87
      },
      {
        title: "Подарок от имени маркиза",
        description: "Приносит судьям такой приятный сюрприз в мешке, что счёт сразу качается в его сторону.",
        domain: "luck",
        primary: 81,
        secondary: 84
      },
      {
        title: "Снимите шляпу, господа!",
        description: "Кланяется с пером у самого пола, но когти под перчаткой держит наготове.",
        domain: "honor",
        primary: 76,
        secondary: 79
      },
      {
        title: "Урчание сытого кота",
        description: "Успокаивает зал мягким мурлыканьем, пока готовит решающий прыжок.",
        domain: "heart",
        primary: 74,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Прыжок в сапогах по черепичной крыше",
        description: "Только соперник прицелился — а Кот уже сидит на коньке крыши и умывает усы.",
        domain: "luck",
        primary: 65,
        secondary: 86
      },
      {
        title: "Караул! У маркиза украли платье!",
        description: "Поднимает такой артистичный переполох, что сопернику самому выдают штраф.",
        domain: "word",
        primary: 64,
        secondary: 85
      },
      {
        title: "Кошачье приземление на четыре лапы",
        description: "Как его ни подбрось в споре — всегда приземляется ровно на все четыре сапога.",
        domain: "will",
        primary: 61,
        secondary: 80
      },
      {
        title: "За верную службу — бархатная подушка",
        description: "Никогда не бросает своего хозяина в беде, даже если в наследство достался только кот.",
        domain: "heart",
        primary: 60,
        secondary: 79
      },
      {
        title: "Мышиная засада в мешке",
        description: "Держит шнурок наготове и захлопывает мешок ровно на последней секунде хода.",
        domain: "reason",
        primary: 59,
        secondary: 78
      }
    ]
  },
  {
    id: "pinocchio",
    slug: "pinocchio",
    name: "Пиноккио",
    origin: "Приключения деревянной куклы",
    epithet: "Деревянный мальчишка, у которого от любого вранья тут же вырастает длинный нос",
    emblemKey: "wooden-cap",
    accentHex: "#b85d22",
    corpora: ["letters"],
    motifs: ["trickster", "voyage"],
    dominants: [
      {
        title: "Детектор вранья прямо на лице!",
        description: "Стоит на арене кому-то соврать — нос сразу показывает, где спряталась неправда!",
        domain: "reason",
        primary: 84,
        secondary: 86
      },
      {
        title: "Деревянный лоб без синяков",
        description: "Идёт напролом из чистого соснового полена — попробуй переспорь такую деревяшку!",
        domain: "will",
        primary: 83,
        secondary: 84
      },
      {
        title: "Ой, меня заманили в кукольный театр!",
        description: "Устраивает на сцене такой шумный переполох, что все куклы и зрители кричат «Браво!».",
        domain: "word",
        primary: 80,
        secondary: 83
      },
      {
        title: "Костёр в животе гигантской акулы",
        description: "Даже проглоченный морским чудищем, заставляет его чихнуть и выплывает наружу!",
        domain: "luck",
        primary: 78,
        secondary: 81
      },
      {
        title: "Ради папы Карло и Джеппетто",
        description: "Доказывает делом, что у деревянной куклы сердце добрее, чем у многих важных господ.",
        domain: "heart",
        primary: 77,
        secondary: 82
      }
    ],
    appeals: [
      {
        title: "В воде не тонет!",
        description: "Сухое дерево держится на плаву в любой буре — потопить его в споре невозможно.",
        domain: "luck",
        primary: 65,
        secondary: 85
      },
      {
        title: "Совет Говорящего Сверчка",
        description: "Хоть и не сразу, но вспоминает умную подсказку сверчка со стены.",
        domain: "reason",
        primary: 62,
        secondary: 82
      },
      {
        title: "Клянусь, больше на Поле Чудес ни ногой!",
        description: "Больше не верит коту и лисе, которые обещают вырастить денежное дерево к утру.",
        domain: "honor",
        primary: 60,
        secondary: 79
      },
      {
        title: "Улыбка Феи с лазурными волосами",
        description: "Когда совсем туго, добрая защита спасает его от самых злых насмешек.",
        domain: "heart",
        primary: 63,
        secondary: 81
      },
      {
        title: "Стать настоящим мальчиком",
        description: "Исправляет свои ошибки честным трудом к финальному свистку.",
        domain: "will",
        primary: 61,
        secondary: 78
      }
    ]
  },
  {
    id: "red-riding-hood",
    slug: "red-riding-hood",
    name: "Красная Шапочка",
    origin: "Сказки Перро и братьев Гримм",
    epithet: "Идёт через лес с корзинкой пирожков и задаёт волку очень неудобные вопросы",
    emblemKey: "wicker-basket",
    accentHex: "#b02a2a",
    corpora: ["letters"],
    motifs: ["voyage", "reason", "honor"],
    dominants: [
      {
        title: "А почему у тебя такие большие уши?",
        description: "Задаёт три вежливых вопроса подряд — и с хитрого соперника слетает вся маскировка!",
        domain: "reason",
        primary: 86,
        secondary: 88
      },
      {
        title: "А почему у тебя такие большие зубы?!",
        description: "Выводит притворщика на чистую воду ровно за секунду до того, как тот хотел напасть.",
        domain: "word",
        primary: 84,
        secondary: 86
      },
      {
        title: "Горячий пирожок и горшочек масла",
        description: "Кто пришёл с добром к бабушке, за того болеют и лесные птицы, и строгие судьи.",
        domain: "heart",
        primary: 80,
        secondary: 83
      },
      {
        title: "Дровосеки уже за дверью!",
        description: "Зовёт честную подмогу ровно тогда, когда серый обманщик думал, что победил.",
        domain: "honor",
        primary: 78,
        secondary: 80
      },
      {
        title: "Камни вместо ужина для волка",
        description: "Нагружает жадного соперника такими тяжёлыми фактами, что тот с места сдвинуться не может.",
        domain: "will",
        primary: 76,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "С тропинки больше не сворачиваю!",
        description: "Помнит мамин наказ и не ведётся на предложения пособирать цветочки в болоте.",
        domain: "will",
        primary: 64,
        secondary: 82
      },
      {
        title: "Голос у тебя что-то хриплый, бабушка!",
        description: "Сразу слышит фальшивую нотку в чужих ласковых уговорах.",
        domain: "reason",
        primary: 65,
        secondary: 84
      },
      {
        title: "Яркая красная шапочка",
        description: "Её видно издалека — прятаться по кустам она не собирается!",
        domain: "honor",
        primary: 61,
        secondary: 79
      },
      {
        title: "Букет лесных цветов",
        description: "Обезоруживает ворчуна искренней детской улыбкой.",
        domain: "heart",
        primary: 62,
        secondary: 80
      },
      {
        title: "Вовремя дёрнуть за верёвочку",
        description: "Открывает дверь ровно в нужный момент и выскакивает из ловушки целой и невредимой.",
        domain: "luck",
        primary: 59,
        secondary: 78
      }
    ]
  },
  {
    id: "hua-mulan",
    slug: "hua-mulan",
    name: "Хуа Мулань",
    origin: "Старинная китайская баллада",
    epithet: "Двенадцать лет прослужила в походе за отца, и никто в отряде даже не догадался",
    emblemKey: "magnolia-blade",
    accentHex: "#8f324a",
    corpora: ["east"],
    motifs: ["honor", "will", "voyage"],
    dominants: [
      {
        title: "Двенадцать лет в одном седле",
        description: "Держит темп от первого до последнего раунда, пока хвастуны выдыхаются на втором ходу.",
        domain: "will",
        primary: 86,
        secondary: 85
      },
      {
        title: "В поход вместо старого отца",
        description: "Выходит на самый трудный бой по чести и любви к семье, а не ради медалей.",
        domain: "honor",
        primary: 84,
        secondary: 84
      },
      {
        title: "Два зайца бегут рядом по полю",
        description: "Спрашивает с улыбкой: ну и кто на бегу отличит зайца от зайчихи, когда оба бьют точно в цель?",
        domain: "reason",
        primary: 81,
        secondary: 83
      },
      {
        title: "Бросок через Жёлтую реку",
        description: "Перелетает через ледяные преграды быстрее северного ветра.",
        domain: "luck",
        primary: 75,
        secondary: 78
      },
      {
        title: "Не надо мне кресла министра, дайте коня домой!",
        description: "Отказывается от пышных наград ради родного дома, и весь зал стоя ей аплодирует.",
        domain: "heart",
        primary: 78,
        secondary: 82
      }
    ],
    appeals: [
      {
        title: "Стук ткацкого станка у окна",
        description: "Даже в железных доспехах помнит тихий уют родного дома.",
        domain: "heart",
        primary: 65,
        secondary: 83
      },
      {
        title: "Ночной гонг в морозном лагере",
        description: "Стоит начеку всю ночь — ни один внезапный выпад не застанет её врасплох.",
        domain: "will",
        primary: 64,
        secondary: 81
      },
      {
        title: "Секрет под боевым шлемом",
        description: "Держит свою главную тайну двенадцать лет без единой лишней оговорки.",
        domain: "reason",
        primary: 62,
        secondary: 80
      },
      {
        title: "Слава, которую не купишь за золото",
        description: "Трудно обвинить в хитрости того, кто раздал все подарки императора.",
        domain: "honor",
        primary: 63,
        secondary: 79
      },
      {
        title: "Короткая песня в седле",
        description: "Отвечает ясно и звонко, без длинных придворных реверансов.",
        domain: "word",
        primary: 58,
        secondary: 76
      }
    ]
  },
  {
    id: "rapunzel",
    slug: "rapunzel",
    name: "Рапунцель",
    origin: "Сказки братьев Гримм",
    epithet: "Сидела в башне без дверей и отрастила косу длиннее пожарной лестницы",
    emblemKey: "golden-braid",
    accentHex: "#b88224",
    corpora: ["letters"],
    motifs: ["will", "honor"],
    dominants: [
      {
        title: "Спусти свою косу с верхушки башни!",
        description: "Бросает сверху такой длинный и крепкий аргумент, по которому можно забраться на самую вершину.",
        domain: "will",
        primary: 85,
        secondary: 86
      },
      {
        title: "Взгляд с самого верхнего этажа",
        description: "Из окошка высокой башни видит все засады соперника за три километра.",
        domain: "reason",
        primary: 83,
        secondary: 85
      },
      {
        title: "Песня, от которой замирает лес",
        description: "Поёт в одинокой башне так звонко, что все забывают, куда шли.",
        domain: "heart",
        primary: 81,
        secondary: 84
      },
      {
        title: "А почему вы тяжелее, чем вчерашний гость?",
        description: "Одним простодушным вопросом случайно выдаёт чужой секретный сговор!",
        domain: "word",
        primary: 79,
        secondary: 82
      },
      {
        title: "Две слезинки возвращают зрение",
        description: "Смывает пелену обмана с глаз судей искренней правдой.",
        domain: "honor",
        primary: 76,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "В моей башне вообще нет дверей!",
        description: "Соперник полчаса ищет парадный вход, а к её защите просто так с земли не подойти.",
        domain: "will",
        primary: 66,
        secondary: 83
      },
      {
        title: "Золотая коса в двадцать локтей",
        description: "Связывает разрозненные факты в такую толстую косу, которую ничем не перерубить.",
        domain: "reason",
        primary: 63,
        secondary: 81
      },
      {
        title: "Терпение узницы высокого окна",
        description: "Кто годами смотрел на лес из одного окошка, того затянутым раундом не испугать.",
        domain: "heart",
        primary: 62,
        secondary: 82
      },
      {
        title: "Шёлковая лесенка по нитке",
        description: "По одному клубочку в день сплетает себе надёжный путь на свободу.",
        domain: "luck",
        primary: 60,
        secondary: 79
      },
      {
        title: "Светлая голова выше туч",
        description: "Не опускается до мелких склок внизу у колючего кустарника.",
        domain: "honor",
        primary: 59,
        secondary: 77
      }
    ]
  },
  {
    id: "hansel",
    slug: "hansel",
    name: "Гензель",
    origin: "Гензель и Гретель (братья Гримм)",
    epithet: "Набил карманы белыми камешками и обвёл вокруг пальца хозяйку пряничного домика",
    emblemKey: "gingerbread",
    accentHex: "#8c5228",
    corpora: ["letters"],
    motifs: ["voyage", "trickster", "reason"],
    dominants: [
      {
        title: "Дорожка из белых камешков под луной",
        description: "Заранее раскладывает блестящие подсказки, по которым возвращается домой из любой чащи.",
        domain: "reason",
        primary: 85,
        secondary: 88
      },
      {
        title: "Протянуть косточку вместо пальца",
        description: "Соперник щупает в темноте — и думает, что перед ним слабак, пока не прилетает ответный удар!",
        domain: "luck",
        primary: 84,
        secondary: 86
      },
      {
        title: "А покажи-ка сама, как заглянуть в печку!",
        description: "Вместе с сестричкой Гретель просит показать пример — и захлопывает заслонку за жадной колдуньей!",
        domain: "word",
        primary: 82,
        secondary: 85
      },
      {
        title: "Крыша из пряников, окна из сахара",
        description: "Разоблачает слишком сладкие обещания соперника: за ними точно прячется печка!",
        domain: "reason",
        primary: 78,
        secondary: 81
      },
      {
        title: "Старший брат не даст сестру в обиду",
        description: "Берёт самую трудную работу на себя и делит победные жемчужины поровну.",
        domain: "honor",
        primary: 75,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Это ветер стучит по крыше!",
        description: "Отговаривается звонким стишком про ветерок, пока сам спокойно откусывает кусочек пряника.",
        domain: "word",
        primary: 64,
        secondary: 84
      },
      {
        title: "Полные карманы жемчуга на обратный путь",
        description: "Выходит из чужой ловушки не просто целым, а с полными карманами победных очков.",
        domain: "luck",
        primary: 63,
        secondary: 83
      },
      {
        title: "Не плачь, Гретель, выберемся!",
        description: "В самой тёмной лесной глуши сохраняет бодрый голос и ясную голову.",
        domain: "heart",
        primary: 62,
        secondary: 81
      },
      {
        title: "Белая уточка через широкую реку",
        description: "Когда моста нет, находит доброго помощника и переправляется на другой берег по очереди.",
        domain: "will",
        primary: 60,
        secondary: 78
      },
      {
        title: "Хлебные крошки склевали? Не беда!",
        description: "Даже если первый план склевали лесные птицы, тут же придумывает второй.",
        domain: "reason",
        primary: 61,
        secondary: 80
      }
    ]
  },
  {
    id: "jack-beanstalk",
    slug: "jack-beanstalk",
    name: "Джек и бобовый стебель",
    origin: "Английские народные сказки",
    epithet: "Поменял корову на горсть бобов, залез на облако и утащил у великана золотую арфу",
    emblemKey: "beanstalk",
    accentHex: "#2d7038",
    corpora: ["letters"],
    motifs: ["voyage", "trickster", "will"],
    dominants: [
      {
        title: "Бобовый стебель до самого неба!",
        description: "Из одной маленькой горошины факта к утру вырастает лестница выше облаков.",
        domain: "luck",
        primary: 86,
        secondary: 88
      },
      {
        title: "Курочка, несущая золотые яйца",
        description: "Запускает такой аргумент, который приносит ему очки славы на каждом следующем шаге.",
        domain: "reason",
        primary: 83,
        secondary: 85
      },
      {
        title: "Золотая арфа поёт сама!",
        description: "Ставит на стол звонкую улику, которая сама кричит на весь зал, кто тут прав.",
        domain: "word",
        primary: 81,
        secondary: 83
      },
      {
        title: "Мама, неси топор скорее!",
        description: "Одним точным взмахом подрубает раздутую теорию соперника под самый корень.",
        domain: "will",
        primary: 79,
        secondary: 81
      },
      {
        title: "Смелость против замка людоеда",
        description: "Ростом невелик, зато не боится постучать в самые огромные ворота.",
        domain: "honor",
        primary: 75,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Спрятаться в медном котелке",
        description: "Пока грозный соперник нюхает воздух и топает, Джек спокойно пережидает бурю под крышкой.",
        domain: "luck",
        primary: 65,
        secondary: 86
      },
      {
        title: "Это просто пахнет вчерашним пирогом!",
        description: "Добрая хозяйка замка отвлекает великана, и удар проходит мимо цели.",
        domain: "heart",
        primary: 62,
        secondary: 81
      },
      {
        title: "Быстрый спуск по зелёным веткам",
        description: "Съезжает по стеблю вниз быстрее, чем неповоротливый соперник перешагнёт порог.",
        domain: "will",
        primary: 63,
        secondary: 80
      },
      {
        title: "Все смеялись над волшебными бобами",
        description: "Спокойно сносит насмешки в первом ходе, зная, какой росток взойдёт во втором.",
        domain: "reason",
        primary: 60,
        secondary: 79
      },
      {
        title: "Полный мешок для маминого дома",
        description: "Старается не ради пустого бахвальства, а чтобы дома больше не считали копейки.",
        domain: "honor",
        primary: 58,
        secondary: 76
      }
    ]
  },
  {
    id: "mowgli",
    slug: "mowgli",
    name: "Маугли",
    origin: "Книга джунглей",
    epithet: "Лягушонок из волчьей стаи: знает Закон джунглей и подпалил усы Шер-Хану",
    emblemKey: "jungle-claw",
    accentHex: "#2e623c",
    corpora: ["letters"],
    motifs: ["voyage", "honor", "will"],
    dominants: [
      {
        title: "Мы с тобой одной крови — ты и я!",
        description: "Знает заветный пароль всех джунглей и мгновенно находит общий язык с судьями.",
        domain: "word",
        primary: 86,
        secondary: 87
      },
      {
        title: "Красный Цветок на сухой ветке",
        description: "Зажигает яркий факел фактов, от которого полосатые задиры пятятся в кусты.",
        domain: "will",
        primary: 85,
        secondary: 84
      },
      {
        title: "Закон джунглей у Скалы Совета",
        description: "Требует честного слова стаи без подлых прыжков из засады.",
        domain: "honor",
        primary: 83,
        secondary: 83
      },
      {
        title: "Уроки старого медведя Балу",
        description: "Разбирает лесные правила по косточкам так чётко, как учили на строгих уроках.",
        domain: "reason",
        primary: 79,
        secondary: 81
      },
      {
        title: "Прыжок чёрной пантеры Багиры",
        description: "Бесшумно подкрадывается с ветки и наносит стремительный удар в слабое место.",
        domain: "luck",
        primary: 76,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Гипнотический взгляд питона Каа",
        description: "Посмотрит спокойно и не мигая — и болтливые обезьянки сами замолкают на полуслове.",
        domain: "reason",
        primary: 66,
        secondary: 84
      },
      {
        title: "Четыре брата-волка за спиной",
        description: "Свободная стая не бросает своего человеческого детёныша в трудном бою.",
        domain: "heart",
        primary: 64,
        secondary: 82
      },
      {
        title: "Вожак Акела не промахнулся!",
        description: "Встаёт на защиту старого вожака и держит удар за двоих.",
        domain: "honor",
        primary: 63,
        secondary: 80
      },
      {
        title: "Бег по лианам без остановки",
        description: "Перелетает с ветки на ветку там, где тяжёлый соперник вязнет в колючках.",
        domain: "will",
        primary: 62,
        secondary: 79
      },
      {
        title: "Клич коршуна Чиля в небе",
        description: "Замечает опасность сверху задолго до того, как захлопнется ловушка.",
        domain: "luck",
        primary: 58,
        secondary: 77
      }
    ]
  },
  {
    id: "edmond-dantes",
    slug: "edmond-dantes",
    name: "Эдмон Дантес",
    origin: "Граф Монте-Кристо",
    epithet: "Прокопал подземный ход ложкой, нашёл сундук сокровищ и вернулся раздать всем по заслугам",
    emblemKey: "compass-rose",
    accentHex: "#244d54",
    corpora: ["letters"],
    motifs: ["voyage", "reason", "will"],
    dominants: [
      {
        title: "Тайные уроки учёного аббата",
        description: "Разгадывает шифр соперника за три секунды, как старую записку при свечке.",
        domain: "reason",
        primary: 87,
        secondary: 89
      },
      {
        title: "Четырнадцать лет терпеливого плана",
        description: "Ждёт ровно того хода, где соперник сам откроется, и бьёт без промаха.",
        domain: "will",
        primary: 86,
        secondary: 86
      },
      {
        title: "Перехваченный телеграф!",
        description: "Подбрасывает одну срочную новость, от которой вся хитрая схема соперника лопается как мыльный пузырь.",
        domain: "word",
        primary: 82,
        secondary: 84
      },
      {
        title: "Старые долги по квитанции",
        description: "Достаёт из жилетного кармана документ, о котором нечестный спорщик мечтал забыть.",
        domain: "honor",
        primary: 79,
        secondary: 81
      },
      {
        title: "Пещера сокровищ на острове",
        description: "У него в запасе столько редких фактов, что хватит на десять турниров вперёд.",
        domain: "luck",
        primary: 76,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Ждать и надеяться!",
        description: "Два главных слова, об которые разбивается любая спешка и паника.",
        domain: "will",
        primary: 67,
        secondary: 86
      },
      {
        title: "Вовремя остановить месть",
        description: "Суров к обманщикам, но сразу смягчается, если видит честного человека.",
        domain: "heart",
        primary: 64,
        secondary: 83
      },
      {
        title: "Три маски одного графа",
        description: "Говорит с моряком по-морскому, а с банкиром — на языке точных цифр.",
        domain: "word",
        primary: 62,
        secondary: 81
      },
      {
        title: "Точность до последней секунды",
        description: "Входит в двери ровно с двенадцатым ударом часов — ни минутой раньше, ни минутой позже.",
        domain: "reason",
        primary: 63,
        secondary: 82
      },
      {
        title: "Корабль в подарок честному другу",
        description: "Помогает верным друзьям тайно, не требуя похвалы со сцены.",
        domain: "honor",
        primary: 60,
        secondary: 78
      }
    ]
  },
  {
    id: "tom-sawyer",
    slug: "tom-sawyer",
    name: "Том Сойер",
    origin: "Приключения Тома Сойера",
    epithet: "Продал друзьям билеты на покраску забора за яблоко, воздушного змея и дохлую крысу",
    emblemKey: "paint-brush",
    accentHex: "#2d647a",
    corpora: ["letters"],
    motifs: ["voyage", "trickster"],
    dominants: [
      {
        title: "Да разве каждому мальчишке дадут покрасить забор?!",
        description: "Так вдохновенно машет кистью, что соперник сам отдаёт ему очки, лишь бы постоять рядом!",
        domain: "word",
        primary: 88,
        secondary: 89
      },
      {
        title: "Пиратская клятва на острове Джексона",
        description: "Превращает скучное правило в захватывающую игру с кладом и паролями.",
        domain: "luck",
        primary: 84,
        secondary: 86
      },
      {
        title: "Клубок бечёвки в тёмной пещере",
        description: "Не теряет голову под землёй и находит выход к реке по тонкой нитке.",
        domain: "reason",
        primary: 81,
        secondary: 84
      },
      {
        title: "Взять вину за порванный учебник на себя",
        description: "Героически выручает Бекки перед строгим учителем и срывает овации всего класса.",
        domain: "honor",
        primary: 79,
        secondary: 81
      },
      {
        title: "Свидетель на суде в последний миг",
        description: "Забывает про страх и говорит правду вслух, чтобы спасти невиновного.",
        domain: "heart",
        primary: 77,
        secondary: 80
      }
    ],
    appeals: [
      {
        title: "Кот Питер и ложка горькой микстуры",
        description: "Угощает чужой горькой придиркой кота, и тот уносится через окно ракетой!",
        domain: "luck",
        primary: 65,
        secondary: 86
      },
      {
        title: "Тётя Полли, я просто видел удивительный сон!",
        description: "Придумывает такую складную историю на ходу, что сердиться на него невозможно.",
        domain: "word",
        primary: 64,
        secondary: 85
      },
      {
        title: "Свист Гекльберри Финна под окном",
        description: "Лучший друг подаёт условный мяукающий сигнал, и Том вовремя уходит от нагоняя.",
        domain: "heart",
        primary: 62,
        secondary: 81
      },
      {
        title: "Сундук с золотом под крестом",
        description: "Кто не побоялся копать в полночь, у того в кармане шесть тысяч настоящих аргументов!",
        domain: "will",
        primary: 61,
        secondary: 79
      },
      {
        title: "План по всем пиратским книжкам",
        description: "Делает всё строго «как написано в приключенческих романах» — и почему-то это работает!",
        domain: "reason",
        primary: 59,
        secondary: 78
      }
    ]
  },
  {
    id: "jim-hawkins",
    slug: "jim-hawkins",
    name: "Джим Хокинс",
    origin: "Остров сокровищ",
    epithet: "Подслушал заговор из бочки с яблоками, угнал корабль у пиратов и нашёл карту Флинта",
    emblemKey: "treasure-map",
    accentHex: "#235c68",
    corpora: ["letters"],
    motifs: ["voyage", "honor", "reason"],
    dominants: [
      {
        title: "Подслушано из яблочной бочки!",
        description: "Залез за последним яблоком — и случайно узнал весь хитрый план соперника до единого слова.",
        domain: "reason",
        primary: 85,
        secondary: 87
      },
      {
        title: "Карта капитана Флинта с красным крестом",
        description: "Выкладывает на стол точную карту с широтой и долготой, где зарыта победа.",
        domain: "reason",
        primary: 83,
        secondary: 85
      },
      {
        title: "Увести «Испаньолу» прямо из-под носа!",
        description: "Пока соперник спорит на берегу, Джим перерезает канат и уводит целый корабль очков.",
        domain: "luck",
        primary: 82,
        secondary: 84
      },
      {
        title: "Я дал слово чести и через забор не побегу!",
        description: "Даже в плену у пиратов держит данное слово так твёрдо, что его уважают и друзья, и враги.",
        domain: "honor",
        primary: 80,
        secondary: 82
      },
      {
        title: "На верхушке грот-мачты",
        description: "Карабкается на ванты под самым штормовым ветром и не смотрит вниз.",
        domain: "will",
        primary: 76,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Бревенчатый форт капитана Смоллетта",
        description: "Укрывается за крепкими брёвнами морского устава и дисциплины.",
        domain: "will",
        primary: 65,
        secondary: 82
      },
      {
        title: "Бен Ганн уже перенёс сокровища!",
        description: "Соперник прибежал к яме с лопатой — а клад давно лежит в надёжной пещере у друзей.",
        domain: "luck",
        primary: 64,
        secondary: 85
      },
      {
        title: "Пиастры! Пиастры!",
        description: "Попугай капитана Флинта поднимает крик и будит охрану при первой же хитрости.",
        domain: "word",
        primary: 61,
        secondary: 80
      },
      {
        title: "Спокойный осмотр доктора Ливси",
        description: "Холодный и вежливый разбор фактов сбивает пиратский задор за минуту.",
        domain: "reason",
        primary: 63,
        secondary: 82
      },
      {
        title: "Верность друзьям из трактира «Адмирал Бенбоу»",
        description: "Помнит, ради кого вышел в море, и не меняет флаг ни за какие коврижки.",
        domain: "heart",
        primary: 60,
        secondary: 78
      }
    ]
  },
  {
    id: "munchausen",
    slug: "munchausen",
    name: "Барон Мюнхгаузен",
    origin: "Самые правдивые приключения барона",
    epithet: "Летал на пушечном ядре, вытащил себя за волосы из болота и никогда в жизни не врал!",
    emblemKey: "cannonball",
    accentHex: "#8c3b2b",
    corpora: ["letters"],
    motifs: ["voyage", "trickster"],
    dominants: [
      {
        title: "Верхом на пушечном ядре — и обратно!",
        description: "Запрыгивает на самый мощный аргумент соперника, пересаживается в воздухе на встречный и возвращается с очками!",
        domain: "luck",
        primary: 87,
        secondary: 88
      },
      {
        title: "За собственную косичку из болота",
        description: "Вытаскивает из трясины и себя, и коня одной левой рукой — законы физики скромно молчат.",
        domain: "will",
        primary: 83,
        secondary: 85
      },
      {
        title: "Вишнёвое дерево на лбу у оленя",
        description: "Заряжает спор вишнёвой косточкой, а через минуту на голове соперника вырастает целый сад!",
        domain: "word",
        primary: 82,
        secondary: 84
      },
      {
        title: "Честнейший барон во всей Европе",
        description: "Рассказывает небылицу с такими честными голубыми глазами, что не поверить просто стыдно.",
        domain: "honor",
        primary: 77,
        secondary: 80
      },
      {
        title: "Оттаявшие мелодии в охотничьем рожке",
        description: "Повесил замёрзшие аргументы у печки — и они сами заиграли на весь зал!",
        domain: "reason",
        primary: 75,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Передняя половина коня у фонтана",
        description: "Даже если опускающаяся решётка разрубила пример пополам, первая половина спокойно скачет дальше!",
        domain: "luck",
        primary: 65,
        secondary: 86
      },
      {
        title: "Чашечка чая у камина",
        description: "Слушает грозные возражения с тёплой улыбкой дедушки, который видал вещи и почуднее.",
        domain: "heart",
        primary: 62,
        secondary: 81
      },
      {
        title: "Идеальный расчёт рикошета",
        description: "Уверяет, что десять уток на один шомпол — это не сказка, а точная геометрия!",
        domain: "reason",
        primary: 61,
        secondary: 80
      },
      {
        title: "Искры из глаз вместо кремня",
        description: "Если забыл порох дома, высекает искру остроумия прямо на месте.",
        domain: "word",
        primary: 63,
        secondary: 83
      },
      {
        title: "Треуголка и шпага без пятнышка",
        description: "В желудке у гигантской рыбы и на Луне сохраняет безупречные манеры.",
        domain: "honor",
        primary: 59,
        secondary: 77
      }
    ]
  },
  {
    id: "gulliver",
    slug: "gulliver",
    name: "Лемюэль Гулливер",
    origin: "Путешествия Гулливера",
    epithet: "То великан среди лилипутов, то крошка на ладони у великана — знает толк в размерах!",
    emblemKey: "spyglass",
    accentHex: "#3b5f4e",
    corpora: ["letters"],
    motifs: ["voyage", "reason"],
    dominants: [
      {
        title: "С какого конца разбивать варёное яйцо?!",
        description: "Показывает всему залу, из-за какого смешного пустяка соперник раздул мировую бурю.",
        domain: "reason",
        primary: 86,
        secondary: 88
      },
      {
        title: "Под лупой в стране великанов",
        description: "Увеличивает хвастливый аргумент соперника в десять раз, чтобы стали видны все дырки и заплатки.",
        domain: "word",
        primary: 83,
        secondary: 85
      },
      {
        title: "Весь флот на одной верёвочке",
        description: "Заходит в воду по пояс, цепляет пятьдесят корабликов с чужими придирками крючками и уводит за собой!",
        domain: "will",
        primary: 79,
        secondary: 81
      },
      {
        title: "Огуречная наука академии Лагадо",
        description: "Высмеивает заумных профессоров, которые пытаются добывать солнечный свет из огурцов.",
        domain: "honor",
        primary: 77,
        secondary: 80
      },
      {
        title: "Правда благородных лошадей",
        description: "В стране умных коней даже слова «враньё» нет — так что говори как есть!",
        domain: "heart",
        primary: 74,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Тысяча тонких ниточек на траве",
        description: "Не дёргается зря и спокойно отвязывает мелкие придирки одну за другой.",
        domain: "will",
        primary: 64,
        secondary: 81
      },
      {
        title: "Полная опись жилетных карманов",
        description: "Показывает часы, расчёску и подзорную трубу с точностью корабельного доктора.",
        domain: "reason",
        primary: 65,
        secondary: 85
      },
      {
        title: "Домик-шкатулка в когтях у орла",
        description: "Птица унесла его коробку в море — и надо же, прямо к попутному английскому кораблю!",
        domain: "luck",
        primary: 60,
        secondary: 79
      },
      {
        title: "Осторожный шаг по главной площади",
        description: "Хоть и выше колокольни, но смотрит под ноги, чтобы никого случайно не обидеть.",
        domain: "heart",
        primary: 62,
        secondary: 80
      },
      {
        title: "Ни одного придуманного слова",
        description: "Пишет отчёт так честно и ровно, что придраться не сможет даже таможня.",
        domain: "honor",
        primary: 61,
        secondary: 78
      }
    ]
  },
  {
    id: "gerda",
    slug: "gerda",
    name: "Герда",
    origin: "Снежная королева (Андерсен)",
    epithet: "Прошла босиком до самого Лапландского льда и растопила осколок в сердце Кая",
    emblemKey: "snow-rose",
    accentHex: "#b03656",
    corpora: ["letters"],
    motifs: ["voyage", "will", "honor"],
    dominants: [
      {
        title: "Сильнее ста ледяных ветров!",
        description: "Идёт сквозь метель без рукавиц и башмачков — и снежные стражники сами расступаются перед ней.",
        domain: "heart",
        primary: 89,
        secondary: 90
      },
      {
        title: "Слово «Вечность» изо льда не складывается!",
        description: "Показывает, что сухая ледяная головоломка без живого тепла ничего не стоит.",
        domain: "reason",
        primary: 84,
        secondary: 86
      },
      {
        title: "Горячие слёзы на ледяной осколок",
        description: "Растапливает самое холодное и колючее упрямство одной искренней фразой.",
        domain: "will",
        primary: 82,
        secondary: 84
      },
      {
        title: "Даже Маленькая Разбойница отдала оленя!",
        description: "Говорит о дружбе так честно, что вчерашний забияка сам машет ей платочком на прощание.",
        domain: "word",
        primary: 79,
        secondary: 82
      },
      {
        title: "Я иду за названым братцем до конца",
        description: "Ни заколдованный сад, ни золотая карета не заставят её забыть, зачем она вышла из дома.",
        domain: "honor",
        primary: 77,
        secondary: 80
      }
    ],
    appeals: [
      {
        title: "Какая же у неё сила? — В её сердце!",
        description: "Как сказала мудрая финка, просить лишней силы не надо: добрее и смелее всё равно некуда.",
        domain: "heart",
        primary: 67,
        secondary: 86
      },
      {
        title: "Красная роза среди сугробов",
        description: "Один живой цветок из бабушкиного садика снимает любые сонные чары.",
        domain: "will",
        primary: 64,
        secondary: 82
      },
      {
        title: "Северный олень мчится по тундре",
        description: "Друзья со всего света передают ей эстафету от леса до самого ледяного дворца.",
        domain: "luck",
        primary: 62,
        secondary: 84
      },
      {
        title: "Разговор с учёным вороном во дворце",
        description: "Вежливо проверяет слухи на месте и не путает чужого принца со своим другом.",
        domain: "reason",
        primary: 61,
        secondary: 80
      },
      {
        title: "Тёплое дыхание против стужи",
        description: "В самом ледяном чертоге вокруг неё остаётся тёплый солнечный островок.",
        domain: "honor",
        primary: 59,
        secondary: 78
      }
    ]
  }
];
