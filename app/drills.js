// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya sabe. No se enseñan en ningún otro lado ni se repasan. Un grupo por unidad, que se abre
// cuando se aprenden sus palabras. Las respuestas equivocadas son los significados de las otras del grupo.
//   [catalán, guía de pronunciación, significado]
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['bon dia, com estàs?', 'bon DI-a, kom as-TAS?', 'Buenos días, ¿cómo estás?'],
    ['bona tarda, què tal?', 'BÒ-na TAR-da, kè tal?', 'Buenas tardes, ¿qué tal?'],
    ['bé, i tu?', 'be, i tu?', 'Bien, ¿y tú?'],
    ['no, gràcies', 'no, GRA-si-as', 'No, gracias.'],
    ['sí, si us plau', 'si, si us plau', 'Sí, por favor.'],
  ] },
  { unit: 'getting-by', items: [
    ['no parlo bé el català', 'no PAR-lu be al ka-ta-LA', 'No hablo bien catalán.'],
    ['parles una mica de castellà?', 'PAR-las U-na MI-ka da kas-ta-LLA?', '¿Hablas un poco de español?'],
    ['ho entenc una mica', 'u an-TENK U-na MI-ka', 'Entiendo un poco.'],
    ['com es diu això?', 'kom as diu a-SHÒ?', '¿Cómo se dice esto?'],
  ] },
  { unit: 'numbers', items: [
    ['un, dos, tres', 'un, dos, tres', 'Uno, dos, tres.'],
    ['quatre, cinc, sis', 'KUA-tra, sink, sis', 'Cuatro, cinco, seis.'],
    ['set, vuit, nou', 'sèt, buit, nòu', 'Siete, ocho, nueve.'],
    ['tinc vint anys', 'tink bin añs', 'Tengo veinte años.'],
  ] },
  { unit: 'money', items: [
    ['costa vint euros', 'KÒS-ta bin EU-rus', 'Cuesta veinte euros.'],
    ['costa cent euros', 'KÒS-ta sen EU-rus', 'Cuesta cien euros.'],
    ['és massa car per a mi', 'es MA-sa kar par a mi', 'Es demasiado caro para mí.'],
    ['puc pagar en efectiu?', 'puk pa-GA an a-fak-TIU?', '¿Puedo pagar en efectivo?'],
  ] },
  { unit: 'wanting', items: [
    ['voldria un croissant', 'bul-DRI-a un kru-SAN', 'Quisiera un cuernito.'],
    ['no tinc gana', 'no tink GA-na', 'No tengo hambre.'],
    ['tens set?', 'tens sèt?', '¿Tienes sed?'],
    ['no necessito ajuda', 'no na-sa-SI-tu a-ZHU-da', 'No necesito ayuda.'],
  ] },
  { unit: 'questions', items: [
    ['on és el cafè?', 'on es al ka-FÈ?', '¿Dónde está el café?'],
    ['a quina hora obren el museu?', 'a KI-na Ò-ra O-bran al mu-ZÈU?', '¿A qué hora abren el museo?'],
    ['el lavabo està tancat', 'al la-BA-bu as-TA tan-KAT', 'El baño está cerrado.'],
    ['quan tanquen?', 'kuan TAN-kan?', '¿Cuándo cierran?'],
  ] },
  { unit: 'cafe', items: [
    ['dos cafès, si us plau', 'dos ka-FÈS, si us plau', 'Dos cafés, por favor.'],
    ['un tallat a la barra', 'un ta-LLAT a la BA-rra', 'Un cortado en la barra.'],
    ['un altre croissant', 'un AL-tra kru-SAN', 'Otro cuernito.'],
    ['aigua amb gas, si us plau', 'AI-gua am gas, si us plau', 'Agua con gas, por favor.'],
  ] },
  { unit: 'food', items: [
    ['la crema catalana és boníssima', 'la KRE-ma ka-ta-LA-na es bu-NI-si-ma', 'La crema catalana está buenísima.'],
    ['una altra cervesa, si us plau', 'U-na AL-tra sar-BÈ-za, si us plau', 'Otra cerveza, por favor.'],
    ['el pa amb tomàquet és boníssim', 'al pa am tu-MA-kat es bu-NI-sim', 'El pan con tomate está buenísimo.'],
    ['no soc {vegetarià|vegetariana}', 'no sok {ba-zha-ta-ri-A|ba-zha-ta-ri-A-na}', 'No soy {vegetariano|vegetariana}.'],
  ] },
  { unit: 'shopping', items: [
    ['és massa petit', 'es MA-sa pa-TIT', 'Es demasiado pequeño.'],
    ['puc pagar amb targeta al mercat?', 'puk pa-GA am tar-ZHE-ta al mar-KAT?', '¿Puedo pagar con tarjeta en el mercado?'],
    ['mig quilo, si us plau', 'mich KI-lu, si us plau', 'Medio kilo, por favor.'],
    ['quant costa la bossa?', 'kuan KÒS-ta la BO-sa?', '¿Cuánto cuesta la bolsa?'],
  ] },
  { unit: 'directions', items: [
    ['el museu és a la dreta', 'al mu-ZÈU es a la DRE-ta', 'El museo está a la derecha.'],
    ['l\'estació és a l\'esquerra', 'las-ta-si-O es a las-KE-rra', 'La estación está a la izquierda.'],
    ['la plaça és lluny?', 'la PLA-sa es lluñ?', '¿La plaza está lejos?'],
    ['cinc minuts a peu', 'sink mi-NUTS a pèu', 'Cinco minutos a pie.'],
  ] },
  { unit: 'transport', items: [
    ['un bitllet a Tarragona', 'un bi-LLET a ta-rra-GO-na', 'Un boleto a Tarragona.'],
    ['l\'autobús va amb retard', 'lau-tu-BUS ba am rra-TART', 'El autobús viene retrasado.'],
    ['baixo a la propera parada', 'BA-shu a la pru-PE-ra pa-RA-da', 'Me bajo en la próxima parada.'],
    ['quin tren va a Girona?', 'kin tren ba a zhi-RO-na?', '¿Qué tren va a Girona?'],
  ] },
  { unit: 'airport', items: [
    ['he perdut el passaport', 'e par-DUT al pa-sa-PÒRT', 'Perdí el pasaporte.'],
    ['on és la maleta?', 'on es la ma-LE-ta?', '¿Dónde está la maleta?'],
    ['soc aquí tres setmanes', 'sok a-KI tres sam-MA-nas', 'Estoy aquí tres semanas.'],
    ['quin vol va amb retard?', 'kin bòl ba am rra-TART?', '¿Qué vuelo viene retrasado?'],
  ] },
  { unit: 'hotel', items: [
    ['el wifi no funciona', 'al UI-fi no fun-si-O-na', 'El wifi no funciona.'],
    ['la clau és a l\'habitació', 'la klau es a la-bi-ta-si-O', 'La llave está en la habitación.'],
    ['una habitació per dues nits', 'U-na a-bi-ta-si-O par DU-as nits', 'Una habitación por dos noches.'],
    ['a quina hora és l\'esmorzar?', 'a KI-na Ò-ra es las-mur-ZA?', '¿A qué hora es el desayuno?'],
  ] },
  { unit: 'about-you', items: [
    ['soc {català|catalana}', 'sok {ka-ta-LA|ka-ta-LA-na}', 'Soy {catalán|catalana}.'],
    ['visc a Girona', 'bisk a zhi-RO-na', 'Vivo en Girona.'],
    ['treballo a l\'hotel', 'tra-BA-llu a lu-TÈL', 'Trabajo en el hotel.'],
    ['no estic {casat|casada}', 'no as-TIK {ka-ZAT|ka-ZA-da}', 'No estoy {casado|casada}.'],
  ] },
  { unit: 'family', items: [
    ['tinc un germà', 'tink un zhar-MA', 'Tengo un hermano.'],
    ['tinc una germana', 'tink U-na zhar-MA-na', 'Tengo una hermana.'],
    ['la meva filla té sis anys', 'la ME-ba FI-lla te sis añs', 'Mi hija tiene seis años.'],
    ['els meus avis viuen a Girona', 'als mèus A-bis BIU-an a zhi-RO-na', 'Mis abuelos viven en Girona.'],
  ] },
  { unit: 'free-time', items: [
    ['m\'agrada el cinema', 'ma-GRA-da al si-NE-ma', 'Me gusta el cine.'],
    ['no m\'agrada el futbol', 'no ma-GRA-da al fut-BÒL', 'No me gusta el futbol.'],
    ['anem al mercat?', 'a-NEM al mar-KAT?', '¿Vamos al mercado?'],
    ['t\'agrada cuinar?', 'ta-GRA-da kui-NA?', '¿Te gusta cocinar?'],
  ] },
  { unit: 'days', items: [
    ['avui és dilluns', 'a-BUI es di-LLUNS', 'Hoy es lunes.'],
    ['demà és dissabte', 'da-MA es di-SAP-ta', 'Mañana es sábado.'],
    ['ahir va ser diumenge', 'a-I ba se diu-MEN-zha', 'Ayer fue domingo.'],
    ['ens veiem divendres', 'ans ba-YÈM di-BEN-dras', 'Nos vemos el viernes.'],
  ] },
  { unit: 'time', items: [
    ['són les vuit', 'son las buit', 'Son las ocho.'],
    ['són dos quarts de tres', 'son dos kuarts da tres', 'Son las dos y media.'],
    ['quedem a les set?', 'ka-DEM a las sèt?', '¿Quedamos a las siete?'],
    ['és un quart de deu', 'es un kuart da dèu', 'Son las nueve y cuarto.'],
  ] },
  { unit: 'weather', items: [
    ['avui fa calor', 'a-BUI fa ka-LO', 'Hoy hace calor.'],
    ['demà farà fred', 'da-MA fa-RA frèt', 'Mañana va a hacer frío.'],
    ['avui plou', 'a-BUI plou', 'Hoy está lloviendo.'],
    ['fa vent, però fa sol', 'fa ben, pa-RÒ fa sòl', 'Hace viento, pero hace sol.'],
  ] },
  { unit: 'feelings', items: [
    ['estic molt {cansat|cansada}', 'as-TIK mol {kan-SAT|kan-SA-da}', 'Estoy muy {cansado|cansada}.'],
    ['no estic {trist|trista}', 'no as-TIK {trist|TRIS-ta}', 'No estoy triste.'],
    ['estàs {>content|contenta}?', 'as-TAS {>kun-TEN|kun-TEN-ta}?', '¿Estás {>contento|contenta}?'],
    ['estàs {>preocupat|preocupada}?', 'as-TAS {>pra-u-ku-PAT|pra-u-ku-PA-da}?', '¿Estás {>preocupado|preocupada}?'],
  ] },
  { unit: 'health', items: [
    ['em fa mal el peu', 'am fa mal al pèu', 'Me duele el pie.'],
    ['necessito una farmàcia', 'na-sa-SI-tu U-na far-MA-si-a', 'Necesito una farmacia.'],
    ['no tinc febre', 'no tink FE-bra', 'No tengo fiebre.'],
    ['la meva filla està malalta', 'la ME-ba FI-lla as-TA ma-LAL-ta', 'Mi hija está enferma.'],
  ] },
  { unit: 'faith', items: [
    ['si Déu vol, demà vaig a missa', 'si deu bòl, da-MA bach a MI-sa', 'Si Dios quiere, mañana voy a misa.'],
    ['la missa és a les dotze', 'la MI-sa es a las DO-dza', 'La misa es a las doce.'],
    ['llegeixo la Bíblia cada nit', 'lla-ZHE-shu la BI-bli-a KA-da nit', 'Leo la Biblia cada noche.'],
    ['l\'església és a la plaça', 'las-GLE-zi-a es a la PLA-sa', 'La iglesia está en la plaza.'],
  ] },
  { unit: 'problems', items: [
    ['perdoni, m\'he equivocat de carrer', 'par-DO-ni, me a-ki-bu-KAT da ka-RRE', 'Disculpe, me equivoqué de calle.'],
    ['he perdut la cartera', 'e par-DUT la kar-TE-ra', 'Perdí la cartera.'],
    ['hi ha un problema amb el tren', 'i a un pru-BLE-ma am al tren', 'Hay un problema con el tren.'],
    ['la targeta no funciona', 'la tar-ZHE-ta no fun-si-O-na', 'La tarjeta no funciona.'],
  ] },
  { unit: 'past', items: [
    ['dilluns vam anar al cinema', 'di-LLUNS bam a-NA al si-NE-ma', 'El lunes fuimos al cine.'],
    ['ahir vaig comprar un llibre', 'a-I bach kum-PRA un LLI-bra', 'Ayer compré un libro.'],
    ['avui no he dormit bé', 'a-BUI no e dur-MIT be', 'Hoy no dormí bien.'],
    ['has vist la pel·lícula?', 'as bist la pa-LI-ku-la?', '¿Viste la película?'],
  ] },
  { unit: 'plans', items: [
    ['demà vaig a la platja', 'da-MA bach a la PLA-dzha', 'Mañana voy a la playa.'],
    ['aquesta nit vaig al cinema', 'a-KES-ta nit bach al si-NE-ma', 'Esta noche voy al cine.'],
    ['què fas aquesta nit?', 'kè fas a-KES-ta nit?', '¿Qué haces esta noche?'],
    ['la setmana que ve vaig a Mèxic', 'la sam-MA-na ka be bach a MÈK-sik', 'La próxima semana voy a México.'],
  ] },
  { unit: 'must', items: [
    ['cal pagar en efectiu', 'kal pa-GA an a-fak-TIU', 'Hay que pagar en efectivo.'],
    ['haig de comprar un bitllet', 'ach da kum-PRA un bi-LLET', 'Tengo que comprar un boleto.'],
    ['cal agafar el metro', 'kal a-ga-FA al ME-tru', 'Hay que tomar el metro.'],
    ['no vull treballar demà', 'no bull tra-ba-LLA da-MA', 'No quiero trabajar mañana.'],
  ] },
  { unit: 'already', items: [
    ['mai no llegeixo a la nit', 'mai no lla-ZHE-shu a la nit', 'Nunca leo en la noche.'],
    ['encara no he sopat', 'an-KA-ra no e su-PAT', 'Todavía no he cenado.'],
    ['sempre sopo a les nou', 'SEM-pra SO-pu a las nòu', 'Siempre ceno a las nueve.'],
    ['de vegades plou', 'da ba-GA-das plou', 'A veces llueve.'],
  ] },
];
