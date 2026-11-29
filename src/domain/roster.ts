import { EXTRA_ROSTER_PART_1 } from "./roster-extra-1";
import { EXTRA_ROSTER_PART_2 } from "./roster-extra-2";
import type { DomainId, HeroCorpus, HeroMotif, HeroDefinition, HeroSkill } from "./types";

interface CompactSkillSpec {
  title: string;
  description: string;
  domain: DomainId;
  primary: number;
  secondary: number;
}

interface CompactHeroSpec {
  id: string;
  slug: string;
  name: string;
  origin: string;
  epithet: string;
  emblemKey: string;
  accentHex: string;
  corpora?: readonly HeroCorpus[];
  motifs?: readonly HeroMotif[];
  dominants: [
    CompactSkillSpec,
    CompactSkillSpec,
    CompactSkillSpec,
    CompactSkillSpec,
    CompactSkillSpec
  ];
  appeals: [
    CompactSkillSpec,
    CompactSkillSpec,
    CompactSkillSpec,
    CompactSkillSpec,
    CompactSkillSpec
  ];
}

const BASE_HERO_TAGS: Record<string, { corpora: readonly HeroCorpus[]; motifs: readonly HeroMotif[] }> = {
  odysseus: { corpora: ["hellenic"], motifs: ["voyage", "trickster", "reason"] },
  "sherlock-holmes": { corpora: ["letters"], motifs: ["reason", "will"] },
  heracles: { corpora: ["hellenic"], motifs: ["will", "voyage", "honor"] },
  vasilisa: { corpora: ["slavic"], motifs: ["reason", "will"] },
  "don-quixote": { corpora: ["chivalry", "letters"], motifs: ["voyage", "honor", "will"] },
  alice: { corpora: ["letters"], motifs: ["voyage", "trickster", "reason"] },
  "robin-hood": { corpora: ["chivalry"], motifs: ["trickster", "honor", "voyage"] },
  "sun-wukong": { corpora: ["east"], motifs: ["voyage", "trickster", "will"] },
  "king-arthur": { corpora: ["chivalry"], motifs: ["honor", "will"] },
  sindbad: { corpora: ["arab"], motifs: ["voyage", "trickster"] },
  dartagnan: { corpora: ["chivalry", "letters"], motifs: ["voyage", "honor", "will"] },
  "ilya-muromets": { corpora: ["slavic"], motifs: ["will", "honor"] },
  kolobok: { corpora: ["slavic"], motifs: ["voyage", "trickster"] },
  "captain-nemo": { corpora: ["letters"], motifs: ["voyage", "reason", "will"] },
  thor: { corpora: ["norse"], motifs: ["will", "honor", "voyage"] },
  cinderella: { corpora: ["letters"], motifs: ["honor", "will"] }
};

function expandHero(spec: CompactHeroSpec): HeroDefinition {
  const dominants: HeroSkill[] = spec.dominants.map((s, idx) => ({
    id: `${spec.id}:dom:${idx + 1}`,
    heroId: spec.id,
    kind: "dominant",
    slot: idx + 1,
    title: s.title,
    description: s.description,
    domain: s.domain,
    primaryStat: s.primary,
    secondaryStat: s.secondary
  }));

  const appeals: HeroSkill[] = spec.appeals.map((s, idx) => ({
    id: `${spec.id}:app:${idx + 1}`,
    heroId: spec.id,
    kind: "appeal",
    slot: idx + 1,
    title: s.title,
    description: s.description,
    domain: s.domain,
    primaryStat: s.primary,
    secondaryStat: s.secondary
  }));

  const fallback = BASE_HERO_TAGS[spec.id];

  return {
    id: spec.id,
    slug: spec.slug,
    name: spec.name,
    origin: spec.origin,
    epithet: spec.epithet,
    emblemKey: spec.emblemKey,
    accentHex: spec.accentHex,
    corpora: spec.corpora ?? fallback?.corpora ?? ["letters"],
    motifs: spec.motifs ?? fallback?.motifs ?? ["reason"],
    dominants,
    appeals
  };
}

const COMPACT_ROSTER: readonly CompactHeroSpec[] = [
  {
    id: "odysseus",
    slug: "odysseus",
    name: "Одиссей",
    origin: "Мифы Древней Греции",
    epithet: "Десять лет плыл домой, потому что не спрашивал дорогу",
    emblemKey: "trireme",
    accentHex: "#9e3b24",
    dominants: [
      {
        title: "Подарочный конь с сюрпризом",
        description: "Дарит сопернику такой комплимент, из которого потом вылезает сотня каверзных вопросов.",
        domain: "reason",
        primary: 84,
        secondary: 88
      },
      {
        title: "Меня зовут Никто!",
        description: "Пока соперник кричит судьям «Меня обидел Никто!», Одиссей спокойно забирает очки.",
        domain: "word",
        primary: 80,
        secondary: 82
      },
      {
        title: "Лук, который не натянуть",
        description: "Предлагает простое задание, от которого у хвастунов сразу сводит руки.",
        domain: "will",
        primary: 78,
        secondary: 76
      },
      {
        title: "Мешок с попутным ветром",
        description: "Ловит чужую оговорку и раздувает из неё бурю на всю арену.",
        domain: "luck",
        primary: 74,
        secondary: 79
      },
      {
        title: "Мне вообще-то домой к ужину",
        description: "Напоминает, что пришёл по делу, а не слушать чужие сказки до пенсии.",
        domain: "honor",
        primary: 72,
        secondary: 74
      }
    ],
    appeals: [
      {
        title: "Воск в уши и к мачте",
        description: "Залепил уши воском — и пусть соперник хоть запоётся своими сладкими речами.",
        domain: "reason",
        primary: 64,
        secondary: 82
      },
      {
        title: "Дым родной Итаки",
        description: "Вспоминает про дом и пса так тепло, что даже грозный судья шмыгает носом.",
        domain: "heart",
        primary: 60,
        secondary: 76
      },
      {
        title: "Плавали и в шторм похуже",
        description: "После циклопов и водоворотов чужие крики ему как лёгкий морской бриз.",
        domain: "will",
        primary: 62,
        secondary: 74
      },
      {
        title: "Плот из трёх щепок",
        description: "Даже если план развалился, за минуту сколачивает новый и плывёт дальше.",
        domain: "luck",
        primary: 56,
        secondary: 80
      },
      {
        title: "Байка на царском пиру",
        description: "Так складно травит морские истории, что все забывают, в чём его обвиняли.",
        domain: "word",
        primary: 58,
        secondary: 78
      }
    ]
  },
  {
    id: "sherlock-holmes",
    slug: "sherlock-holmes",
    name: "Шерлок Холмс",
    origin: "Рассказы о Бейкер-стрит",
    epithet: "По пятну кетчупа на рукаве знает, что ты списал домашку",
    emblemKey: "lens",
    accentHex: "#235763",
    dominants: [
      {
        title: "Элементарно, мой дорогой!",
        description: "Вычёркивает глупые отговорки одну за другой, пока сопернику некуда спрятаться.",
        domain: "reason",
        primary: 88,
        secondary: 90
      },
      {
        title: "Крошка пирожка на ботинке",
        description: "Находит микроскопическую улику и за полминуты раскручивает всю чужую хитрость.",
        domain: "reason",
        primary: 82,
        secondary: 86
      },
      {
        title: "Собака, которая промолчала",
        description: "Ехидно тычет пальцем в то, о чём соперник подозрительно постеснялся сказать.",
        domain: "word",
        primary: 79,
        secondary: 84
      },
      {
        title: "Проверим под лупой",
        description: "Не верит красивым словам на слово и требует показать всё на деле прямо сейчас.",
        domain: "will",
        primary: 75,
        secondary: 78
      },
      {
        title: "Сыщик ошибок не делает",
        description: "Смотрит поверх очков с таким видом, будто знал твой ход ещё в прошлый вторник.",
        domain: "honor",
        primary: 71,
        secondary: 72
      }
    ],
    appeals: [
      {
        title: "Чердак в голове",
        description: "Выбрасывает лишний шум из головы и раскладывает факты по полочкам.",
        domain: "reason",
        primary: 66,
        secondary: 86
      },
      {
        title: "Писк на скрипке в полночь",
        description: "Берёт такую фальшивую ноту на скрипке, что соперник моментально сбивается с мысли.",
        domain: "word",
        primary: 59,
        secondary: 80
      },
      {
        title: "Рано радуетесь, инспектор!",
        description: "Не даёт засчитать удар, пока соперник не докажет каждую мелочь.",
        domain: "will",
        primary: 61,
        secondary: 75
      },
      {
        title: "Невиновных в обиду не дам",
        description: "Бесплатно вступается за тех, кого пытались засудить хитроумными правилами.",
        domain: "heart",
        primary: 55,
        secondary: 72
      },
      {
        title: "Преступник сам проболтался",
        description: "Спокойно ждёт, пока соперник от волнения не ляпнет лишнего.",
        domain: "luck",
        primary: 57,
        secondary: 78
      }
    ]
  },
  {
    id: "heracles",
    slug: "heracles",
    name: "Геракл",
    origin: "Мифы Древней Греции",
    epithet: "Сделал двенадцать подвигов, потому что лень было спорить",
    emblemKey: "lion",
    accentHex: "#a84c20",
    dominants: [
      {
        title: "Подержи-ка небосвод!",
        description: "Взваливает на соперника такую тяжёлую задачку, что у того коленки гнутся.",
        domain: "will",
        primary: 87,
        secondary: 82
      },
      {
        title: "Уборка рекой наотмашь",
        description: "Не спорит по мелочам — пускает целую реку фактов и смывает чужие отговорки.",
        domain: "reason",
        primary: 78,
        secondary: 75
      },
      {
        title: "Захват Немейского льва",
        description: "Сгребает скользкую тему в охапку и держит, пока соперник не скажет «сдаюсь».",
        domain: "will",
        primary: 82,
        secondary: 76
      },
      {
        title: "Прямо и без фокусов",
        description: "Идёт по самой трудной дороге, пока остальные ищут обход через кусты.",
        domain: "honor",
        primary: 79,
        secondary: 80
      },
      {
        title: "Яблочко с края света",
        description: "Достаёт козырь оттуда, куда соперник даже побоялся сунуть нос.",
        domain: "luck",
        primary: 73,
        secondary: 72
      }
    ],
    appeals: [
      {
        title: "Львиная шкура не по зубам",
        description: "Колкие шуточки просто отскакивают от его непробиваемой шкуры.",
        domain: "will",
        primary: 66,
        secondary: 72
      },
      {
        title: "Накосячил — отработаю!",
        description: "Честно признаёт промах и тут же перекрывает его двойным подвигом.",
        domain: "honor",
        primary: 62,
        secondary: 76
      },
      {
        title: "Прижечь голову Гидре",
        description: "Затыкает спор на корню, чтобы из одной придирки не выросло ещё десять.",
        domain: "reason",
        primary: 59,
        secondary: 74
      },
      {
        title: "Друг Иолай с факелом",
        description: "Напоминает, что настоящие герои своих в беде не бросают.",
        domain: "heart",
        primary: 57,
        secondary: 70
      },
      {
        title: "Медная трещотка над ухом",
        description: "Гремит так звонко, что все мелкие ябеды разлетаются как перепуганные птицы.",
        domain: "word",
        primary: 55,
        secondary: 68
      }
    ]
  },
  {
    id: "vasilisa",
    slug: "vasilisa",
    name: "Василиса Премудрая",
    origin: "Русские народные сказки",
    epithet: "Сделает уроки за ночь и даже Бабу-ягу оставит без вопросов",
    emblemKey: "spindle",
    accentHex: "#8c3328",
    dominants: [
      {
        title: "Зёрнышко к зёрнышку до утра",
        description: "Разбирает чужую кашу в голове на чистую правду и пустую шелуху.",
        domain: "reason",
        primary: 83,
        secondary: 88
      },
      {
        title: "Махнула рукавом — и готово!",
        description: "Показывает такой красивый пример, что соперник только рот открывает.",
        domain: "word",
        primary: 81,
        secondary: 85
      },
      {
        title: "Вежливый вопрос в самый лоб",
        description: "Спрашивает тихо и ласково, но у хитреца почему-то сразу краснеют уши.",
        domain: "heart",
        primary: 79,
        secondary: 84
      },
      {
        title: "Три задачи до рассвета",
        description: "Проверяет, умеет ли соперник работать головой и руками, а не только языком.",
        domain: "will",
        primary: 76,
        secondary: 80
      },
      {
        title: "Куколка в кармане шепнула",
        description: "Угощает куколку крошкой хлеба и получает подсказку в самом тёмном лесу.",
        domain: "luck",
        primary: 74,
        secondary: 82
      }
    ],
    appeals: [
      {
        title: "Утро вечера мудренее",
        description: "Не порет горячку сгоряча и спокойно прядёт ответ нитка за ниткой.",
        domain: "will",
        primary: 62,
        secondary: 82
      },
      {
        title: "Доброе слово и печку растопит",
        description: "Отвечает так по-доброму, что злиться на неё просто глупо.",
        domain: "heart",
        primary: 64,
        secondary: 84
      },
      {
        title: "Сказка с секретом",
        description: "Отшучивается умной присказкой, об которую ломаются грубые нападки.",
        domain: "word",
        primary: 60,
        secondary: 80
      },
      {
        title: "Семь раз отмерь",
        description: "Спокойно прикладывает линейку к чужим преувеличениям.",
        domain: "reason",
        primary: 58,
        secondary: 78
      },
      {
        title: "Слово крепче печатей",
        description: "Если пообещала — сделает честно, без всяких мелких букв внизу страницы.",
        domain: "honor",
        primary: 57,
        secondary: 74
      }
    ]
  },
  {
    id: "don-quixote",
    slug: "don-quixote",
    name: "Дон Кихот",
    origin: "Книга о рыцаре Ламанчском",
    epithet: "Принял мельницу за великана и всё равно пошёл в атаку",
    emblemKey: "windmill",
    accentHex: "#b04825",
    dominants: [
      {
        title: "Это не мельницы, а колдуны!",
        description: "Объявляет скучные отговорки соперника злыми чарами и смело несётся напролом.",
        domain: "honor",
        primary: 86,
        secondary: 88
      },
      {
        title: "Вперёд, Росинант!",
        description: "Даже если конь спотыкается, рыцарский напор сбивает с толку любого скептика.",
        domain: "will",
        primary: 82,
        secondary: 80
      },
      {
        title: "Речь во славу прекрасной дамы",
        description: "Говорит так торжественно и пышно, что сопернику стыдно мелочиться.",
        domain: "word",
        primary: 79,
        secondary: 84
      },
      {
        title: "Рыцарь всегда за слабых",
        description: "Требует судить не по хитрости, а по тому, кто тут поступает по совести.",
        domain: "heart",
        primary: 77,
        secondary: 82
      },
      {
        title: "Случайный подвиг по дороге",
        description: "Махнул копьём наугад — и надо же, попал в самое больное место!",
        domain: "luck",
        primary: 73,
        secondary: 76
      }
    ],
    appeals: [
      {
        title: "Волшебный тазик на голове",
        description: "Пусть все смеются, что это медный таз, зато по макушке не прилетает!",
        domain: "honor",
        primary: 65,
        secondary: 82
      },
      {
        title: "Ни капли притворства",
        description: "Верит в своё дело так искренне, что любая ехидная подколка тухнет.",
        domain: "heart",
        primary: 62,
        secondary: 80
      },
      {
        title: "Синяки рыцаря только красят",
        description: "Отряхнул пыль с лат, поправил копьё и снова готов к бою.",
        domain: "will",
        primary: 60,
        secondary: 76
      },
      {
        title: "Поговорка верного Санчо",
        description: "Когда рыцарь улетает в облака, оруженосец вовремя вставляет житейскую правду.",
        domain: "reason",
        primary: 55,
        secondary: 74
      },
      {
        title: "Поклон по всем правилам",
        description: "Отвечает на грубость такой старомодной вежливостью, что забияка теряется.",
        domain: "word",
        primary: 57,
        secondary: 76
      }
    ]
  },
  {
    id: "alice",
    slug: "alice",
    name: "Алиса",
    origin: "Страна чудес и Зазеркалье",
    epithet: "Провалилась в кроличью нору и переспорила всю колоду карт",
    emblemKey: "chess-crown",
    accentHex: "#2c6472",
    dominants: [
      {
        title: "Всё чудесатее и чудесатее!",
        description: "Задаёт простой детский вопрос, от которого важное правило рассыпается на глазах.",
        domain: "reason",
        primary: 82,
        secondary: 86
      },
      {
        title: "Шиворот-навыворот через зеркало",
        description: "Повторяет слова соперника задом наперёд, и все видят, какую чепуху он сморозил.",
        domain: "word",
        primary: 84,
        secondary: 87
      },
      {
        title: "Глоток из пузырька «Выпей меня»",
        description: "То вырастает выше потолка, то прячется за чашкой чая — поди попади!",
        domain: "luck",
        primary: 78,
        secondary: 82
      },
      {
        title: "Вы же просто колода карт!",
        description: "Ни капельки не боится грозных криков «Голову с плеч!» и ставит крикунов на место.",
        domain: "will",
        primary: 76,
        secondary: 79
      },
      {
        title: "А о чём эта книжка без картинок?",
        description: "Смотрит с таким живым любопытством, что соперник забывает свою заученную речь.",
        domain: "heart",
        primary: 73,
        secondary: 78
      }
    ],
    appeals: [
      {
        title: "Улыбка Чеширского кота",
        description: "Сама давно отошла в сторонку, а в воздухе висит только загадочная улыбка.",
        domain: "word",
        primary: 62,
        secondary: 85
      },
      {
        title: "Единственный нормальный человек за столом",
        description: "Спокойно напоминает таблицу умножения посреди безумного чаепития.",
        domain: "reason",
        primary: 61,
        secondary: 80
      },
      {
        title: "Прыжок из пешек в королевы",
        description: "Перешагнула восьмую клеточку — и на голове уже золотая корона!",
        domain: "luck",
        primary: 59,
        secondary: 82
      },
      {
        title: "Реверанс воспитанной девочки",
        description: "Даже падая в бездонную нору, не забывает держаться вежливо и ровно.",
        domain: "honor",
        primary: 55,
        secondary: 74
      },
      {
        title: "Помочь Белому Рыцарю",
        description: "По-дружески поднимает чудаковатого спорщика и убирает из боя всякую злость.",
        domain: "heart",
        primary: 57,
        secondary: 76
      }
    ]
  },
  {
    id: "robin-hood",
    slug: "robin-hood",
    name: "Робин Гуд",
    origin: "Баллады Шервудского леса",
    epithet: "Раскалывает чужую стрелу пополам и раздаёт очки бедным",
    emblemKey: "arrow",
    accentHex: "#2d6045",
    dominants: [
      {
        title: "Стрела прямо в чужую стрелу",
        description: "Берёт аргумент соперника и попадает в то же яблочко ещё точнее.",
        domain: "luck",
        primary: 85,
        secondary: 84
      },
      {
        title: "Суд под зелёным дубом",
        description: "Спрашивает по-простому: кому от ваших умных правил жить веселее?",
        domain: "heart",
        primary: 80,
        secondary: 82
      },
      {
        title: "Куплет про жадного шерифа",
        description: "Складывает такую весёлую дразнилку, что весь зал хохочет над важничающим соперником.",
        domain: "word",
        primary: 78,
        secondary: 80
      },
      {
        title: "Делись награбленной славой!",
        description: "Сбивает спесь с фаворита и требует честной игры без привилегий.",
        domain: "honor",
        primary: 76,
        secondary: 77
      },
      {
        title: "Засада на узкой тропинке",
        description: "Подкарауливает чужую мысль ровно там, где не свернуть ни влево, ни вправо.",
        domain: "reason",
        primary: 74,
        secondary: 76
      }
    ],
    appeals: [
      {
        title: "Капюшон цвета листвы",
        description: "Нырнул за ветку — и тяжёлый удар пролетел мимо в пустой куст.",
        domain: "luck",
        primary: 62,
        secondary: 84
      },
      {
        title: "Весёлые ребята за спиной",
        description: "Когда за тебя весь Шервудский лес, ни один грозный крик не страшен.",
        domain: "heart",
        primary: 61,
        secondary: 79
      },
      {
        title: "Честное слово стрелка",
        description: "В спину не стреляет и дешёвыми подножками не пользуется.",
        domain: "honor",
        primary: 59,
        secondary: 75
      },
      {
        title: "Звонкий охотничий рог",
        description: "Трубит так бодро, что унылые придирки разлетаются как осенние листья.",
        domain: "word",
        primary: 57,
        secondary: 77
      },
      {
        title: "Дубовый посох на бревне",
        description: "Стоит на узком мостике крепко, как Маленький Джон.",
        domain: "will",
        primary: 58,
        secondary: 72
      }
    ]
  },
  {
    id: "sun-wukong",
    slug: "sun-wukong",
    name: "Сунь Укун",
    origin: "Путешествие на Запад",
    epithet: "Царь обезьян: съел небесные персики и устроил переполох на облаке",
    emblemKey: "staff-cloud",
    accentHex: "#b84424",
    dominants: [
      {
        title: "Семьдесят два превращения",
        description: "То муха, то тигр, то сам судья — соперник даже не понимает, с кем спорит!",
        domain: "luck",
        primary: 87,
        secondary: 88
      },
      {
        title: "Посох от иголки до столба",
        description: "Достаёт из уха волшебный посох и раздувает крошечную деталь до небес.",
        domain: "will",
        primary: 82,
        secondary: 83
      },
      {
        title: "Огненные глаза сквозь маскировку",
        description: "Сразу видит, где соперник притворился добреньким ради лишних очков.",
        domain: "reason",
        primary: 79,
        secondary: 82
      },
      {
        title: "Хвост на небесном банкете",
        description: "Корчит рожицу и одним озорным вопросом срывает всю важную церемонию.",
        domain: "word",
        primary: 77,
        secondary: 84
      },
      {
        title: "Телохранитель в дальнем пути",
        description: "Шутки шутками, а своих друзей в обиду ни за что не даст.",
        domain: "honor",
        primary: 72,
        secondary: 74
      }
    ],
    appeals: [
      {
        title: "Сальто на облаке за край карты",
        description: "Кувыркнулся — и уже за сто тысяч вёрст от чужой ловушки.",
        domain: "luck",
        primary: 64,
        secondary: 88
      },
      {
        title: "Бронзовый лоб из печки",
        description: "Сидел в волшебной жаровне сорок девять дней — ваши колкости ему как щекотка.",
        domain: "will",
        primary: 62,
        secondary: 80
      },
      {
        title: "Клок шерсти — сотня двойников",
        description: "Дунёт на ладонь, и вместо него с соперником спорят сто маленьких обезьянок.",
        domain: "word",
        primary: 59,
        secondary: 82
      },
      {
        title: "Золотой обруч на макушке",
        description: "Вовремя тормозит, чтобы от собственного озорства не заболела голова.",
        domain: "reason",
        primary: 56,
        secondary: 74
      },
      {
        title: "Верность спутникам по походу",
        description: "Бурчит и дразнится, но в трудную минуту всегда подставляет плечо.",
        domain: "heart",
        primary: 55,
        secondary: 72
      }
    ]
  },
  {
    id: "king-arthur",
    slug: "king-arthur",
    name: "Король Артур",
    origin: "Легенды Круглого стола",
    epithet: "Вытащил меч из камня и посадил всех за круглый стол, чтобы не толкались",
    emblemKey: "round-table",
    accentHex: "#8f3c24",
    dominants: [
      {
        title: "Меч из камня одной рукой",
        description: "Легко решает вопрос, вокруг которого остальные пыхтели с самого утра.",
        domain: "honor",
        primary: 86,
        secondary: 85
      },
      {
        title: "За Круглым столом углов нет",
        description: "Требует судить по одним правилам и чемпиона, и новичка.",
        domain: "reason",
        primary: 79,
        secondary: 80
      },
      {
        title: "Клич Камелота",
        description: "Произносит такую бодрую речь, что даже сопернику хочется встать по стойке смирно.",
        domain: "word",
        primary: 77,
        secondary: 79
      },
      {
        title: "Ни шагу назад у холма",
        description: "Держит оборону так упрямо, что чужая атака вязнет на месте.",
        domain: "will",
        primary: 81,
        secondary: 78
      },
      {
        title: "Королевское великодушие",
        description: "Прощает мелкий промах соперника и забирает раунд без лишнего шума.",
        domain: "heart",
        primary: 74,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Ножны ценнее самого меча",
        description: "Пока ножны Экскалибура на поясе, ни один удар не отнимет лишней славы.",
        domain: "honor",
        primary: 66,
        secondary: 82
      },
      {
        title: "Совет двенадцати рыцарей",
        description: "Не спорит в одиночку — опирается на проверенный рыцарский устав.",
        domain: "reason",
        primary: 60,
        secondary: 78
      },
      {
        title: "Клятва защищать королевство",
        description: "Стоит спокойно, потому что спорит ради дела, а не чтобы похвастаться короной.",
        domain: "will",
        primary: 61,
        secondary: 75
      },
      {
        title: "Туман острова Авалон",
        description: "Мягко переводит дух, когда страсти на арене накаляются докрасна.",
        domain: "heart",
        primary: 58,
        secondary: 74
      },
      {
        title: "Подсказка старого Мерлина",
        description: "Точно знает, какой сюрприз ждёт за следующим поворотом боя.",
        domain: "luck",
        primary: 55,
        secondary: 72
      }
    ]
  },
  {
    id: "sindbad",
    slug: "sindbad",
    name: "Синдбад",
    origin: "Сказки тысячи и одной ночи",
    epithet: "Семь раз тонул, летал на гигантской птице и каждый раз возвращался с сундуком",
    emblemKey: "astrolabe",
    accentHex: "#205d68",
    dominants: [
      {
        title: "А вот в седьмом плавании...",
        description: "На любую умную теорию выдаёт случай из жизни, где остров оказался спящим китом!",
        domain: "luck",
        primary: 84,
        secondary: 85
      },
      {
        title: "Привязаться к лапе птицы Рух",
        description: "Цепляется за огромную идею соперника и перелетает на ней прямо к победе.",
        domain: "word",
        primary: 81,
        secondary: 84
      },
      {
        title: "Алмазы из змеиного ущелья",
        description: "Вытаскивает блестящий ответ со дна самой безнадёжной ситуации.",
        domain: "reason",
        primary: 78,
        secondary: 81
      },
      {
        title: "Угощение на весь Багдад",
        description: "Так щедро делится историями и шутками, что весь зал болеет за него.",
        domain: "heart",
        primary: 75,
        secondary: 79
      },
      {
        title: "Мимо магнитной скалы",
        description: "Держит руль ровно там, где у других кораблей вылетают все гвозди.",
        domain: "will",
        primary: 74,
        secondary: 76
      }
    ],
    appeals: [
      {
        title: "Бочка посреди кораблекрушения",
        description: "Вокруг буря и щепки, а Синдбад уже плывёт на бочке к новому берегу.",
        domain: "luck",
        primary: 64,
        secondary: 86
      },
      {
        title: "Разговор с бедным носильщиком",
        description: "Понимает и простого работягу, и важного судью с полуслова.",
        domain: "heart",
        primary: 60,
        secondary: 79
      },
      {
        title: "Зоркий глаз старого капитана",
        description: "Замечает подводный риф в вопросе задолго до того, как сядет на мель.",
        domain: "reason",
        primary: 59,
        secondary: 78
      },
      {
        title: "Восточная байка под чай",
        description: "Заговаривает соперника так увлекательно, что тот забывает атаковать.",
        domain: "word",
        primary: 61,
        secondary: 82
      },
      {
        title: "Честные купеческие весы",
        description: "Ни на грамм не обвесит: сколько обещал доказать, столько и выложит.",
        domain: "honor",
        primary: 55,
        secondary: 72
      }
    ]
  },
  {
    id: "dartagnan",
    slug: "dartagnan",
    name: "д'Артаньян",
    origin: "Три мушкетёра",
    epithet: "За один день назначил три дуэли и со всеми подружился",
    emblemKey: "rapier",
    accentHex: "#a23c26",
    dominants: [
      {
        title: "Укол на первой секунде!",
        description: "Вставляет остроумную шпильку раньше, чем соперник успеет набрать воздух.",
        domain: "word",
        primary: 85,
        secondary: 83
      },
      {
        title: "Три дуэли до обеда",
        description: "Отбивается сразу от трёх придирок и умудряется выйти в плюс.",
        domain: "luck",
        primary: 82,
        secondary: 84
      },
      {
        title: "Один за всех, и все за одного!",
        description: "Сцепляет свои аргументы плечом к плечу — поодиночке их не сломать.",
        domain: "honor",
        primary: 80,
        secondary: 82
      },
      {
        title: "Галопом за подвесками королевы",
        description: "Мчится к победе на полной скорости, перепрыгивая все засады.",
        domain: "will",
        primary: 77,
        secondary: 78
      },
      {
        title: "Улыбка из-под шляпы с пером",
        description: "Шутит так задорно и смело, что зал аплодирует стоя.",
        domain: "heart",
        primary: 75,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Отбив клинка в сторону",
        description: "Лёгким движением кисти уводит чужую колкость в молоко.",
        domain: "word",
        primary: 63,
        secondary: 84
      },
      {
        title: "Голубой плащ мушкетёра",
        description: "Держит спину прямо и не теряет фасон даже в самой жаркой перепалке.",
        domain: "honor",
        primary: 61,
        secondary: 78
      },
      {
        title: "Удачный прыжок через окно",
        description: "Выкручивается из безвыходного угла с весёлым свистом.",
        domain: "luck",
        primary: 60,
        secondary: 82
      },
      {
        title: "Завтрак под пушечным обстрелом",
        description: "Спокойно жуёт бутерброд на бастионе, пока соперник мечет громы и молнии.",
        domain: "will",
        primary: 59,
        secondary: 75
      },
      {
        title: "Подсказка умного друга",
        description: "Вовремя вспоминает дельный совет, чтобы не рубить сплеча.",
        domain: "reason",
        primary: 56,
        secondary: 74
      }
    ]
  },
  {
    id: "ilya-muromets",
    slug: "ilya-muromets",
    name: "Илья Муромец",
    origin: "Русские былины",
    epithet: "Тридцать три года лежал на печи, а потом встал и всех раскидал",
    emblemKey: "oak-shield",
    accentHex: "#7c4724",
    dominants: [
      {
        title: "Прямая дорожка без виляний",
        description: "Не ходит вокруг да около — задаёт вопрос прямо в лоб по-богатырски.",
        domain: "honor",
        primary: 87,
        secondary: 84
      },
      {
        title: "Богатырская поступь",
        description: "Наступает так основательно, что хлипкие выдумки трещат по швам.",
        domain: "will",
        primary: 85,
        secondary: 83
      },
      {
        title: "Хватит свистеть, Соловей!",
        description: "Одной спокойной фразой выключает самый громкий и противный хвастливый свист.",
        domain: "reason",
        primary: 78,
        secondary: 77
      },
      {
        title: "Защита беззащитных",
        description: "Проверяет любой ход простой меркой: по-человечески это или нет.",
        domain: "heart",
        primary: 79,
        secondary: 80
      },
      {
        title: "Слово тяжелее палицы",
        description: "Говорит коротко и редко, но каждое слово ложится как гранитный валун.",
        domain: "word",
        primary: 74,
        secondary: 75
      }
    ],
    appeals: [
      {
        title: "Выдержка в тридцать три года",
        description: "Кто столько просидел на печи, того мелкой суетой не прошибить.",
        domain: "will",
        primary: 67,
        secondary: 80
      },
      {
        title: "Застава у трёх дорог",
        description: "Стоит на страже правил как скала — мимо не проскочишь.",
        domain: "honor",
        primary: 64,
        secondary: 78
      },
      {
        title: "Ковшик ключевой воды",
        description: "Освежает голову простым добрым словом и сбрасывает усталость.",
        domain: "heart",
        primary: 60,
        secondary: 76
      },
      {
        title: "Надпись на придорожном камне",
        description: "Заранее прочитал все три варианта на камне и знает, где ждёт подвох.",
        domain: "reason",
        primary: 58,
        secondary: 74
      },
      {
        title: "Без лишнего хвастовства",
        description: "Не бьёт себя в грудь, поэтому поймать его на пустом обещании невозможно.",
        domain: "word",
        primary: 56,
        secondary: 72
      }
    ]
  },
  {
    id: "kolobok",
    slug: "kolobok",
    name: "Колобок",
    origin: "Русские народные сказки",
    epithet: "По сусекам метён, с окошка сбежал и от любого ответа укатится",
    emblemKey: "bun",
    accentHex: "#d47a1c",
    corpora: ["slavic"],
    motifs: ["voyage", "trickster"],
    dominants: [
      {
        title: "Я от бабушки ушёл — и от тебя уйду!",
        description: "Перечисляет всех, кого уже оставил с носом, и весело укатывается с очками славы.",
        domain: "word",
        primary: 86,
        secondary: 89
      },
      {
        title: "У меня вообще углов нет!",
        description: "Загнать круглого героя в угол физически невозможно — шах и мат, геометрия!",
        domain: "reason",
        primary: 82,
        secondary: 85
      },
      {
        title: "С прыжка на лесную тропинку",
        description: "Меняет тему быстрее, чем волк успевает щёлкнуть зубами.",
        domain: "luck",
        primary: 79,
        secondary: 82
      },
      {
        title: "Песенка на всю опушку",
        description: "Поёт так звонко и приставуче, что весь зал подпевает именно ему.",
        domain: "heart",
        primary: 78,
        secondary: 84
      },
      {
        title: "Горячий прямо из печки",
        description: "Кто попробует схватить его голыми руками — только пальцы обожжёт!",
        domain: "will",
        primary: 73,
        secondary: 77
      }
    ],
    appeals: [
      {
        title: "Кувырок под горку",
        description: "Пока соперник замахивался тяжёлым вопросом, Колобок уже укатился за поворот.",
        domain: "luck",
        primary: 63,
        secondary: 86
      },
      {
        title: "Спонсор побега — сметана",
        description: "Румяный и скользкий бок не даёт ни одной придирке зацепиться.",
        domain: "word",
        primary: 64,
        secondary: 85
      },
      {
        title: "Улыбка во весь румянец",
        description: "Ну как можно всерьёз сердиться на свежеиспечённую булочку с глазами?",
        domain: "heart",
        primary: 61,
        secondary: 80
      },
      {
        title: "На нос лисе больше не сажусь!",
        description: "Выучил главный сказочный урок и к рыжим льстецам близко не подкатывает.",
        domain: "reason",
        primary: 59,
        secondary: 78
      },
      {
        title: "Закалённая корочка",
        description: "Снаружи хрустящий, внутри мягкий — держит удар и не крошится.",
        domain: "will",
        primary: 55,
        secondary: 74
      }
    ]
  },
  {
    id: "captain-nemo",
    slug: "captain-nemo",
    name: "Капитан Немо",
    origin: "Двадцать тысяч льё под водой",
    epithet: "Построил подводную лодку, чтобы никто не приставал с глупыми вопросами",
    emblemKey: "nautilus",
    accentHex: "#1e5162",
    dominants: [
      {
        title: "Подвижное в подвижном!",
        description: "Маневрирует под водой так точно, что неповоротливые теории идут ко дну.",
        domain: "reason",
        primary: 87,
        secondary: 89
      },
      {
        title: "Погружение на самое дно",
        description: "Утягивает спор на такую глубину, где у хвастунов заканчивается воздух.",
        domain: "will",
        primary: 83,
        secondary: 84
      },
      {
        title: "Таран против пиратского фрегата",
        description: "Без жалости пробивает насквозь любую нечестную игру.",
        domain: "honor",
        primary: 78,
        secondary: 80
      },
      {
        title: "Жемчужина величиной с кокос",
        description: "Достаёт из морского тайника научный факт, о котором соперник и не слыхал.",
        domain: "luck",
        primary: 74,
        secondary: 78
      },
      {
        title: "Орган в кают-компании",
        description: "Берёт такой грозный аккорд под толщей океана, что по коже бегут мурашки.",
        domain: "heart",
        primary: 74,
        secondary: 79
      }
    ],
    appeals: [
      {
        title: "Двойной стальной корпус",
        description: "Выдерживает давление и ледяных глыб, и гигантских кальмаров.",
        domain: "reason",
        primary: 66,
        secondary: 84
      },
      {
        title: "На сушу ни ногой!",
        description: "Живёт по своим морским законам и плевать хотел на сухопутную моду.",
        domain: "will",
        primary: 63,
        secondary: 80
      },
      {
        title: "Сундук золота для смельчаков",
        description: "Молча помогает тем, кто борется за свободу, не требуя благодарности.",
        domain: "heart",
        primary: 58,
        secondary: 76
      },
      {
        title: "Секретный тоннель под Суэцем",
        description: "Выныривает в другом море, когда соперник думал, что запер его в заливе.",
        domain: "luck",
        primary: 57,
        secondary: 78
      },
      {
        title: "Точный бортовой журнал",
        description: "Отвечает градусами, узлами и метрами без единого лишнего слова.",
        domain: "word",
        primary: 56,
        secondary: 74
      }
    ]
  },
  {
    id: "thor",
    slug: "thor",
    name: "Тор",
    origin: "Скандинавские мифы",
    epithet: "Сначала кидает молот, а потом спрашивает, кто тут вообще спорил",
    emblemKey: "mjolnir",
    accentHex: "#8c4220",
    dominants: [
      {
        title: "Бросок Мьёльнира с возвратом",
        description: "Молот прилетает точно в лоб чужой отговорке и сам прыгает обратно в ладонь.",
        domain: "will",
        primary: 86,
        secondary: 81
      },
      {
        title: "Раскат грома на весь зал",
        description: "Говорит так громко и прямо, что хитрецы от страха прячутся под лавку.",
        domain: "honor",
        primary: 83,
        secondary: 80
      },
      {
        title: "Чуть не выпил море из рога",
        description: "Даже когда над ним подшутили великаны, одним глотком устроил отлив в океане!",
        domain: "will",
        primary: 80,
        secondary: 78
      },
      {
        title: "Викторина для гнома до рассвета",
        description: "Задаёт вопросы без передышки, пока с первыми лучами солнца соперник не застынет.",
        domain: "reason",
        primary: 76,
        secondary: 79
      },
      {
        title: "Свой парень из Асгарда",
        description: "Гремит грозно, но всегда горой стоит за обычных людей.",
        domain: "heart",
        primary: 74,
        secondary: 75
      }
    ],
    appeals: [
      {
        title: "Пояс двойной силы",
        description: "Затянул волшебный пояс потуже — и стал вдвое крепче прежнего.",
        domain: "will",
        primary: 66,
        secondary: 78
      },
      {
        title: "Железные рукавицы",
        description: "Голыми руками за раскалённый спор не хватается — для этого есть рукавицы!",
        domain: "honor",
        primary: 63,
        secondary: 76
      },
      {
        title: "Добродушный хохот в бороду",
        description: "Смеётся над чужими подколками так заразительно, что обижаться некому.",
        domain: "heart",
        primary: 58,
        secondary: 74
      },
      {
        title: "Колесница с двумя козлами",
        description: "Какая бы буря ни случилась вечером, к утру экипаж снова как новенький.",
        domain: "luck",
        primary: 57,
        secondary: 75
      },
      {
        title: "Коротко по-северному",
        description: "Отрезает длинную болтовню тремя простыми словами.",
        domain: "word",
        primary: 55,
        secondary: 70
      }
    ]
  },
  {
    id: "cinderella",
    slug: "cinderella",
    name: "Золушка",
    origin: "Сказка о хрустальной туфельке",
    epithet: "Перебрала мешок крупы, успела на бал и никому не позволила натянуть чужую туфельку",
    emblemKey: "slipper",
    accentHex: "#315f72",
    dominants: [
      {
        title: "Примерка хрустальной туфельки",
        description: "Размер либо подходит точь-в-точь, либо не лезет — как ни поджимай пальцы!",
        domain: "reason",
        primary: 84,
        secondary: 87
      },
      {
        title: "Добрее всех капризных сестриц",
        description: "Пока соперник топает ножкой и вредничает, Золушка выигрывает одной улыбкой.",
        domain: "heart",
        primary: 82,
        secondary: 86
      },
      {
        title: "Бой курантов в полночь!",
        description: "Бум-бум! И пышная карета чужого хвастовства превращается в обычную тыкву.",
        domain: "luck",
        primary: 79,
        secondary: 83
      },
      {
        title: "Под золой блестит золото",
        description: "Доказывает, что настоящая правота не нуждается в громких титулах.",
        domain: "honor",
        primary: 76,
        secondary: 80
      },
      {
        title: "Танец незнакомки на балу",
        description: "Говорит так легко и изящно, что весь зал забывает смотреть на часы.",
        domain: "word",
        primary: 75,
        secondary: 81
      }
    ],
    appeals: [
      {
        title: "Спокойствие у старого камина",
        description: "Переслушала столько ворчания дома, что на арене её ничем не расстроить.",
        domain: "heart",
        primary: 65,
        secondary: 84
      },
      {
        title: "А вот и вторая туфелька!",
        description: "Достаёт из передника парную улику, и все споры заканчиваются за секунду.",
        domain: "luck",
        primary: 62,
        secondary: 85
      },
      {
        title: "Убежать за минуту до двенадцати",
        description: "Вовремя ставит красивую точку, пока бой не затянулся.",
        domain: "reason",
        primary: 60,
        secondary: 80
      },
      {
        title: "Привычка к любой работе",
        description: "Без вздохов разбирает самый запутанный ход по крупинке.",
        domain: "will",
        primary: 59,
        secondary: 77
      },
      {
        title: "Никакой мести побеждённым",
        description: "Выигрывает честно и даже вредным соперникам не показывает язык.",
        domain: "honor",
        primary: 58,
        secondary: 76
      }
    ]
  }
];

export const HERO_ROSTER: readonly HeroDefinition[] = [
  ...COMPACT_ROSTER,
  ...EXTRA_ROSTER_PART_1,
  ...EXTRA_ROSTER_PART_2
].map(expandHero);

export const HERO_BY_ID: ReadonlyMap<string, HeroDefinition> = new Map(
  HERO_ROSTER.map((h) => [h.id, h])
);

export const HERO_BY_SLUG: ReadonlyMap<string, HeroDefinition> = new Map(
  HERO_ROSTER.map((h) => [h.slug, h])
);
