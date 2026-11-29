import type { DomainId, HeroCorpus, HeroMotif } from "./types";

export interface ExtraSkillSpec {
  title: string;
  description: string;
  domain: DomainId;
  primary: number;
  secondary: number;
}

export interface ExtraHeroSpec {
  id: string;
  slug: string;
  name: string;
  origin: string;
  epithet: string;
  emblemKey: string;
  accentHex: string;
  corpora: readonly HeroCorpus[];
  motifs: readonly HeroMotif[];
  dominants: [ExtraSkillSpec, ExtraSkillSpec, ExtraSkillSpec, ExtraSkillSpec, ExtraSkillSpec];
  appeals: [ExtraSkillSpec, ExtraSkillSpec, ExtraSkillSpec, ExtraSkillSpec, ExtraSkillSpec];
}

export const EXTRA_ROSTER_PART_1: readonly ExtraHeroSpec[] = [
  {
    id: "emelya",
    slug: "emelya",
    name: "Емеля",
    origin: "По щучьему веленью",
    epithet: "Даже с тёплой печки не слез, а уже приехал во дворец победителем",
    emblemKey: "pike-stove",
    accentHex: "#b35428",
    corpora: ["slavic"],
    motifs: ["trickster", "will"],
    dominants: [
      {
        title: "По щучьему веленью, по моему хотенью!",
        description: "Произносит заветную присказку — и вёдра сами несут победу прямо к печке.",
        domain: "luck",
        primary: 85,
        secondary: 87
      },
      {
        title: "Печка, трогай без тормозов!",
        description: "Прёт сквозь любые преграды прямо на тёплой кирпичной печи.",
        domain: "will",
        primary: 82,
        secondary: 84
      },
      {
        title: "А мне и тут тепло лежать",
        description: "Пока соперник бегает и суетится, Емеля одним ленивым словом ломает весь его план.",
        domain: "word",
        primary: 79,
        secondary: 83
      },
      {
        title: "Рассмешить царевну Несмеяну",
        description: "Устраивает такой весёлый балаган, что улыбается даже самый хмурый судья.",
        domain: "heart",
        primary: 77,
        secondary: 82
      },
      {
        title: "Дубинка, посчитай-ка им бока!",
        description: "Когда к нему лезут не по правилам, волшебная дубинка быстро наводит порядок.",
        domain: "reason",
        primary: 74,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Неохота слезать с лежанки",
        description: "Любая острая придирка просто вязнет в его непробиваемом спокойствии.",
        domain: "will",
        primary: 66,
        secondary: 84
      },
      {
        title: "Щука в проруби на связи",
        description: "Вовремя отпустил волшебную щуку на волю, и теперь удача всегда на подхвате.",
        domain: "luck",
        primary: 64,
        secondary: 82
      },
      {
        title: "Пряники да леденцы впустую",
        description: "Царские послы сулят золотые горы, а Емелю дешёвыми обещаниями не подкупить!",
        domain: "reason",
        primary: 61,
        secondary: 80
      },
      {
        title: "Добрая душа без хитрости",
        description: "Ни на кого не держит зла, поэтому зал прощает ему любую шалость.",
        domain: "heart",
        primary: 60,
        secondary: 79
      },
      {
        title: "Топор сам дрова рубит",
        description: "Пока соперник спорит, у Емели вся работа спорится сама собой.",
        domain: "word",
        primary: 58,
        secondary: 78
      }
    ]
  },
  {
    id: "achilles",
    slug: "achilles",
    name: "Ахилл",
    origin: "Мифы о Троянской войне",
    epithet: "Неуязвимый с головы до макушки, если не смотреть на пятку",
    emblemKey: "spear",
    accentHex: "#a63a2b",
    corpora: ["hellenic"],
    motifs: ["will", "honor"],
    dominants: [
      {
        title: "Копьё тяжелее бревна",
        description: "Кидает такой весомый аргумент, который ни один хлюпик даже от земли не оторвёт.",
        domain: "will",
        primary: 88,
        secondary: 82
      },
      {
        title: "Лучше ярко, чем скучно!",
        description: "Не соглашается на сонную ничью и рубит правду-матку во весь голос.",
        domain: "honor",
        primary: 85,
        secondary: 80
      },
      {
        title: "Кто тут забрал мою награду?!",
        description: "Так искренне возмущается несправедливостью, что у жадин дрожат коленки.",
        domain: "heart",
        primary: 81,
        secondary: 78
      },
      {
        title: "Боевой клич у крепостного рва",
        description: "Даже без оружия рявкает так громко, что соперник пятится на три шага назад.",
        domain: "word",
        primary: 78,
        secondary: 76
      },
      {
        title: "Два кувшина судьбы у Зевса",
        description: "Напоминает, что сегодня ты хвастаешься, а завтра сам оступишься.",
        domain: "reason",
        primary: 74,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Чудо-щит из кузницы Гефеста",
        description: "На щите выковано полмира — любой удар тонет в его чеканных узорах.",
        domain: "reason",
        primary: 65,
        secondary: 82
      },
      {
        title: "Мирный разговор в шатре",
        description: "Умеет вовремя остыть и по-человечески понять даже вчерашнего врага.",
        domain: "heart",
        primary: 64,
        secondary: 84
      },
      {
        title: "Посижу у кораблей, посмотрю",
        description: "Отходит в сторонку и ждёт, пока хвастливый соперник сам не запутается.",
        domain: "will",
        primary: 61,
        secondary: 76
      },
      {
        title: "Терпеть не могу двуличных!",
        description: "Если видит хитрое враньё, режет его на месте прямой честной фразой.",
        domain: "honor",
        primary: 62,
        secondary: 77
      },
      {
        title: "Песня под лиру у костра",
        description: "Снимает напряжение раунда спокойным перебором струн.",
        domain: "word",
        primary: 57,
        secondary: 74
      }
    ]
  },
  {
    id: "frog-princess",
    slug: "frog-princess",
    name: "Царевна-лягушка",
    origin: "Русские народные сказки",
    epithet: "Поймала стрелу на болоте, испекла лучший каравай и пустила лебедей из рукава",
    emblemKey: "frog-crown",
    accentHex: "#2e7052",
    corpora: ["slavic"],
    motifs: ["reason", "honor"],
    dominants: [
      {
        title: "Махнула правым рукавом — озеро!",
        description: "Превращает остатки сока и косточки в целое озеро с белыми лебедями на глазах у зала.",
        domain: "word",
        primary: 85,
        secondary: 87
      },
      {
        title: "Праздничный каравай к утру",
        description: "Пока другие тяпляпают как попало, выносит румяный и точный ответ с узорами.",
        domain: "reason",
        primary: 83,
        secondary: 86
      },
      {
        title: "Ковёр с золотыми городами",
        description: "Ткёт за одну ночь такую складную картину боя, где каждая ниточка на своём месте.",
        domain: "will",
        primary: 80,
        secondary: 83
      },
      {
        title: "Золотая карета у крыльца",
        description: "Говорили «квакушка в коробчонке», а приехала королевна в шесть белых коней!",
        domain: "honor",
        primary: 78,
        secondary: 81
      },
      {
        title: "Стрела упала не просто так",
        description: "Даже случайное попадание в болото превращает в самую удачную встречу.",
        domain: "luck",
        primary: 75,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Не суди по лягушачьей шкурке",
        description: "Спокойно слушает насмешки до поры до времени, чтобы потом ахнул весь дворец.",
        domain: "honor",
        primary: 65,
        secondary: 84
      },
      {
        title: "Мамки-няньки, собирайтесь!",
        description: "За ночь успевает переделать самую трудную работу без единой жалобы.",
        domain: "will",
        primary: 63,
        secondary: 81
      },
      {
        title: "Не спеши жечь шкурку!",
        description: "Предупреждает торопыгу, что поспешный ход только добавит тридевять вёрст беготни.",
        domain: "reason",
        primary: 62,
        secondary: 82
      },
      {
        title: "Ласковое «Не тужи, Иванушка!»",
        description: "Утешает одной тёплой фразой и снимает любую панику перед трудным раундом.",
        domain: "heart",
        primary: 60,
        secondary: 79
      },
      {
        title: "Подражателям остаются только кости",
        description: "Когда соперник пытается повторить её приём, у него летят одни косточки да брызги!",
        domain: "luck",
        primary: 58,
        secondary: 80
      }
    ]
  },
  {
    id: "daedalus",
    slug: "daedalus",
    name: "Дедал",
    origin: "Мифы Древней Греции",
    epithet: "Построил лабиринт, из которого сам еле улетел на перьях и воске",
    emblemKey: "wings",
    accentHex: "#3b627e",
    corpora: ["hellenic"],
    motifs: ["reason", "voyage"],
    dominants: [
      {
        title: "Чертёж лабиринта без выхода",
        description: "Закручивает коридоры спора так хитро, что соперник полчаса бродит вокруг трёх сосен.",
        domain: "reason",
        primary: 87,
        secondary: 89
      },
      {
        title: "Муравей с ниткой в ракушке",
        description: "Продевает ниточку сквозь спиральную раковину капелькой мёда — просто и гениально!",
        domain: "luck",
        primary: 81,
        secondary: 84
      },
      {
        title: "Держись золотой середины!",
        description: "Летит ровно посередине: не намокает от скуки у воды и не плавит воск у солнца.",
        domain: "will",
        primary: 79,
        secondary: 82
      },
      {
        title: "Статуя, которая сама шагает",
        description: "Мастерит такой живой пример, что его приходится привязывать, чтобы не убежал.",
        domain: "word",
        primary: 76,
        secondary: 80
      },
      {
        title: "Клеймо настоящего мастера",
        description: "Проверяет чужую задумку по уровню и отвесу: криво сколочено — переделывай!",
        domain: "honor",
        primary: 73,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Инструкция перед взлётом",
        description: "Заранее отмечает на карте, где слишком жарко, а где слишком сыро.",
        domain: "reason",
        primary: 66,
        secondary: 85
      },
      {
        title: "Пёрышко к пёрышку на воске",
        description: "Терпеливо склеивает защиту из десятка мелких, но крепких деталей.",
        domain: "will",
        primary: 63,
        secondary: 80
      },
      {
        title: "Потайная дверь в стене",
        description: "Кто строил лабиринт, тот всегда знает, где спрятан запасной выход.",
        domain: "luck",
        primary: 60,
        secondary: 78
      },
      {
        title: "Урок осторожности для горячих голов",
        description: "Остужает безрассудных лихачей напоминанием о том, как легко растопить воск.",
        domain: "heart",
        primary: 59,
        secondary: 79
      },
      {
        title: "Циркуль и линейка не врут",
        description: "Отбивает любые придирки точным чертежом до миллиметра.",
        domain: "honor",
        primary: 58,
        secondary: 76
      }
    ]
  },
  {
    id: "koschei",
    slug: "koschei",
    name: "Кощей Бессмертный",
    origin: "Русские народные сказки",
    epithet: "Спрятал иголку в яйцо, яйцо в утку, утку в зайца — попробуй доберись!",
    emblemKey: "needle-egg",
    accentHex: "#494d63",
    corpora: ["slavic"],
    motifs: ["will", "reason"],
    dominants: [
      {
        title: "Игла в яйце, яйцо в утке!",
        description: "Прячет разгадку под пятью замками так глубоко, что соперник устаёт открывать сундуки.",
        domain: "reason",
        primary: 87,
        secondary: 88
      },
      {
        title: "Триста лет на двенадцати цепях",
        description: "Тянет спор на измор — времени у Бессмертного вагон, он никуда не торопится.",
        domain: "will",
        primary: 85,
        secondary: 84
      },
      {
        title: "Налетел холодным вихрем",
        description: "Врывается в раунд ледяным сквозняком и уносит лучший аргумент соперника.",
        domain: "luck",
        primary: 80,
        secondary: 82
      },
      {
        title: "Скрипучий смех над златом",
        description: "Ехидно пересчитывает чужие ошибки, как монеты в своём подземелье.",
        domain: "word",
        primary: 77,
        secondary: 80
      },
      {
        title: "Уговор дороже выкупа",
        description: "Требует соблюдать древние сказочные правила до последней запятой.",
        domain: "honor",
        primary: 74,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Меня обычным ударом не взять!",
        description: "Ухмыляется после прямого попадания: иголочка-то всё ещё цела!",
        domain: "will",
        primary: 67,
        secondary: 83
      },
      {
        title: "Сундук на высоком дубу",
        description: "Подвешивает свою защиту так высоко, что без орлиных крыльев не допрыгнуть.",
        domain: "reason",
        primary: 64,
        secondary: 82
      },
      {
        title: "Конь о трёх ногах на подхвате",
        description: "Волшебный скакун заранее предупреждает хозяина о любой погоне.",
        domain: "luck",
        primary: 61,
        secondary: 80
      },
      {
        title: "Ложный след к пустому пню",
        description: "Когда у него выпытывают секрет, с умным видом указывает на старый веник.",
        domain: "word",
        primary: 60,
        secondary: 79
      },
      {
        title: "Три ведра воды — и снова в строю",
        description: "Отдохнул минуту, глотнул водицы — и ржавые цепи разлетаются как нитки.",
        domain: "honor",
        primary: 58,
        secondary: 75
      }
    ]
  },
  {
    id: "hermes",
    slug: "hermes",
    name: "Гермес",
    origin: "Мифы Древней Греции",
    epithet: "В первый же день жизни угнал коров и выменял их на балалайку из черепахи",
    emblemKey: "caduceus",
    accentHex: "#b06d27",
    corpora: ["hellenic"],
    motifs: ["voyage", "trickster", "reason"],
    dominants: [
      {
        title: "Следы задом наперёд",
        description: "Обул коров в тапочки пятками вперёд — соперник ищет подвох вообще не в той стороне!",
        domain: "luck",
        primary: 85,
        secondary: 87
      },
      {
        title: "Меняю претензию на песню!",
        description: "Вручает сердитому сопернику лиру из черепахи, и тот вместо спора начинает бренчать.",
        domain: "word",
        primary: 83,
        secondary: 85
      },
      {
        title: "Крылышки на сандалиях",
        description: "Перелетает с одной темы на другую быстрее, чем моргнёт судья.",
        domain: "reason",
        primary: 80,
        secondary: 82
      },
      {
        title: "Колыбельная для ста глаз Аргуса",
        description: "Убаюкивает даже самого глазастого сторожа длинной и уютной сказкой.",
        domain: "heart",
        primary: 76,
        secondary: 79
      },
      {
        title: "Жезл неприкосновенного гонца",
        description: "Машет посольским жезлом: гонца бить нельзя, зато гонец скажет всё как есть!",
        domain: "honor",
        primary: 73,
        secondary: 76
      }
    ],
    appeals: [
      {
        title: "Я же только вчера родился!",
        description: "Кутается в пелёнки с такими честными глазами, что обвинять его просто смешно.",
        domain: "luck",
        primary: 64,
        secondary: 85
      },
      {
        title: "Переводчик с божеского на простой",
        description: "Объясняет заумный спор на пальцах так, что выгода достаётся ему.",
        domain: "word",
        primary: 63,
        secondary: 83
      },
      {
        title: "Скидка на ярмарке",
        description: "Сбивает цену чужого удара вдвое ловким купеческим торгом.",
        domain: "reason",
        primary: 61,
        secondary: 79
      },
      {
        title: "Фонарик проводника в темноте",
        description: "Не теряется даже в самом запутанном тупике и выводит раунд на свет.",
        domain: "will",
        primary: 59,
        secondary: 76
      },
      {
        title: "Подарок путнику на дорожку",
        description: "Делится удачной находкой и моментально располагает к себе зал.",
        domain: "heart",
        primary: 58,
        secondary: 77
      }
    ]
  },
  {
    id: "loki",
    slug: "loki",
    name: "Локи",
    origin: "Скандинавские мифы",
    epithet: "Сначала устроит всем головную боль, а потом сам же героически её разрулит",
    emblemKey: "mask",
    accentHex: "#2e6f57",
    corpora: ["norse"],
    motifs: ["trickster", "reason"],
    dominants: [
      {
        title: "Голову отдам, а про шею уговора не было!",
        description: "Находит такую смешную лазейку в правилах, что соперник остаётся с пустыми руками.",
        domain: "word",
        primary: 86,
        secondary: 88
      },
      {
        title: "Шутка на пиру асов",
        description: "Подкидывает один ехидный вопросик, от которого все важные боги начинают спорить.",
        domain: "luck",
        primary: 83,
        secondary: 85
      },
      {
        title: "Рыболовная сеть собственного изобретения",
        description: "Ловит соперника в ту самую ловушку, которую тот только что хвалил.",
        domain: "reason",
        primary: 81,
        secondary: 83
      },
      {
        title: "Спор с гномами на слабо",
        description: "Заводит соперника так, что тот от азарта сам выдаёт свои слабые места.",
        domain: "will",
        primary: 76,
        secondary: 79
      },
      {
        title: "А кто вчера молот потерял?",
        description: "С невинной улыбкой напоминает про старый конфуз, о котором все хотели забыть.",
        domain: "heart",
        primary: 74,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Прыг в воду лососем!",
        description: "Только его схватили за хвост — а он уже тюлень, сокол или быстрая рыбка.",
        domain: "luck",
        primary: 65,
        secondary: 86
      },
      {
        title: "Зато принёс золотые волосы!",
        description: "Да, пошалил, но взамен притащил три сокровища — так что ещё и спасибо скажите!",
        domain: "word",
        primary: 62,
        secondary: 82
      },
      {
        title: "Читай мелкий шрифт в рунах",
        description: "Прячется за точную букву уговора, к которой не подкопаешься.",
        domain: "reason",
        primary: 61,
        secondary: 80
      },
      {
        title: "Мы же с Одином побратимы!",
        description: "Вспоминает старую клятву дружбы, по которой выгонять его с пира нельзя.",
        domain: "honor",
        primary: 57,
        secondary: 74
      },
      {
        title: "Упрямая ухмылка",
        description: "Даже в самом тесном углу оставляет последнее ехидное слово за собой.",
        domain: "will",
        primary: 59,
        secondary: 76
      }
    ]
  },
  {
    id: "ivan-tsarevich",
    slug: "ivan-tsarevich",
    name: "Иван-царевич",
    origin: "Сказка о Сером Волке",
    epithet: "Пошёл за тридевять земель, нарушил все инструкции, но с Серым Волком всех победил",
    emblemKey: "wolf-paw",
    accentHex: "#36536d",
    corpora: ["slavic"],
    motifs: ["voyage", "honor", "will"],
    dominants: [
      {
        title: "Прыжок на Сером Волке через три леса",
        description: "Перемахивает скучные споры одним гигантским скачком прямо к развязке.",
        domain: "will",
        primary: 86,
        secondary: 83
      },
      {
        title: "Младший сын слово держит!",
        description: "Старшие братья свернули к трактиру, а Иван идёт по чести до самого конца.",
        domain: "honor",
        primary: 84,
        secondary: 82
      },
      {
        title: "Разгадка тайны Кощеевой смерти",
        description: "Выведывает, где спрятана главная слабость в грозной обороне соперника.",
        domain: "reason",
        primary: 78,
        secondary: 80
      },
      {
        title: "Сияние пера Жар-птицы",
        description: "Выкладывает на стол такой яркий аргумент, что в зале становится светло как днём.",
        domain: "word",
        primary: 77,
        secondary: 79
      },
      {
        title: "Верный друг дороже царства",
        description: "Делит победу пополам с Серым Волком и завоёвывает симпатию всей арены.",
        domain: "heart",
        primary: 75,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "А золотую клетку я всё-таки тронул...",
        description: "Честно признаётся, что не удержался, и этой прямотой обезоруживает судей.",
        domain: "honor",
        primary: 66,
        secondary: 80
      },
      {
        title: "Серый Волк выручит!",
        description: "Когда сам запутался в трёх соснах, верный волк подсказывает точный выход.",
        domain: "heart",
        primary: 63,
        secondary: 82
      },
      {
        title: "Живая и мёртвая вода",
        description: "Ворон брызнул водицей — и разбитый аргумент снова стоит целый и невредимый!",
        domain: "will",
        primary: 64,
        secondary: 79
      },
      {
        title: "Конь Златогривый у ворот",
        description: "В последний миг вскакивает в седло и уходит от самой плотной погони.",
        domain: "luck",
        primary: 58,
        secondary: 78
      },
      {
        title: "Клубочек катится по тропинке",
        description: "Не гадает на кофейной гуще, а идёт строго по проверенной нитке.",
        domain: "reason",
        primary: 59,
        secondary: 76
      }
    ]
  },
  {
    id: "merlin",
    slug: "merlin",
    name: "Мерлин",
    origin: "Легенды Круглого стола",
    epithet: "Помнит завтрашний день лучше, чем ты — что было на завтрак",
    emblemKey: "crystal-orb",
    accentHex: "#3e4a7b",
    corpora: ["chivalry"],
    motifs: ["reason", "trickster"],
    dominants: [
      {
        title: "Два дракона под фундаментом",
        description: "Показывает, почему башня чужих аргументов шатается с самого первого кирпича.",
        domain: "reason",
        primary: 87,
        secondary: 89
      },
      {
        title: "Меч в камне — попробуй вытащи!",
        description: "Ставит такое условие, с которым справится только настоящий мастер.",
        domain: "will",
        primary: 82,
        secondary: 84
      },
      {
        title: "Загадка в три строчки",
        description: "Говорит короткое пророчество, и соперник сам не замечает, как его исполняет.",
        domain: "word",
        primary: 80,
        secondary: 85
      },
      {
        title: "Передвинуть Стоунхендж без крана",
        description: "Лёгким движением посоха переставляет огромные каменные глыбы фактов.",
        domain: "luck",
        primary: 77,
        secondary: 81
      },
      {
        title: "Урок для юного короля",
        description: "По-доброму, но строго напоминает, что сила без чести — просто махание палкой.",
        domain: "honor",
        primary: 75,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Я живу из будущего в прошлое",
        description: "Уже знает, чем закончится этот раунд, поэтому даже бровью не ведёт.",
        domain: "reason",
        primary: 66,
        secondary: 86
      },
      {
        title: "Туман волшебного леса",
        description: "Окутывает спор густым туманом, в котором громкие крики вязнут без следа.",
        domain: "word",
        primary: 63,
        secondary: 82
      },
      {
        title: "Подмигивание старого чародея",
        description: "Превращает грозную атаку в безобидный фокус с совой на шляпе.",
        domain: "luck",
        primary: 60,
        secondary: 80
      },
      {
        title: "Хранитель Круглого стола",
        description: "Следит, чтобы никто не тянул одеяло на себя сверх меры.",
        domain: "honor",
        primary: 59,
        secondary: 77
      },
      {
        title: "Тишина под вековым дубом",
        description: "Спокойно слушает лесных птиц, пока соперник тратит последние силы на крик.",
        domain: "heart",
        primary: 58,
        secondary: 78
      }
    ]
  },
  {
    id: "lancelot",
    slug: "lancelot",
    name: "Ланселот",
    origin: "Легенды Круглого стола",
    epithet: "Лучший рыцарь на свете: пройдёт по острию меча и не поцарапает латы",
    emblemKey: "lance",
    accentHex: "#2e557c",
    corpora: ["chivalry"],
    motifs: ["honor", "will", "voyage"],
    dominants: [
      {
        title: "Таран копьём на полном скаку",
        description: "Выбивает соперника из седла одним идеально рассчитанным выпадом.",
        domain: "will",
        primary: 86,
        secondary: 84
      },
      {
        title: "Переход по Мосту Меча",
        description: "Проходит по самому узкому и опасному краю спора, ни разу не оступившись.",
        domain: "honor",
        primary: 83,
        secondary: 83
      },
      {
        title: "Победа под чужим щитом",
        description: "Закрывает забрало и выигрывает чистым уменьем, а не громким именем.",
        domain: "reason",
        primary: 79,
        secondary: 81
      },
      {
        title: "Подвиг во имя прекрасной дамы",
        description: "Когда на трибуне смотрят, дерётся с удвоенным вдохновением.",
        domain: "heart",
        primary: 78,
        secondary: 80
      },
      {
        title: "Вежливый вызов у шатра",
        description: "Бросает перчатку так галантно, что отказаться просто невежливо.",
        domain: "word",
        primary: 74,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Кольцо Девы Озера",
        description: "Волшебное колечко сразу показывает, где настоящая угроза, а где пустой морок.",
        domain: "reason",
        primary: 64,
        secondary: 81
      },
      {
        title: "Поездка в простой телеге",
        description: "Не боится насмешек над смешной телегой, если надо выручить друзей.",
        domain: "heart",
        primary: 63,
        secondary: 82
      },
      {
        title: "Щит против троих сразу",
        description: "Держит строй даже тогда, когда вопросы сыплются со всех сторон.",
        domain: "will",
        primary: 65,
        secondary: 79
      },
      {
        title: "Милость к упавшему с коня",
        description: "Никогда не добивает лежачего и забирает очки по-рыцарски чисто.",
        domain: "honor",
        primary: 62,
        secondary: 78
      },
      {
        title: "Удачная лесная тропинка",
        description: "На любой развилке выбирает дорогу, где ждёт новое приключение.",
        domain: "luck",
        primary: 57,
        secondary: 75
      }
    ]
  },
  {
    id: "snegurochka",
    slug: "snegurochka",
    name: "Снегурочка",
    origin: "Русские народные сказки",
    epithet: "Слеплена из чистейшего снега: остудит любую горячую голову одной улыбкой",
    emblemKey: "snowflake",
    accentHex: "#2d6f8e",
    corpora: ["slavic"],
    motifs: ["honor", "will"],
    dominants: [
      {
        title: "Морозная свежесть против крика",
        description: "Остужает кипящего от злости соперника прохладным и ясным ответом.",
        domain: "reason",
        primary: 84,
        secondary: 85
      },
      {
        title: "Чиста, как первый снег",
        description: "В её словах нет ни соринки вранья — придраться просто не к чему!",
        domain: "honor",
        primary: 83,
        secondary: 84
      },
      {
        title: "Звонкая лесная песня",
        description: "Поёт так чисто и звонко, что птицы на ветках и судьи в зале замирают.",
        domain: "word",
        primary: 80,
        secondary: 83
      },
      {
        title: "Хоровод с лесными зверятами",
        description: "Умеет подружиться даже с самым колючим и недоверчивым спорщиком.",
        domain: "heart",
        primary: 78,
        secondary: 81
      },
      {
        title: "Подарок дедушки Мороза",
        description: "В нужный момент морозный ветерок задувает чужие искры обратно сопернику.",
        domain: "luck",
        primary: 74,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Через костёр я прыгать не стану!",
        description: "Знает, где расставлена горячая ловушка, и благоразумно обходит её стороной.",
        domain: "reason",
        primary: 65,
        secondary: 84
      },
      {
        title: "Вьюга стеной вокруг терема",
        description: "Поднимает снежную завесу, сквозь которую не пролетает ни одна колкость.",
        domain: "will",
        primary: 64,
        secondary: 81
      },
      {
        title: "Венок из весенних подснежников",
        description: "Дарит тёплую улыбку, от которой у грубияна пропадает охота спорить.",
        domain: "heart",
        primary: 63,
        secondary: 82
      },
      {
        title: "Кружевной ледяной узор",
        description: "Складывает ответ так тонко и аккуратно, как мороз рисует на стекле.",
        domain: "word",
        primary: 61,
        secondary: 79
      },
      {
        title: "Честное слово зимней внучки",
        description: "Держится скромно и ровно, не позволяя никому говорить свысока.",
        domain: "honor",
        primary: 60,
        secondary: 77
      }
    ]
  },
  {
    id: "dobrynya",
    slug: "dobrynya",
    name: "Добрыня Никитич",
    origin: "Русские былины",
    epithet: "Самый вежливый богатырь: сначала поздоровается поклоном, а потом укротит Горыныча",
    emblemKey: "mace",
    accentHex: "#8c4a27",
    corpora: ["slavic"],
    motifs: ["honor", "reason", "voyage"],
    dominants: [
      {
        title: "Вежливый посол без крика",
        description: "Говорит так спокойно и складно, что спорщики сами складывают дубинки.",
        domain: "word",
        primary: 84,
        secondary: 86
      },
      {
        title: "Шах и мат в три хода",
        description: "Обыгрывает хвастливого хозяина поля в настольную игру чистым расчётом.",
        domain: "reason",
        primary: 82,
        secondary: 85
      },
      {
        title: "Укрощение двенадцати хоботов",
        description: "Спокойно разбирается со всеми двенадцатью отговорками Змея Горыныча сразу.",
        domain: "will",
        primary: 80,
        secondary: 81
      },
      {
        title: "Богатырская служба без выгоды",
        description: "Берётся за самое трудное дело, от которого все остальные спрятались за спины.",
        domain: "honor",
        primary: 78,
        secondary: 80
      },
      {
        title: "Шляпа с песком на берегу",
        description: "Находит под рукой неожиданный козырь, когда Змей застиг врасплох у реки.",
        domain: "luck",
        primary: 74,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Богатырское воспитание",
        description: "Никогда не опускается до ругани — держит марку и в палатах, и в поле.",
        domain: "honor",
        primary: 65,
        secondary: 83
      },
      {
        title: "Матушкин наказ в дорожку",
        description: "Вовремя вспоминает мамин совет и не прыгает в сомнительный омут.",
        domain: "heart",
        primary: 63,
        secondary: 81
      },
      {
        title: "Второй раунд с Горынычем",
        description: "Если с первого раза спор не закрыли, доводит дело до полной победы.",
        domain: "will",
        primary: 62,
        secondary: 79
      },
      {
        title: "Проверить грамоту до буковки",
        description: "Читает любой уговор внимательно, чтобы никто не приписал лишний нолик.",
        domain: "reason",
        primary: 61,
        secondary: 80
      },
      {
        title: "Песня под гусли на пиру",
        description: "Разряжает грозовую тучу весёлой былинной строкой.",
        domain: "word",
        primary: 58,
        secondary: 77
      }
    ]
  },
  {
    id: "alyosha-popovich",
    slug: "alyosha-popovich",
    name: "Алёша Попович",
    origin: "Русские былины",
    epithet: "Младший богатырь: где силой не взять, там крикнет «Смотри, что сзади!»",
    emblemKey: "bow-horn",
    accentHex: "#9b6b24",
    corpora: ["slavic"],
    motifs: ["trickster", "honor"],
    dominants: [
      {
        title: "А кто это у тебя за спиной?!",
        description: "Грозный Тугарин оборачивается проверить — и тут же пропускает решающий ход!",
        domain: "luck",
        primary: 84,
        secondary: 86
      },
      {
        title: "Плащ простого странника",
        description: "Прикидывается скромным путником, чтобы соперник расслабился раньше времени.",
        domain: "word",
        primary: 82,
        secondary: 83
      },
      {
        title: "Меткий выстрел из-за дуба",
        description: "Находит единственную щёлку в самой толстой броне чужого хвастовства.",
        domain: "reason",
        primary: 79,
        secondary: 81
      },
      {
        title: "Дерзость младшего богатыря",
        description: "Выходит в круг без страха, пока старшие ещё только хмурят брови.",
        domain: "will",
        primary: 76,
        secondary: 77
      },
      {
        title: "Плечом к плечу с Ильёй и Добрыней",
        description: "Любит подшутить, но на богатырской заставе стоит честно и до конца.",
        domain: "honor",
        primary: 74,
        secondary: 76
      }
    ],
    appeals: [
      {
        title: "Дождик на бумажные крылья",
        description: "Стоит сопернику взлететь на бумажных крыльях пафоса, как тучка приземляет его на место.",
        domain: "luck",
        primary: 64,
        secondary: 84
      },
      {
        title: "Шутка-прибаутка с хитринкой",
        description: "Переводит сердитый наезд в общий смех одной ловкой фразой.",
        domain: "word",
        primary: 62,
        secondary: 82
      },
      {
        title: "Не силой, так смекалкой!",
        description: "Не бодается в лоб с великаном, а аккуратно подставляет подножку.",
        domain: "reason",
        primary: 60,
        secondary: 79
      },
      {
        title: "Помириться за братским столом",
        description: "Умеет вовремя извиниться за острую шутку и сохранить дружбу.",
        domain: "heart",
        primary: 59,
        secondary: 77
      },
      {
        title: "Быстрый конь у коновязи",
        description: "Меняет позицию раньше, чем соперник успеет замахнуться тяжёлой палицей.",
        domain: "will",
        primary: 58,
        secondary: 75
      }
    ]
  },
  {
    id: "sadko",
    slug: "sadko",
    name: "Садко",
    origin: "Новгородские былины",
    epithet: "Сыграл на гуслях так задорно, что Морской царь три дня плясал без перерыва",
    emblemKey: "gusli",
    accentHex: "#2b6f77",
    corpora: ["slavic"],
    motifs: ["voyage", "trickster"],
    dominants: [
      {
        title: "Спор на рыбу золотые перья",
        description: "Спорит со всеми богатыми купцами сразу — и вытаскивает из озера чудо-рыбу!",
        domain: "luck",
        primary: 84,
        secondary: 86
      },
      {
        title: "Плясовая на звончатых гуслях",
        description: "Заводит такую мелодию, что соперник вместо спора начинает притоптывать в такт.",
        domain: "word",
        primary: 83,
        secondary: 85
      },
      {
        title: "Тридцать алых кораблей",
        description: "Выкатывает не один аргумент, а целый торговый флот с полными трюмами.",
        domain: "reason",
        primary: 78,
        secondary: 80
      },
      {
        title: "Честный жребий на корабле",
        description: "Когда выпадает идти к Морскому царю, берёт гусли и шагает без нытья.",
        domain: "honor",
        primary: 76,
        secondary: 78
      },
      {
        title: "Песня родному Ильмень-озеру",
        description: "Вспоминает родной берег так душевно, что зал отдаёт ему свои симпатии.",
        domain: "heart",
        primary: 74,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Вовремя порвать струны!",
        description: "Специально обрывает струны на гуслях, чтобы буря в споре тут же утихла.",
        domain: "reason",
        primary: 64,
        secondary: 84
      },
      {
        title: "Скромный выбор из трёхсот",
        description: "Пропускает мимо триста блестящих ловушек и выбирает единственную тропинку домой.",
        domain: "luck",
        primary: 63,
        secondary: 83
      },
      {
        title: "Всех товаров мира не скупишь",
        description: "Честно признаёт, что весь Новгород богаче одного хвастуна, и этим выигрывает уважение.",
        domain: "honor",
        primary: 61,
        secondary: 79
      },
      {
        title: "Вечер у тихой воды",
        description: "Не задирает нос в богатстве и не унывает с пустым карманом.",
        domain: "heart",
        primary: 60,
        secondary: 80
      },
      {
        title: "Дубовая доска посреди волн",
        description: "Даже один в открытом море крепко держит гусли под мышкой.",
        domain: "will",
        primary: 59,
        secondary: 76
      }
    ]
  },
  {
    id: "marya-morevna",
    slug: "marya-morevna",
    name: "Марья Моревна",
    origin: "Русские народные сказки",
    epithet: "Прекрасная королевна, которая побила целое войско и заперла Кощея в чулане",
    emblemKey: "falcon",
    accentHex: "#8d2f45",
    corpora: ["slavic"],
    motifs: ["will", "honor"],
    dominants: [
      {
        title: "Чистое поле за пять минут",
        description: "Строит чужие возражения по линеечке и разбирается с ними в два счёта.",
        domain: "will",
        primary: 86,
        secondary: 84
      },
      {
        title: "Секретный чулан на двенадцати замках",
        description: "Запирает самую вредную уловку соперника на замок и прячет ключи в карман.",
        domain: "reason",
        primary: 83,
        secondary: 85
      },
      {
        title: "Строгий наказ перед отъездом",
        description: "Заранее говорит прямо: везде гуляй, а в эту ловушку нос не суй!",
        domain: "honor",
        primary: 80,
        secondary: 81
      },
      {
        title: "Погоня на быстром скакуне",
        description: "Догоняет увиливающего соперника на полпути и возвращает к теме боя.",
        domain: "luck",
        primary: 76,
        secondary: 78
      },
      {
        title: "Простить оплошность союзнику",
        description: "Даже если кто-то случайно выпустил беду из чулана, спокойно помогает всё исправить.",
        domain: "heart",
        primary: 74,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Школа у бабы-ведуньи",
        description: "Знает все секреты волшебных коней, поэтому обхитрить её невозможно.",
        domain: "will",
        primary: 65,
        secondary: 82
      },
      {
        title: "Сокол, Орёл и Ворон на подмоге",
        description: "Зовёт крылатую родню, и помощь прилетает быстрее ветра.",
        domain: "luck",
        primary: 62,
        secondary: 81
      },
      {
        title: "В серебряном дворце полный порядок",
        description: "У каждого аргумента своя полочка и свой серебряный ключик.",
        domain: "reason",
        primary: 63,
        secondary: 80
      },
      {
        title: "Королевский взгляд без лишних слов",
        description: "Посмотрит так строго, что у хвастуна язык сам прилипает к нёбу.",
        domain: "word",
        primary: 59,
        secondary: 77
      },
      {
        title: "Трижды верная клятве",
        description: "Никакими угрозами не заставить её отдать победу нечестному сопернику.",
        domain: "honor",
        primary: 60,
        secondary: 78
      }
    ]
  },
  {
    id: "baba-yaga",
    slug: "baba-yaga",
    name: "Баба-яга",
    origin: "Русские народные сказки",
    epithet: "Живёт в избушке с бегающими лапами и сразу спрашивает, зачем пожаловал",
    emblemKey: "mortar",
    accentHex: "#5b4a33",
    corpora: ["slavic"],
    motifs: ["trickster", "reason"],
    dominants: [
      {
        title: "Дело пытаешь али от дела лытаешь?",
        description: "С порога задаёт такой вопрос, что все любители поболтать впустую мнутся у двери.",
        domain: "word",
        primary: 85,
        secondary: 87
      },
      {
        title: "Избушка, повернись ко мне передом!",
        description: "Разворачивает спор на 180 градусов, и соперник внезапно оказывается лицом к стенке.",
        domain: "reason",
        primary: 82,
        secondary: 85
      },
      {
        title: "В ступе лечу, помелом след мету",
        description: "Быстро забирает очки и заметает следы так, что не подкопаешься.",
        domain: "luck",
        primary: 80,
        secondary: 83
      },
      {
        title: "Три всадника: Белый, Красный и Чёрный",
        description: "Управляет утром, днём и ночью спора по своему расписанию.",
        domain: "will",
        primary: 77,
        secondary: 79
      },
      {
        title: "Древний лесной закон",
        description: "Кто пришёл с уважением и не испугался — тому честно выдаст волшебный клубок.",
        domain: "honor",
        primary: 74,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Сперва накорми, в баньке попарь!",
        description: "Не отвечает ни на один каверзный вопрос, пока соперник не соблюдёт правила вежливости.",
        domain: "honor",
        primary: 64,
        secondary: 82
      },
      {
        title: "Волшебный клубочек под ноги",
        description: "Кидает клубок на пол, и тот сам выводит из самого дремучего тупика.",
        domain: "luck",
        primary: 63,
        secondary: 84
      },
      {
        title: "Присказка на седьмом замке",
        description: "Отвечает такой заковыристой загадкой, что соперник чешет затылок до конца раунда.",
        domain: "word",
        primary: 62,
        secondary: 81
      },
      {
        title: "Носом чую подвох!",
        description: "Распознаёт хитрую ловушку за версту, ещё до того как её озвучили.",
        domain: "reason",
        primary: 61,
        secondary: 80
      },
      {
        title: "Хозяйка дремучего леса",
        description: "Стоит на своей опушке веками — никаким криком её не испугать.",
        domain: "will",
        primary: 59,
        secondary: 76
      }
    ]
  },
  {
    id: "ivan-the-fool",
    slug: "ivan-the-fool",
    name: "Иван-дурак",
    origin: "Русские народные сказки",
    epithet: "Умные братья всё просчитали и проиграли, а он пошёл наугад и стал царём",
    emblemKey: "feather-fire",
    accentHex: "#b85c1f",
    corpora: ["slavic"],
    motifs: ["trickster", "voyage"],
    dominants: [
      {
        title: "Прыжок до самого верхнего окна!",
        description: "Пока умники спорят про разбег, Иван с третьего прыжка снимает перстень у царевны.",
        domain: "luck",
        primary: 86,
        secondary: 88
      },
      {
        title: "Перо Жар-птицы из шапки",
        description: "Достаёт из-за пазухи такое чудо, что все скучные расчёты меркнут.",
        domain: "heart",
        primary: 82,
        secondary: 84
      },
      {
        title: "Простой вопрос без дипломатии",
        description: "Спрашивает прямо как есть, и важный соперник вдруг теряет дар речи.",
        domain: "word",
        primary: 80,
        secondary: 82
      },
      {
        title: "Ночной караул в пшенице",
        description: "Старшие братья проспали на сеновале, а Иван досидел до полуночи и поймал удачу за хвост.",
        domain: "will",
        primary: 77,
        secondary: 79
      },
      {
        title: "Чужого мне не надо!",
        description: "Делится по-братски и без жадности, за что получает двойную поддержку зала.",
        domain: "honor",
        primary: 75,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Шёпот Конька-Горбунка на ушко",
        description: "Маленький конёк в два вершка заранее знает, как перехитрить любого воеводу.",
        domain: "luck",
        primary: 65,
        secondary: 86
      },
      {
        title: "Смеётся над собой первым",
        description: "Попробуй подколоть того, кто сам над собой шутит громче всех!",
        domain: "heart",
        primary: 63,
        secondary: 82
      },
      {
        title: "Искупался в трёх котлах — стал красавцем",
        description: "Из самой горячей переделки выпрыгивает только сильнее и румянее.",
        domain: "will",
        primary: 62,
        secondary: 80
      },
      {
        title: "Присказка под балалайку",
        description: "Отвечает весёлым куплетом, который запоминается лучше ста учебников.",
        domain: "word",
        primary: 60,
        secondary: 79
      },
      {
        title: "Смекалка за простой рубахой",
        description: "Прикинулся простачком, а сам давно посчитал все ходы на пальцах.",
        domain: "reason",
        primary: 58,
        secondary: 77
      }
    ]
  }
];
