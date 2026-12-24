// Los sonidos del catalán, para la pestaña Sonidos: lo que el español no tiene, o escribe de otra manera.
//   th: la escritura; name: una palabra clave con ese sonido, y rom su guía; kind: la clase;
//   sound: el sonido, corto; say: lo que explica el narrador; example: otra palabra {th, rom, en};
//   also: otras escrituras del mismo sonido; same: suena igual que…; note: una nota
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sonidos 1 · Las vocales',
        items: [
          S('vowel', 'a', 'casa', 'KA-za', 'a apagada', 'si no lleva la fuerza, la a se apaga: la boca casi cerrada, como el the del inglés', ex('hola', 'Ò-la', 'hola'), { mark: ['casa:3-4', 'hola:3-4'] }),
          S('vowel', 'e', 'mare', 'MA-ra', 'a apagada', 'la e sin fuerza suena igual que la a apagada: pare, padre, y mare, madre, terminan las dos en ese sonido', ex('pare', 'PA-ra', 'padre'), { mark: ['mare:3-4', 'pare:3-4'] }),
          S('vowel', 'o', 'dormir', 'dur-MI', 'u', 'la o sin fuerza suena u: dormir se dice durmí', ex('comprar', 'kum-PRA', 'comprar'), { mark: ['dormir:1-2', 'comprar:1-2'] }),
          S('vowel', 'è', 'cafè', 'ka-FÈ', 'e abierta', 'con la rayita hacia atrás, la e se dice con la boca más abierta que en español', ex('què', 'kè', 'qué'), { mark: ['cafè:3-4', 'què:2-3'] }),
          S('vowel', 'é', 'bé', 'be', 'e cerrada', 'con la rayita hacia adelante es la e del español, y hasta un poco más cerrada', ex('també', 'tam-BE', 'también'), { mark: ['bé:1-2', 'també:4-5'] }),
          S('vowel', 'ò', 'això', 'a-SHÒ', 'o abierta', 'una o con la boca muy abierta, a medio camino hacia la a', ex('però', 'pa-RÒ', 'pero'), { mark: ['això:3-4', 'però:3-4'] }),
        ],
      },
      {
        key: 'buzz', title: 'Sonidos 2 · Los que zumban',
        items: [
          S('consonant', 's', 'casa', 'KA-za', 'z', 'una sola s entre vocales zumba, como una abeja: zzz', ex('rosa', 'RRÒ-za', 'rosa'), { mark: ['casa:2-3', 'rosa:2-3'] }),
          S('consonant', 'ss', 'passar', 'pa-SA', 's', 'dos eses no zumban: es la s de siempre', ex('missa', 'MI-sa', 'misa'), { mark: ['passar:2-4', 'missa:2-4'] }),
          S('consonant', 'ç', 'plaça', 'PLA-sa', 's', 'la ce con colita, la ce trencada, es una s', ex('començar', 'ku-man-SA', 'empezar'), { mark: ['plaça:3-4', 'començar:5-6'] }),
          S('consonant', 'j', 'jo', 'zhò', 'zh', 'la jota no es jota: es la y de los argentinos, o la j del francés', ex('ajuda', 'a-ZHU-da', 'ayuda'), { mark: ['jo:0-1', 'ajuda:1-2'] }),
          S('consonant', 'g', 'Girona', 'zhi-RO-na', 'zh', 'la g antes de e o i suena igual que esa jota', ex('germà', 'zhar-MA', 'hermano'), { note: 'antes de a, o, u es la g de gato', mark: ['Girona:0-1', 'germà:0-1'] }),
        ],
      },
      {
        key: 'shh', title: 'Sonidos 3 · x, ix, tj, ig',
        items: [
          S('consonant', 'x', 'panxa', 'PAN-sha', 'sh', 'la x suele sonar sh, como al pedir silencio', ex('marxar', 'mar-SHA', 'irse'), { note: 'en palabras como taxi y Mèxic suena ks', mark: ['panxa:3-4', 'marxar:3-4'] }),
          S('consonant', 'ix', 'baixo', 'BA-shu', 'sh', 'después de una vocal se escribe ix, y la i no se oye', ex('caixer', 'ka-SHE', 'cajero'), { mark: ['baixo:2-4', 'caixer:2-4'] }),
          S('consonant', 'tj', 'platja', 'PLA-dzha', 'dzh', 'es la j de John', ex('metge', 'ME-dzha', 'médico'), { also: ['tg'], mark: ['platja:3-5', 'metge:2-4'] }),
          S('consonant', 'ig', 'mig', 'mich', 'ch', 'al final de la palabra, ig suena ch: mig es mich', ex('vaig', 'bach', 'voy'), { mark: ['mig:1-3', 'vaig:2-4'] }),
          S('consonant', 'tx', 'cotxe', 'KO-cha', 'ch', 'tx es nuestra ch', ex('dutxa', 'DU-cha', 'ducha, regadera'), { mark: ['cotxe:2-4', 'dutxa:2-4'] }),
        ],
      },
      {
        key: 'l-and-n', title: 'Sonidos 4 · ll, l·l, ny, qu',
        items: [
          S('consonant', 'll', 'vull', 'bull', 'll antigua', 'no es una y: pega la lengua ancha al paladar y di li muy rápido. También va al final', ex('llibre', 'LLI-bra', 'libro'), { mark: ['vull:2-4', 'llibre:0-2'] }),
          S('consonant', 'l·l', 'pel·lícula', 'pa-LI-ku-la', 'l', 'dos eles con un punto en medio, la ela geminada: suenan como una l', ex('al·lèrgic', 'a-LÈR-zhik', 'alérgico'), { mark: ['pel·lícula:2-5', 'al·lèrgic:1-4'] }),
          S('consonant', 'ny', 'any', 'añ', 'ñ', 'ny es la ñ, y puede ir al final', ex('lluny', 'lluñ', 'lejos'), { mark: ['any:1-3', 'lluny:3-5'] }),
          S('consonant', 'qu', 'què', 'kè', 'k', 'antes de e o i es k, como en español', ex('aquí', 'a-KI', 'aquí'), { note: 'pero antes de a sí se oye la u: quan suena kuan', mark: ['què:0-2', 'aquí:1-3'] }),
        ],
      },
      {
        key: 'silent', title: 'Sonidos 5 · Los finales',
        items: [
          S('final', 'r', 'carrer', 'ka-RRE', 'muda', 'la r al final casi nunca se dice: carrer es carré, y dinar es diná', ex('dinar', 'di-NA', 'comer'), { note: 'sí se oye en mar, car y per', mark: ['carrer:5-6', 'dinar:4-5'] }),
          S('final', 't', 'molt', 'mol', 'muda', 'la t después de n o l se calla: molt es mol, content es cuntén', ex('content', 'kun-TEN', 'contento'), { mark: ['molt:3-4', 'content:6-7'] }),
          S('final', 'd', 'fred', 'frèt', 't', 'la d del final suena t', ex('retard', 'rra-TART', 'retraso'), { mark: ['fred:3-4', 'retard:5-6'] }),
          S('final', 'h', 'hola', 'Ò-la', 'muda', 'la h es muda, como en español', ex('hora', 'Ò-ra', 'hora'), { mark: ['hola:0-1', 'hora:0-1'] }),
          S('final', 'v', 'vi', 'bi', 'b', 'en Barcelona, la v y la b suenan igual, como en español', ex('vuit', 'buit', 'ocho'), { note: 'en Valencia y en Mallorca, muchos sí las distinguen', mark: ['vi:0-1', 'vuit:0-1'] }),
        ],
      },
    ],
  };
})();
