// El idioma que enseña esta app: catalán central, explicado en español. Todo lo que el motor (app.js)
// necesita saber del catalán está aquí. El narrador habla español; las voces hablan catalán.
(function () {
  const api = {
    code: 'ca',
    bcp47: 'ca-ES',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'catalán',
    dir: 'ltr',
    // Las dos personas de cada conversación (las voces Enric y Joana de Microsoft, hasta que las
    // grabaciones de un hablante nativo las reemplacen).
    speakers: { male: 'Marc', female: 'Laia' },
    testPhrase: "hola, com estàs?",
    // Lo que no es parte de una palabra: se quedan las letras con sus tildes, el apóstrofo (l'aigua), el guion (vint-i-un) y el punto de la l·l.
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿ'·-]/g,
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿ]/,
    // La guía de pronunciación: una por palabra, en letras del español, con las sílabas separadas por
    // guiones y la sílaba fuerte en mayúsculas (bona tarda: BÒ-na TAR-da).
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin tildes, mayúsculas ni puntuación.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"·-]/g, ''),
    syncUrl: 'https://aprende-catalan-sync.businessempire767.workers.dev',

    // Sonidos: qué letras de `text` hacen el sonido de la tarjeta `it`, para resaltarlas (it.th, y sus
    // otras escrituras en it.also).
    part(it, text) {
      const on = [...text].map(() => false);
      // cada tarjeta trae marcadas las letras de sus palabras: 'casa:3-4' (app/letters.js: mark)
      const m = (it.mark || []).find(k => k.startsWith(text + ':'));
      if (m) { const [a, b] = m.slice(text.length + 1).split('-').map(Number); for (let i = a; i < b; i++) on[i] = true; return on; }
      for (const s of [it.th, ...(it.also || [])]) {
        const i = text.toLowerCase().indexOf(s);
        if (i >= 0) { for (let k = 0; k < s.length; k++) on[i + k] = true; return on; }
      }
      return on;
    },
    // La pestaña Sonidos: los sonidos que el español no tiene, o escribe de otra manera.
    letters: {
      tab: 'Sonidos',
      kinds: { vowel: 'vocal', consonant: 'escritura', final: 'al final' },
      intro: k => 'Este sonido se dice así:',
      ask: k => '¿Cómo se dice este sonido?',
      which: k => '¿Qué letras hacen este sonido? Imagínalas.',
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} sonidos, unos pocos nuevos en cada ronda`,
      spoken: false,            // el nombre de la tarjeta es una palabra clave: "suena como" muestra la escritura
      today: 'Cinco minutos con los sonidos del catalán.',
    },

    // Formas que cambian:
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
