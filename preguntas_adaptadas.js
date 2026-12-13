/* ============================================================
   BANCOS DE PREGUNTAS ADAPTADAS  (geosfera y atmósfera)
   Dos bancos con LAS MISMAS preguntas:
     primaria2   -> etiqueta "Adaptada con opciones":
                    las opciones para elegir van dentro del enunciado.
     primaria45  -> etiqueta "Adaptada sin opciones":
                    las mismas preguntas, sin las opciones; respuesta corta.

   Formato: { tema: "geo" o "atm", p: "pregunta", r: "respuesta que ves tú" }
   "tema" solo sirve para saber el reparto; no se enseña en ningún sitio.
   Cuando un alumno/a adaptado elige un número, sale al azar una
   pregunta de su banco que aún no haya salido. Si el banco se agota,
   se mezclan otra vez todas menos la última que salió.
   ============================================================ */
window.BANCOS_ADAPTADOS = {

  primaria2: {
    etiqueta: "Adaptada con opciones",
    ejemplo: false,
    preguntas: [
      { tema: "geo", p: "¿Cómo se llama la capa más externa de la Tierra? Corteza, manto o núcleo", r: "La corteza" },
      { tema: "geo", p: "¿Cómo se llama la capa que está en el centro de la Tierra? Corteza, manto o núcleo", r: "El núcleo" },
      { tema: "geo", p: "¿Qué capa está entre la corteza y el núcleo? El manto, la atmósfera o la hidrosfera", r: "El manto" },
      { tema: "geo", p: "¿En qué estado está el manto? Sólido, semisólido o gaseoso", r: "Semisólido" },
      { tema: "geo", p: "¿Cuál es la capa más fina de la Tierra? La corteza, el manto o el núcleo", r: "La corteza" },
      { tema: "geo", p: "¿Qué es el magma? Roca fundida, agua o aire", r: "Roca fundida" },
      { tema: "geo", p: "¿Por dónde sale la lava de un volcán? Por el cráter, por las raíces o por las nubes", r: "Por el cráter" },
      { tema: "geo", p: "¿Qué es un terremoto? Un temblor del suelo, una lluvia muy fuerte o un viento muy fuerte", r: "Un temblor del suelo" },
      { tema: "geo", p: "¿Las rocas están formadas por minerales? Sí o no", r: "Sí" },
      { tema: "geo", p: "Las montañas, los valles y las llanuras son formas del… ¿relieve, clima o aire?", r: "Relieve" },
      { tema: "atm", p: "¿Qué es la atmósfera? La capa de gases que rodea la Tierra, el agua de los mares o el conjunto de seres vivos", r: "La capa de gases que rodea la Tierra" },
      { tema: "atm", p: "¿Cuál es el gas que hay en mayor cantidad en el aire? Nitrógeno, oxígeno o dióxido de carbono", r: "Nitrógeno" },
      { tema: "atm", p: "¿Qué gas del aire necesitamos para respirar? Oxígeno, nitrógeno o helio", r: "Oxígeno" },
      { tema: "atm", p: "¿De qué están hechas las nubes? De gotitas de agua o cristales de hielo, de humo o de arena", r: "De gotitas de agua o cristales de hielo" },
      { tema: "atm", p: "La lluvia, la nieve y el granizo caen de las nubes. Se llaman… ¿precipitaciones, erupciones o terremotos?", r: "Precipitaciones" },
      { tema: "atm", p: "El tiempo atmosférico nos dice… ¿si hace sol, llueve o hace viento; qué hora es; o qué rocas hay?", r: "Si hace sol, llueve o hace viento" },
      { tema: "atm", p: "¿Qué es la contaminación del aire? Lo que ensucia el aire y lo hace malo para respirar, el agua limpia o la luz del Sol", r: "Lo que ensucia el aire y lo hace malo para respirar" },
      { tema: "atm", p: "¿En qué capa de la atmósfera está la mayor parte del ozono? En la estratosfera, en la troposfera o en el núcleo de la Tierra", r: "En la estratosfera" },
      { tema: "atm", p: "¿De qué nos protege la capa de ozono? De los rayos ultravioleta del Sol, de los terremotos o de la lluvia", r: "De los rayos ultravioleta del Sol" },
      { tema: "atm", p: "¿En qué capa de la atmósfera vivimos y ocurren la lluvia y las nubes? En la troposfera, en la estratosfera o en la exosfera", r: "En la troposfera" },
    ]
  },

  primaria45: {
    etiqueta: "Adaptada sin opciones",
    ejemplo: false,
    preguntas: [
      { tema: "geo", p: "¿Cómo se llama la capa más externa de la Tierra?", r: "La corteza" },
      { tema: "geo", p: "¿Cómo se llama la capa que está en el centro de la Tierra?", r: "El núcleo" },
      { tema: "geo", p: "¿Qué capa está entre la corteza y el núcleo?", r: "El manto" },
      { tema: "geo", p: "¿En qué estado está el manto?", r: "Semisólido" },
      { tema: "geo", p: "¿Cuál es la capa más fina de la Tierra?", r: "La corteza" },
      { tema: "geo", p: "¿Qué es el magma?", r: "Roca fundida" },
      { tema: "geo", p: "¿Por dónde sale la lava de un volcán?", r: "Por el cráter" },
      { tema: "geo", p: "¿Qué es un terremoto?", r: "Un temblor del suelo" },
      { tema: "geo", p: "¿Las rocas están formadas por minerales?", r: "Sí" },
      { tema: "geo", p: "¿De qué son formas las montañas, los valles y las llanuras?", r: "Relieve" },
      { tema: "atm", p: "¿Qué es la atmósfera?", r: "La capa de gases que rodea la Tierra" },
      { tema: "atm", p: "¿Cuál es el gas que hay en mayor cantidad en el aire?", r: "Nitrógeno" },
      { tema: "atm", p: "¿Qué gas del aire necesitamos para respirar?", r: "Oxígeno" },
      { tema: "atm", p: "¿De qué están hechas las nubes?", r: "De gotitas de agua o cristales de hielo" },
      { tema: "atm", p: "¿Cómo se llaman la lluvia, la nieve y el granizo, que caen de las nubes?", r: "Precipitaciones" },
      { tema: "atm", p: "¿Qué nos dice el tiempo atmosférico?", r: "Si hace sol, llueve o hace viento" },
      { tema: "atm", p: "¿Qué es la contaminación del aire?", r: "Lo que ensucia el aire y lo hace malo para respirar" },
      { tema: "atm", p: "¿En qué capa de la atmósfera está la mayor parte del ozono?", r: "En la estratosfera" },
      { tema: "atm", p: "¿De qué nos protege la capa de ozono?", r: "De los rayos ultravioleta del Sol" },
      { tema: "atm", p: "¿En qué capa de la atmósfera vivimos y ocurren la lluvia y las nubes?", r: "En la troposfera" },
    ]
  }
};
