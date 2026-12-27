// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [catalán, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["obert", "u-BÈRT", "Abierto"],
    ["avui tancat", "a-BUI tan-KAT", "Cerrado hoy"],
    ["sortida", "sur-TI-da", "Salida"],
    ["lavabo", "la-BA-bu", "Baño"],
    ["farmàcia", "far-MA-si-a", "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Marta se presenta", kind: "Una presentación", lines: [
    ["hola! em dic Marta.", "Ò-la! am dik MAR-ta.", "¡Hola! Me llamo Marta."],
    ["visc a Barcelona.", "bisk a bar-sa-LO-na.", "Vivo en Barcelona."],
    ["tinc trenta anys i soc professora.", "tink TREN-ta añs i sok pru-fa-SO-ra.", "Tengo treinta años y soy maestra."],
    ["estic casada i tinc dos fills.", "as-TIK ka-ZA-da i tink dos fills.", "Estoy casada y tengo dos hijos."],
    ["m'agrada la música.", "ma-GRA-da la MU-zi-ka.", "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Marta?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["hola! perdó, faig tard.", "Ò-la! par-DO, fach tart.", "¡Hola! Perdón, voy tarde."],
    ["plou molt.", "plou mol.", "Está lloviendo mucho."],
    ["soc a l'autobús.", "sok a lau-tu-BUS.", "Estoy en el autobús."],
    ["en deu minuts soc al cafè.", "an dèu mi-NUTS sok al ka-FÈ.", "Llego al café en diez minutos."],
    ["tinc molta gana! fins després!", "tink MOL-ta GA-na! fins das-PRES!", "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["si us plau, ves al mercat.", "si us plau, bes al mar-KAT.", "Por favor, ve al mercado."],
    ["necessitem pa, llet i ous.", "na-sa-si-TEM pa, llet i òus.", "Necesitamos pan, leche y huevos."],
    ["i un quilo de tomàquets.", "i un KI-lu da tu-MA-kats.", "Y un kilo de tomates."],
    ["no compris peix: és massa car.", "no KOM-pris pesh: es MA-sa kar.", "No compres pescado: es demasiado caro."],
    ["gràcies! fins aquesta nit.", "GRA-si-as! fins a-KES-ta nit.", "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Gerona", kind: "Un mensaje", lines: [
    ["hola! ara soc a Girona.", "Ò-la! A-ra sok a zhi-RO-na.", "¡Hola! Ahora estoy en Gerona."],
    ["és el primer cop que vinc aquí, i és molt bonic.", "es al pri-ME kòp ka bink a-KI, i es mol bu-NIK.", "Es mi primera vez aquí, y es muy bonito."],
    ["ahir vaig anar al museu.", "a-I bach a-NA al mu-ZÈU.", "Ayer fui al museo."],
    ["el menjar és molt bo, i és barat.", "al man-ZHA es mol bò, i es ba-RAT.", "La comida es muy buena y es barata."],
    ["demà plourà, així que em quedo a l'hotel.", "da-MA plou-RA, a-SHI ka am KE-du a lu-TÈL.", "Mañana va a llover, así que me quedo en el hotel."],
    ["et trobo a faltar!", "at TRÒ-bu a fal-TA!", "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["hola, amor! com estàs avui?", "Ò-la, a-MOR! kom as-TAS a-BUI?", "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["la teva mare diu que tens febre.", "la TE-ba MA-ra diu ka tens FE-bra.", "Tu mamá dice que tienes fiebre."],
    ["pren te i dorm molt.", "pren te i dorm mol.", "Toma té y duerme mucho."],
    ["demà no vagis a la feina.", "da-MA no BA-zhis a la FEI-na.", "No vayas al trabajo mañana."],
    ["prego per tu.", "PRE-gu par tu.", "Estoy orando por ti."],
    ["que et milloris! que Déu et beneeixi!", "ka at mi-LLO-ris! ka deu at ba-na-È-shi!", "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["un dia, la Laia va anar al mercat.", "un DI-a, la LA-ia ba a-NA al mar-KAT.", "Un día, Laia fue al mercado."],
    ["de sobte va dir: \"on és la meva cartera?\"", "da SOP-ta ba di: \"on es la ME-ba kar-TE-ra?\"", "De repente dijo: «¿Dónde está mi billetera?»."],
    ["estava molt preocupada.", "as-TA-ba mol pra-u-ku-PA-da.", "Estaba muy preocupada."],
    ["un home va dir: \"és la seva cartera?\"", "un Ò-ma ba di: \"es la SE-ba kar-TE-ra?\"", "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"sí! gràcies!\", va dir la Laia.", "\"si! GRA-si-as!\", ba di la LA-ia.", "«¡Sí! ¡Gracias!», dijo Laia."],
    ["al final estava contenta. \"gràcies a Déu!\"", "al fi-NAL as-TA-ba kun-TEN-ta. \"GRA-si-as a deu!\"", "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Laia?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
