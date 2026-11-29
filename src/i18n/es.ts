import type { Messages } from "./messages";

export const es: Messages = {
  meta: {
    title: "Torneo de Héroes · Arena de cuentos y aventuras",
    description:
      "50 héroes de cuentos y libros de aventuras frente a frente: golpes, escudos, seis palos, truco secreto en el sobre y marcador limpio."
  },
  brand: {
    seal: "TH",
    title: "Torneo de Héroes",
    subtitle: "El golpe pega, el escudo aguanta y el que pierde le echa la culpa al gato"
  },
  nav: {
    aria: "Menú principal",
    today: "Duelos de hoy",
    current: "Copa actual",
    archive: "Copas pasadas",
    ratings: "Ranking de héroes",
    rules: "Cómo se juega",
    cabinet: "Club y tu voto"
  },
  footer: {
    line: "Arena de 50 héroes de cuentos y aventuras en dominio público: 16 por copa, 6 palos y cuentas claras sin trampas.",
    timezone: "El reloj de la arena va con Moscú: Europe/Moscow"
  },
  locale: { label: "Idioma" },
  theme: { label: "Color", light: "Modo día", dark: "Modo noche" },
  home: {
    kicker: "Duelos de hoy · {date} · Europe/Moscow",
    title: "Los trucos están sobre la mesa — mañana veremos quién presume",
    subtitle:
      "Cada mañana la arena cierra los duelos de ayer y enseña dos golpes y dos escudos para hoy. ¡Anima a tu héroe favorito en los próximos cruces para darle un empujoncito de la grada!",
    openCup: "Ver tablas y cuadro de la copa →",
    openRatings: "Ranking de los 50 héroes y marcador limpio",
    openRules: "Golpes, escudos, palos y reglas sin rollos",
    billboardTitle: "Hoy en la arena · duelos: {count}",
    billboardSubtitle:
      "Ya se ven dos golpes y dos escudos. El golpe pega, el escudo aguanta: quien sume más gloria presume hasta mañana.",
    fullCalendar: "Los 13 días de la copa →",
    recentTitle: "Duelos recién terminados de esta copa",
    recentSubtitle: "Cómo fue el duelo paso a paso: gloria ganada, aguante y puntos de ranking.",
    leadersTitle: "Los más bravos del ranking",
    leadersSubtitle: "Todos arrancan en 1500 puntos y arrastran su récord por todas las copas.",
    fullTable: "Tabla completa y prueba de marcador limpio →",
    overall: "LOS MÁS GALLITOS",
    archiveTitle: "Salón de copas terminadas",
    archiveSubtitle:
      "Diez copas completas (31 duelos cada una), con sus grupos y eliminatorias sin piedad.",
    allTournaments: "Todas las copas →",
    completed: "Terminada · {edition}",
    champion: "Campeón de la Copa",
    finalAgainst: "Ganó en la final a: {name}",
    openProtocols: "Tablas de grupo y los 31 duelos →"
  },
  common: {
    acclaim: "gloria",
    retentionShort: "ag.",
    dominant: "Golpe",
    appeal: "Escudo",
    sharpness: "Fuerza",
    depth: "Astucia",
    firmness: "Dureza",
    wit: "Agilidad",
    sharpShort: "Fza.",
    depthShort: "Ast.",
    firmShort: "Dur.",
    witShort: "Agl.",
    waiting: "Esperando",
    pairWinner: "Ganador del cruce",
    sideA: "Esquina A",
    sideB: "Esquina B",
    protocolSeed: "código del duelo: {seed}",
    day: "Día {n}",
    dayShort: "D{n}",
    group: "Grupo {code}",
    groupStage: "Fase de grupos",
    quarter: "Cuartos de final",
    semi: "Semifinal",
    final: "Final de la Copa",
    exchangeOrder: "Turnos: A1→B1 · B1→A1 · A2→B2 · B2→A2",
    openProtocol: "Ver cómo fue el duelo →",
    openAnnouncement: "Ver trucos de hoy →",
    scheduleCard: "Ficha del duelo →",
    statusAnnounced: "Trucos abiertos · Marcador mañana",
    statusCompleted: "Duelo terminado",
    statusScheduled: "Pronto",
    resolutionSealed: "Decidió el truco secreto en el sobre",
    resolutionDecisive: "Decidido en golpes extra ({a}:{b})",
    resolutionGlory: "Decidió la Moneda al aire",
    lessonLine:
      "{name} aprendió de la derrota: {skill}, {stat} {before} → {after}. El siguiente duelo ya usa esa cifra.",
    dispute: "DUELO",
    exchanges4: "4 turnos",
    retentionLine: "ag. {a} · {b}",
    openSkills: "Trucos abiertos · {name}",
    dominantTag: "{side}{n} Golpe",
    appealTag: "{side}{n} Escudo",
    sealedNote: "+ un 3.er par de trucos va guardado en un sobre cerrado por si hay empate en eliminatorias",
    wdlHeader: "G · E · P",
    letters: "{w}G · {d}E · {l}P"
  },
  stage: {
    groupDay: "Grupos · Día {day} de 6",
    qfDays: "Cuartos de final (días 7–10)",
    sfDays: "Semifinales (días 11–12)",
    finalDay: "Final de la Copa (día 13)"
  },
  status: {
    active: "En juego",
    archive: "Archivo",
    currentDraw: "Copa en juego",
    archivedCup: "Copa pasada"
  },
  cup: {
    champion: "Campeón de la Copa",
    runnerUp: "¡Casi! (Subcampeón)",
    dayNotice:
      "Horario (Europe/Moscow): en grupos se abre un duelo por grupo cada día. Por la mañana salen los trucos y a medianoche se cuenta la gloria.",
    groupsTitle: "Fase de grupos · Cuatro grupos de cuatro héroes",
    groupsSubtitle: "Victoria: 3 puntos. Empate: 1. Derrota: 0 (y a llorar al rincón). Pasan el 1.º y el 2.º.",
    sliceAria: "Vista de la tabla de grupos",
    tableCurrent: "Tabla actual",
    tableStart: "Al empezar (día 1 · 0 jugados)",
    afterDraw: "Cómo quedaron los bombos",
    qualify: "Pasan de ronda: puestos 1–2",
    colPot: "Bombo",
    colPlayed: "Duelos",
    colWins: "Victorias",
    colDraws: "Empates",
    colLosses: "Derrotas",
    colAcclaim: "Gloria (a favor — en contra)",
    colDiff: "Dif. de gloria",
    colRetention: "Aguante total",
    colPoints: "Puntos",
    matches: "Duelos del grupo {code} (6 combates)",
    announced: "Hoy",
    scheduled: "En cola",
    bracketTitle: "Cuadro eliminatorio · Cuartos, semifinales y final",
    bracketSubtitle:
      "Cruces 1A–2B, 1B–2A, 1C–2D, 1D–2C. Prohibido empatar: primero abrimos el truco secreto en el sobre, luego van 5 golpes extra (gloria ≥ 12) y, si ni así, ¡Moneda al aire!",
    calendarTitle: "Calendario de la copa (13 días)",
    calendarSubtitle:
      "Días 1–6: un duelo en cada grupo (4 al día). Días 7–13: una eliminatoria al día.",
    allDays: "Los 13 días",
    todayBadge: "Pelean hoy",
    potSeedNote: "Reparto por bombos antes del primer golpe",
    hero: "Héroe"
  },
  tie: {
    h2hPoints: "Ganó el duelo directo entre ellos",
    h2hDiff: "Mejor diferencia de gloria entre ellos",
    acclaimDiff: "Mejor diferencia total de gloria",
    acclaimFor: "Sumó más gloria en total",
    retention: "Aguantó más en total",
    rating: "Llegó con más puntos de ranking",
    seed: "Ganó el sorteo de la moneda"
  },
  source: {
    groupPlace: "{place} del grupo {group}",
    pairWinner: "Ganador del cruce {pair}",
    semiWinner: "Ganador de la semifinal {n}"
  },
  ratings: {
    kicker: "Ranking histórico de héroes",
    dates: "Puntos al empezar: {initial} · Duelos comprobados: {count}",
    title: "Tabla de los 50 héroes con prueba de marcador limpio",
    subtitle:
      "Cada subida o bajada enlaza al duelo donde pasó. Toca cualquier héroe para ver todas sus peleas desde la primera copa.",
    verifyLabel: "Prueba de marcador limpio:",
    verifyOk:
      "Los {heroes} héroes cuadran al milímetro tras recalcular {events} duelos desde los {initial} puntos iniciales. ¡Nadie hizo trampa!",
    verifyBad: "¡Uy! Algo no cuadra en el libro de puntos.",
    howElo: "Cómo se calculan los puntos →",
    place: "Puesto",
    hero: "Héroe",
    current: "Puntos",
    from1500: "Desde 1500",
    peak: "Récord",
    cups: "Copas",
    disputes: "Duelos",
    wdl: "G · E · P",
    lastFive: "Últimos 5 duelos (clic → crónica)",
    journal: "Historial",
    trophy: "{count}× Copa",
    proofTitle: "{date}: contra {name} ({before} → {after})",
    allProofs: "Los {count} duelos →",
    versus: "contra"
  },
  archive: {
    kicker: "Historia de las copas",
    dates: "Copas jugadas: {count}",
    title: "Tablas de las copas pasadas y de la actual",
    subtitle:
      "Cada copa tiene 24 duelos de grupo y 7 eliminatorias. Todo queda guardado con su código de duelo para que cualquiera lo compruebe.",
    open: "Abrir tablas y cuadro →",
    inProgress: "Fase de grupos en juego · Mira los duelos de hoy en la portada",
    champion: "Campeón",
    finalist: "Finalista"
  },
  hero: {
    back: "← Todos los héroes y el ranking",
    rank: "#{rank} en el ranking · {origin}",
    elo: "Puntos",
    disputes: "Duelos",
    wdl: "G · E · P",
    cups: "Copas",
    today: "Hoy este héroe sale a la arena:",
    openToday: "ver la ficha del duelo de hoy →",
    arsenalTitle: "Mochila de trucos: 5 golpes y 5 escudos",
    arsenalSubtitle:
      "Antes de cada duelo salen 2 golpes y 2 escudos a la vista, y otro par se guarda en un sobre secreto por si hay empate en eliminatorias.",
    dominantsTitle: "5 Golpes (con qué ataca)",
    appealsTitle: "5 Escudos (con qué se defiende)",
    sharpDepth: "Fuerza y Astucia",
    firmWit: "Dureza y Agilidad",
    ledgerTitle: "Marcador limpio: los {count} duelos terminados",
    ledgerSubtitle:
      "Guarda los puntos antes de empezar, la probabilidad E, el peso K de la ronda, el cambio de puntos y el enlace al duelo.",
    date: "Fecha",
    tournamentStage: "Copa y ronda",
    opponent: "Rival",
    score: "Marcador de gloria",
    ratingBefore: "Antes",
    expected: "Probabilidad",
    delta: "Cambio",
    ratingAfter: "Después",
    protocol: "Crónica",
    win: "Victoria",
    loss: "Derrota",
    draw: "Empate",
    proofLink: "Ver duelo →"
  },
  rules: {
    kicker: "Reglas sin bostezos",
    edition: "50 héroes · 16 por copa · 6 palos",
    title: "El golpe pega. El escudo aguanta. Quien logre más gloria presume hasta mañana.",
    lead: "Aquí nadie rompe sillas: los héroes compiten con ingenio, labia y nervios de acero. Uno lanza un Golpe y el otro levanta el Escudo.",
    s1Title: "1. Los 50 héroes y sus 10 trucos",
    s1Lead: "Hay 50 héroes de cuentos populares, mitos y libros clásicos de aventuras en dominio público; en cada copa entran 16 (todos mezclados o por tema: Mito y bylina, Camino y mar, Pícaros, Cara a cara). Cada héroe trae 10 trucos:",
    s1Dom: "5 Golpes — para atacar. Empiezan con Fuerza (30–90) y Astucia (30–90).",
    s1App: "5 Escudos — para parar el golpe y contestar. Empiezan con Dureza (30–90) y Agilidad (30–90).",
    s1Day: "El día del duelo se abren 2 Golpes y 2 Escudos de cada lado. El 3.er par queda cerrado en un sobre secreto que solo se rompe si hay empate en una eliminatoria.",
    s2Title: "2. Los seis palos: quién gana a quién",
    s2Lead:
      "Los seis palos forman una rueda como piedra-papel-tijera: cada uno gana al siguiente (×1.2) y teme al anterior (×0.8). El resto empata (×1.0).",
    s3Title: "3. Gloria, aguante y el grito de la grada",
    s3Lead:
      "Un duelo normal tiene 4 turnos: A1→B1, B1→A1, A2→B2, B2→A2. Antes de que empiece el día, el público elige a su héroe favorito con un clic. ¡El que tenga más votos recibe de +2% a +6% en todos sus golpes y escudos! Si empatan a votos, nadie lleva ventaja.",
    formula:
      "golpe  = fuerza * (0.7 + 0.3 * astucia / 100) * palo * grada\nescudo = dureza * (0.7 + 0.3 * agilidad / 100) * grada\ngloria = max(0, round(golpe * chispa - escudo))\naguante = round(min(golpe * chispa, escudo))",
    s3Note:
      "La chispa (0.95..1.05) sale del código del duelo para que el resultado nunca cambie al repetirlo. Lo que supera al escudo suma Gloria (el marcador). Lo que el escudo frena suma Aguante y sirve para desempatar en el grupo.",
    s3Lesson:
      "Tras una derrota cerrada, el perdedor gana para siempre +1 de Fuerza en el golpe o +1 de Dureza en el escudo que le falló. Ese duelo sigue con las cifras viejas; la nueva entra en el siguiente. El ganador no crece. No hay tope.",
    s4Title: "4. Grupos, sobre secreto y Moneda al aire",
    s4Lead:
      "En grupos, ganar da 3 puntos, empatar 1 y perder 0. Si empatan a puntos, se mira en orden:",
    s4b1: "Quién ganó el duelo entre ellos (puntos y luego diferencia de gloria)",
    s4b2: "Diferencia total de gloria en el grupo",
    s4b3: "Total de gloria conseguida",
    s4b4: "Total de aguante",
    s4b5: "Puntos de ranking al empezar la copa y, si hace falta, moneda",
    s4Playoff:
      "En eliminatorias (1A–2B, 1B–2A, 1C–2D, 1D–2C) no valen empates: primero se abre el truco secreto en el sobre. ¿Sigue igual? Serie de 5 golpes extra (cuenta si saca 12 o más de gloria). ¿Aún empatados? ¡Lo decide la Moneda al aire!",
    s5Title: "5. Ranking y marcador limpio",
    s5Lead:
      "Todos empiezan con 1500 puntos antes de la primera copa. Tener más ranking no regala fuerza dentro del duelo (hasta el más pintado pierde si le pillan el palo), pero coloca a los héroes en los bombos del siguiente sorteo.",
    eloFormula: "E_A = 1 / (1 + 10 ^ ((R_B - R_A) / 400))\ndelta = round(K * (S - E))",
    s5Note:
      "S vale 1 (victoria), 0.5 (empate en grupo) o 0 (derrota). K vale 20 en grupos, 28 en cuartos y semifinales, y 36 en la gran final. Todo queda apuntado para poder comprobar el marcador desde cero.",
    s6Title: "6. Solo dominio público, ideas de fans y cero apuestas con dinero",
    s6Lead:
      "Los 50 héroes salen exclusivamente de mitos, cuentos populares y libros clásicos en dominio público (cuentos tradicionales, Homero, las Eddas, Perrault, Grimm, Andersen, Collodi, Carroll, Kipling, Twain, Stevenson, Dumas, Verne y compañía). Nunca usamos dibujos de estudios de cine ni cómics: solo emblemas SVG propios y chistes hechos en casa.",
    s6PublicDomain:
      "La crónica de cada duelo se arma sola con los números y los palos, sin copiar traducciones con derechos.",
    s6Submissions:
      "Al juntar 3 puntos acertando ganadores, puedes proponer un héroe de dominio público o un truco nuevo una vez por temporada.",
    s6NoBetting:
      "Aquí no hay apuestas con dinero ni premios en metálico. Animar a un héroe solo le da un empujón equilibrado de +2% a +6% y te da +1 punto de fan si gana."
  },
  themes: {
    open: "Todos contra todos (los 50 héroes)",
    myth_bylina: "Tema: Mitos y gigantes",
    road_sea: "Tema: Camino y siete mares",
    tricksters: "Tema: Pícaros y acertijos",
    direct_argument: "Tema: Sin rodeos"
  },
  voting: {
    sectionTitle: "¿Por quién grita la grada?",
    sectionSubtitle:
      "¡Toca al héroe que quieres apoyar! Quien gane la votación del público se lleva entre +2% y +6% en todos sus golpes y escudos. Ayuda en un duelo parejo, pero ni gritando mil veces harás campeón a un dormilón.",
    openWindowBadge: "Grada abierta",
    frozenBadge: "Grada cerrada",
    budgetFormula: "Empujón de la grada: ganar el voto da de +2% a +6% a todos los golpes y escudos (0% si empatan)",
    chooseSide: "Elige a tu héroe favorito",
    chooseSkill: "Todos los trucos suben juntos",
    chooseStat: "Impulso global a golpes y escudos",
    statPrimary: "Golpes (Fuerza y Astucia)",
    statSecondary: "Escudos (Dureza y Agilidad)",
    submitVote: "¡Animar a este héroe!",
    savedNotice: "¡Voto anotado! Puedes cambiar de bando hasta que se abran los trucos.",
    signInPrompt: "Pasa por el Club (Telegram / Google / VK ID) para animar a tu favorito y ganar medallas.",
    noShiftsYet: "La grada se quedó muda o empató a votos: los dos pelean sin bono (0%).",
    crowdShifted: "Apoyo de la grada en este duelo:",
    bonusBadge: "favorito de la grada · +{bonus}% a todos sus golpes y escudos",
    shareNote: "votos: {weight} · parte de la grada {share}"
  },
  cabinet: {
    kicker: "Rincón del fan",
    title: "Tus votos, aciertos y buzón de ideas",
    subtitle:
      "Conecta Telegram, Google o VK ID. Cada vez que gana el héroe al que animaste, te llevas +1 punto de buen ojo.",
    oauthTitle: "Entrada rápida sin contraseñas raras",
    oauthLead:
      "Entra con Telegram, Google o VK ID para guardar tus puntos y medallas.",
    connectTelegram: "Entrar con Telegram",
    connectGoogle: "Entrar con Google",
    connectVk: "Entrar con VK ID",
    logout: "Salir",
    linkedProviders: "Conectado",
    statsReputation: "Puntos de buen ojo",
    statsWins: "Ganadores acertados",
    statsVotes: "Gritos en la grada",
    statsStreak: "En racha (récord: {best})",
    achievementsTitle: "Tus medallas",
    noAchievements: "¡Anima a un héroe en cualquier duelo pendiente y estrena tu primera medalla!",
    achFirstBallot: "Primer Grito — animaste a un héroe por primera vez",
    achFirstVictory: "¡Lo Sabía! — tu héroe elegido ganó el duelo",
    achStreak3: "Tres al Hilo — acertaste tres ganadores seguidos",
    achOracle5: "Choca Esos Cinco — cinco duelos ganados por tus favoritos",
    achPatronProposer: "Cuentacuentos — enviaste una idea de héroe o truco",
    ballotsOpenTitle: "Tus votos y cómo les fue",
    ballotsClosedTitle: "Votos cerrados",
    noBallots: "Todavía no has animado a ningún héroe.",
    wonPoint: "+1 punto (¡ganó tu héroe!)",
    noPoint: "0 (ganó el otro o empataron)",
    proposalTitle: "Propón un héroe o truco (pide {threshold} ptos.)",
    proposalLead:
      "¿Tienes buen ojo? Una vez por temporada puedes proponer un héroe de cuentos clásicos (dominio público) o un truco divertido.",
    proposalLocked: "Consigue hasta {threshold} puntos acertando ganadores para abrir el buzón.",
    proposalKindHero: "Nuevo héroe (dominio público)",
    proposalKindSkill: "Nuevo truco para un héroe",
    proposalNameLabel: "Nombre del héroe o del truco",
    proposalOriginLabel: "Cuento / libro y palo",
    proposalDescLabel: "Mote divertido y qué hace el truco",
    proposalAttestPd: "Prometo que el personaje y su historia son de dominio público (sin dibujos de cine ni cómics)",
    proposalGrantLicense: "Dejo que el proyecto use mi texto gratis",
    proposalSubmit: "Enviar a revisión",
    proposalPendingBadge: "En revisión · Temporada #{season}",
    leaderboardTitle: "Los fans con mejor puntería"
  },
  channels: {
    dailyCardTitle: "Cartel del duelo para compartir",
    dailyCardLead:
      "Imagen cuadrada con los emblemas de los dos héroes para Telegram, VK, Shorts y Reels.",
    downloadSvgCard: "Abrir cartel SVG (1080×1080) →",
    copyPostText: "Texto corto del duelo",
    commentaryTitle: "Cómo fue el duelo",
    commentaryBadge: "Hecho con los números del duelo · sin citas con derechos"
  },
  dispute: {
    dayLine: "{stage} · Día {day} ({date})",
    closed: "Duelo terminado · Marcador limpio",
    announced: "Trucos a la vista · Marcador mañana",
    scheduled: "Duelo en cola",
    sideA: "ESQUINA A · {origin}",
    sideB: "ESQUINA B · {origin}",
    waitingA: "ESPERANDO RIVAL (A)",
    waitingB: "ESPERANDO RIVAL (B)",
    acclaimSum: "gloria total",
    retention: "Aguante: {a} — {b}",
    resultTomorrow: "marcador mañana",
    onSchedule: "en cola",
    winner: "Ganador del duelo: {name}",
    draw: "Gloria empatada · Tablas en el grupo",
    opensTomorrow: "El marcador sale a medianoche (00:00 Europe/Moscow)",
    drawnTitle: "Trucos sorteados (2 abiertos + 1 en el sobre)",
    drawnSubtitle:
      "Los pares 1 y 2 entran en los cuatro turnos principales. El par 3 espera en un sobre cerrado por si hay empate en eliminatorias.",
    sideKit: "Trucos de la esquina {side} · {name}",
    sealOpened: "Par {side}3 · ¡Sobre abierto! (desempate)",
    sealClosed: "Par {side}3 · Truco secreto en el sobre",
    openSlot: "Par abierto {side}{n}",
    sealedBody:
      "Guardado bajo llave desde el sorteo por si los cuatro turnos terminan empatados.",
    openTomorrowTitle: "Trucos listos: el duelo se resuelve esta noche",
    waitingTitle: "Los héroes aún están calentando",
    openTomorrowBody:
      "¡Mira qué palo le gana a cuál! A medianoche de Moscú se calculan los cuatro turnos y cambia el ranking.",
    waitingBody:
      "Este duelo toca el {date}. ¡Mientras tanto puedes votar por tu favorito!",
    mainTitle: "Los cuatro turnos principales",
    mainSubtitle:
      "1) Golpe A1 vs Escudo B1 · 2) Golpe B1 vs Escudo A1 · 3) Golpe A2 vs Escudo B2 · 4) Golpe B2 vs Escudo A2",
    affinityWin: "El palo gana (×1.2)",
    affinityLose: "El palo teme (×0.8)",
    affinityEven: "Palos iguales (×1.0)",
    exchange: "Turno #{step} · Golpe {attack} → Escudo {defend}",
    versusHold: "{affinity} · chispa = {jitter} · golpe = {press} contra escudo = {hold}",
    dominantOf: "Golpe ({name})",
    appealOf: "Escudo ({name})",
    acclaimOf: "Gloria ({name}):",
    retentionOf: "Aguante ({name}):",
    sealedTitle: "¡Se abre el sobre: tercer par de trucos!",
    sealedSubtitle:
      "Tras cuatro turnos la gloria quedó clavada, así que salieron del sobre A3 y B3.",
    extraExchange: "Turno secreto #{step} (del sobre) · {attack} → {defend}",
    acclaim: "Gloria:",
    retentionPlain: "Aguante:",
    decisiveTitle: "Golpes extra de desempate ({a} : {b})",
    decisiveSubtitle:
      "Un golpe que logre 12 o más de gloria suma punto; con menos de 12, el escudo aguanta el tirón.",
    decisiveBadge: "Golpe extra #{n} · {attack} contra {defend}",
    accepted: "¡ENTRÓ!",
    held: "¡AGUANTÓ!",
    gloryLabel: "Moneda al aire",
    gloryBody:
      "Ni el sobre ni los golpes extra pudieron separarlos, ¡así que la Moneda al aire le dio la victoria a la esquina {side} ({name})!",
    eloTitle: "Marcador limpio: cambio de puntos tras el duelo",
    eloSubtitle:
      "Peso de la ronda K = {k}. Ganarle al favorito da un buen puñado extra de puntos.",
    eloDelta: "{delta} ptos.",
    ratingBefore: "Antes",
    expected: "Probabilidad",
    outcome: "Resultado",
    ratingAfter: "Después"
  },
  domainBeats: "gana al palo «{name}»",
  domains: {
    reason: { title: "Mente", rule: "Mente gana a Palabra (pilla el cuento) y teme a Honor" },
    word: { title: "Palabra", rule: "Palabra gana a Corazón (lo envuelve con labia) y teme a Mente" },
    heart: { title: "Corazón", rule: "Corazón gana a Voluntad (ablanda al testarudo) y teme a Palabra" },
    will: { title: "Voluntad", rule: "Voluntad gana a Suerte (no se rinde jamás) y teme a Corazón" },
    luck: { title: "Suerte", rule: "Suerte gana a Honor (¡carambola inesperada!) y teme a Voluntad" },
    honor: { title: "Honor", rule: "Honor gana a Mente (de frente y sin trucos) y teme a Suerte" }
  }
};
