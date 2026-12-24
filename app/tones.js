// El catalán no tiene tonos: las herramientas de tonos del motor (del curso de tailandés) quedan apagadas.
// Lo que se usa aquí es SOUNDS, los pares de Escuchar › Sonidos difíciles: palabras que cambian por un solo
// sonido que al oído hispano se le escapa; y KINDS, sus nombres.
//   { key, kind, title, words: [[catalán, guía, significado], ...] }
(function () {
  const SOUNDS = [
    { key: 'open-1', kind: 'open', title: 'e abierta o cerrada', words: [['deu', 'dèu', 'diez'], ['Déu', 'deu', 'Dios']] },
    { key: 'open-2', kind: 'open', title: 'o abierta o cerrada', words: [['dona', 'DÒ-na', 'mujer'], ['dóna', 'DO-na', 'da (escritura antigua)']] },
    { key: 'open-3', kind: 'open', title: 'o abierta o cerrada', words: [['os', 'òs', 'hueso'], ['ós', 'os', 'oso']] },
    { key: 'open-4', kind: 'open', title: 'o abierta o cerrada', words: [['mòlt', 'mòl', 'molido'], ['molt', 'mol', 'muy, mucho']] },
    { key: 'buzz-1', kind: 'buzz', title: 's que zumba o no', words: [['casa', 'KA-za', 'casa'], ['caça', 'KA-sa', 'caza']] },
    { key: 'buzz-2', kind: 'buzz', title: 's que zumba o no', words: [['rosa', 'RRÒ-za', 'rosa'], ['rossa', 'RRO-sa', 'rubia']] },
    { key: 'buzz-3', kind: 'buzz', title: 's que zumba o no', words: [['pesar', 'pa-ZA', 'pesar'], ['passar', 'pa-SA', 'pasar']] },
    { key: 'buzz-4', kind: 'buzz', title: 's que zumba o no', words: [['zel', 'zèl', 'celo'], ['cel', 'sèl', 'cielo']] },
    { key: 'sh-1', kind: 'sh', title: 'sh o s', words: [['baixa', 'BA-sha', 'baja'], ['bassa', 'BA-sa', 'charca']] },
    { key: 'sh-2', kind: 'sh', title: 'sh o ch', words: [['mix', 'mish', 'gatito'], ['mig', 'mich', 'medio']] },
    { key: 'sh-3', kind: 'sh', title: 'sh o zh', words: [['xoc', 'shòk', 'choque'], ['joc', 'zhòk', 'juego']] },
    { key: 'll-1', kind: 'll', title: 'l o ll', words: [['fil', 'fil', 'hilo'], ['fill', 'fill', 'hijo']] },
    { key: 'll-2', kind: 'll', title: 'l o ll', words: [['pèl', 'pèl', 'pelo'], ['pell', 'pell', 'piel']] },
    { key: 'll-3', kind: 'll', title: 'l o ll', words: [['val', 'bal', 'vale'], ['ball', 'ball', 'baile']] },
    { key: 'll-4', kind: 'll', title: 'l o ll', words: [['mal', 'mal', 'mal'], ['mall', 'mall', 'mazo']] },
  ];
  const KINDS = { open: 'Abierta o cerrada', buzz: 'z o s', sh: 'sh y sus vecinas', ll: 'l o ll' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // lo que el motor espera de un idioma con tonos o acento, vacío:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
