/* ============================================================
   PREGUNTAS NORMALES DEL VOLCÁN (las de tu tablón de Canva)
   tema: "geo" geosfera · "atm" atmósfera · "hidro" hidrosfera · "bio" biosfera
   origen: "silvia" = tuya, tal cual la tenías.
   Casilla -> { p: pregunta, r: respuesta }
   Copiadas tal cual de tu "tablón de preguntas", salvo dos erratas
   (hidrofera -> hidrosfera; "determinado" -> "determinada").
   Las respuestas que ponen "Respuesta abierta" las valoras tú.
   ============================================================ */
window.PREGUNTAS = {
  1: { tema: "geo", origen: "silvia", p: "¿Qué es la cristalización?", r: "El proceso de formación de los cristales" },
  2: { tema: "geo", origen: "silvia", p: "¿Qué mineral es el más duro según la escala de Mohs?", r: "Diamante" },
  3: { tema: "geo", origen: "silvia", p: "¿Qué es el magma?", r: "Roca fundida en el interior de la Tierra" },
  4: { tema: "geo", origen: "silvia", p: "¿Cuál es la capa más interna de la Tierra?", r: "El núcleo interno" },
  5: { tema: "geo", origen: "silvia", p: "¿Cuál es la capa más delgada de la Tierra?", r: "La corteza" },
  6: { tema: "geo", origen: "silvia", p: "El mármol es una roca _____________ que se forma a partir de la caliza", r: "metamórfica" },
  7: { tema: "geo", origen: "silvia", p: "Cuando una roca se forma a partir de otra, ocurriendo sólo transformaciones en estado sólido es una roca:", r: "metamórfica" },
  8: { tema: "atm", origen: "silvia", p: "¿Qué es la atmósfera?", r: "Conjunto de gases que envuelve a la Tierra" },
  9: { tema: "geo", origen: "silvia", p: "Una roca que se forma a partir del magma que se enfría lentamente en el interior terrestre es", r: "roca plutónica" },
  10: { tema: "geo", origen: "silvia", p: "¿En qué estado se encuentra el núcleo interno?", r: "sólido" },
  11: { tema: "geo", origen: "silvia", p: "¿Qué característica tiene el planeta Tierra gracias a que su núcleo interno sea como una bola metálica?", r: "El campo magnético" },
  12: { tema: "geo", origen: "nosotros", p: "¿Cómo se llama la parte sólida de la Tierra, formada por rocas y minerales?", r: "La geosfera" },
  13: { tema: "geo", origen: "silvia", p: "La pumita es una roca…", r: "Ígnea o volcánica (vale cualquiera de las dos)" },
  14: { tema: "geo", origen: "silvia", p: "¿Cómo varía la temperatura conforme nos adentramos en el interior terrestre?", r: "Aumenta" },
  15: { tema: "geo", origen: "silvia", p: "¿En qué estado se encuentra el manto?", r: "Semisólido" },
  16: { tema: "geo", origen: "nosotros", p: "Los principales componentes del planeta Tierra son el oxígeno, el magnesio, el hierro y el…", r: "Silicio" },
  17: { tema: "geo", origen: "silvia", p: "¿Qué roca tiene los cristales de mayor tamaño; una volcánica o una plutónica?", r: "Plutónica" },
  18: { tema: "geo", origen: "silvia", p: "¿Cuál es la capa más estrecha del planeta Tierra?", r: "la Corteza" },
  19: { tema: "geo", origen: "silvia", p: "Di una roca sedimentaria y un uso que tenga.", r: "Respuesta abierta" },
  20: { tema: "atm", origen: "nosotros", p: "¿Qué gas de la atmósfera retiene el calor y produce el efecto invernadero?", r: "El dióxido de carbono (CO2)" },
  21: { tema: "geo", origen: "silvia", p: "Una roca que se forma a partir de los sedimentos es una", r: "sedimentaria" },
  22: { tema: "geo", origen: "silvia", p: "Dime 3 minerales y sus usos", r: "Respuesta abierta" },
  23: { tema: "geo", origen: "silvia", p: "¿Qué tipo de roca tiene a veces sus minerales ordenadas en bandas?", r: "Roca Metamórfica" },
  24: { tema: "geo", origen: "silvia", p: "Una roca que se forma a partir del enfriamiento del magma en superficie es una....", r: "roca ígnea volcánica" },
  25: { tema: "geo", origen: "silvia", p: "Dime una roca sedimentaria y su uso", r: "Respuesta abierta" },
  26: { tema: "geo", origen: "silvia", p: "Dime una roca metamórfica y su uso", r: "Respuesta abierta" },
  27: { tema: "geo", origen: "silvia", p: "Dime 3 características que se tienen en cuenta al clasificar los minerales", r: "color, exfoliación, dureza, densidad, raya, magnetismo y brillo" },
  28: { tema: "geo", origen: "silvia", p: "Un mineral ha de estar en estado sólido, ser inorgánico y... di una característica más", r: "tener una composición química determinada, origen natural y aspecto cristalino" },
  29: { tema: "geo", origen: "silvia", p: "¿En qué estado se encuentra el núcleo externo?", r: "líquido" },
  30: { tema: "geo", origen: "silvia", p: "¿Qué tipo de roca es el granito?", r: "Roca ígnea plutónica" },
};

/* ============================================================
   PREGUNTAS NORMALES DE ATMÓSFERA, nivel 1º ESO (versión «este año»)
   origen: "nosotros" = redactadas por el asistente. REVÍSALAS.
   Tus 30 preguntas son casi todas de geosfera (27 de geosfera,
   1 de atmósfera, 1 de hidrosfera y 1 de biosfera), así que se
   añaden estas para que el nivel normal tenga más o menos mitad
   geosfera y mitad atmósfera.
   Cuando un alumno/a de nivel normal elige una casilla, sale al
   azar una pregunta normal que aún no haya salido, alternando
   geosfera y atmósfera. El número de casilla ya no decide la pregunta.
   ============================================================ */
window.PREGUNTAS_ATMOSFERA = [
  { tema: "atm", origen: "nosotros", p: "¿Cuál es el gas principal de la atmósfera?", r: "El nitrógeno" },
  { tema: "atm", origen: "nosotros", p: "Nombra las capas de la atmósfera, de abajo arriba.", r: "Troposfera, estratosfera, mesosfera, termosfera y exosfera" },
  { tema: "atm", origen: "nosotros", p: "¿En qué capa de la atmósfera vivimos?", r: "En la troposfera" },
  { tema: "atm", origen: "nosotros", p: "Al subir en la troposfera, la temperatura…", r: "Disminuye" },
  { tema: "atm", origen: "nosotros", p: "¿Cómo se llama el aire en movimiento?", r: "Viento" },
  { tema: "atm", origen: "nosotros", p: "¿Qué gas del aire necesitamos para respirar?", r: "El oxígeno" },
  { tema: "atm", origen: "nosotros", p: "¿Qué gas toman las plantas para la fotosíntesis?", r: "El dióxido de carbono" },
  { tema: "atm", origen: "nosotros", p: "¿Cómo se forman las nubes?", r: "Por condensación del vapor de agua" },
  { tema: "atm", origen: "nosotros", p: "Nombra tres formas de precipitación.", r: "Lluvia, nieve y granizo" },
  { tema: "atm", origen: "nosotros", p: "¿Qué diferencia hay entre tiempo atmosférico y clima?", r: "Tiempo: un momento concreto; clima: muchos años" },
  { tema: "atm", origen: "nosotros", p: "¿Qué aparato mide la temperatura?", r: "El termómetro" },
  { tema: "atm", origen: "nosotros", p: "¿Qué es la presión atmosférica?", r: "La fuerza del aire sobre la superficie" },
  { tema: "atm", origen: "nosotros", p: "¿Por qué se produce el viento?", r: "Por diferencias de presión y temperatura" },
  { tema: "atm", origen: "nosotros", p: "Nombra dos gases contaminantes de la atmósfera.", r: "CO2 y monóxido de carbono" },
  { tema: "atm", origen: "nosotros", p: "¿Podemos vivir sin efecto invernadero?", r: "No. Es imprescindible para la vida; lo malo es su aumento" },
  { tema: "atm", origen: "nosotros", p: "¿Dónde está la capa de ozono y de qué nos protege?", r: "En la estratosfera; de los rayos ultravioleta" },
  { tema: "atm", origen: "nosotros", p: "¿Qué gas destruye la capa de ozono?", r: "Los CFC" },
  { tema: "atm", origen: "nosotros", p: "Nombra dos actividades humanas que contaminan la atmósfera.", r: "El tráfico y las industrias" },
];

/* Cómo se reparten los temas en una partida (los tres niveles):
   "equilibrado" -> se alternan geosfera y atmósfera (mitad y mitad)
   "azar"        -> al azar entre las que no han salido
   Cualquier pregunta que no sea de geosfera ni de atmósfera
   (hidrosfera, biosfera) cuenta como geosfera para el reparto. */
window.REPARTO_TEMAS = "equilibrado";
