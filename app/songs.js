// Las canciones: solo letras libres de derechos (canciones tradicionales y un versículo de la Biblia).
//   sections: líneas con th (catalán), rom (guía), en (significado) y gloss: pares [español, catalán]
//   words: las palabras clave, que se enseñan primero y también entran en Palabras
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'sol-solet', title: 'Sol, solet', titleEn: 'Sol, solet', artist: 'Tradicional · una canción infantil',
    source: 'https://www.youtube.com/results?search_query=Sol%2C%20solet%20can%C3%A7%C3%B3%20catalana', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Los niños llaman al sol cuando hace frío. La más corta, para empezar.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'sol, solet', rom: 'sòl, su-LET', en: 'sol, solecito',
          gloss: [['sol', 'sol'], ['solecito', 'solet']] },
        { th: 'vine\'m a veure, vine\'m a veure', rom: 'BI-nam a BEU-ra, BI-nam a BEU-ra', en: 'ven a verme, ven a verme',
          gloss: [['ven', 'vine\'m'], ['a', 'a'], ['ver', 'veure']] },
        { th: 'sol, solet', rom: 'sòl, su-LET', en: 'sol, solecito',
          gloss: [['sol', 'sol'], ['solecito', 'solet']] },
        { th: 'vine\'m a veure, que tinc fred', rom: 'BI-nam a BEU-ra, ka tink frèt', en: 'ven a verme, que tengo frío',
          gloss: [['ven', 'vine\'m'], ['ver', 'veure'], ['que', 'que'], ['tengo', 'tinc'], ['frío', 'fred']] },
      ] },
    ],
    words: [
      { id: 'sol-solet-1', en: 'el solecito', th: 'solet', rom: 'su-LET' },
      { id: 'sol-solet-2', en: 'ven a verme', th: 'vine\'m a veure', rom: 'BI-nam a BEU-ra' },
    ],
  },
  {
    id: 'gegant-del-pi', title: 'El gegant del pi', titleEn: 'El gegant del pi', artist: 'Tradicional · una danza de gigantes',
    source: 'https://www.youtube.com/results?search_query=El%20gegant%20del%20pi%20can%C3%A7%C3%B3%20catalana', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'En las fiestas de cada pueblo bailan gigantes de cartón. Este es el gigante del pino, que baila por el camino, y el de la ciudad, que baila por la azotea.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'el gegant del pi', rom: 'al zha-GAN dal pi', en: 'el gigante del pino',
          gloss: [['el', 'el'], ['gigante', 'gegant'], ['del', 'del'], ['pino', 'pi']] },
        { th: 'ara balla, ara balla', rom: 'A-ra BA-lla, A-ra BA-lla', en: 'ahora baila, ahora baila',
          gloss: [['ahora', 'ara'], ['baila', 'balla']] },
        { th: 'el gegant del pi', rom: 'al zha-GAN dal pi', en: 'el gigante del pino',
          gloss: [['el', 'el'], ['gigante', 'gegant'], ['del', 'del'], ['pino', 'pi']] },
        { th: 'ara balla pel camí', rom: 'A-ra BA-lla pel ka-MI', en: 'ahora baila por el camino',
          gloss: [['ahora', 'ara'], ['baila', 'balla'], ['por el', 'pel'], ['camino', 'camí']] },
        { th: 'el gegant de la ciutat', rom: 'al zha-GAN da la siu-TAT', en: 'el gigante de la ciudad',
          gloss: [['el', 'el'], ['gigante', 'gegant'], ['de', 'de'], ['la', 'la'], ['ciudad', 'ciutat']] },
        { th: 'ara balla, ara balla', rom: 'A-ra BA-lla, A-ra BA-lla', en: 'ahora baila, ahora baila',
          gloss: [['ahora', 'ara'], ['baila', 'balla']] },
        { th: 'el gegant de la ciutat', rom: 'al zha-GAN da la siu-TAT', en: 'el gigante de la ciudad',
          gloss: [['el', 'el'], ['gigante', 'gegant'], ['de', 'de'], ['la', 'la'], ['ciudad', 'ciutat']] },
        { th: 'ara balla pel terrat', rom: 'A-ra BA-lla pel ta-RRAT', en: 'ahora baila por la azotea',
          gloss: [['ahora', 'ara'], ['baila', 'balla'], ['por la', 'pel'], ['azotea', 'terrat']] },
      ] },
    ],
    words: [
      { id: 'gegant-del-pi-1', en: 'el gigante', th: 'el gegant', rom: 'al zha-GAN' },
      { id: 'gegant-del-pi-2', en: 'el pino', th: 'el pi', rom: 'al pi', note: [{ en: 'La palabra es corta porque la ene se cayó, como en pa, pan.' }] },
      { id: 'gegant-del-pi-3', en: 'baila', th: 'balla', rom: 'BA-lla' },
      { id: 'gegant-del-pi-4', en: 'el camino', th: 'el camí', rom: 'al ka-MI' },
      { id: 'gegant-del-pi-5', en: 'la azotea', th: 'el terrat', rom: 'al ta-RRAT' },
    ],
  },
  {
    id: 'noi-de-la-mare', title: 'El noi de la mare', titleEn: 'El noi de la mare', artist: 'Villancico tradicional',
    source: 'https://www.youtube.com/results?search_query=El%20noi%20de%20la%20mare%20can%C3%A7%C3%B3%20catalana', sourceLabel: 'Oírla en YouTube', video: '',
    about: '¿Qué le daremos al niño de la madre? Pasas, higos, nueces, aceitunas, miel y requesón. El villancico catalán más querido; la guitarra lo llevó por todo el mundo.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'què li darem al noi de la mare?', rom: 'kè li da-REM al nòi da la MA-ra?', en: '¿qué le daremos al niño de la madre?',
          gloss: [['qué', 'què'], ['le', 'li'], ['daremos', 'darem'], ['al', 'al'], ['niño', 'noi'], ['de', 'de'], ['la', 'la'], ['madre', 'mare']] },
        { th: 'què li darem que li sàpiga bo?', rom: 'kè li da-REM ka li SA-pi-ga bò?', en: '¿qué le daremos que le sepa bueno?',
          gloss: [['qué', 'què'], ['daremos', 'darem'], ['que', 'que'], ['le', 'li'], ['sepa', 'sàpiga'], ['bueno', 'bo']] },
        { th: 'panses i figues i nous i olives', rom: 'PAN-sas i FI-gas i nòus i u-LI-bas', en: 'pasas y higos y nueces y aceitunas',
          gloss: [['pasas', 'panses'], ['y', 'i'], ['higos', 'figues'], ['nueces', 'nous'], ['aceitunas', 'olives']] },
        { th: 'panses i figues i mel i mató', rom: 'PAN-sas i FI-gas i mèl i ma-TO', en: 'pasas y higos y miel y requesón',
          gloss: [['pasas', 'panses'], ['y', 'i'], ['higos', 'figues'], ['miel', 'mel'], ['requesón', 'mató']] },
      ] },
    ],
    words: [
      { id: 'noi-de-la-mare-1', en: 'le daremos', th: 'li darem', rom: 'li da-REM' },
      { id: 'noi-de-la-mare-2', en: 'los higos', th: 'les figues', rom: 'las FI-gas' },
      { id: 'noi-de-la-mare-3', en: 'las aceitunas', th: 'les olives', rom: 'las u-LI-bas' },
      { id: 'noi-de-la-mare-4', en: 'la miel', th: 'la mel', rom: 'la mèl' },
      { id: 'noi-de-la-mare-5', en: 'el requesón', th: 'el mató', rom: 'al ma-TO', note: [{ en: 'La miel con requesón, mel i mató, sigue siendo un postre de todos los restaurantes.' }] },
    ],
  },
  {
    id: 'els-segadors', title: 'Els Segadors', titleEn: 'Els Segadors', artist: 'Himno de Cataluña · Emili Guanyavents, 1899',
    source: 'https://www.youtube.com/results?search_query=Els%20Segadors%20can%C3%A7%C3%B3%20catalana', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Los segadores: el himno de Cataluña, sobre una canción del levantamiento campesino de 1640. Esta es la primera estrofa y el coro.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'Catalunya triomfant', rom: 'ka-ta-LU-ña triun-FAN', en: 'Cataluña triunfante',
          gloss: [['Cataluña', 'Catalunya'], ['triunfante', 'triomfant']] },
        { th: 'tornarà a ser rica i plena!', rom: 'tur-na-RA a se RRI-ka i PLE-na!', en: 'volverá a ser rica y plena',
          gloss: [['volverá', 'tornarà'], ['a', 'a'], ['ser', 'ser'], ['rica', 'rica'], ['y', 'i'], ['plena', 'plena']] },
        { th: 'endarrera aquesta gent', rom: 'an-da-RRE-ra a-KES-ta zhen', en: '¡atrás esta gente',
          gloss: [['atrás', 'endarrera'], ['esta', 'aquesta'], ['gente', 'gent']] },
        { th: 'tan ufana i tan superba!', rom: 'tan u-FA-na i tan su-PÈR-ba!', en: 'tan ufana y tan soberbia!',
          gloss: [['tan', 'tan'], ['ufana', 'ufana'], ['y', 'i'], ['soberbia', 'superba']] },
      ] },
      { name: 'Coro', lines: [
        { th: 'bon cop de falç!', rom: 'bon kòp da fals!', en: '¡buen golpe de hoz!',
          gloss: [['buen', 'bon'], ['golpe', 'cop'], ['de', 'de'], ['hoz', 'falç']] },
        { th: 'bon cop de falç, defensors de la terra!', rom: 'bon kòp da fals, da-fan-SOS da la TÈ-rra!', en: '¡buen golpe de hoz, defensores de la tierra!',
          gloss: [['buen', 'bon'], ['golpe', 'cop'], ['hoz', 'falç'], ['defensores', 'defensors'], ['la', 'la'], ['tierra', 'terra']] },
        { th: 'bon cop de falç!', rom: 'bon kòp da fals!', en: '¡buen golpe de hoz!',
          gloss: [['buen', 'bon'], ['golpe', 'cop'], ['de', 'de'], ['hoz', 'falç']] },
      ] },
    ],
    words: [
      { id: 'els-segadors-1', en: 'volverá', th: 'tornarà', rom: 'tur-na-RA' },
      { id: 'els-segadors-2', en: 'la gente', th: 'la gent', rom: 'la zhen' },
      { id: 'els-segadors-3', en: 'la hoz', th: 'la falç', rom: 'la fals' },
      { id: 'els-segadors-4', en: 'la tierra', th: 'la terra', rom: 'la TÈ-rra' },
    ],
  },
  {
    id: 'salm-23', title: 'El Senyor és el meu pastor', titleEn: 'El Senyor és el meu pastor', artist: 'Salmo 23:1 · muchas melodías',
    source: 'https://www.youtube.com/results?search_query=El%20Senyor%20%C3%A9s%20el%20meu%20pastor%20can%C3%A7%C3%B3%20catalana', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Salmo 23:1: el Señor es mi pastor, nada me falta.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'el Senyor és el meu pastor', rom: 'al sa-ÑO es al mèu pas-TO', en: 'el Señor es mi pastor',
          gloss: [['el', 'el'], ['Señor', 'Senyor'], ['es', 'és'], ['mi', 'meu'], ['pastor', 'pastor']] },
        { th: 'no em manca res', rom: 'no am MAN-ka rres', en: 'no me falta nada',
          gloss: [['no', 'no'], ['me', 'em'], ['falta', 'manca'], ['nada', 'res']] },
      ] },
    ],
    words: [
      { id: 'salm-23-1', en: 'el Señor; señor', th: 'el Senyor', rom: 'al sa-ÑO' },
      { id: 'salm-23-2', en: 'el pastor', th: 'el pastor', rom: 'al pas-TO' },
      { id: 'salm-23-3', en: 'falta', th: 'manca', rom: 'MAN-ka' },
    ],
  },
];

// Las palabras de cada canción son también una unidad de Palabras, con su repaso.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
