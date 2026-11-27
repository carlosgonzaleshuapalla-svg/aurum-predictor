/* Aurum Predictor · guías programadas (lote de diciembre de 2026). Las usa tools/contenido.js.
   Todas las cifras de los ejemplos son cálculos aritméticos que se pueden repetir con una calculadora (se indica cuando son ilustrativos);
   lo que afirma el modelo sale de st, igual que en el resto del sitio. Nada promete ganancias. */
const A = (slug, txt) => `<a href="../${slug}/" style="text-decoration:underline">${txt}</a>`;
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

module.exports = [
  {
    slug: 'valor-esperado-que-es-y-como-se-calcula', published: '2026-12-01',
    title: 'Valor esperado (EV): qué es, cómo se calcula y por qué no garantiza ganar',
    desc: 'El valor esperado resume en un número si una cuota paga lo suficiente según tu estimación. Aprende la fórmula, un ejemplo paso a paso y por qué una jugada con EV positivo puede perder igual.',
    rel: ['que-es-la-cuota-justa', 'margen-de-la-casa'],
    body: () => `
<p>El <b>valor esperado</b> (EV, por <i>expected value</i>) es el resultado promedio de una jugada si pudieras repetirla muchísimas veces. No dice qué pasará en una apuesta concreta: dice qué pasaría <b>en promedio</b> si tu estimación de la probabilidad fuera correcta.</p>
<h2>La fórmula</h2>
<p><b>EV por cada sol apostado = probabilidad × cuota − 1</b></p>
<p>Es la misma cuenta que «ganancia si aciertas × probabilidad de acertar − pérdida si fallas × probabilidad de fallar», pero simplificada. Si el resultado es positivo, la cuota paga más de lo que tu estimación considera justo; si es negativo, paga menos.</p>
<h2>Un ejemplo con números</h2>
<p>Supón que estimas que un equipo tiene un 40 % de ganar. Su cuota justa es 1 ÷ 0,40 = 2,50. Ahora mira dos casas distintas:</p>
<table class="tbl"><thead><tr><th>Cuota de la casa</th><th class="r">Cuenta</th><th class="r">EV por sol</th><th>Lectura</th></tr></thead><tbody>
<tr><td>2,70</td><td class="r">0,40 × 2,70 − 1</td><td class="r">+0,08</td><td>Paga más que la cuota justa</td></tr>
<tr><td>2,30</td><td class="r">0,40 × 2,30 − 1</td><td class="r">−0,08</td><td>Paga menos que la cuota justa</td></tr></tbody></table>
<p>Con S/ 100 y cuota 2,70 verifícalo a mano: en el 40 % de los casos ganas S/ 170 de ganancia; en el 60 % pierdes S/ 100. Promedio: 0,40 × 170 − 0,60 × 100 = 68 − 60 = <b>+S/ 8</b> por cada S/ 100 apostados.</p>
<h2>Por qué un EV positivo no garantiza ganar</h2>
<p>El EV es un promedio de muchas repeticiones, y tú solo ves unas pocas. Con el ejemplo anterior (40 % de acierto, cuota 2,70), en 10 jugadas necesitas acertar al menos 4 para no perder dinero (con 4 aciertos cobras 10,8 por cada 10 apostados). La probabilidad de lograrlo es de alrededor de <b>62 %</b>. Es decir, aun con la ventaja a favor, <b>cerca de 4 de cada 10 tandas de 10 jugadas terminarían en pérdida</b>. Y con solo una jugada, la probabilidad de perderla es del 60 %.</p>
<h2>Los tres errores más comunes</h2>
<ul>
<li><b>Creer en tu probabilidad como si fuera un hecho.</b> El EV depende por completo de la probabilidad que le pongas. Si el 40 % real fuera 35 %, la cuota 2,70 daría 0,35 × 2,70 − 1 = −0,055: la ventaja desaparece. Lee la guía de ${A('calibracion-por-que-un-modelo-sobreestima', 'calibración')}.</li>
<li><b>Elegir siempre la cuota más alta entre muchas.</b> Entre muchas casas y mercados, lo que parece «valor» a menudo es solo ruido o un error de la estimación. Cuanto más buscas, más falsas ventajas encuentras.</li>
<li><b>Olvidar el margen.</b> La cuota que ves ya incluye el margen de la casa; mira ${A('margen-de-la-casa', 'esta guía')}.</li>
</ul>
<h2>Cómo lo usa Aurum Predictor</h2>
<p>En la pestaña «Mis cuotas» puedes escribir la cuota que ves en tu casa y el sitio la compara con la probabilidad del modelo o del mercado y te muestra el EV. Es una referencia de lectura, no una recomendación: un EV positivo es una estimación sujeta a error.</p>`,
  },
  {
    slug: 'como-quitar-el-margen-a-las-cuotas', published: '2026-12-03',
    title: 'Cómo quitar el margen a las cuotas y obtener la probabilidad que ve el mercado',
    desc: 'Las probabilidades implícitas de una casa suman más de 100 %: la diferencia es su margen. Aprende a quitarlo con un ejemplo de 1X2 y a ver cuánto cambia según el método.',
    rel: ['como-leer-cuotas-decimales', 'margen-de-la-casa'],
    body: () => `
<p>Si conviertes las tres cuotas de un partido (local, empate, visita) en probabilidades y las sumas, casi nunca da 100 %. Da más. Ese exceso es el <b>margen de la casa</b>, y hay que quitarlo antes de usar esas cuotas como estimación de lo que el mercado cree.</p>
<h2>Paso 1: pasar cada cuota a probabilidad implícita</h2>
<p>Probabilidad implícita = 1 ÷ cuota. Con las cuotas 1,80 · 3,60 · 4,50:</p>
<table class="tbl"><thead><tr><th>Resultado</th><th class="r">Cuota</th><th class="r">1 ÷ cuota</th></tr></thead><tbody>
<tr><td>Local</td><td class="r">1,80</td><td class="r">55,56 %</td></tr>
<tr><td>Empate</td><td class="r">3,60</td><td class="r">27,78 %</td></tr>
<tr><td>Visita</td><td class="r">4,50</td><td class="r">22,22 %</td></tr>
<tr><td><b>Suma</b></td><td class="r"></td><td class="r"><b>105,56 %</b></td></tr></tbody></table>
<p>El exceso, 5,56 puntos, es el margen (a veces llamado «overround»). Esa es la ventaja incorporada de la casa.</p>
<h2>Paso 2: repartir ese exceso</h2>
<p>Hay varias formas de quitarlo. La más simple es la <b>proporcional</b>: dividir cada probabilidad entre la suma (1,0556).</p>
<table class="tbl"><thead><tr><th>Resultado</th><th class="r">Proporcional</th><th class="r">Método de la potencia</th></tr></thead><tbody>
<tr><td>Local</td><td class="r">52,63 %</td><td class="r">53,74 %</td></tr>
<tr><td>Empate</td><td class="r">26,32 %</td><td class="r">25,84 %</td></tr>
<tr><td>Visita</td><td class="r">21,05 %</td><td class="r">20,41 %</td></tr></tbody></table>
<p>El <b>método de la potencia</b> eleva cada probabilidad implícita a un exponente (aquí ≈ 1,056) y lo ajusta hasta que sumen 100 %. Reparte el margen de forma distinta: el proporcional asume que la casa recarga todos los resultados por igual; el de la potencia asume que recarga más a los resultados poco probables (el empate y la visita), porque en ellos es donde la casa suele esconder más margen. Es el método que usa Aurum Predictor (${A('../metodologia', 'ver metodología')}).</p>
<h2>Qué conclusión sacar</h2>
<ul>
<li>La diferencia entre métodos es pequeña en partidos parejos y crece cuando hay un favorito claro o un resultado muy improbable.</li>
<li>La probabilidad «sin margen» es la mejor estimación pública de lo que cree el mercado, pero sigue siendo una estimación.</li>
<li>Si tu casa suma 105,56 % y otra suma 103 %, la segunda te cobra menos. Compara casas por su margen total, no solo por una cuota suelta.</li>
</ul>
<p>Cálculo para repetir: suma las tres cuotas invertidas. Cuanto más cerca de 100 %, menos margen cobra esa casa en ese mercado.</p>`,
  },
  {
    slug: 'como-leer-un-backtest-sin-enganarte', published: '2026-12-08',
    title: 'Cómo leer un backtest sin engañarte: muestra, margen de error y trampas comunes',
    desc: 'Un porcentaje de acierto sin tamaño de muestra no dice nada. Aprende cuánto margen de error tiene cada cifra, qué es mirar el futuro y por qué importa comparar con una referencia simple.',
    rel: ['calibracion-por-que-un-modelo-sobreestima', 'por-que-fallan-los-favoritos-azar-y-deportes'],
    body: (st) => `
<p>Un <b>backtest</b> es una prueba: tomar el modelo y comprobar cuánto habría acertado en partidos del pasado. Es la mejor forma de saber si un método sirve, pero también una de las más fáciles de usar mal. Esta guía enseña a leer la prueba que mostramos y cualquier otra que veas por ahí.</p>
<h2>1. El tamaño de la muestra manda</h2>
<p>Un acierto de 50 % medido en 100 partidos no es igual de fiable que uno medido en 10.000. El margen de error aproximado (intervalo del 95 %) de un porcentaje cercano al 50 % es:</p>
<table class="tbl"><thead><tr><th class="r">Partidos</th><th class="r">Margen de error (±)</th></tr></thead><tbody>
<tr><td class="r">100</td><td class="r">9,8 puntos</td></tr>
<tr><td class="r">1.000</td><td class="r">3,1 puntos</td></tr>
<tr><td class="r">10.000</td><td class="r">1,0 punto</td></tr></tbody></table>
<p>Fórmula: 1,96 × √(0,25 ÷ n). Con 100 partidos, un «54 % de acierto» es perfectamente compatible con que el verdadero valor sea 50 %. Por eso, cuando veas un pronosticador presumir de rachas en pocas jugadas, desconfía. En nuestra prueba de goles, por ejemplo, se miden ${fmt(st.goals.n)} partidos de fútbol, y aun así miramos el resultado por liga con cautela, porque algunas ligas tienen muchos menos.</p>
<h2>2. «Mirar el futuro» invalida todo</h2>
<p>La trampa más grave es usar, para predecir un partido, información que no existía todavía (por ejemplo, calcular la fuerza de un equipo con resultados posteriores a ese partido). Entonces el modelo «acierta» por hacer trampa. Una prueba honesta es <b>hacia adelante</b>: para cada fecha, el modelo solo conoce lo anterior. Así se hace la prueba de este sitio, y así lo explicamos en la ${A('../metodologia', 'metodología')}.</p>
<h2>3. Sobreajuste: el modelo que se aprendió la prueba</h2>
<p>Si pruebas 50 variantes del modelo y te quedas con la que mejor acertó en el pasado, esa mejor cifra está inflada: parte de su éxito es suerte. La defensa es ajustar con una parte de los datos y comprobar con otra que no se tocó. En Aurum Predictor un ajuste solo se aplica si mejora <b>fuera de muestra</b>.</p>
<h2>4. Compara siempre con una referencia simple</h2>
<p>Un 52 % en un deporte donde «gana siempre el local» ya acierta 51 % no es una gran hazaña. Por eso la tabla de la metodología muestra al lado del acierto del modelo una referencia simple. Si no se supera la referencia, el modelo no aporta.</p>
<h2>5. Acertar no es ganar dinero</h2>
<p>Acertar mucho con cuotas bajas (por ejemplo, «más de 1.5 goles») deja poco o nada de ganancia, como explica ${A('mas-de-1-5-goles-por-que-paga-poco', 'esta guía')}. Para saber si un método sería rentable hay que comparar contra las cuotas reales y descontar el margen, y aun así el resultado de una prueba pasada no garantiza el futuro.</p>
<h2>Lista rápida para cualquier pronosticador</h2>
<ul>
<li>¿Cuántas jugadas hay? ¿Cuánto es el margen de error?</li>
<li>¿La prueba fue hacia adelante o mirando el futuro?</li>
<li>¿Se comparó con una referencia simple?</li>
<li>¿Se muestran también los fallos, o solo las rachas buenas?</li>
<li>¿Usa cuotas reales, con margen incluido?</li>
</ul>`,
  },
  {
    slug: 'falacia-del-apostador-y-rachas-de-perdidas', published: '2026-12-10',
    title: 'La falacia del apostador y las rachas: por qué perder varias veces seguidas es normal',
    desc: 'Una racha de pérdidas no significa que «ya toca ganar» ni que el método falle. Con cálculos simples vemos qué tan probable es una racha larga aunque todo sea azar.',
    rel: ['juego-responsable-senales-y-ayuda', 'valor-esperado-que-es-y-como-se-calcula'],
    body: () => `
<p>Después de perder cinco veces seguidas, mucha gente piensa «ahora sí me toca». Ese razonamiento tiene nombre: la <b>falacia del apostador</b>. Es la creencia de que el azar «compensa» lo ocurrido antes. No lo hace.</p>
<h2>Los eventos independientes no tienen memoria</h2>
<p>Una moneda que salió cara cinco veces sigue teniendo 50 % de salir cara la próxima. Con partidos de fútbol pasa lo mismo: que tu jugada anterior haya fallado no cambia la probabilidad de la siguiente. Aumentar la apuesta para «recuperar» se basa justo en esta falacia y es una de las formas más rápidas de perder dinero.</p>
<h2>Las rachas largas son más comunes de lo que parece</h2>
<p>Mira qué tan probable es que, solo por azar, aparezca una racha larga de pérdidas. Son cálculos exactos sobre secuencias independientes:</p>
<table class="tbl"><thead><tr><th>Situación</th><th class="r">Probabilidad de al menos una racha así</th></tr></thead><tbody>
<tr><td>Moneda justa, 20 lanzamientos, 5 seguidos iguales de «perder»</td><td class="r">≈ 25 %</td></tr>
<tr><td>Moneda justa, 100 lanzamientos, 8 pérdidas seguidas</td><td class="r">≈ 17 %</td></tr>
<tr><td>40 % de acierto, 100 jugadas, 6 pérdidas seguidas</td><td class="r">≈ 87 %</td></tr>
<tr><td>40 % de acierto, 100 jugadas, 10 pérdidas seguidas</td><td class="r">≈ 20 %</td></tr></tbody></table>
<p>Es decir: si juegas con un 40 % de acierto, en 100 jugadas es casi seguro que tendrás una racha de 6 pérdidas seguidas, y una de 10 ocurre en una de cada cinco tandas. No es mala suerte excepcional: es lo esperable.</p>
<h2>Qué implica para quien apuesta</h2>
<ul>
<li><b>Una racha mala no prueba que el método falle</b>, igual que una racha buena no prueba que funcione. Hacen falta muchos datos (mira ${A('como-leer-un-backtest-sin-enganarte', 'cómo leer un backtest')}).</li>
<li><b>No aumentes la apuesta para recuperar.</b> Es la decisión más cara de todas.</li>
<li><b>Define de antemano cuánto puedes perder</b> y no lo cambies en caliente. Una racha larga es justo cuando la cabeza decide peor.</li>
<li>Si notas que apuestas para recuperar o que no puedes parar, revisa las señales y los recursos de ayuda de la guía de ${A('juego-responsable-senales-y-ayuda', 'juego responsable')}.</li>
</ul>
<p>Las apuestas son solo para mayores de 18 años y con dinero que puedas perder. Esta guía es informativa y no recomienda apostar.</p>`,
  },
  {
    slug: 'por-que-el-empate-es-tan-dificil-de-predecir', published: '2026-12-15',
    title: 'Por qué el empate es tan difícil de predecir en fútbol (con números)',
    desc: 'El empate casi nunca es el resultado más probable, y aun así ocurre con frecuencia. Con el modelo de Poisson vemos cuánto varía su probabilidad según los goles esperados de cada equipo.',
    rel: ['como-se-calculan-los-goles-con-poisson', 'como-leer-cuotas-decimales'],
    body: () => `
<p>En un partido de fútbol hay tres resultados, pero no valen lo mismo para un modelo. Victoria local y victoria visitante pueden ser claramente más o menos probables. El <b>empate</b>, en cambio, rara vez destaca: casi nunca es el resultado más probable, y aun así sucede una buena parte de las veces. Por eso «predecir empates» es tan difícil.</p>
<h2>Cuánto vale el empate según los goles esperados</h2>
<p>Con el modelo de Poisson (mira ${A('como-se-calculan-los-goles-con-poisson', 'cómo funciona')}) podemos calcular la probabilidad de empate si conocemos los goles esperados de cada equipo. Estos son ejemplos ilustrativos calculados con la fórmula, sin la corrección de marcadores bajos:</p>
<table class="tbl"><thead><tr><th>Goles esperados (local – visita)</th><th>Tipo de partido</th><th class="r">Probabilidad de empate</th></tr></thead><tbody>
<tr><td>1,0 – 1,0</td><td>Parejo y de pocos goles</td><td class="r">≈ 31 %</td></tr>
<tr><td>1,3 – 1,3</td><td>Parejo, goles normales</td><td class="r">≈ 26 %</td></tr>
<tr><td>1,5 – 1,1</td><td>Ligera ventaja local</td><td class="r">≈ 26 %</td></tr>
<tr><td>2,0 – 0,8</td><td>Favorito claro</td><td class="r">≈ 20 %</td></tr>
<tr><td>2,6 – 0,6</td><td>Favorito muy superior</td><td class="r">≈ 13 %</td></tr></tbody></table>
<h2>Tres lecciones</h2>
<ul>
<li><b>El empate «se esconde» en partidos parejos y de pocos goles.</b> Cuanto más bajo es el total de goles esperados, más sube el empate (el 0–0 y el 1–1 pesan mucho).</li>
<li><b>Su probabilidad se mueve poco</b> entre un partido parejo y uno con ligera ventaja (26 % en ambos casos): una predicción de «empate» rara vez supera a «gana el local» o «gana la visita», por eso casi nunca se elige como pronóstico.</li>
<li><b>No hay un «equipo de empates» fiable.</b> Que un equipo haya empatado varias veces seguidas no hace más probable su próximo empate; más bien es ruido (mira la guía de ${A('falacia-del-apostador-y-rachas-de-perdidas', 'rachas')}).</li>
</ul>
<h2>Qué hacer con esto como lector</h2>
<p>Si en la pantalla de un partido ves 40 % local, 28 % empate y 32 % visita, el empate no es el pronóstico, pero tampoco es «imposible»: casi 3 de cada 10 veces ocurriría. Por eso el sitio muestra las tres probabilidades y marca los partidos parejos como «pareja / poco fiable». Y por eso la cuota del empate casi nunca es «un regalo»: suele cobrar un margen mayor (mira ${A('como-quitar-el-margen-a-las-cuotas', 'cómo quitar el margen')}).</p>
<p>Nota: los porcentajes de la tabla son un ejemplo del modelo, no una estadística de una liga concreta; la frecuencia real de empates cambia entre ligas y temporadas.</p>`,
  },
  {
    slug: 'por-que-se-mueven-las-cuotas-antes-del-partido', published: '2026-12-17',
    title: 'Por qué se mueven las cuotas antes del partido y qué te dice ese movimiento',
    desc: 'Las cuotas cambian por información nueva, por el dinero apostado y por la gestión de riesgo de la casa. Aprende a traducir un cambio de cuota en probabilidad y a no sobreinterpretarlo.',
    rel: ['como-comparar-casas-de-apuestas-peru', 'como-leer-cuotas-decimales'],
    body: () => `
<p>Si miras la cuota de un partido por la mañana y de nuevo una hora antes del inicio, probablemente cambió. No es capricho: hay razones concretas, y entenderlas evita sacar conclusiones equivocadas.</p>
<h2>Las tres causas principales</h2>
<ul>
<li><b>Información nueva.</b> Una lesión, una alineación sorpresa, un cambio de entrenador o el clima. Si se sabe que un jugador clave no juega, la probabilidad de su equipo baja y su cuota sube.</li>
<li><b>El dinero que entra.</b> Si mucha gente apuesta por un resultado, la casa puede bajar su cuota para equilibrar su exposición. A veces el movimiento refleja información de apostadores profesionales; otras, solo el entusiasmo del público.</li>
<li><b>La gestión de riesgo de cada casa.</b> Cada casa ajusta según lo que ya tiene apostado y según lo que hacen las demás. Por eso las cuotas de casas distintas no son idénticas y se mueven a ritmos distintos.</li>
</ul>
<h2>Traducir el cambio a probabilidad</h2>
<p>Un cambio de cuota es más fácil de entender como un cambio de probabilidad implícita (1 ÷ cuota). Ejemplo: una cuota que baja de 2,10 a 1,95.</p>
<table class="tbl"><thead><tr><th>Momento</th><th class="r">Cuota</th><th class="r">Probabilidad implícita</th></tr></thead><tbody>
<tr><td>Mañana</td><td class="r">2,10</td><td class="r">47,6 %</td></tr>
<tr><td>Una hora antes</td><td class="r">1,95</td><td class="r">51,3 %</td></tr></tbody></table>
<p>El mercado pasó de ver ese resultado como «poco menos de la mitad» a «poco más de la mitad»: casi 4 puntos de diferencia. Eso es un movimiento relevante; uno de 2,10 a 2,08 casi no cambia nada (47,6 % a 48,1 %).</p>
<h2>La cuota de cierre suele ser la más informada</h2>
<p>La última cuota antes del inicio concentra casi toda la información disponible, por eso los analistas la usan como referencia. Una cuota temprana que luego mejora o empeora te dice si «vio» la información antes o después que el mercado. No es una garantía de acierto: el favorito con cuota de cierre baja aun así pierde con frecuencia, como explica ${A('por-que-fallan-los-favoritos-azar-y-deportes', 'esta guía')}.</p>
<h2>Cómo usarlo bien</h2>
<ul>
<li>No persigas cuotas: que una cuota baje no significa que «ya hay que apostar» ni que sea tarde.</li>
<li>Compara siempre varias casas y tu propia estimación; la guía de ${A('como-comparar-casas-de-apuestas-peru', 'comparar casas')} explica qué mirar además de la cuota.</li>
<li>En Aurum Predictor, las cuotas de casas se actualizan cada 8 horas, por lo que <b>no reflejan el movimiento de último minuto</b>. Siempre confirma en la casa antes de decidir.</li>
</ul>`,
  },
  {
    slug: 'sistema-elo-como-se-pronostican-otros-deportes', published: '2026-12-22',
    title: 'El sistema Elo: cómo se pronostican baloncesto, tenis y otros deportes',
    desc: 'Elo asigna un puntaje a cada equipo o jugador y lo actualiza tras cada partido. Aprende la fórmula, cuánto sube y baja un puntaje con ejemplos y los límites del método.',
    rel: ['por-que-fallan-los-favoritos-azar-y-deportes', 'calibracion-por-que-un-modelo-sobreestima'],
    body: () => `
<p>El sistema <b>Elo</b> se creó para clasificar jugadores de ajedrez y hoy se usa en muchísimos deportes. Aurum Predictor lo emplea en baloncesto, béisbol, fútbol americano, hockey, tenis y MMA, mientras que el fútbol usa un modelo de goles (mira la ${A('../metodologia', 'metodología')}). La idea es simple: cada equipo o competidor tiene un puntaje; el que gana, lo sube; el que pierde, lo baja.</p>
<h2>De puntajes a probabilidad</h2>
<p>La probabilidad de que A gane a B depende solo de la diferencia de puntajes:</p>
<p><b>P(A gana) = 1 ÷ (1 + 10<sup>−(RA − RB) ÷ 400</sup>)</b></p>
<table class="tbl"><thead><tr><th class="r">Diferencia de puntaje</th><th class="r">Probabilidad del mejor</th></tr></thead><tbody>
<tr><td class="r">0</td><td class="r">50 %</td></tr>
<tr><td class="r">100</td><td class="r">64 %</td></tr>
<tr><td class="r">200</td><td class="r">76 %</td></tr></tbody></table>
<h2>Cómo se actualiza el puntaje</h2>
<p>Después de cada partido: <b>nuevo puntaje = puntaje + K × (resultado − esperado)</b>, donde «resultado» vale 1 si ganas y 0 si pierdes, y K es cuánto reacciona el sistema. Ejemplo ilustrativo con K = 20 (cada deporte usa su propio valor):</p>
<table class="tbl"><thead><tr><th>Caso</th><th class="r">Cambio de puntaje</th></tr></thead><tbody>
<tr><td>Ganar a un rival igual (esperado 0,50)</td><td class="r">+10,0</td></tr>
<tr><td>Ganar siendo favorito al 76 %</td><td class="r">+4,8</td></tr>
<tr><td>Perder siendo favorito al 76 %</td><td class="r">−15,2</td></tr></tbody></table>
<p>Lo importante: <b>una sorpresa mueve mucho el puntaje; un resultado esperado, casi nada.</b> Así, con el tiempo, los puntajes se acercan a la fuerza real de cada equipo. Aurum Predictor, además, tiene en cuenta el margen de victoria y la ventaja de local según el deporte.</p>
<h2>Fortalezas</h2>
<ul>
<li>Es transparente: con solo resultados y fechas se puede reproducir.</li>
<li>Funciona con pocos datos y se adapta solo a los cambios de nivel.</li>
<li>En deportes de uno contra uno (tenis, MMA) es una referencia sólida.</li>
</ul>
<h2>Límites que debes conocer</h2>
<ul>
<li><b>No sabe de lesiones, descansos ni alineaciones.</b> Si el mejor jugador de un equipo no juega, Elo no se entera.</li>
<li><b>Con pocos partidos es poco fiable.</b> Por eso el sitio acerca la probabilidad al 50 % y marca el partido como poco fiable.</li>
<li><b>Predice mejor donde el azar pesa menos.</b> Un puntaje alto da más ventaja en baloncesto que en béisbol, donde hasta el mejor equipo pierde con frecuencia.</li>
<li>Siempre se compara con una referencia simple y con el mercado (mira ${A('como-leer-un-backtest-sin-enganarte', 'cómo leer un backtest')}).</li>
</ul>`,
  },
  {
    slug: 'como-llevar-un-registro-de-tus-jugadas', published: '2026-12-24',
    title: 'Cómo llevar un registro de tus jugadas y medir si estás ganando o perdiendo de verdad',
    desc: 'Casi nadie sabe cuánto ha ganado o perdido en realidad. Aprende qué anotar, cómo calcular el rendimiento (yield) y cómo comparar tu cuota con la de cierre, con un ejemplo numérico.',
    rel: ['valor-esperado-que-es-y-como-se-calcula', 'juego-responsable-senales-y-ayuda'],
    body: () => `
<p>Quien apuesta suele recordar los aciertos y olvidar los fallos. Por eso la mayoría cree que le va mejor de lo que le va. La solución es aburrida y poderosa: <b>llevar un registro</b>. Esta guía explica qué anotar y cómo leerlo, sin recomendar que apuestes.</p>
<h2>Qué anotar en cada jugada</h2>
<ul>
<li>Fecha, partido y mercado (resultado final, más/menos de 2.5, etc.).</li>
<li>Casa, cuota y monto apostado.</li>
<li>La probabilidad que estimabas y de dónde salió (el modelo, tu propia opinión, el mercado).</li>
<li>Resultado y ganancia o pérdida en soles.</li>
<li>La cuota de cierre (la última antes del partido), si la puedes ver.</li>
</ul>
<h2>Las cuentas que importan</h2>
<p><b>Ganancia neta</b> = lo que cobraste − lo que apostaste. <b>Rendimiento (yield)</b> = ganancia neta ÷ total apostado. Ejemplo de cinco jugadas de S/ 20:</p>
<table class="tbl"><thead><tr><th>#</th><th class="r">Cuota</th><th>Resultado</th><th class="r">Cobro</th><th class="r">Neto</th></tr></thead><tbody>
<tr><td>1</td><td class="r">1,90</td><td>Acierto</td><td class="r">38,0</td><td class="r">+18,0</td></tr>
<tr><td>2</td><td class="r">2,40</td><td>Fallo</td><td class="r">0</td><td class="r">−20,0</td></tr>
<tr><td>3</td><td class="r">1,60</td><td>Acierto</td><td class="r">32,0</td><td class="r">+12,0</td></tr>
<tr><td>4</td><td class="r">3,10</td><td>Fallo</td><td class="r">0</td><td class="r">−20,0</td></tr>
<tr><td>5</td><td class="r">2,00</td><td>Fallo</td><td class="r">0</td><td class="r">−20,0</td></tr></tbody></table>
<p>Total apostado: S/ 100. Total cobrado: S/ 70. Neto: <b>−S/ 30</b>. Rendimiento: −30 ÷ 100 = <b>−30 %</b>. Aunque aciertas 2 de 5 (40 %), pierdes dinero, porque las cuotas de los aciertos fueron bajas. Mira cómo el porcentaje de acierto solo no dice nada sin las cuotas.</p>
<h2>Compara tu cuota con la de cierre</h2>
<p>Si sueles conseguir cuotas mejores que la de cierre, es una señal de que lees bien la información (aunque a corto plazo pierdas). Si siempre las consigues peores, es probable que llegues tarde o que el mercado sepa más que tú. Es un indicador más estable que el resultado de pocas jugadas (por qué se mueven las cuotas: ${A('por-que-se-mueven-las-cuotas-antes-del-partido', 'esta guía')}).</p>
<h2>Cómo interpretar el registro</h2>
<ul>
<li>Con pocas jugadas, <b>no saques conclusiones</b>: el margen de error es enorme (${A('como-leer-un-backtest-sin-enganarte', 'mira por qué')}).</li>
<li>Calcula el total que has puesto, no solo lo que «has recuperado». Un registro honesto incluye todo el dinero.</li>
<li>Si el registro muestra pérdidas sostenidas y estás tentado a apostar más para compensar, detente y revisa la guía de ${A('juego-responsable-senales-y-ayuda', 'juego responsable')}.</li>
</ul>
<p>Las apuestas son solo para mayores de 18 años y con dinero que puedas perder. Esta guía es informativa y no es una recomendación.</p>`,
  },
];
