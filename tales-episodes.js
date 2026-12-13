// Add the original Spanish text to script.es and its English translation to script.en.
// Use an empty string for an unavailable script.
// Run node experiments/build-tales.cjs after editing.
const talesEpisodes = [
  {
    videoId: "vbyNLFLdoAY",
    title: "When I used to print my own Yu-Gi-Oh! cards",
    originalTitle: "Cuando imprimía mis propias cartas de Yu Gi Oh",
    synopsis: "The narrator remembers printing his own Yu-Gi-Oh! cards.",
    imageAlt:
      "Animated thumbnail for the episode about printing Yu-Gi-Oh! cards",
    publishedOn: "2026-01-27",
    durationSeconds: 50,
    tags: ["Yu-Gi-Oh!", "Trading cards", "Homemade cards"],
    script: { es: "", en: "" },
  },
  {
    videoId: "EWUgRTRbFyw",
    title: "When I was accused of being a thief",
    originalTitle: "Cuando me acusaron de ladrón.",
    synopsis:
      "After climbing out a classroom window with other students, the narrator is blamed for a missing phone. The accusation costs him a spot on the end-of-year school trip.",
    imageAlt: "Animated thumbnail for the episode about being accused of theft",
    publishedOn: "2026-01-20",
    durationSeconds: 57,
    tags: ["School", "Missing phone", "False accusation", "School trip"],
    script: {
      es: `Cuando yo estaba en el colegio, por ahí en quinto o sexto, yo era bien chiquito y algo pendejo, como todos los niños. Un día la profesora nos dejó solos, así que varios estudiantes se empezaron a salir por una ventana para ir a un patio - parqueadero que quedaba al lado del salón. Al comienzo yo estaba en mi puesto, quieto, juicioso; pero me ganaron las ganas de salir a molestar con los demás; así que me salí. Al rato la profesora regresa y dice "se robaron un celular y la culpa es de los que se salieron. Se van a coordinación".
Por la tarde, mientras todos iban saliendo, yo estaba en coordinación y el coordinador diciéndome "admita que usted se lo robo", como yo no había tomado nada hice lo único coherente en esa situación, llorar; el coordinador regañándome y yo llorando. Al final no pudieron probar nada, pero me prohibieron ir al paseo de fin de año.`,
      en: "",
    },
  },
  {
    videoId: "sL50J8jZCyY",
    title: "When Batman was stolen",
    originalTitle: "Cuando se robaron a Batman",
    synopsis:
      "As a child living in the countryside, he hides his toys between two pipes before lunch. When he comes back, his favorite Batman figure is gone, and he suspects his neighbor.",
    imageAlt: "Animated thumbnail for the episode about a stolen Batman toy",
    publishedOn: "2025-03-04",
    durationSeconds: 57,
    tags: ["Childhood", "Batman", "Rural life", "Lost toys"],
    script: {
      es: `Cuando yo era chiquito viví un tiempo en una vereda, para el que no conozca el término, es una zona rural muy dispersa que por lo general están sin pavimentar; uno ve una casa cada 20 metros. En frente de mi casa había una calle, y para esa época estaban instalando unos tubos que dejaron en frente de mi casa. Un día yo salí y me puse a jugar con mis juguetes ahí. En ese momento yo tenía un juguete de Batman que era mi favorito, después de jugar un rato, mi mamá me llama para ir a almorzar. A mi daba pereza entrar de nuevo todos mis juguetes, así que los deje escondidos entre dos tubos. Cuando yo regreso de almorzar, veo que mis juguetes ya no están, estuve toda la tarde buscando y al final me puse a llorar porque se habían robado a Batman.
Yo siempre sospeche de mi vecino porque él estaba celoso de mi Batman. Él no podía aceptar que Batman era solo mío.`,
      en: "",
    },
  },
  {
    videoId: "-I4dKyWVRcw",
    title: "When I was Sapoman",
    originalTitle: "Cuando fui Sapoman",
    synopsis:
      "In a lucid dream, he leaves school dressed as Superman and tries to fly. He manages a few seconds of levitation, then hops home like a toad.",
    imageAlt: "Animated thumbnail for the superhero parody episode Sapoman",
    publishedOn: "2025-01-13",
    durationSeconds: 60,
    tags: ["Lucid dreams", "Superman", "Inception", "Comedy"],
    script: {
      es: `El otro día tuve un sueño muy raro. Yo estaba en el colegio vestido de superman. Estuve en clases y demás cosas, todo normal. Pero cuando salgo del colegio me doy cuenta de que estoy durmiendo, es como un sueño lucido. Algo así como en la película inception (pequeña pausa dramática) Ole, se imaginan un inception con Dinosaurios, algo así como Dinoception, dirigída por Dinopher Dinolan (pequeña risa y pitido).
Después de darme cuenta de que estoy soñando, decido que voy a tener poderes, si es mi sueño entonces puedo hacer lo que yo quiera. Como estaba vestido de Superman, decidí que iba a volar, y alcance a levitar por unos segundos. Pero yo tenía algo de duda, sabía que estaba soñado, pero no estaba seguro. Y por eso no podía volar muy bien. Ahí estaba yo, yendo del colegio a mi casa, vestido de Superman saltando como un sapo.`,
      en: "",
    },
  },
  {
    videoId: "L7UYDJpFYAg",
    title: "When a dinosaur wanted to eat me",
    originalTitle: "Cuando un dinosaurio me quería comer.",
    synopsis:
      "A dinosaur chases him through an abandoned city in a dream. Just as it catches up, an even bigger, Godzilla-like dinosaur strides past him toward the sunset.",
    imageAlt:
      "Animated thumbnail for the episode about a dinosaur chasing the narrator",
    publishedOn: "2025-01-09",
    durationSeconds: 47,
    tags: ["Dreams", "Dinosaurs", "Attack on Titan", "Godzilla"],
    script: {
      es: `Hace unos años tuve un sueño muy raro; yo estaba en medio de una ciudad abandonada y a lo lejos veo un dinosaurio gigante que viene corriendo hacia mí porque me quería comer. Esto es algo irónico porque en estos videos mi personaje es un dinosaurio, sería algo así como dinocanibalismo. Es como Attack On Titan, pero con dinosaurios; Attack On Dinosaur. En mi sueño yo comienzo a correr mientras el dinosaurio se acercaba más y más, y justo cuando está al lado mío veo a un dinosaurio de cientos de metros de altura. Como un Godzilla, pero dinosaurio, aunque Godzilla técnicamente es un dinosaurio. El dinosaurio pasa encima mío, me ignora (como si yo fuese una hormiga) y se va corriendo hacia el horizonte en un atardecer.
(acá falta un remate o algo que le cierre a la historia)`,
      en: "",
    },
  },
  {
    videoId: "yfeI0-igDMY",
    title: "When I went to buy sulfur",
    originalTitle: "Cuando me fui a comprar azufre.",
    synopsis:
      "At the supermarket, he asks an employee where to find sulfur in a green container. The employee sends him to the vinegar aisle, and he realizes he said the wrong word.",
    imageAlt: "Animated thumbnail for the episode about buying sulfur",
    publishedOn: "2024-10-11",
    durationSeconds: 57,
    tags: ["Supermarket", "Errands", "Word mix-ups", "Vinegar"],
    script: {
      es: `La otra vez me fui al supermercado a hacer un mandado. Yo llegué y le dije a la persona

- Me podrías decir en cuál pasillo está el azufre, lo llevo buscando un buen rato y no lo encuentro
- Acá no vendemos eso.
- Si, el que viene en tarro verde

La persona me miró un poco condescendiente, como pensando "este idiota no sabe lo que está pidiendo" y me dice.
El vinagre está en el pasillo cinco.
Yo me di cuenta de mi error, di las gracias y me fui apenado a comprar vinagre.
Un día de estos voy a la farmacia a comprar un cepillo para el caballo; porque caballo, cabello.
Bueno, yo me voy solo.`,
      en: "",
    },
  },
  {
    videoId: "zXTtdust5BM",
    title: "When the teacher didn't have enough hatred",
    originalTitle: "Cuando al profesor le faltaba odio",
    synopsis:
      "At a performing arts workshop, an instructor asks his friend to be more expressive. He jumps in with Naruto’s “you lack hatred” line and gets a stern “no.”",
    imageAlt:
      "Animated thumbnail for the episode about a Naruto reference in a performing arts workshop",
    publishedOn: "2024-08-16",
    durationSeconds: 46,
    tags: ["Performing arts", "Naruto", "Memes", "Comedy"],
    script: {
      es: `Cualquier persona que alguna vez haya visto Naruto conoce este meme (insertar meme te falta odio). E incluso si no lo ha visto; es un meme muy famoso. Si una persona te dice, eres débil, tú le contestas, te falta odio.
El otro día yo estaba con una amiga en un taller de artes escénicas. En un punto él le dice a ella “te falta más expresividad, eres débil” yo completo la frase diciendo “te falta odio”.
El profesor me voltea a mirar feo y me dice NO.
Yo apenado no dije nada, solo pude pensar “profe, tú no has visto Naruto, te falta odio”.`,
      en: "",
    },
  },
  {
    videoId: "RifCq--vOOk",
    title: "When I was left alone in the midterm exam",
    originalTitle: "Cuando me quede solo en parcial",
    synopsis:
      "A friend walks out halfway through a difficult programming models exam, leaving him to finish alone. He scrapes by with a 3.0 and passes the course.",
    imageAlt:
      "Animated thumbnail for the episode about being alone during an exam",
    publishedOn: "2024-08-01",
    durationSeconds: 47,
    tags: ["University", "Exams", "Programming", "Friendship"],
    script: {
      es: `Cuando yo iba en sexto semestre de la universidad estaba viendo una materia llamada “modelos de programación”. Es una materia donde uno aprende a hacer diagramas para el desarrollo de software y al comienzo es complicado porque son muchas cosas abstractas. Un día estaba en parcial con un amigo, era un examen bien difícil; a mitad de parcial mi amigo me mira y me dice “No parce, no sé, no sé, perdón”. Se levantó y se fue. Me dejó botado a medio parcial. El profesor se me acerca y me pregunta

- Que paso
- No sé
- Le toca seguir solo.

Yo volteo a mirar el parcial y dije: no sé. Al final con mucha suerte me saqué un 3.0 y pasé la materia. Mi amigo al semestre siguiente abandonó la carrera, para volverse cuentero.`,
      en: "",
    },
  },
  {
    videoId: "2hSbNxR7rN4",
    title: "When I asked for colors at the book fair",
    originalTitle: "Cuando pedí colores en la feria del libro.",
    synopsis:
      "His sister asks him to pick up colored pencils from a big pink shop at the book fair. He tries the wrong shop and eventually finds them at another pink shop twice as large.",
    imageAlt: "Animated thumbnail for the episode at the Bogotá book fair",
    publishedOn: "2024-07-25",
    durationSeconds: 49,
    tags: ["Book fair", "Colored pencils", "Shopping", "Mix-ups"],
    script: {
      es: `Este año fui a la feria del libro porque me invitaron con boleta gratis y todo. Mientras estaba allá mi hermana me escribe, que si le puedo comprar unos colores. Ella los había visto el día anterior, pero no los alcanzo a comprar. Me dice que los venden en una tienda rosada, que es la tienda más grande que hay allá. Yo vi una tienda que ocupaba casi un pabellón y dije, acá debe ser, que mas grande que esto. Entre y le pregunté a una vendedora si me podía mostrar los colores, ella se quedó mirándome como pérdida, como pensando "estamos en la feria del libro, no de los colores" y me dijo "acá no vendemos eso". Al final encontré los colores, en otra tienda rosada que era el doble de grande.`,
      en: "",
    },
  },
  {
    videoId: "TCRexmai03c",
    title: "When I interviewed DrossRotzank",
    originalTitle: "Cuando entreviste a DrossRotzank",
    synopsis:
      "For a horror-themed school radio assignment, he and a friend edit one of DrossRotzank’s YouTube videos to make it sound like a live interview.",
    imageAlt: "Animated thumbnail for the parody interview with DrossRotzank",
    publishedOn: "2024-07-17",
    durationSeconds: 50,
    tags: ["School radio", "DrossRotzank", "Horror", "Editing"],
    script: {
      es: `Cuando yo estaba en el colegio nos dejaron de tarea hacer un programa de radio pregrabado con temática de terror, para que el colegio lo reprodujera en octubre. Básicamente teníamos que hacer un podcast, antes de que estuvieran de moda. Con un amigo no sabíamos qué hacer y después de mucho pensarlo, decidimos entrevistar un YouTuber famoso; entrevistamos a Dross Rotzank (para quienes no sepan es un YouTuber que hace videos de terror y en su momento era uno de los más famosos en Latinoamérica). Evidentemente yo no conozco a Dross, entonces no teníamos forma de entrevistarlo. Así que decidimos descargar uno de sus videos en YouTube y editarlo para hacer creer que lo estábamos entrevistando en vivo y en directo.
Si, en el colegio no éramos los más avispados. En estos momentos es posible que por ahí allá un CD con esa “entrevista”.`,
      en: "",
    },
  },
  {
    videoId: "oIWgjwMc9CU",
    title: "When I insulted the whole school",
    originalTitle: "Cuando le dije retrasados a todo el colegio",
    synopsis:
      "During a live school radio show, he wishes listeners a happy Women’s Day two days late and follows it with an insult on air. The station never lets him host again.",
    imageAlt:
      "Animated thumbnail for the episode about insulting the whole school",
    publishedOn: "2024-07-12",
    durationSeconds: 59,
    tags: ["School radio", "Live broadcast", "Women’s Day", "Comedy"],
    script: {
      es: `Cuando yo estaba en el colegio debía ver una clase de “Medios Multimediales”; básicamente nos enseñaban cosas básicas de cine, radio, tv. Como actividad debíamos hacer una transmisión de radio en vivo en la emisora del colegio. Con un compañero escogimos hacerla sobre evolución musical, a mitad de la emisión pusimos una canción donde renegaban de Dios. En eso llega la profesora de religión diciendo que quitáramos eso, que si estábamos locos; de forma muy asertiva le dijimos “Profe esta no es su clase y si nos disculpa estamos ocupados”, para posteriormente cerrarle la puerta en la cara. Llegando al final de la emisión, yo me acorde que en esa semana era el día de la mujer, así que prendí el micrófono y dije “Muchas gracias a todos nuestros radioescuchas, y les queremos desear un feliz día de la mujer”; a lo que mi compañero me dice “el día de la mujer fue anteayer”. Yo procedo a prender el micrófono y decir “Feliz día, retrasado”.
Nunca me volvieron a dejar presentarme en esa emisora.`,
      en: "",
    },
  },
  {
    videoId: "HszkYcZIeHU",
    title: "When I was Goku",
    originalTitle: "Cuando fui Goku",
    synopsis:
      "As a kid obsessed with Dragon Ball Z, he makes Goku wristbands out of tape and correction fluid. They’re a hit in the neighborhood, then his mom finds out he used his sister’s school supplies.",
    imageAlt:
      "Animated thumbnail for the Dragon Ball episode where the narrator is Goku",
    publishedOn: "2024-06-21",
    durationSeconds: 60,
    tags: ["Dragon Ball Z", "Goku", "Childhood", "Homemade costumes"],
    script: {
      es: `Cuando yo era muy chiquito mi serie favorita era Dragon Ball Z, bueno lo sigue siendo; pero cuando yo era chiquito estaba obsesionado. Quien no, si todos en el barrio siempre nos reuníamos para verla y luego nos poníamos a jugar Dragon Ball, salíamos a la calle a gritar y ganaba el que gritaba más fuerte. Mi yo chiquito tenía un lado otaku, entonces no solo me bastaba con salir a gritar a la calle, sino que también quería tener un traje de Goku, pero como era pobre no podía comprarlo. Entonces tome un rollo de cinta me la peque a las muñecas y para darle color la pinte con corrector. Esa tarde fui la sensación porque tenía las manillas Goku. Por la noche cuando mi mamá llego a casa, yo le mostré todo emocionado mis manillas, pero ella se enojó porque malgasté los útiles escolares de mi hermana. Desde entonces no me dejaron ver Dragon Ball porque decían que era del diablo.`,
      en: "",
    },
  },
  {
    videoId: "qmbhbSJzJD8",
    title: "When I was a cross-eyed redhead",
    originalTitle: "Cuando fui una pelirroja bizca",
    synopsis:
      "While demonstrating how AI can turn a photo into a 3D animation, he uploads a picture of himself. The result turns him into a cross-eyed redhead, and his friend playfully compliments his new look.",
    imageAlt: "Animated thumbnail for the episode about an AI photo makeover",
    publishedOn: "2024-06-17",
    durationSeconds: 46,
    tags: ["AI images", "3D animation", "Photo editing", "Comedy"],
    script: {
      es: `El otro día le estaba mostrando a una compañera como poder transformar el estilo de las imágenes usando IA. En eso ella me dice que pruebe a convertir una imagen en animación 3D. Yo subí una foto donde estaba recostado en un poste de un parque; y la IA automáticamente me convirtió en una chica. Mi amiga super madura me comenzó a decir que me veía hermosa, muy guapa.
Así que ahora parece que soy una pelirroja con un ojo bizco.`,
      en: "",
    },
  },
  {
    videoId: "howHx6QSPQE",
    title: "When I stole the toilet paper",
    originalTitle: "Cuando me robe el papel higiénico",
    synopsis:
      "A bad cold prompts him to take a supply of toilet paper from a university bathroom. When another student walks in, he worries the guard might also blame him for last week’s missing soap.",
    imageAlt: "Animated thumbnail for the episode about taking toilet paper",
    publishedOn: "2024-06-13",
    durationSeconds: 60,
    tags: ["University", "Bathroom", "Common cold", "Comedy"],
    script: {
      es: `El otro día llegué a la universidad directo al baño porque tenía mucha gripa. Salí de la casa de afán y no llevaba papel, cuando uno tiene gripa eso es lo peor, porque uno está lleno de mocos y no tiene con que limpiarse. Así que llegué al baño cogí un poquito de papel, pero en eso me quede pensando “voy a necesitar más papel durante el día, esta gripa está muy dura”. Así que me puse a tomar todo el papel que podía, en eso entra un estudiante y se me queda mirando; nadie dice nada. Yo estaba asustado porque la semana anterior se habían robado el jabón de ese baño, tenía miedo de que entrará el mismo celador y pensará que fui yo.

Desde entonces tengo miedo, que el celador me vea y diga “ahí va el que se robó un rollo de papel”`,
      en: "",
    },
  },
  {
    videoId: "OQZeDY3XYTA",
    title: "When the soap dish was stolen",
    originalTitle: "Cuando se robaron la jabonera",
    synopsis:
      "In his first semester at university, a security guard asks him about a missing soap dispenser. After checking another restroom, the guard radios in the third soap theft that week.",
    imageAlt: "Animated thumbnail for the mystery of the stolen soap dish",
    publishedOn: "2024-06-05",
    durationSeconds: 44,
    tags: ["University", "Bathroom", "Security guard", "Missing soap"],
    script: {
      es: `Cuando yo estaba en primer semestre de la Universidad, un día fui al baño, casual. Cuando acabo mis cosas, salgo veo al celador, me mira y me dice “chino, ¿no vio el tarro de jabón cuando entro al baño?

- No - yo ya estaba nervioso pensando que el celador creía que yo me lo robe

El man sale, se va al otro baño y grita acá tampoco hay jabón. Luego prende su wokie talkie y dice "Juan, se volvieron a robar el jabón, ya es la tercera vez esta semana"`,
      en: "",
    },
  },
  {
    videoId: "BzKoUXaqLDM",
    title: "When I said hello to Duolingo",
    originalTitle: "Cuando saludé a Duolingo",
    synopsis:
      "He’s so focused on studying English with Duolingo that he greets a friend as “Duolingo.” His friend plays along and asks if he’s done his daily lesson.",
    imageAlt:
      "Animated thumbnail for the episode about the Duolingo greeting mix-up",
    publishedOn: "2024-05-19",
    durationSeconds: 32,
    tags: ["Duolingo", "Learning English", "Friendship", "Mix-ups"],
    script: {
      es: `La otra vez yo estaba muy concentrado estudiando ingles en Duolingo (y este video no está siendo patrocinado por Duolingo, aunque deberían). En eso llega un amigo, me saluda. A lo que yo le conteste
"Hola Duolingo, ¿cómo estás?"
Mi amigo se quedó mirándome un poco sorprendido, se sentó y luego me dijo:
¿Si hiciste tu lección del día o debo ir a secuestrar a tu perro?`,
      en: "",
    },
  },
  {
    videoId: "uONvjpfPw4I",
    title: "When the girl I liked told me I was gay",
    originalTitle: "Cuando la chica que me gustaba me dijo gay",
    synopsis:
      "He’s visiting a school friend he has a crush on when they end up alone in her living room. She says her mother has strict rules about boys, then tells him she sees him as the gay friend.",
    imageAlt:
      "Animated thumbnail for the episode about a crush and an awkward comment",
    publishedOn: "2024-05-02",
    durationSeconds: 39,
    tags: ["School", "Crush", "Friendship", "Awkward moments"],
    script: {
      es: `Cuando yo estaba en el colegio tenia una amiga que me gustaba, cada cierto tiempo yo iba a su casa, principalmente porque me había hecho amigo de su hermano. Un día nos terminamos quedando solos en la sala de su casa y ella me contó que su mamá era muy estricta

- A mi mamá no le gusta que yo me quede sola con algún chico en la casa.
- Yo soy un chico, y estamos solos.
- A no, contigo no hay problema, es que tú eres como el amigo gay.`,
      en: "",
    },
  },
  {
    videoId: "-Ib7_7ZVhvM",
    title: "When I was bullied while teaching a class",
    originalTitle: "Cuando me hicieron bullying dando clase",
    synopsis:
      "While teaching math, he mixes up chicha, the Colombian corn drink, with Chibcha, another name for the Muisca people. His students catch the mix-up and start calling him “Profe Chibcha.”",
    imageAlt:
      "Animated thumbnail for the episode about the chicha and Chibcha mix-up",
    publishedOn: "2024-04-06",
    durationSeconds: 60,
    tags: ["Teaching", "Colombia", "Chicha", "Word mix-ups"],
    script: {
      es: `Acá en Colombia hay una bebida alcohólica a base de maíz llamada chicha y es curioso porque también hay un pueblo indígena llamado los muiscas o chibchas con B.
Hace tiempo yo daba unas clases de matemáticas y no sé cómo, pero terminamos hablando de los platos típicos en Latinoamérica, especialmente en Colombia. En un punto de la conversación yo les dije:

- Chicos ustedes han probado chibcha
- ¿Qué?
- Si chicos, chibcha. Esa bebida que hacen con maíz.
- Profe eso se llama chicha.

Todos se empezaron a reír, después se la pasaron diciendo profe chibcha.`,
      en: "",
    },
  },
];

function isValidTalesEpisode(episode) {
  if (!episode || typeof episode !== "object") return false;

  const {
    videoId,
    title,
    originalTitle,
    synopsis,
    imageAlt,
    publishedOn,
    durationSeconds,
    tags,
    script,
  } = episode;
  const isText = (value) =>
    typeof value === "string" && value.trim().length > 0;

  if (
    typeof videoId !== "string" ||
    !/^[A-Za-z0-9_-]{11}$/.test(videoId) ||
    !isText(title) ||
    !isText(originalTitle) ||
    !isText(synopsis) ||
    !isText(imageAlt) ||
    typeof publishedOn !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(publishedOn) ||
    !Number.isSafeInteger(durationSeconds) ||
    durationSeconds <= 0 ||
    !Array.isArray(tags) ||
    !tags.every(isText) ||
    typeof script?.es !== "string" ||
    typeof script?.en !== "string"
  )
    return false;

  const date = new Date(publishedOn);
  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === publishedOn
  );
}

if (typeof module === "object" && module.exports) {
  module.exports = { talesEpisodes, isValidTalesEpisode };
}
