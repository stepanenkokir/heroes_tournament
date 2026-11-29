import { fnv1aHash } from "./rng";
import type { DomainId, DisputeResolution } from "./types";

export interface CommentaryExchangeDigest {
  step: number;
  phase: string;
  attackerName: string;
  defenderName: string;
  dominantTitle: string;
  appealTitle: string;
  dominantDomain: DomainId;
  appealDomain: DomainId;
  affinity: number;
  acclaim: number;
  retention: number;
}

export interface DisputeNarrativeInput {
  locale: "ru" | "en" | "es";
  seed?: string;
  heroAName: string;
  heroBName: string;
  acclaimA: number;
  acclaimB: number;
  retentionA: number;
  retentionB: number;
  winnerName: string | null;
  resolution: DisputeResolution | string | null;
  exchanges: readonly CommentaryExchangeDigest[];
}

const DOMAIN_LABELS: Record<"ru" | "en" | "es", Record<DomainId, string>> = {
  ru: {
    reason: "Ум",
    word: "Слово",
    heart: "Сердце",
    will: "Воля",
    luck: "Удача",
    honor: "Честь"
  },
  en: {
    reason: "Mind",
    word: "Word",
    heart: "Heart",
    will: "Will",
    luck: "Luck",
    honor: "Honor"
  },
  es: {
    reason: "Mente",
    word: "Palabra",
    heart: "Corazón",
    will: "Voluntad",
    luck: "Suerte",
    honor: "Honor"
  }
};

function pickBySeed<T>(items: readonly T[], hash: number, salt = 0): T {
  const index = Math.abs((hash + salt * 31) | 0) % items.length;
  return items[index]!;
}

/**
 * Строит живой и ироничный пересказ боя по числам обменов (масти, слава, стойкость и способ развязки)
 * из детерминированного банка шаблонов — один и тот же сид всегда даёт один и тот же текст.
 */
export function buildProtocolCommentary(input: DisputeNarrativeInput): {
  headline: string;
  summary: string;
  keyTurn: string;
} {
  const {
    locale,
    seed,
    heroAName,
    heroBName,
    acclaimA,
    acclaimB,
    retentionA,
    retentionB,
    winnerName,
    resolution,
    exchanges
  } = input;

  const peakExchange = [...exchanges].sort(
    (a, b) => b.acclaim - a.acclaim || b.retention - a.retention
  )[0];
  const wallExchange = [...exchanges].sort(
    (a, b) => b.retention - a.retention || b.acclaim - a.acclaim
  )[0];

  const hash = fnv1aHash(
    seed ??
      `${acclaimA}:${acclaimB}:${retentionA}:${retentionB}:${exchanges.length}:${peakExchange?.acclaim ?? 0}:${wallExchange?.retention ?? 0}`
  );
  const domMap = DOMAIN_LABELS[locale];

  if (locale === "en") {
    const winHeadlines = [
      `${winnerName} takes the clash and the bragging rights (${acclaimA}:${acclaimB})`,
      `${winnerName} out-duels the rival in a noisy arena (${acclaimA}:${acclaimB})`,
      `${winnerName} walks off with the crown of the match (${acclaimA}:${acclaimB})`,
      `No mercy on the scoreboard: ${winnerName} wins (${acclaimA}:${acclaimB})`,
      `${winnerName} leaves the last word on the table (${acclaimA}:${acclaimB})`
    ];
    const drawHeadlines = [
      `${heroAName} and ${heroBName} trade haymakers to a dead heat (${acclaimA}:${acclaimB})`,
      `Neither blinked: ${heroAName} and ${heroBName} split the points (${acclaimA}:${acclaimB})`,
      `Loud clash, even scoreboard between ${heroAName} and ${heroBName} (${acclaimA}:${acclaimB})`,
      `Both shields held: ${heroAName} and ${heroBName} finish level (${acclaimA}:${acclaimB})`,
      `Deadlock in the group: ${heroAName} vs ${heroBName} (${acclaimA}:${acclaimB})`
    ];

    const headline = winnerName
      ? pickBySeed(winHeadlines, hash, 1)
      : pickBySeed(drawHeadlines, hash, 1);

    const resPools: Record<string, readonly string[]> = {
      sealed_extra: [
        "Four main exchanges weren't enough, so they ripped open the secret envelope — and that hidden trick settled it!",
        "The main rounds ended in a tie, forcing both heroes to play their secret envelope move.",
        "Neither gave an inch in regulation, so the wax-sealed bonus exchange decided the bragging rights.",
        "When the first four clashes deadlocked, the secret move from the envelope stole the show.",
        "Main time couldn't split them — the hidden third pair in the envelope broke the tie!"
      ],
      decisive: [
        "Even the secret envelope couldn't separate them, so they went to tie-break strikes until someone hit 12+ glory!",
        "The envelope round stayed level too, triggering a sudden-death shootout of heavy strikes.",
        "Neither hero backed down after six exchanges, so the tie-break rounds decided who stood taller.",
        "It took overtime tie-break exchanges with a 12-glory bar to finally crown a winner.",
        "All regular and secret moves tied up — only the tie-break exchanges finally tipped the scale!"
      ],
      glory_lot: [
        "Every round and tie-break ended dead even, so the deterministic Coin Flip had the final say!",
        "Not a single point between them after overtime — the arena Coin Flip decided who advances!",
        "Both heroes matched each other strike for shield, leaving the verdict to the fair Coin Flip.",
        "Even tie-break rounds couldn't split these two, so the golden Coin Flip settled the score.",
        "A total photo-finish! With every round tied, the Coin Flip picked the winner."
      ],
      main: [
        "Four loud exchanges were plenty to settle the score without touching the secret envelope.",
        "No overtime needed: the four main exchanges told the whole story.",
        "The secret envelope stayed shut — four main rounds were enough to decide the clash.",
        "Everything was settled right in the four regulation exchanges.",
        "Fast, loud, and clear: the four main exchanges wrapped up the match."
      ]
    };

    const resKey =
      resolution === "sealed_extra" || resolution === "decisive" || resolution === "glory_lot"
        ? resolution
        : "main";
    const resClause = pickBySeed(resPools[resKey]!, hash, 2);

    const summaryTemplates = [
      `${heroAName} racked up ${acclaimA} glory and ${retentionA} grit, while ${heroBName} fired back with ${acclaimB} glory and ${retentionB} grit. ${resClause}`,
      `Scoreboard check: ${heroAName} finished with ${acclaimA} glory (${retentionA} grit), and ${heroBName} posted ${acclaimB} glory (${retentionB} grit). ${resClause}`,
      `${heroAName} brought ${acclaimA} glory and ${retentionA} shield grit to the table against ${heroBName}'s ${acclaimB} glory and ${retentionB} grit. ${resClause}`,
      `In a clash of wits, ${heroAName} scored ${acclaimA} glory (${retentionA} grit) vs ${heroBName}'s ${acclaimB} glory (${retentionB} grit). ${resClause}`
    ];
    const summary = pickBySeed(summaryTemplates, hash, 3);

    const keyTurn =
      peakExchange && wallExchange
        ? pickBySeed(
            [
              `Loudest boom came in round #${peakExchange.step}: ${peakExchange.attackerName} unleashed “${peakExchange.dominantTitle}” (${domMap[peakExchange.dominantDomain]}, ×${peakExchange.affinity}) for +${peakExchange.acclaim} glory! Toughest block was round #${wallExchange.step}, where ${wallExchange.defenderName} soaked up ${wallExchange.retention} pressure with “${wallExchange.appealTitle}” (${domMap[wallExchange.appealDomain]}).`,
              `Highlight of the match — round #${peakExchange.step}: ${peakExchange.attackerName} landed “${peakExchange.dominantTitle}” (${domMap[peakExchange.dominantDomain]}, ×${peakExchange.affinity}) and grabbed +${peakExchange.acclaim} glory. Meanwhile in round #${wallExchange.step}, ${wallExchange.defenderName} put up a brick wall with “${wallExchange.appealTitle}” (${domMap[wallExchange.appealDomain]}, ${wallExchange.retention} grit).`,
              `Round #${peakExchange.step} shook the stands when ${peakExchange.attackerName} played “${peakExchange.dominantTitle}” (${domMap[peakExchange.dominantDomain]}, ×${peakExchange.affinity}) for +${peakExchange.acclaim} glory. Best save belonged to ${wallExchange.defenderName} in round #${wallExchange.step} with “${wallExchange.appealTitle}” (${domMap[wallExchange.appealDomain]}, ${wallExchange.retention} grit).`,
              `Best strike: ${peakExchange.attackerName}'s “${peakExchange.dominantTitle}” in round #${peakExchange.step} (${domMap[peakExchange.dominantDomain]}, ×${peakExchange.affinity}, +${peakExchange.acclaim} glory). Best shield: ${wallExchange.defenderName}'s “${wallExchange.appealTitle}” in round #${wallExchange.step} (${domMap[wallExchange.appealDomain]}, ${wallExchange.retention} grit).`
            ],
            hash,
            4
          )
        : "Clash finished cleanly by the standard arena rules.";

    return { headline, summary, keyTurn };
  }

  if (locale === "es") {
    const winHeadlines = [
      `${winnerName} se lleva el duelo y presume hasta mañana (${acclaimA}:${acclaimB})`,
      `${winnerName} gana el choque con todo el estadio mirando (${acclaimA}:${acclaimB})`,
      `${winnerName} deja el marcador bien claro (${acclaimA}:${acclaimB})`,
      `Victoria para ${winnerName} en un duelo de chispas (${acclaimA}:${acclaimB})`,
      `${winnerName} se queda con la última palabra del duelo (${acclaimA}:${acclaimB})`
    ];
    const drawHeadlines = [
      `Tablas entre ${heroAName} y ${heroBName}: nadie cedió ni medio paso (${acclaimA}:${acclaimB})`,
      `Choque parejo de principio a fin entre ${heroAName} y ${heroBName} (${acclaimA}:${acclaimB})`,
      `Ni un milímetro de ventaja: ${heroAName} y ${heroBName} empatan (${acclaimA}:${acclaimB})`,
      `Los dos escudos aguantaron: empate entre ${heroAName} y ${heroBName} (${acclaimA}:${acclaimB})`,
      `${heroAName} y ${heroBName} reparten chispas y puntos (${acclaimA}:${acclaimB})`
    ];

    const headline = winnerName
      ? pickBySeed(winHeadlines, hash, 1)
      : pickBySeed(drawHeadlines, hash, 1);

    const resPools: Record<string, readonly string[]> = {
      sealed_extra: [
        "Los cuatro asaltos principales acabaron igualados, ¡así que abrieron el sobre secreto y ese truco decidió todo!",
        "Tras empatar la serie principal, el movimiento sorpresa del sobre lacrado inclinó la balanza.",
        "Nadie aflojó en los cuatro primeros cruces y tuvo que hablar el truco guardado en el sobre.",
        "Con el marcador empatado, se rompió el sello del sobre y la tercera pareja decidió al ganador.",
        "Hizo falta abrir el sobre secreto para romper el empate de los cuatro asaltos."
      ],
      decisive: [
        "¡Ni el sobre secreto pudo separarlos! Tuvieron que ir a golpes decisivos hasta superar 12 de gloria.",
        "El duelo llegó al desempate de golpes decisivos, donde solo vale brillar a lo grande.",
        "Después de igualar hasta el sobre secreto, la tanda de golpes decisivos dictó sentencia.",
        "Seis asaltos no bastaron: la prórroga de golpes decisivos finalmente rompió la igualdad.",
        "Todo siguió empatado tras el sobre, así que los golpes decisivos coronaron al vencedor."
      ],
      glory_lot: [
        "¡Empate total hasta en el desempate! La Moneda al aire tuvo que decidir quién pasa de ronda.",
        "Ni los golpes decisivos lograron separarlos, así que la Moneda al aire dio el veredicto final.",
        "Clavados en todo: al final la Moneda al aire eligió al ganador de forma justa.",
        "Después de empatar cada asalto y cada prórroga, la Moneda al aire resolvió el misterio.",
        "¡Final de fotografía! Con todo igualado, la Moneda al aire inclinó la balanza."
      ],
      main: [
        "Cuatro asaltos bien ruidosos bastaron para resolver el duelo sin tocar siquiera el sobre secreto.",
        "No hizo falta abrir el sobre: todo quedó claro en los cuatro cruces principales.",
        "El sobre secreto se quedó guardado; cuatro asaltos bastaron para decidir la contienda.",
        "Rápido y sin rodeos: los cuatro intercambios principales cerraron el marcador.",
        "En cuatro asaltos reglamentarios quedó decidido quién mandaba en la pista."
      ]
    };

    const resKey =
      resolution === "sealed_extra" || resolution === "decisive" || resolution === "glory_lot"
        ? resolution
        : "main";
    const resClause = pickBySeed(resPools[resKey]!, hash, 2);

    const summaryTemplates = [
      `${heroAName} sumó ${acclaimA} de gloria y ${retentionA} de aguante, mientras ${heroBName} respondió con ${acclaimB} de gloria y ${retentionB} de aguante. ${resClause}`,
      `Marcador final: ${heroAName} logró ${acclaimA} de gloria (${retentionA} de aguante) frente a ${acclaimB} de gloria (${retentionB} de aguante) de ${heroBName}. ${resClause}`,
      `${heroAName} puso en la mesa ${acclaimA} de gloria y ${retentionA} de aguante contra los ${acclaimB} de gloria y ${retentionB} de aguante de ${heroBName}. ${resClause}`,
      `En un duelo lleno de chispas, ${heroAName} cerró con ${acclaimA} de gloria (${retentionA} de aguante) y ${heroBName} con ${acclaimB} (${retentionB} de aguante). ${resClause}`
    ];
    const summary = pickBySeed(summaryTemplates, hash, 3);

    const keyTurn =
      peakExchange && wallExchange
        ? pickBySeed(
            [
              `El golpe más sonado cayó en el asalto #${peakExchange.step}: ${peakExchange.attackerName} soltó «${peakExchange.dominantTitle}» (${domMap[peakExchange.dominantDomain]}, ×${peakExchange.affinity}) para llevarse +${peakExchange.acclaim} de gloria. El escudo más duro fue en el #${wallExchange.step}, donde ${wallExchange.defenderName} frenó ${wallExchange.retention} con «${wallExchange.appealTitle}» (${domMap[wallExchange.appealDomain]}).`,
              `Momento estrella en el asalto #${peakExchange.step}: ${peakExchange.attackerName} brilló con «${peakExchange.dominantTitle}» (${domMap[peakExchange.dominantDomain]}, ×${peakExchange.affinity}, +${peakExchange.acclaim} de gloria). La mejor parada la firmó ${wallExchange.defenderName} en el #${wallExchange.step} con «${wallExchange.appealTitle}» (${domMap[wallExchange.appealDomain]}, ${wallExchange.retention} de aguante).`,
              `La grada saltó en el asalto #${peakExchange.step} cuando ${peakExchange.attackerName} lanzó «${peakExchange.dominantTitle}» (${domMap[peakExchange.dominantDomain]}, ×${peakExchange.affinity}) sumando +${peakExchange.acclaim}. El muro más firme lo puso ${wallExchange.defenderName} en el #${wallExchange.step} con «${wallExchange.appealTitle}» (${domMap[wallExchange.appealDomain]}, ${wallExchange.retention} de aguante).`,
              `Mejor golpe: «${peakExchange.dominantTitle}» de ${peakExchange.attackerName} en el asalto #${peakExchange.step} (${domMap[peakExchange.dominantDomain]}, ×${peakExchange.affinity}, +${peakExchange.acclaim}). Mejor escudo: «${wallExchange.appealTitle}» de ${wallExchange.defenderName} en el #${wallExchange.step} (${domMap[wallExchange.appealDomain]}, ${wallExchange.retention} de aguante).`
            ],
            hash,
            4
          )
        : "El duelo se cerró según la fórmula habitual del torneo.";

    return { headline, summary, keyTurn };
  }

  const winHeadlines = [
    `${winnerName} забирает схватку и хвастается до завтра (${acclaimA}:${acclaimB})`,
    `${winnerName} переспорил соперника под гул трибун (${acclaimA}:${acclaimB})`,
    `Последнее слово за ${winnerName} — чистая победа (${acclaimA}:${acclaimB})`,
    `${winnerName} разносит табло в яркой схватке (${acclaimA}:${acclaimB})`,
    `Щиты трещали, но ${winnerName} берёт верх (${acclaimA}:${acclaimB})`
  ];
  const drawHeadlines = [
    `Боевая ничья: ${heroAName} и ${heroBName} не уступили ни шагу (${acclaimA}:${acclaimB})`,
    `Искры летели, но ${heroAName} и ${heroBName} разошлись поровну (${acclaimA}:${acclaimB})`,
    `Оба щита выстояли: ${heroAName} и ${heroBName} делят очки (${acclaimA}:${acclaimB})`,
    `Громкая схватка без перевеса: ${heroAName} и ${heroBName} (${acclaimA}:${acclaimB})`,
    `Никто не моргнул: ${heroAName} и ${heroBName} сыграли вничью (${acclaimA}:${acclaimB})`
  ];

  const headline = winnerName
    ? pickBySeed(winHeadlines, hash, 1)
    : pickBySeed(drawHeadlines, hash, 1);

  const resPools: Record<string, readonly string[]> = {
    sealed_extra: [
      "Четырёх раундов не хватило — пришлось рвать печать на конверте, и секретный приём всё решил!",
      "В основных раундах вышло поровну, так что исход перевернула заначка из запечатанного конверта.",
      "Оба держались до последнего, пока из конверта не достали припрятанную третью пару приёмов.",
      "Основное время закончилось нос к носу, а вот секретный ход из конверта сразу расставил точки.",
      "Ничья после четырёх обменов заставила вскрыть конверт — там-то и спрятался победный удар!"
    ],
    decisive: [
      "Даже секретный конверт не помирил соперников — били решающие удары, пока один не выбил 12+ славы!",
      "После шести раундов табло всё ещё спорило, и начались решающие удары до первого громкого прорыва.",
      "Ни основные ходы, ни конверт не дали перевеса: победителя определила острая серия решающих ударов.",
      "Схватка затянулась в дополнительную серию с порогом славы 12 — там один точный выпад и закрыл вопрос.",
      "Упрямства хватило на весь конверт, так что судьбу боя решили только дополнительные удары!"
    ],
    glory_lot: [
      "Сравнялись вообще во всём, даже в решающих ударах — пришлось бросать честную монетку по сиду боя!",
      "Такое упрямство редко встретишь: все раунды и допы вничью, точку поставила монетка!",
      "Удар в удар, щит в щит — после полного равенства победителя выбрала турнирная монетка.",
      "Ни конверт, ни решающие удары не сдвинули чашу весов, поэтому слово взяла монетка.",
      "Настоящий фотофиниш! Когда закончились все раунды, спор рассудила честная монетка."
    ],
    main: [
      "Хватило четырёх основных раундов — секретный конверт так и остался лежать нераспечатанным.",
      "Без лишних серий: всё решилось быстро и громко за четыре основных обмена.",
      "Конверт с заначкой даже не понадобился — четыре раунда сразу показали, чей аргумент крепче.",
      "Четыре бодрых раунда — и победитель уже принимает поздравления трибун.",
      "Исход решился в основное время: четыре обмена расставили всё по местам."
    ]
  };

  const resKey =
    resolution === "sealed_extra" || resolution === "decisive" || resolution === "glory_lot"
      ? resolution
      : "main";
  const resClause = pickBySeed(resPools[resKey]!, hash, 2);

  const summaryTemplates = [
    `${heroAName} выбивает ${acclaimA} славы и ${retentionA} стойкости, а ${heroBName} отвечает на ${acclaimB} славы и ${retentionB} стойкости. ${resClause}`,
    `По итогам схватки у ${heroAName} — ${acclaimA} славы (${retentionA} стойкости), у ${heroBName} — ${acclaimB} славы (${retentionB} стойкости). ${resClause}`,
    `${heroAName} положил в копилку ${acclaimA} славы и ${retentionA} стойкости против ${acclaimB} славы и ${retentionB} стойкости у ${heroBName}. ${resClause}`,
    `Счёт на табло: ${heroAName} набирает ${acclaimA} славы при ${retentionA} стойкости, ${heroBName} — ${acclaimB} славы при ${retentionB} стойкости. ${resClause}`
  ];
  const summary = pickBySeed(summaryTemplates, hash, 3);

  const keyTurn =
    peakExchange && wallExchange
      ? pickBySeed(
          [
            `Громче всего бабахнуло в раунде #${peakExchange.step}: ${peakExchange.attackerName} провёл удар «${peakExchange.dominantTitle}» (масть «${domMap[peakExchange.dominantDomain]}», ×${peakExchange.affinity}) сразу на +${peakExchange.acclaim} славы! А крепче всего щит держался в раунде #${wallExchange.step} — ${wallExchange.defenderName} выдержал ${wallExchange.retention} напора приёмом «${wallExchange.appealTitle}» («${domMap[wallExchange.appealDomain]}»).`,
            `Главный хайлайт — раунд #${peakExchange.step}: ${peakExchange.attackerName} включает «${peakExchange.dominantTitle}» (масть «${domMap[peakExchange.dominantDomain]}», ×${peakExchange.affinity}) и забирает +${peakExchange.acclaim} славы. Лучшее спасение — раунд #${wallExchange.step}, где ${wallExchange.defenderName} закрылся щитом «${wallExchange.appealTitle}» («${domMap[wallExchange.appealDomain]}», ${wallExchange.retention} стойкости).`,
            `Трибуны ахнули в раунде #${peakExchange.step}, когда ${peakExchange.attackerName} выдал «${peakExchange.dominantTitle}» (масть «${domMap[peakExchange.dominantDomain]}», ×${peakExchange.affinity}) на +${peakExchange.acclaim} славы. Самую глухую оборону показал ${wallExchange.defenderName} в раунде #${wallExchange.step} со щитом «${wallExchange.appealTitle}» («${domMap[wallExchange.appealDomain]}», ${wallExchange.retention} стойкости).`,
            `Удар дня — «${peakExchange.dominantTitle}» от ${peakExchange.attackerName} в раунде #${peakExchange.step} (масть «${domMap[peakExchange.dominantDomain]}», ×${peakExchange.affinity}, +${peakExchange.acclaim} славы). Щит дня — «${wallExchange.appealTitle}» от ${wallExchange.defenderName} в раунде #${wallExchange.step} («${domMap[wallExchange.appealDomain]}», ${wallExchange.retention} стойкости).`
          ],
          hash,
          4
        )
      : "Схватка прошла по всем правилам турнирной арены.";

  return { headline, summary, keyTurn };
}
