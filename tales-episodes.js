// Add the original Spanish text to script.es and its English translation to script.en.
// Use an empty string for an unavailable script.
// Run node experiments/build-tales.cjs after editing.
const talesEpisodes = [
  {
    videoId: "vbyNLFLdoAY",
    title: "When I used to print my own Yu-Gi-Oh! cards",
    originalTitle: "Cuando imprimía mis propias cartas de Yu Gi Oh",
    synopsis:
      "Tired of buying packs full of duplicates and unfamiliar cards, he prints the famous monsters from the Yu-Gi-Oh! anime. His friends refuse to duel with his homemade paper cards.",
    imageAlt:
      "Animated thumbnail for the episode about printing Yu-Gi-Oh! cards",
    publishedOn: "2026-01-27",
    durationSeconds: 50,
    tags: ["Yu-Gi-Oh!", "Trading cards", "Homemade cards"],
    script: {
      es: `Cuando yo estaba en el colegio, estaba de moda Yu Gi Oh, un anime donde se tienen combates de monstruos épicos usando cartas. Y todos los niños compraban sobres de cartas donde venían tres o cinco cartas, cada sobre valía $200 o $500. Pero siempre salían cartas que nadie conocía, no eran las mismas del anime. Entonces uno se desilusionaba porque uno quería las mismas cartas que salían en el anime.
Al final, comprar cartas terminaba siendo caro, no salían las del anime y uno se llenaba de cartas repetidas. Entonces yo decidí imprimir mis propias cartas, con los monstruos más famosos y conocidos. Busqué por internet los diseños de las cartas y los imprimí. Al comienzo yo estaba todo feliz porque ya tenía todas mis cartas para desafiar a mis amigos a duelo, pero al final nadie quería jugar conmigo, porque mis cartas eran de papel, eran piratas.`,
      en: `When I was in school, Yu-Gi-Oh! was all the rage. It was an anime where people used cards to make monsters fight epic battles. All the kids bought packs of three or five cards, and each pack cost 200 or 500 pesos. But you always got cards nobody knew. They were different from the ones in the anime, which was disappointing because those were the ones you wanted.
Buying cards got expensive. I kept getting duplicates and never got the cards from the anime. So I decided to print my own, with all the best-known monsters. I looked up the card designs online and printed them out. At first I was thrilled. I finally had all the cards I needed to challenge my friends to a duel. But in the end nobody wanted to play with me because my cards were paper. They were bootlegs.`,
    },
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
      en: `When I was in school, around fifth or sixth grade, I was pretty little and kind of dumb, like any kid. One day our teacher left us alone, so a few students started climbing out a window into the parking area next to the classroom. At first I stayed at my desk, quiet and well-behaved. But I wanted to go mess around with everyone else, so I climbed out too. A little later the teacher came back and said, “Someone stole a phone. Whoever climbed out the window did it. Go to the school office.”
That afternoon, while everybody else was leaving, I was still in the office. The school administrator kept telling me, “Admit you stole it.” I hadn’t taken anything, so I did the only thing that made sense in that situation. I cried. He kept scolding me, and I kept crying. In the end they couldn’t prove anything, but they still banned me from the end-of-year school trip.`,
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
      en: `When I was little, I lived for a while in a vereda. If you don’t know the term, it’s a rural area where the houses are spread out and the roads are usually unpaved. You might see a house every twenty meters or so. There was a road in front of our house, and at the time they were installing some pipes and had left them right out front. One day I went out to play there with my toys. My favorite was a Batman figure. After a while my mom called me in for lunch. I was too lazy to take all my toys back inside, so I hid them between two pipes. When I came back after lunch, they were gone. I searched all afternoon and finally started crying because somebody had stolen Batman.
I always suspected my neighbor because he was jealous of my Batman. He couldn’t accept that Batman was mine and mine alone.`,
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
      en: `The other day I had a really weird dream. I was at school dressed as Superman. I went to class and everything was normal. But as I left school, I realized I was asleep. It was like a lucid dream, kind of like the movie Inception. (Short dramatic pause.) Hey, can you imagine Inception with dinosaurs? Something like Dinoception, directed by Dinopher Dinolan. (Little laugh and beep.)
Once I realized I was dreaming, I decided I was going to have superpowers. It was my dream, so I could do whatever I wanted. Since I was dressed as Superman, I decided to fly, and I managed to float for a few seconds. But I had my doubts. I knew I was dreaming, but I wasn’t completely sure. That’s why I couldn’t fly very well. So there I was, going home from school dressed as Superman and hopping like a toad.`,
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
      en: `A few years ago I had a really weird dream. I was in the middle of an abandoned city, and off in the distance I saw a giant dinosaur running toward me because it wanted to eat me. Which is kind of ironic, because my character in these videos is a dinosaur. I guess that would be dino-cannibalism. It was like Attack on Titan with dinosaurs. Attack on Dinosaur. In the dream I started running, and the dinosaur got closer and closer. Just as it caught up to me, I saw another dinosaur hundreds of meters tall. Like Godzilla, but a dinosaur. Though Godzilla is technically a dinosaur. It went right over me, ignored me like I was an ant, and ran off toward the horizon at sunset.
(This still needs a punch line or some way to end the story.)`,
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
      en: `The other day I went to the supermarket to run an errand. I walked in and asked someone working there.

- Could you tell me which aisle the sulfur is in? I’ve been looking for a while and I can’t find it.
- We don’t sell that here.
- Yeah, you know, the one in the green container.

They gave me a slightly condescending look, like they were thinking, “This idiot has no idea what he’s asking for.”
“The vinegar is in aisle five.”
I realized what I’d said, thanked them, and went to get the vinegar, feeling embarrassed.
One of these days I’ll go to the drugstore and ask for a brush for my horse. You know, caballo means “horse” and cabello means “hair.”
Anyway, I’ll see myself out.`,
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
      en: `Anyone who’s ever watched Naruto knows this meme. (Insert the “you lack hatred” meme.) You might know it even if you’ve never seen the show. It’s that famous. If someone tells you, “You’re weak,” you reply, “You lack hatred.”
The other day I was at a performing arts workshop with a friend. At one point the instructor told her, “You need to be more expressive. You’re weak.” I finished the line for him. “You lack hatred.”
The teacher turned, gave me a dirty look, and said, “NO.”
I was so embarrassed I said nothing. All I could think was, “Sir, you’ve clearly never watched Naruto. You lack hatred.”`,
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
      en: `In my sixth semester at university, I took a class called Programming Models. You learn to draw diagrams for software development. It’s hard at first because there’s so much abstract stuff. One day I was taking a really tough midterm with a friend. Halfway through he looked at me and said, “Man, I don’t know. I don’t know. Sorry.” Then he got up and left. He bailed on me halfway through the exam. The professor came over and asked me what happened.

- What happened?
- I don’t know.
- You’ll have to finish on your own.

I looked back down at the exam and said, “I don’t know.” In the end I got lucky, scraped by with a 3.0, and passed the course. The next semester my friend dropped out of the program to become a storyteller.`,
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
      en: `I went to the book fair this year because somebody invited me and even gave me a free ticket. While I was there, my sister texted to ask if I could buy her some colored pencils. She’d seen them the day before but hadn’t had time to buy them. She said they sold them at a pink shop, the biggest one there. I saw a shop that took up almost an entire exhibition hall and thought, “This has to be it. How could it get any bigger?” I went in and asked a salesperson to show me the colored pencils. She looked completely confused, like she was thinking, “Does this guy think he’s at a colored-pencil fair?” Then she said, “We don’t sell those here.” I finally found the pencils in another pink shop that was twice as big.`,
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
      en: `When I was in school, we had an assignment to prerecord a horror-themed radio show for the school to play in October. Basically, we had to make a podcast before podcasts were popular. A friend and I had no idea what to do. After thinking about it for a long time, we decided to interview a famous YouTuber. We interviewed Dross Rotzank. (If you don’t know him, he makes horror videos and was one of the biggest YouTubers in Latin America at the time.) Obviously, I don’t know Dross, so there was no way we could actually interview him. So we downloaded one of his YouTube videos and edited it to make it sound like we were interviewing him live on the air.
Yeah, we were pretty clueless back in school. There might still be a CD of that “interview” lying around somewhere.`,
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
      en: `In school I had to take a class called Multimedia. They taught us the basics of film, radio, and TV. For one assignment we had to do a live broadcast on the school radio station. A classmate and I decided to do ours on how music had evolved. Halfway through the show we played a song that spoke out against God. In walked the religion teacher, telling us to turn it off and asking if we were out of our minds. We very assertively told her, “Miss, this is our class. If you’ll excuse us, we’re busy.” Then we shut the door in her face. Near the end of the show, I remembered that Women’s Day was that week. I turned on the mic and said, “Thanks to everyone listening. We’d like to wish you a happy Women’s Day.” My classmate said, “Women’s Day was two days ago.” So I turned the mic back on and said, “Happy day, retard.” (In Spanish, retrasado means “late” and doubles as the insult.)
They never let me host on the station again.`,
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
      en: `When I was really little, my favorite show was Dragon Ball Z. Well, it still is, but as a kid I was obsessed. Who wasn’t? Everyone in the neighborhood used to get together to watch it. Then we’d go out and play Dragon Ball in the street. We’d scream, and whoever screamed the loudest won. Little me was an anime nerd, so screaming in the street wasn’t enough. I wanted a Goku costume too, but I was broke and couldn’t buy one. So I took a roll of tape, stuck it around my wrists, and painted it with correction fluid to give it some color. That afternoon I was a hit because I had Goku wristbands. When my mom got home that night, I was so excited to show her my wristbands. She got mad because I’d wasted my sister’s school supplies. After that, I wasn’t allowed to watch Dragon Ball anymore. They said it was the devil’s work.`,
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
      en: `The other day I was showing a classmate how to use AI to change the style of pictures. She suggested trying to turn one into a 3D animation. I uploaded a photo of myself leaning against a pole in a park, and the AI immediately turned me into a girl. My very mature friend started telling me I looked beautiful. Gorgeous, even.
So I guess I’m a redhead with a crossed eye now.`,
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
      en: `The other day I got to university and went straight to the bathroom because I had a terrible cold. I’d rushed out of the house without any tissues. When you’ve got a cold, that’s the worst. Your nose is running and you’ve got nothing to wipe it with. So I grabbed a bit of toilet paper, but then I thought, “I’m going to need more of this to get through the day. This cold is brutal.” I started taking as much as I could. Just then another student walked in and stared at me. Neither of us said a word. I was scared because somebody had stolen the soap from that bathroom the week before. I thought the same security guard might walk in and think I’d done that too.

Ever since then I’ve been afraid the guard will see me and say, “There goes the guy who stole a roll of toilet paper.”`,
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
      en: `In my first semester at university, I went to the bathroom one day. Nothing unusual. When I was done, I came out and saw the security guard. He looked at me and said, “Hey, kid, did you see a bottle of soap when you went in?”

- No. (I was already nervous, thinking he suspected I’d stolen it.)

The guy went to the other bathroom and shouted, “There’s no soap here either!” Then he got on his walkie-talkie and said, “Juan, somebody stole the soap again. That’s the third time this week.”`,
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
      en: `The other day I was really focused on studying English on Duolingo. (Duolingo isn’t sponsoring this video, though they should.) A friend came up and said hello, and I replied,
“Hi, Duolingo. How are you?”
My friend looked at me, a little surprised. Then he sat down and said,
“Did you do your lesson today, or do I have to go kidnap your dog?”`,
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
      en: `Back in school I had a crush on a friend. I went over to her house every so often, mostly because I’d become friends with her brother. One day we ended up alone in her living room, and she told me her mom was really strict.

- My mom doesn’t like me being home alone with a boy.
- I’m a boy, and we’re alone.
- Oh, you’re fine. You’re basically the gay friend.`,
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
      en: `Here in Colombia we have a corn-based alcoholic drink called chicha. And, funny enough, there’s also an Indigenous people called the Muisca, or the Chibcha, with a b.
I used to teach math, and somehow we got to talking about traditional foods in Latin America, especially in Colombia. At one point I asked my students,

- Hey, have you guys ever tried chibcha?
- What?
- Yeah, chibcha. That drink they make from corn.
- Sir, that’s called chicha.

Everybody started laughing. After that they kept calling me “Profe Chibcha.”`,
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
