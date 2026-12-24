// De dónde vienen las palabras: sale al tocar una palabra en el texto que se ilumina (subrayada con puntos).
//   en: qué significa; parts: sus piezas [catalán, guía, significado]; note: la historia
window.ETYMOLOGY = {
  'adéu': { en: 'adiós', parts: [['a', 'a', 'a'], ['Déu', 'deu', 'Dios']], note: 'Igual que adiós: te encomiendo a Dios.' },
  'dilluns': { en: 'lunes', parts: [['di', 'di', 'día'], ['lluna', 'LLU-na', 'luna']], note: 'El día de la luna. En catalán el día va adelante; en español se perdió.' },
  'dimarts': { en: 'martes', parts: [['di', 'di', 'día'], ['Mart', 'mart', 'Marte']] },
  'dimecres': { en: 'miércoles', parts: [['di', 'di', 'día'], ['Mercuri', 'mar-KU-ri', 'Mercurio']] },
  'dijous': { en: 'jueves', parts: [['di', 'di', 'día'], ['Júpiter', 'ZHU-pi-tar', 'Júpiter']], note: 'Del latín dies Iovis. La misma historia que jueves.' },
  'divendres': { en: 'viernes', parts: [['di', 'di', 'día'], ['Venus', 'BÈ-nus', 'Venus']] },
  'dissabte': { en: 'sábado', parts: [['di', 'di', 'día'], ['sàbat', 'SA-bat', 'sabbat']], note: 'Del hebreo sabbat, el descanso.' },
  'diumenge': { en: 'domingo', parts: [['diumenge', 'diu-MEN-zha', 'del latín dies dominicus, el día del Señor']] },
  'només': { en: 'solo, nada más', parts: [['no', 'no', 'no'], ['més', 'mes', 'más']], note: 'No más. En México decimos igual: nomás.' },
  'potser': { en: 'quizás', parts: [['pot', 'pòt', 'puede'], ['ser', 'se', 'ser']], note: 'Puede ser.' },
  'tomàquet': { en: 'tomate', parts: [['tomàquet', 'tu-MA-kat', 'del náhuatl tomatl']], note: 'La palabra viajó de México a Barcelona, igual que xocolata y cacau.' },
  'benvingut': { en: 'bienvenido', parts: [['ben', 'ben', 'bien'], ['vingut', 'bin-GUT', 'venido']] },
  'benvinguda': { en: 'bienvenida', parts: [['ben', 'ben', 'bien'], ['vinguda', 'bin-GU-da', 'venida']] },
  'migdia': { en: 'mediodía', parts: [['mig', 'mich', 'medio'], ['dia', 'DI-a', 'día']] },
  'paraigua': { en: 'paraguas', parts: [['para', 'PA-ra', 'para, detiene'], ['aigua', 'AI-gua', 'agua']] },
  'passaport': { en: 'pasaporte', parts: [['passa', 'PA-sa', 'pasa'], ['port', 'pòrt', 'puerto']] },
  'perquè': { en: 'porque', parts: [['per', 'par', 'por'], ['què', 'kè', 'qué']], note: 'Separado, per què, es por qué.' },
  'dona': { en: 'mujer, esposa', parts: [['dona', 'DÒ-na', 'del latín domina, señora']], note: 'La misma raíz que doña y dueña.' },
  'germà': { en: 'hermano', parts: [['germà', 'zhar-MA', 'del latín germanus, del mismo germen']], note: 'Hermano viene de la misma palabra; en español, la g se volvió h.' },
  'llibre': { en: 'libro', parts: [['llibre', 'LLI-bra', 'del latín liber']] },
  'esmorzar': { en: 'desayuno', parts: [['esmorzar', 'as-mur-ZA', 'del latín admordere, morder']], note: 'La misma raíz que almorzar: dar un mordisco.' },
  'dinar': { en: 'comer; la comida', parts: [['dinar', 'di-NA', 'del latín disieiunare, dejar el ayuno']], note: '¡La misma palabra que desayunar! En español se quedó en la mañana, y en catalán pasó al mediodía.' },
  'sopar': { en: 'cenar; la cena', parts: [['sopa', 'SO-pa', 'sopa']], note: 'De cuando la cena era una sopa.' },
  'cervesa': { en: 'cerveza', parts: [['cervesa', 'sar-BÈ-za', 'del latín cervesia, y antes del celta']] },
  'Barcelona': { en: 'Barcelona', parts: [['Barcino', 'BAR-si-nu', 'el nombre romano de la ciudad']], note: 'Los romanos fundaron Bàrcino hace unos dos mil años.' },
  'restaurant': { en: 'restaurante', parts: [['restaurar', 'rras-tau-RA', 'restaurar']], note: 'Del francés: un caldo que restaura.' },
  'vegetariana': { en: 'vegetariana', parts: [['vegetal', 'ba-zha-TAL', 'vegetal']] },
  'ostres': { en: '¡híjole!', parts: [['ostra', 'ÒS-tra', 'ostra']], note: 'Se dice ostras para no decir hòstia, la hostia de la misa.' },
};

// Familias: cómo cambian las palabras del español al catalán, y los falsos amigos (Palabras › Familias).
//   { root, en, note, words: [[catalán, guía, significado], ...] }
window.ROOTS = [
  { root: '-ció', en: 'español -ción', note: 'Quita la ene y ya sabes cientos de palabras.', words: [['estació', 'as-ta-si-O', 'estación'], ['habitació', 'a-bi-ta-si-O', 'habitación'], ['informació', 'in-fur-ma-si-O', 'información'], ['cançó', 'kan-SO', 'canción'], ['situació', 'si-tu-a-si-O', 'situación']] },
  { root: '-tat', en: 'español -dad', words: [['ciutat', 'siu-TAT', 'ciudad'], ['veritat', 'ba-ri-TAT', 'verdad'], ['llibertat', 'lli-bar-TAT', 'libertad'], ['universitat', 'u-ni-bar-si-TAT', 'universidad']] },
  { root: 'pl-, cl-, fl-', en: 'español ll-', note: 'El español cambió la pl, la cl y la fl del latín por ll. El catalán las conservó.', words: [['ploure', 'PLOU-ra', 'llover'], ['ple', 'ple', 'lleno'], ['clau', 'klau', 'llave'], ['flama', 'FLA-ma', 'llama (de fuego)'], ['plorar', 'plu-RA', 'llorar']] },
  { root: 'll-', en: 'español l-', note: 'Y donde el español empieza con l, el catalán suele tener ll.', words: [['llibre', 'LLI-bra', 'libro'], ['llet', 'llet', 'leche'], ['lluna', 'LLU-na', 'luna'], ['llengua', 'LLEN-gua', 'lengua'], ['llop', 'llop', 'lobo']] },
  { root: 'f-', en: 'español h-', note: 'El español cambió la f del latín por una h muda.', words: [['fer', 'fe', 'hacer'], ['fill', 'fill', 'hijo'], ['farina', 'fa-RI-na', 'harina'], ['ferro', 'FÈ-rru', 'hierro'], ['formiga', 'fur-MI-ga', 'hormiga']] },
  { root: '-ll-', en: 'español -j-', words: [['fill', 'fill', 'hijo'], ['ull', 'ull', 'ojo'], ['orella', 'u-RE-lla', 'oreja'], ['mirall', 'mi-RALL', 'espejo'], ['consell', 'kun-SELL', 'consejo']] },
  { root: '-it, -et', en: 'español -ch-', note: 'Donde el español tiene ch, el catalán tiene it o et.', words: [['nit', 'nit', 'noche'], ['vuit', 'buit', 'ocho'], ['llet', 'llet', 'leche'], ['fet', 'fet', 'hecho'], ['dret', 'dret', 'derecho']] },
  { root: 'o', en: 'español ue', words: [['porta', 'PÒR-ta', 'puerta'], ['bo', 'bò', 'bueno'], ['nou', 'nòu', 'nuevo; nueve'], ['foc', 'fòk', 'fuego'], ['escola', 'as-KÒ-la', 'escuela'], ['pont', 'pon', 'puente']] },
  { root: 'e', en: 'español ie', words: [['temps', 'tems', 'tiempo'], ['vent', 'ben', 'viento'], ['set', 'sèt', 'siete'], ['terra', 'TÈ-rra', 'tierra'], ['cel', 'sèl', 'cielo'], ['dent', 'den', 'diente']] },
  { root: 'sin la n', en: 'la ene del final se cayó', note: 'Y vuelve en el plural: germà, germans.', words: [['pa', 'pa', 'pan'], ['vi', 'bi', 'vino'], ['bé', 'be', 'bien'], ['demà', 'da-MA', 'mañana'], ['germà', 'zhar-MA', 'hermano'], ['camió', 'ka-mi-O', 'camión']] },
  { root: 'de México', en: 'palabras del náhuatl', note: 'Cruzaron el mar y llegaron al catalán.', words: [['tomàquet', 'tu-MA-kat', 'tomate (tomatl)'], ['xocolata', 'shu-ku-LA-ta', 'chocolate'], ['cacau', 'ka-KAU', 'cacao'], ['alvocat', 'al-bu-KAT', 'aguacate']] },
  { root: '¡Ojo!', en: 'falsos amigos', note: 'Se parecen al español, pero quieren decir otra cosa.', words: [['cama', 'KA-ma', 'pierna'], ['dinar', 'di-NA', 'comer; la comida'], ['sopar', 'su-PA', 'cenar'], ['got', 'gòt', 'vaso'], ['gana', 'GA-na', 'hambre'], ['rentar', 'rran-TA', 'lavar'], ['pujar', 'pu-ZHA', 'subir'], ['vaga', 'BA-ga', 'huelga'], ['llevar-se', 'lla-BAR-sa', 'levantarse'], ['acostar', 'a-kus-TA', 'acercar'], ['cap', 'kap', 'cabeza; ninguno']] },
];
