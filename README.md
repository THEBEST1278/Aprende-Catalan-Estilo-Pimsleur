# Aprende catalán de oído

*Català d'oïda*

Un curso de **catalán central** gratis, explicado en español, que se aprende **escuchando y hablando, sin
tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla español; las voces
hablan catalán. Como el catalán
se parece tanto al español, el curso entrena desde la primera semana **lo que cambia**: las vocales que se apagan,
la *s* que zumba, la *ll* al final de la palabra, el pasado con *vaig*, y los falsos amigos. Es el catalán central, el
de Barcelona y Girona; se entiende también en Valencia, las Baleares y Andorra.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Sonidos.** Los sonidos del catalán, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Una guía de pronunciación con letras del español,** con la sílaba fuerte en mayúsculas: *bona tarda* es
  *BÒ-na TAR-da*, *si us plau* es *si us plau*. *È* y *Ò* son la e y la o con la boca más abierta; *z* zumba como
  una abeja; *sh* es la de pedir silencio; *zh* es la y de Argentina; *dzh* es la j de John; *ll* es la ll
  antigua, nunca una y.
- **Sonidos:** tarjetas en 5 grupos: las vocales, los que zumban, x/ix/tj/ig, ll/l·l/ny/qu y los finales.
- **Escuchar › Sonidos difíciles:** pares como *deu / Déu*, *casa / caça*, *xoc / joc*, *fil / fill*.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta de la palabra muestra cómo se dice y qué
  significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (catalán → español, entrena el oído) y *¿Cómo se dice…?* (español → catalán, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Marc y Laia ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** *Sol, solet*, *El gegant del pi*, *El noi de la mare*, *Els Segadors* y el Salmo 23.
- **Familias de palabras:** cómo pasa una palabra del español al catalán (-ción → *-ció*, ll- → *pl-*, -ch- → *-it*), las que
  vienen del náhuatl, y los falsos amigos.

### Las voces

Las voces son las voces neuronales de Microsoft, Enric (aquí Marc) y Joana (Laia), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **38 unidades (A1 y A2)**: 418 frases, 38 conversaciones, frases nuevas para escuchar, 5 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del catalán
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          los sonidos, para la pestaña Sonidos
app/tones.js            los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        de dónde vienen las palabras, las familias y los falsos amigos
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('want-tea', 'quisiera un té', 'voldria un te', 'bul-DRI-a un te', 'El té se escribe sin acento: [te|te].'),
```

Y luego:

```sh
pip install edge-tts
node tools/check_course.js          # errores: palabras sin guía, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
