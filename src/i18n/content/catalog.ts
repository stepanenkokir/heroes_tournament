export interface NamedCopy {
  name: string;
  origin: string;
  epithet: string;
}

export interface TitledCopy {
  title: string;
  subtitle: string;
}

export interface SkillText {
  title: string;
  description: string;
}

export const HERO_COPY: Record<string, Record<"en" | "es", NamedCopy>> = {
  odysseus: {
    en: {
      name: "Odysseus",
      origin: "Myths of Ancient Greece",
      epithet: "Took ten years to sail home because he refused to ask for directions"
    },
    es: {
      name: "Odiseo",
      origin: "Mitos de la Antigua Grecia",
      epithet: "Tardó diez años en volver a casa por no preguntar el camino"
    }
  },
  "sherlock-holmes": {
    en: {
      name: "Sherlock Holmes",
      origin: "Tales of Baker Street",
      epithet: "Spots a ketchup smudge on your sleeve and knows you copied the homework"
    },
    es: {
      name: "Sherlock Holmes",
      origin: "Relatos de Baker Street",
      epithet: "Por una mancha en la manga sabe que copiaste los deberes"
    }
  },
  heracles: {
    en: {
      name: "Heracles",
      origin: "Myths of Ancient Greece",
      epithet: "Did twelve impossible chores just so he wouldn't have to argue"
    },
    es: {
      name: "Heracles",
      origin: "Mitos de la Antigua Grecia",
      epithet: "Hizo doce hazañas imposibles porque le daba pereza discutir"
    }
  },
  vasilisa: {
    en: {
      name: "Vasilisa the Wise",
      origin: "Russian folk tales",
      epithet: "Finishes impossible homework overnight and leaves Baba Yaga speechless"
    },
    es: {
      name: "Vasilisa la Sabia",
      origin: "Cuentos populares rusos",
      epithet: "Resuelve tres tareas imposibles de noche y deja muda a Baba Yagá"
    }
  },
  "don-quixote": {
    en: {
      name: "Don Quixote",
      origin: "Tales of the Knight of La Mancha",
      epithet: "Mistook a windmill for a giant and charged it anyway"
    },
    es: {
      name: "Don Quijote",
      origin: "Aventuras del caballero de La Mancha",
      epithet: "Confundió un molino con un gigante y aun así se lanzó al ataque"
    }
  },
  alice: {
    en: {
      name: "Alice",
      origin: "Wonderland and the Looking-Glass",
      epithet: "Tumbled down a rabbit hole and out-argued a whole deck of cards"
    },
    es: {
      name: "Alicia",
      origin: "El País de las Maravillas y el Espejo",
      epithet: "Cayó por la madriguera y dejó sin palabras a toda la baraja"
    }
  },
  "robin-hood": {
    en: {
      name: "Robin Hood",
      origin: "Ballads of Sherwood Forest",
      epithet: "Splits the rival's arrow in half and hands the points out to the crowd"
    },
    es: {
      name: "Robin Hood",
      origin: "Baladas del bosque de Sherwood",
      epithet: "Parte en dos la flecha del rival y reparte los puntos con la grada"
    }
  },
  "sun-wukong": {
    en: {
      name: "Sun Wukong",
      origin: "Journey to the West",
      epithet: "The Monkey King: ate the heavenly peaches and turned the clouds upside down"
    },
    es: {
      name: "Sun Wukong",
      origin: "Viaje al Oeste",
      epithet: "El Rey Mono: se comió los melocotones celestes y revolucionó las nubes"
    }
  },
  "king-arthur": {
    en: {
      name: "King Arthur",
      origin: "Legends of the Round Table",
      epithet: "Pulled the sword from the stone and sat everyone at a round table so nobody hogged a corner"
    },
    es: {
      name: "Rey Arturo",
      origin: "Leyendas de la Mesa Redonda",
      epithet: "Sacó la espada de la piedra y puso una mesa redonda para que nadie peleara por la esquina"
    }
  },
  sindbad: {
    en: {
      name: "Sinbad",
      origin: "Tales of the Thousand and One Nights",
      epithet: "Shipwrecked seven times, rode a giant bird, and came home rich every single trip"
    },
    es: {
      name: "Simbad",
      origin: "Cuentos de las mil y una noches",
      epithet: "Naufragó siete veces, voló en un ave gigante y siempre volvió con un cofre"
    }
  },
  dartagnan: {
    en: {
      name: "d'Artagnan",
      origin: "The Three Musketeers",
      epithet: "Booked three duels before lunch and made best friends with all three"
    },
    es: {
      name: "d'Artagnan",
      origin: "Los tres mosqueteros",
      epithet: "Concertó tres duelos antes de comer y se hizo amigo de los tres"
    }
  },
  "ilya-muromets": {
    en: {
      name: "Ilya Muromets",
      origin: "Russian heroic bylinas",
      epithet: "Rested on a warm stove for thirty-three years, then stood up and cleared the road"
    },
    es: {
      name: "Ilya Muromets",
      origin: "Bylinas heroicas rusas",
      epithet: "Descansó treinta y tres años y luego se levantó a poner orden en el camino"
    }
  },
  kolobok: {
    en: {
      name: "Kolobok",
      origin: "Russian folk tales",
      epithet: "Hopped off the windowsill and rolls away from every sticky question"
    },
    es: {
      name: "Kolobok",
      origin: "Cuentos populares rusos",
      epithet: "Saltó de la ventana y se escapa rodando de cualquier pregunta difícil"
    }
  },
  "captain-nemo": {
    en: {
      name: "Captain Nemo",
      origin: "Twenty Thousand Leagues Under the Sea",
      epithet: "Built a submarine just so nobody on dry land could bother him with silly questions"
    },
    es: {
      name: "Capitán Nemo",
      origin: "Veinte mil leguas de viaje submarino",
      epithet: "Construyó un submarino para que nadie en tierra le hiciera preguntas tontas"
    }
  },
  thor: {
    en: {
      name: "Thor",
      origin: "Norse myths",
      epithet: "Throws his hammer first and asks what the argument was about second"
    },
    es: {
      name: "Thor",
      origin: "Mitos nórdicos",
      epithet: "Primero lanza el martillo y luego pregunta de qué iba la discusión"
    }
  },
  cinderella: {
    en: {
      name: "Cinderella",
      origin: "The Glass Slipper fairy tale",
      epithet: "Sorted a sack of grain, made the ball, and never let anyone squeeze into her slipper"
    },
    es: {
      name: "Cenicienta",
      origin: "El cuento del zapatito de cristal",
      epithet: "Llegó al baile a tiempo y no dejó que nadie metiera el pie a la fuerza en su zapato"
    }
  },
  emelya: {
    en: {
      name: "Emelya",
      origin: "By the Pike's Wish",
      epithet: "Never even climbed off his warm brick stove and still rode it straight to the palace"
    },
    es: {
      name: "Emelia",
      origin: "Por orden del lucio mágico",
      epithet: "Ni siquiera se bajó de la estufa calentita y llegó al palacio como un campeón"
    }
  },
  achilles: {
    en: {
      name: "Achilles",
      origin: "Tales of the Trojan War",
      epithet: "Unbeatable from head to toe — as long as nobody aims at his heel"
    },
    es: {
      name: "Aquiles",
      origin: "Relatos de la guerra de Troya",
      epithet: "Invencible de pies a cabeza mientras nadie le apunte al talón"
    }
  },
  "frog-princess": {
    en: {
      name: "The Frog Princess",
      origin: "Russian folk tales",
      epithet: "Caught an arrow in a swamp, baked the best loaf, and poured a swan lake from her sleeve"
    },
    es: {
      name: "La Princesa Rana",
      origin: "Cuentos populares rusos",
      epithet: "Atrapó una flecha en el pantano y sacó un lago de cisnes de la manga"
    }
  },
  daedalus: {
    en: {
      name: "Daedalus",
      origin: "Myths of Ancient Greece",
      epithet: "Built a maze so tricky he had to glue wings on just to fly out of it"
    },
    es: {
      name: "Dédalo",
      origin: "Mitos de la Antigua Grecia",
      epithet: "Construyó un laberinto tan difícil que tuvo que hacerse alas para salir"
    }
  },
  koschei: {
    en: {
      name: "Koschei the Deathless",
      origin: "Russian folk tales",
      epithet: "Hid his weak spot in a needle inside an egg inside a duck — good luck finding it!"
    },
    es: {
      name: "Koschéi el Inmortal",
      origin: "Cuentos populares rusos",
      epithet: "Escondió su punto débil en una aguja dentro de un huevo y un pato: ¡intenta pillarlo!"
    }
  },
  hermes: {
    en: {
      name: "Hermes",
      origin: "Myths of Ancient Greece",
      epithet: "On the day he was born, he borrowed fifty cows and traded them for a turtle guitar"
    },
    es: {
      name: "Hermes",
      origin: "Mitos de la Antigua Grecia",
      epithet: "El mismo día que nació se llevó cincuenta vacas y las cambió por una lira"
    }
  },
  loki: {
    en: {
      name: "Loki",
      origin: "Norse myths",
      epithet: "Causes ninety percent of Asgard's headaches and then heroically fixes them"
    },
    es: {
      name: "Loki",
      origin: "Mitos nórdicos",
      epithet: "Primero mete en líos a todo Asgard y luego los resuelve con un chiste"
    }
  },
  "ivan-tsarevich": {
    en: {
      name: "Ivan Tsarevich",
      origin: "Tale of the Grey Wolf",
      epithet: "Rode across three kingdoms, broke every warning sign, and won anyway with his Grey Wolf"
    },
    es: {
      name: "Iván Tsarévich",
      origin: "El cuento del Lobo Gris",
      epithet: "Cruzó tres reinos, se saltó todos los carteles de aviso y ganó junto al Lobo Gris"
    }
  },
  merlin: {
    en: {
      name: "Merlin",
      origin: "Legends of the Round Table",
      epithet: "Remembers next Tuesday better than you remember what you had for breakfast"
    },
    es: {
      name: "Merlín",
      origin: "Leyendas de la Mesa Redonda",
      epithet: "Recuerda lo que pasará el martes que viene mejor que tú el desayuno de hoy"
    }
  },
  lancelot: {
    en: {
      name: "Lancelot",
      origin: "Legends of the Round Table",
      epithet: "Top knight of the lake: crosses a sword-edge bridge without scratching his boots"
    },
    es: {
      name: "Lanzarote",
      origin: "Leyendas de la Mesa Redonda",
      epithet: "El mejor caballero del lago: cruza el puente de una espada sin despeinarse"
    }
  },
  snegurochka: {
    en: {
      name: "Snegurochka",
      origin: "Russian winter fairy tales",
      epithet: "Sculpted from pure winter snow: cools down the hottest temper with one smile"
    },
    es: {
      name: "Snegúrochka",
      origin: "Cuentos rusos de invierno",
      epithet: "Hecha de nieve limpia: enfría los humos del más gritón con una sonrisa"
    }
  },
  dobrynya: {
    en: {
      name: "Dobrynya Nikitich",
      origin: "Russian heroic bylinas",
      epithet: "The politest hero in the land: bows nicely first, then tames a twelve-headed dragon"
    },
    es: {
      name: "Dobrynya Nikítich",
      origin: "Bylinas heroicas rusas",
      epithet: "El héroe más educado: primero saluda con cortesía y luego doma al dragón"
    }
  },
  "alyosha-popovich": {
    en: {
      name: "Alyosha Popovich",
      origin: "Russian heroic bylinas",
      epithet: "Youngest bogatyr: when muscle isn't enough, he yells “Hey, look behind you!”"
    },
    es: {
      name: "Aliosha Popóvich",
      origin: "Bylinas heroicas rusas",
      epithet: "El más joven y pícaro: donde no llega la fuerza, grita «¡Mira detrás de ti!»"
    }
  },
  sadko: {
    en: {
      name: "Sadko",
      origin: "Novgorod bylina tales",
      epithet: "Played his gusli so hard the Sea King danced for three days straight"
    },
    es: {
      name: "Sadkó",
      origin: "Bylinas de Nóvgorod",
      epithet: "Tocó tan alegre que el Rey del Mar bailó tres días sin parar"
    }
  },
  "marya-morevna": {
    en: {
      name: "Marya Morevna",
      origin: "Russian folk tales",
      epithet: "Warrior princess who swept a whole army off the field and locked Koschei in a closet"
    },
    es: {
      name: "Maria Morevna",
      origin: "Cuentos populares rusos",
      epithet: "Princesa guerrera que venció a un ejército entero y encerró a Koschéi en el armario"
    }
  },
  "baba-yaga": {
    en: {
      name: "Baba Yaga",
      origin: "Russian folk tales",
      epithet: "Lives in a hut on jogging chicken legs and quizzes every visitor at the door"
    },
    es: {
      name: "Baba Yagá",
      origin: "Cuentos populares rusos",
      epithet: "Vive en una cabaña con patas de gallina y examina a cualquiera en la puerta"
    }
  },
  "ivan-the-fool": {
    en: {
      name: "Ivan the Fool",
      origin: "Russian folk tales",
      epithet: "His brainy brothers planned everything and lost, while he winged it and became Tsar"
    },
    es: {
      name: "Iván el Tonto",
      origin: "Cuentos populares rusos",
      epithet: "Sus hermanos listos calcularon todo y perdieron; él fue con buen corazón y acabó de rey"
    }
  },
  scheherazade: {
    en: {
      name: "Scheherazade",
      origin: "Tales of the Thousand and One Nights",
      epithet: "Stops every story on a cliffhanger at sunrise for a thousand and one nights in a row"
    },
    es: {
      name: "Sherezade",
      origin: "Cuentos de las mil y una noches",
      epithet: "Deja el cuento en lo más interesante al amanecer durante mil y una noches"
    }
  },
  nasreddin: {
    en: {
      name: "Hodja Nasreddin",
      origin: "Eastern folk tales and jokes",
      epithet: "Rides his donkey backward and outsmarts every grumpy judge in the bazaar"
    },
    es: {
      name: "Nasreddín Hodja",
      origin: "Cuentos y anécdotas de Oriente",
      epithet: "Va en burro al revés y deja sin respuesta al juez más serio del mercado"
    }
  },
  aladdin: {
    en: {
      name: "Aladdin",
      origin: "Tales of the Thousand and One Nights",
      epithet: "Rubbed an old brass lamp and built a marble palace before breakfast"
    },
    es: {
      name: "Aladino",
      origin: "Cuentos de las mil y una noches",
      epithet: "Frotó una lámpara vieja y levantó un palacio entero antes del desayuno"
    }
  },
  "puss-in-boots": {
    en: {
      name: "Puss in Boots",
      origin: "Fairy tales of Charles Perrault",
      epithet: "Asked for a pair of boots and turned his broke owner into the Marquis of Carabas in half an hour"
    },
    es: {
      name: "El Gato con Botas",
      origin: "Cuentos de Charles Perrault",
      epithet: "Pidió un par de botas y convirtió a su amo en el Marqués de Carabás en media hora"
    }
  },
  pinocchio: {
    en: {
      name: "Pinocchio",
      origin: "Adventures of a Wooden Puppet",
      epithet: "Wooden kid whose nose grows an inch the second anyone tells a whopper"
    },
    es: {
      name: "Pinocho",
      origin: "Aventuras de una marioneta de madera",
      epithet: "Muñeco de pino al que le crece la nariz en cuanto alguien dice una mentira"
    }
  },
  "red-riding-hood": {
    en: {
      name: "Little Red Riding Hood",
      origin: "Tales of Perrault and the Brothers Grimm",
      epithet: "Walks through the woods with a basket of pies and asks the wolf very awkward questions"
    },
    es: {
      name: "Caperucita Roja",
      origin: "Cuentos de Perrault y los hermanos Grimm",
      epithet: "Cruza el bosque con su cesta y le hace al lobo las preguntas más incómodas"
    }
  },
  "hua-mulan": {
    en: {
      name: "Hua Mulan",
      origin: "Ancient Chinese ballad",
      epithet: "Served twelve years in the army for her dad and nobody in camp ever guessed"
    },
    es: {
      name: "Hua Mulan",
      origin: "Antigua balada china",
      epithet: "Sirvió doce años en campaña por su padre sin que nadie del campamento lo sospechara"
    }
  },
  rapunzel: {
    en: {
      name: "Rapunzel",
      origin: "Fairy tales of the Brothers Grimm",
      epithet: "Lived in a doorless tower and grew a golden braid longer than a fire ladder"
    },
    es: {
      name: "Rapunzel",
      origin: "Cuentos de los hermanos Grimm",
      epithet: "Vivía en una torre sin puerta con una trenza más larga que una escalera de bomberos"
    }
  },
  hansel: {
    en: {
      name: "Hansel",
      origin: "Hansel and Gretel (Brothers Grimm)",
      epithet: "Filled his pockets with shiny pebbles and outsmarted the owner of the gingerbread house"
    },
    es: {
      name: "Hansel",
      origin: "Hansel y Gretel (hermanos Grimm)",
      epithet: "Llenó sus bolsillos de piedrecitas blancas y burló a la bruja de la casa de dulces"
    }
  },
  "jack-beanstalk": {
    en: {
      name: "Jack of the Beanstalk",
      origin: "English fairy tales",
      epithet: "Traded a cow for five beans, climbed into the clouds, and walked off with a golden harp"
    },
    es: {
      name: "Jack y las habichuelas",
      origin: "Cuentos populares ingleses",
      epithet: "Cambió una vaca por cinco habichuelas, subió a las nubes y bajó con el arpa de oro"
    }
  },
  mowgli: {
    en: {
      name: "Mowgli",
      origin: "The Jungle Book",
      epithet: "Raised by a wolf pack, knows the Master Word, and singed Shere Khan's whiskers"
    },
    es: {
      name: "Mowgli",
      origin: "El libro de la selva",
      epithet: "Criado por los lobos, sabe la Palabra Maestra y le chamuscó los bigotes a Shere Khan"
    }
  },
  "edmond-dantes": {
    en: {
      name: "Edmond Dantes",
      origin: "The Count of Monte Cristo",
      epithet: "Dug out of prison, found an island of treasure, and came back with receipts for everyone"
    },
    es: {
      name: "Edmundo Dantés",
      origin: "El Conde de Montecristo",
      epithet: "Escapó del castillo, halló un tesoro en una isla y volvió para ajustar todas las cuentas"
    }
  },
  "tom-sawyer": {
    en: {
      name: "Tom Sawyer",
      origin: "The Adventures of Tom Sawyer",
      epithet: "Sold tickets to let the neighborhood kids whitewash Aunt Polly's fence for him"
    },
    es: {
      name: "Tom Sawyer",
      origin: "Las aventuras de Tom Sawyer",
      epithet: "Vendió entradas a sus amigos para que le pintaran la valla de la tía Polly"
    }
  },
  "jim-hawkins": {
    en: {
      name: "Jim Hawkins",
      origin: "Treasure Island",
      epithet: "Overheard a pirate mutiny from an apple barrel and sailed the ship away himself"
    },
    es: {
      name: "Jim Hawkins",
      origin: "La isla del tesoro",
      epithet: "Escuchó el motín pirata desde un barril de manzanas y se llevó el barco él solo"
    }
  },
  munchausen: {
    en: {
      name: "Baron Munchausen",
      origin: "The Baron's Most Truthful Adventures",
      epithet: "Rode a flying cannonball, pulled himself out of a swamp by his hair, and never fibbed once!"
    },
    es: {
      name: "Barón de Münchhausen",
      origin: "Las aventuras más veraces del barón",
      epithet: "Voló en una bala de cañón, se sacó del pantano tirando de su coleta y jamás mintió"
    }
  },
  gulliver: {
    en: {
      name: "Lemuel Gulliver",
      origin: "Gulliver's Travels",
      epithet: "A giant among tiny Lilliputians and a toy in Giant-Land — knows every size of trouble"
    },
    es: {
      name: "Lemuel Gulliver",
      origin: "Los viajes de Gulliver",
      epithet: "Gigante en Liliput y diminuto entre gigantes: conoce los problemas de todos los tamaños"
    }
  },
  gerda: {
    en: {
      name: "Gerda",
      origin: "The Snow Queen (Andersen)",
      epithet: "Walked barefoot to the icy North and melted the frozen splinter in Kay's heart"
    },
    es: {
      name: "Gerda",
      origin: "La Reina de las Nieves (Andersen)",
      epithet: "Caminó hasta el hielo del norte y derritió el cristal helado en el corazón de Kay"
    }
  }
};

export const TOURNAMENT_COPY: Record<string, Record<"en" | "es", TitledCopy>> = {
  "cup-1-winter-cathedral": {
    en: {
      title: "Cup I: Winter Snowball Kickoff",
      subtitle: "All-comers draw: sixteen heroes picked by seed from the fifty-hero pool"
    },
    es: {
      title: "Copa I: Gran Estreno de Invierno",
      subtitle: "Sorteo abierto: dieciséis héroes elegidos entre los cincuenta del plantel"
    }
  },
  "cup-2-ancient-epic-circle": {
    en: {
      title: "Cup II: Myths & Mighty Bogatyrs",
      subtitle: "Themed draw: ancient myths, Norse legends, Slavic tales, and knights"
    },
    es: {
      title: "Copa II: Mitos, Gigantes y Caballeros",
      subtitle: "Sorteo temático: mitos antiguos, leyendas del norte, cuentos eslavos y caballeros"
    }
  },
  "cup-3-seven-winds-compass": {
    en: {
      title: "Cup III: Compass of Seven Seas",
      subtitle: "Themed draw: sailors, road-trippers, and treasure hunters"
    },
    es: {
      title: "Copa III: Brújula de los Siete Mares",
      subtitle: "Sorteo temático: marineros, viajeros incansables y buscadores de islas"
    }
  },
  "cup-4-spring-amphora": {
    en: {
      title: "Cup IV: Spring Bragging-Rights Cup",
      subtitle: "All-comers draw seeded by the running hero rating"
    },
    es: {
      title: "Copa IV: Trofeo de Primavera",
      subtitle: "Sorteo abierto ordenado según el ranking acumulado"
    }
  },
  "cup-5-carnival-of-riddles": {
    en: {
      title: "Cup V: Carnival of Tricksters & Pranks",
      subtitle: "Themed draw: masters of riddles, tall tales, and sneaky comebacks"
    },
    es: {
      title: "Copa V: Carnaval de Pícaros y Acertijos",
      subtitle: "Sorteo temático: maestros de las bromas, los cuentos y los giros inesperados"
    }
  },
  "cup-6-chamber-of-direct-proof": {
    en: {
      title: "Cup VI: No-Nonsense Straight Talkers",
      subtitle: "Themed draw: heroes who win with plain truth and zero sneaky tricks"
    },
    es: {
      title: "Copa VI: Duelo Cara a Cara sin Trampas",
      subtitle: "Sorteo temático: héroes que van de frente con la verdad y el honor"
    }
  },
  "cup-7-summer-solstice-convocation": {
    en: {
      title: "Cup VII: Midsummer All-Star Clash",
      subtitle: "All-comers draw across every fairy tale and adventure book"
    },
    es: {
      title: "Copa VII: Gran Choque de Verano",
      subtitle: "Sorteo abierto entre todos los cuentos y libros de aventuras"
    }
  },
  "cup-8-northern-and-bylina-shield": {
    en: {
      title: "Cup VIII: Shield of Fairy Tales & Legends",
      subtitle: "Second themed clash of mythic, Norse, and Slavic heroes"
    },
    es: {
      title: "Copa VIII: Escudo de Cuentos y Leyendas",
      subtitle: "Segundo torneo temático de héroes míticos, nórdicos y eslavos"
    }
  },
  "cup-9-autumn-meridian": {
    en: {
      title: "Cup IX: Autumn Treasure-Map Cup",
      subtitle: "Themed draw of road and sea: long voyages and fearless captains"
    },
    es: {
      title: "Copa IX: Mapa del Tesoro de Otoño",
      subtitle: "Sorteo temático de camino y mar: rutas largas y capitanes sin miedo"
    }
  },
  "cup-10-lantern-of-paradoxes": {
    en: {
      title: "Cup X: Lantern of Tall Tales",
      subtitle: "Themed draw of tricksters and storytellers before the grand cup"
    },
    es: {
      title: "Copa X: Linterna de los Cuentacuentos",
      subtitle: "Sorteo temático de pícaros y narradores antes de la gran copa"
    }
  },
  "cup-11-current-grand-dispute": {
    en: {
      title: "Cup XI: The Grand Fairy-Tale & Storybook Cup",
      subtitle: "Live open cup: daily strikes & shields, crowd cheering, and group clashes"
    },
    es: {
      title: "Copa XI: La Gran Copa de los Cuentos",
      subtitle: "Torneo abierto en juego: trucos del día, grito de la grada y duelos de grupo"
    }
  }
};
