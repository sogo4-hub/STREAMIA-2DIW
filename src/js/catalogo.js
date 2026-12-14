/* =============================================================
   STREAMIA · catalogo.js
   Datos de las películas y series.
   - Series: generadas a partir del Excel Streamia_Catalogo_Series_V2
     (sin cambios respecto al RA2).
   - Películas: catálogo nuevo del RA3; cada película tiene su cartel
     (../media/img/Peliculas/) y su vídeo (../media/video/).
   - cartel: JPEG/JPG de respaldo del <img>. cartelWebp: ruta base de los WebP
     (se le añade -300.webp y -600.webp; si cartelWebp896 es true, también .webp).
   - video: MP4 de respaldo. El WebM tiene el mismo nombre con extensión .webm y el
     póster es ../media/img/posters/<id>_poster.webp (script.js los deduce).
   Se usa un .js en vez de un .json para que funcione también
   abriendo la web sin servidor (file://).
   ============================================================= */

const CATALOGO = [
  {
    "id": "senderos-de-gloria",
    "titulo": "Senderos de gloria",
    "tituloOriginal": "Paths of Glory",
    "tipo": "pelicula",
    "genero": "Bélico",
    "anio": 1957,
    "duracion": 88,
    "direccion": [
      "Stanley Kubrick"
    ],
    "reparto": [
      "Kirk Douglas",
      "Ralph Meeker",
      "Adolphe Menjou",
      "George Macready",
      "Wayne Morris",
      "Richard Anderson"
    ],
    "argumento": "Durante la Primera Guerra Mundial, el coronel Dax intenta defender a tres soldados franceses acusados de cobardía tras el fracaso de un ataque imposible. El juicio enfrenta la vida de los hombres con los intereses del alto mando.",
    "cartel": "../media/img/Peliculas/senderos-de-gloria.jpeg",
    "cartelWebp": "../media/img/Peliculas/senderos-de-gloria_optimizado",
    "cartelWebp896": true,
    "video": "../media/video/senderos-de-gloria_optimizado.mp4"
  },
  {
    "id": "interstellar",
    "titulo": "Interstellar",
    "tipo": "pelicula",
    "genero": "Ciencia ficción",
    "anio": 2014,
    "duracion": 169,
    "direccion": [
      "Christopher Nolan"
    ],
    "reparto": [
      "Matthew McConaughey",
      "Anne Hathaway",
      "Jessica Chastain",
      "Michael Caine",
      "Mackenzie Foy",
      "Casey Affleck"
    ],
    "argumento": "Con la Tierra al borde del colapso por la escasez de alimentos, un antiguo piloto se une a una misión que atraviesa un agujero de gusano en busca de un nuevo hogar para la humanidad. El viaje le obliga a elegir entre salvar a la especie y volver junto a sus hijos.",
    "cartel": "../media/img/Peliculas/interstellar.jpeg",
    "cartelWebp": "../media/img/Peliculas/interstellar_optimizado",
    "video": "../media/video/interstellar.mp4"
  },
  {
    "id": "joker",
    "titulo": "Joker",
    "tipo": "pelicula",
    "genero": "Crimen",
    "anio": 2019,
    "duracion": 122,
    "direccion": [
      "Todd Phillips"
    ],
    "reparto": [
      "Joaquin Phoenix",
      "Robert De Niro",
      "Zazie Beetz",
      "Frances Conroy"
    ],
    "argumento": "Arthur Fleck, un cómico fracasado que vive con su madre en Gotham, sufre el desprecio de una sociedad que lo ignora. Una sucesión de humillaciones lo empuja a una espiral de violencia que lo convierte en un símbolo del caos.",
    "cartel": "../media/img/Peliculas/joker.jpeg",
    "cartelWebp": "../media/img/Peliculas/joker_optimizado",
    "video": "../media/video/joker.mp4"
  },
  {
    "id": "la-batalla-de-argel",
    "titulo": "La batalla de Argel",
    "tituloOriginal": "La battaglia di Algeri",
    "tipo": "pelicula",
    "genero": "Bélico",
    "anio": 1966,
    "duracion": 121,
    "direccion": [
      "Gillo Pontecorvo"
    ],
    "reparto": [
      "Jean Martin",
      "Brahim Hadjadj",
      "Yacef Saadi"
    ],
    "argumento": "Reconstrucción de la lucha del Frente de Liberación Nacional contra las autoridades coloniales francesas en la Argelia de los años cincuenta. Con un estilo casi documental, muestra los atentados y la represión militar en la casba de Argel.",
    "cartel": "../media/img/Peliculas/la-batalla-de-argel.jpeg",
    "cartelWebp": "../media/img/Peliculas/la-batalla-de-argel_optimizado",
    "video": "../media/video/la-batalla-de-argel.mp4"
  },
  {
    "id": "la-guerra-de-las-galaxias",
    "titulo": "La guerra de las galaxias",
    "tituloOriginal": "Star Wars",
    "tipo": "pelicula",
    "genero": "Ciencia ficción",
    "anio": 1977,
    "duracion": 121,
    "direccion": [
      "George Lucas"
    ],
    "reparto": [
      "Mark Hamill",
      "Harrison Ford",
      "Carrie Fisher",
      "Alec Guinness",
      "Peter Cushing"
    ],
    "argumento": "Un joven granjero del planeta Tatooine se une a un viejo caballero Jedi, a un contrabandista y a dos droides para rescatar a la princesa Leia. Juntos se enfrentan al Imperio Galáctico y a su temible estación espacial, la Estrella de la Muerte.",
    "cartel": "../media/img/Peliculas/la-guerra-de-las-galaxias.jpeg",
    "cartelWebp": "../media/img/Peliculas/la-guerra-de-las-galaxias_optimizado",
    "video": "../media/video/la-guerra-de-las-galaxias.mp4"
  },
  {
    "id": "la-hija-de-ryan",
    "titulo": "La hija de Ryan",
    "tituloOriginal": "Ryan's Daughter",
    "tipo": "pelicula",
    "genero": "Romance",
    "anio": 1970,
    "duracion": 195,
    "direccion": [
      "David Lean"
    ],
    "reparto": [
      "Sarah Miles",
      "Robert Mitchum",
      "Christopher Jones",
      "John Mills",
      "Trevor Howard"
    ],
    "argumento": "En un pueblo de la costa irlandesa, en 1916, la joven Rosy se casa con el maestro local, un hombre mucho mayor que ella. Su romance con un oficial británico desata el rechazo de una comunidad marcada por el nacionalismo.",
    "cartel": "../media/img/Peliculas/la-hija-de-ryan.jpeg",
    "cartelWebp": "../media/img/Peliculas/la-hija-de-ryan_optimizado",
    "video": "../media/video/la-hija-de-ryan.mp4"
  },
  {
    "id": "la-mision",
    "titulo": "La misión",
    "tituloOriginal": "The Mission",
    "tipo": "pelicula",
    "genero": "Drama",
    "anio": 1986,
    "duracion": 125,
    "direccion": [
      "Roland Joffé"
    ],
    "reparto": [
      "Robert De Niro",
      "Jeremy Irons",
      "Ray McAnally",
      "Aidan Quinn",
      "Liam Neeson"
    ],
    "argumento": "En el siglo XVIII, un jesuita funda una misión entre los guaraníes de la selva sudamericana, a la que se une un antiguo traficante de esclavos arrepentido. Un tratado entre España y Portugal pone en peligro la misión y la vida de sus habitantes.",
    "cartel": "../media/img/Peliculas/la-mision.jpeg",
    "cartelWebp": "../media/img/Peliculas/la-mision_optimizado",
    "video": "../media/video/la-mision.mp4"
  },
  {
    "id": "la-noche-del-cazador",
    "titulo": "La noche del cazador",
    "tituloOriginal": "The Night of the Hunter",
    "tipo": "pelicula",
    "genero": "Terror",
    "anio": 1955,
    "duracion": 92,
    "direccion": [
      "Charles Laughton"
    ],
    "reparto": [
      "Robert Mitchum",
      "Shelley Winters",
      "Lillian Gish",
      "Billy Chapin",
      "Sally Jane Bruce"
    ],
    "argumento": "Un falso predicador se casa con la viuda de un atracador para hacerse con el dinero que este escondió. Los dos hijos pequeños, los únicos que conocen el escondite, huyen río abajo perseguidos por él.",
    "cartel": "../media/img/Peliculas/la-noche-del-cazador.jpeg",
    "cartelWebp": "../media/img/Peliculas/la-noche-del-cazador_optimizado",
    "video": "../media/video/la-noche-del-cazador.mp4"
  },
  {
    "id": "la-parada-de-los-monstruos",
    "titulo": "La parada de los monstruos",
    "tituloOriginal": "Freaks",
    "tipo": "pelicula",
    "genero": "Terror",
    "anio": 1932,
    "duracion": 64,
    "direccion": [
      "Tod Browning"
    ],
    "reparto": [
      "Wallace Ford",
      "Leila Hyams",
      "Olga Baclanova",
      "Harry Earles"
    ],
    "argumento": "En un circo ambulante, una trapecista seduce a un artista de baja estatura para quedarse con su herencia. Cuando sus compañeros descubren el engaño, se unen para vengarse.",
    "cartel": "../media/img/Peliculas/la-parada-de-los-monstruos.jpeg",
    "cartelWebp": "../media/img/Peliculas/la-parada-de-los-monstruos_optimizado",
    "video": "../media/video/la-parada-de-los-monstruos.mp4"
  },
  {
    "id": "la-tentacion-vive-arriba",
    "titulo": "La tentación vive arriba",
    "tituloOriginal": "The Seven Year Itch",
    "tipo": "pelicula",
    "genero": "Comedia",
    "anio": 1955,
    "duracion": 105,
    "direccion": [
      "Billy Wilder"
    ],
    "reparto": [
      "Marilyn Monroe",
      "Tom Ewell",
      "Evelyn Keyes",
      "Sonny Tufts"
    ],
    "argumento": "Con su familia de vacaciones, un editor de Nueva York se queda solo en la ciudad durante el verano. La llegada de una atractiva vecina al piso de arriba pone a prueba su imaginación y su fidelidad.",
    "cartel": "../media/img/Peliculas/la-tentacion-vive-arriba.jpeg",
    "cartelWebp": "../media/img/Peliculas/la-tentacion-vive-arriba_optimizado",
    "video": "../media/video/la-tentacion-vive-arriba.mp4"
  },
  {
    "id": "la-vida-de-brian",
    "titulo": "La vida de Brian",
    "tituloOriginal": "Life of Brian",
    "tipo": "pelicula",
    "genero": "Comedia",
    "anio": 1979,
    "duracion": 94,
    "direccion": [
      "Terry Jones"
    ],
    "reparto": [
      "Graham Chapman",
      "John Cleese",
      "Terry Gilliam",
      "Eric Idle",
      "Terry Jones",
      "Michael Palin"
    ],
    "argumento": "Brian nace en Belén el mismo día que Jesús y, por una serie de malentendidos, acaba confundido con el Mesías. Perseguido por sus seguidores y por los romanos, protagoniza una sátira sobre el fanatismo.",
    "cartel": "../media/img/Peliculas/la-vida-de-brian.jpeg",
    "cartelWebp": "../media/img/Peliculas/la-vida-de-brian_optimizado",
    "video": "../media/video/la-vida-de-brian.mp4"
  },
  {
    "id": "ladron-de-bicicletas",
    "titulo": "Ladrón de bicicletas",
    "tituloOriginal": "Ladri di biciclette",
    "tipo": "pelicula",
    "genero": "Drama",
    "anio": 1948,
    "duracion": 89,
    "direccion": [
      "Vittorio De Sica"
    ],
    "reparto": [
      "Lamberto Maggiorani",
      "Enzo Staiola",
      "Lianella Carell"
    ],
    "argumento": "En la Roma de la posguerra, un hombre en paro consigue un empleo para el que necesita una bicicleta. Cuando se la roban el primer día, recorre la ciudad con su hijo para recuperarla.",
    "cartel": "../media/img/Peliculas/ladron-de-bicicletas.jpeg",
    "cartelWebp": "../media/img/Peliculas/ladron-de-bicicletas_optimizado",
    "video": "../media/video/ladron-de-bicicletas.mp4"
  },
  {
    "id": "lo-que-el-viento-se-llevo",
    "titulo": "Lo que el viento se llevó",
    "tituloOriginal": "Gone with the Wind",
    "tipo": "pelicula",
    "genero": "Romance",
    "anio": 1939,
    "duracion": 238,
    "direccion": [
      "Victor Fleming"
    ],
    "reparto": [
      "Vivien Leigh",
      "Clark Gable",
      "Olivia de Havilland",
      "Leslie Howard",
      "Hattie McDaniel"
    ],
    "argumento": "Scarlett O'Hara, hija de un rico propietario de Georgia, ve cómo la guerra de Secesión destruye el mundo en el que creció. Mientras lucha por conservar su plantación, mantiene una tormentosa relación con Rhett Butler.",
    "cartel": "../media/img/Peliculas/lo-que-el-viento-se-llevo.jpeg",
    "cartelWebp": "../media/img/Peliculas/lo-que-el-viento-se-llevo_optimizado",
    "video": "../media/video/lo-que-el-viento-se-llevo.mp4"
  },
  {
    "id": "mas-dura-sera-la-caida",
    "titulo": "Más dura será la caída",
    "tituloOriginal": "The Harder They Fall",
    "tipo": "pelicula",
    "genero": "Drama",
    "anio": 1956,
    "duracion": 109,
    "direccion": [
      "Mark Robson"
    ],
    "reparto": [
      "Humphrey Bogart",
      "Rod Steiger",
      "Jan Sterling",
      "Mike Lane"
    ],
    "argumento": "Un periodista deportivo sin trabajo acepta promocionar a un boxeador sin talento cuyos combates están amañados. A medida que el fraude crece, se enfrenta a la corrupción del negocio del boxeo.",
    "cartel": "../media/img/Peliculas/mas-dura-sera-la-caida.jpeg",
    "cartelWebp": "../media/img/Peliculas/mas-dura-sera-la-caida_optimizado",
    "video": "../media/video/mas-dura-sera-la-caida.mp4"
  },
  {
    "id": "matrix",
    "titulo": "Matrix",
    "tituloOriginal": "The Matrix",
    "tipo": "pelicula",
    "genero": "Ciencia ficción",
    "anio": 1999,
    "duracion": 136,
    "direccion": [
      "Lana Wachowski",
      "Lilly Wachowski"
    ],
    "reparto": [
      "Keanu Reeves",
      "Laurence Fishburne",
      "Carrie-Anne Moss",
      "Hugo Weaving",
      "Joe Pantoliano"
    ],
    "argumento": "Thomas Anderson, un programador que actúa como pirata informático con el nombre de Neo, descubre que el mundo que conoce es una simulación creada por las máquinas. Un grupo de rebeldes liderado por Morfeo cree que él es el elegido para liberar a la humanidad.",
    "cartel": "../media/img/Peliculas/matrix.jpeg",
    "cartelWebp": "../media/img/Peliculas/matrix_optimizado",
    "cartelWebp896": true,
    "video": "../media/video/matrix_optimizado.mp4"
  },
  {
    "id": "nosferatu",
    "titulo": "Nosferatu",
    "tituloOriginal": "Nosferatu, eine Symphonie des Grauens",
    "tipo": "pelicula",
    "genero": "Terror",
    "anio": 1922,
    "duracion": 94,
    "direccion": [
      "F. W. Murnau"
    ],
    "reparto": [
      "Max Schreck",
      "Gustav von Wangenheim",
      "Greta Schröder",
      "Alexander Granach"
    ],
    "argumento": "Un agente inmobiliario viaja a los Cárpatos para cerrar la venta de una casa con el misterioso conde Orlok. El conde, un vampiro, se traslada después a la ciudad del joven, adonde llega acompañado de la peste.",
    "cartel": "../media/img/Peliculas/nosferatu.jpeg",
    "cartelWebp": "../media/img/Peliculas/nosferatu_optimizado",
    "video": "../media/video/nosferatu.mp4"
  },
  {
    "id": "origen",
    "titulo": "Origen",
    "tituloOriginal": "Inception",
    "tipo": "pelicula",
    "genero": "Ciencia ficción",
    "anio": 2010,
    "duracion": 148,
    "direccion": [
      "Christopher Nolan"
    ],
    "reparto": [
      "Leonardo DiCaprio",
      "Joseph Gordon-Levitt",
      "Elliot Page",
      "Tom Hardy",
      "Ken Watanabe",
      "Marion Cotillard"
    ],
    "argumento": "Dom Cobb roba secretos infiltrándose en los sueños de sus víctimas. Le ofrecen recuperar su vida a cambio de una misión casi imposible: implantar una idea en la mente del heredero de un imperio empresarial.",
    "cartel": "../media/img/Peliculas/origen.jpeg",
    "cartelWebp": "../media/img/Peliculas/origen_optimizado",
    "video": "../media/video/origen.mp4"
  },
  {
    "id": "pretty-woman",
    "titulo": "Pretty Woman",
    "tipo": "pelicula",
    "genero": "Romance",
    "anio": 1990,
    "duracion": 119,
    "direccion": [
      "Garry Marshall"
    ],
    "reparto": [
      "Julia Roberts",
      "Richard Gere",
      "Ralph Bellamy",
      "Jason Alexander",
      "Laura San Giacomo"
    ],
    "argumento": "Un rico hombre de negocios contrata a una joven prostituta de Hollywood para que lo acompañe durante una semana en Los Ángeles. La convivencia entre dos mundos tan distintos acaba transformando a ambos.",
    "cartel": "../media/img/Peliculas/pretty-woman.jpeg",
    "cartelWebp": "../media/img/Peliculas/pretty-woman_optimizado",
    "video": "../media/video/pretty-woman.mp4"
  },
  {
    "id": "psicosis",
    "titulo": "Psicosis",
    "tituloOriginal": "Psycho",
    "tipo": "pelicula",
    "genero": "Terror",
    "anio": 1960,
    "duracion": 109,
    "direccion": [
      "Alfred Hitchcock"
    ],
    "reparto": [
      "Anthony Perkins",
      "Janet Leigh",
      "Vera Miles",
      "John Gavin",
      "Martin Balsam"
    ],
    "argumento": "Tras robar dinero a su jefe, Marion Crane huye y se detiene a pasar la noche en un motel apartado que regenta el tímido Norman Bates. Su desaparición pone en marcha una investigación que destapa un oscuro secreto.",
    "cartel": "../media/img/Peliculas/psicosis.jpeg",
    "cartelWebp": "../media/img/Peliculas/psicosis_optimizado",
    "video": "../media/video/psicosis.mp4"
  },
  {
    "id": "pulp-fiction",
    "titulo": "Pulp Fiction",
    "tipo": "pelicula",
    "genero": "Crimen",
    "anio": 1994,
    "duracion": 154,
    "direccion": [
      "Quentin Tarantino"
    ],
    "reparto": [
      "John Travolta",
      "Samuel L. Jackson",
      "Uma Thurman",
      "Bruce Willis",
      "Ving Rhames",
      "Tim Roth"
    ],
    "argumento": "Varias historias del hampa de Los Ángeles se cruzan: dos asesinos a sueldo, la esposa de un gánster, un boxeador que se niega a perder un combate amañado y una pareja de atracadores. Un relato fragmentado y cargado de humor negro.",
    "cartel": "../media/img/Peliculas/pulp-fiction.jpeg",
    "cartelWebp": "../media/img/Peliculas/pulp-fiction_optimizado",
    "video": "../media/video/pulp-fiction.mp4"
  },
  {
    "id": "sin-salida",
    "titulo": "Sin salida",
    "tituloOriginal": "Get Out",
    "tipo": "pelicula",
    "genero": "Terror",
    "anio": 2017,
    "duracion": 104,
    "direccion": [
      "Jordan Peele"
    ],
    "reparto": [
      "Daniel Kaluuya",
      "Allison Williams",
      "Bradley Whitford",
      "Catherine Keener",
      "LilRel Howery"
    ],
    "argumento": "Chris, un joven fotógrafo afroamericano, viaja con su novia para conocer a la familia de ella. El trato excesivamente amable de sus anfitriones esconde un plan inquietante.",
    "cartel": "../media/img/Peliculas/sin-salida.jpeg",
    "cartelWebp": "../media/img/Peliculas/sin-salida_optimizado",
    "video": "../media/video/sin-salida.mp4"
  },
  {
    "id": "solo-ante-el-peligro",
    "titulo": "Solo ante el peligro",
    "tituloOriginal": "High Noon",
    "tipo": "pelicula",
    "genero": "Western",
    "anio": 1952,
    "duracion": 85,
    "direccion": [
      "Fred Zinnemann"
    ],
    "reparto": [
      "Gary Cooper",
      "Grace Kelly",
      "Thomas Mitchell",
      "Lloyd Bridges",
      "Katy Jurado"
    ],
    "argumento": "El día de su boda, el sheriff de un pequeño pueblo se entera de que un forajido al que encarceló llegará en el tren del mediodía para vengarse. Busca ayuda entre los vecinos, pero nadie está dispuesto a enfrentarse a él.",
    "cartel": "../media/img/Peliculas/solo-ante-el-peligro.jpeg",
    "cartelWebp": "../media/img/Peliculas/solo-ante-el-peligro_optimizado",
    "video": "../media/video/solo-ante-el-peligro.mp4"
  },
  {
    "id": "surcos",
    "titulo": "Surcos",
    "tipo": "pelicula",
    "genero": "Drama",
    "anio": 1951,
    "duracion": 99,
    "direccion": [
      "José Antonio Nieves Conde"
    ],
    "reparto": [
      "José Suárez",
      "María Asquerino",
      "Marisa de Leza",
      "Félix Dafauce"
    ],
    "argumento": "Una familia campesina emigra a Madrid en busca de una vida mejor. En la gran ciudad se enfrenta a la miseria, el estraperlo y la desintegración familiar.",
    "cartel": "../media/img/Peliculas/surcos.jpeg",
    "cartelWebp": "../media/img/Peliculas/surcos_optimizado",
    "video": "../media/video/surcos.mp4"
  },
  {
    "id": "titanic",
    "titulo": "Titanic",
    "tipo": "pelicula",
    "genero": "Romance",
    "anio": 1997,
    "duracion": 195,
    "direccion": [
      "James Cameron"
    ],
    "reparto": [
      "Leonardo DiCaprio",
      "Kate Winslet",
      "Billy Zane",
      "Kathy Bates",
      "Gloria Stuart"
    ],
    "argumento": "En 1912, durante el viaje inaugural del Titanic, Jack, un joven artista sin dinero, y Rose, una pasajera de primera clase prometida con un hombre rico, se enamoran. Su historia queda marcada por el hundimiento del transatlántico.",
    "cartel": "../media/img/Peliculas/titanic.jpeg",
    "cartelWebp": "../media/img/Peliculas/titanic_optimizado",
    "video": "../media/video/titanic.mp4"
  },
  {
    "id": "troya",
    "titulo": "Troya",
    "tituloOriginal": "Troy",
    "tipo": "pelicula",
    "genero": "Bélico",
    "anio": 2004,
    "duracion": 163,
    "direccion": [
      "Wolfgang Petersen"
    ],
    "reparto": [
      "Brad Pitt",
      "Eric Bana",
      "Orlando Bloom",
      "Diane Kruger",
      "Peter O'Toole",
      "Sean Bean"
    ],
    "argumento": "El príncipe troyano Paris se lleva a Helena, esposa del rey de Esparta, y provoca la guerra entre griegos y troyanos. Aquiles, el mayor guerrero griego, se convierte en la figura decisiva del asedio de Troya.",
    "cartel": "../media/img/Peliculas/troya.jpeg",
    "cartelWebp": "../media/img/Peliculas/troya_optimizado",
    "cartelWebp896": true,
    "video": "../media/video/troya_optimizado.mp4"
  },
  {
    "id": "un-tranvia-llamado-deseo",
    "titulo": "Un tranvía llamado deseo",
    "tituloOriginal": "A Streetcar Named Desire",
    "tipo": "pelicula",
    "genero": "Drama",
    "anio": 1951,
    "duracion": 122,
    "direccion": [
      "Elia Kazan"
    ],
    "reparto": [
      "Vivien Leigh",
      "Marlon Brando",
      "Kim Hunter",
      "Karl Malden"
    ],
    "argumento": "Blanche DuBois, una mujer sureña venida a menos, se instala en el pequeño piso de su hermana en Nueva Orleans. El choque con su brutal cuñado, Stanley Kowalski, la lleva al límite.",
    "cartel": "../media/img/Peliculas/un-tranvia-llamado-deseo.jpeg",
    "cartelWebp": "../media/img/Peliculas/un-tranvia-llamado-deseo_optimizado",
    "video": "../media/video/un-tranvia-llamado-deseo.mp4"
  },
  {
    "id": "uno-de-los-nuestros",
    "titulo": "Uno de los nuestros",
    "tituloOriginal": "Goodfellas",
    "tipo": "pelicula",
    "genero": "Crimen",
    "anio": 1990,
    "duracion": 146,
    "direccion": [
      "Martin Scorsese"
    ],
    "reparto": [
      "Ray Liotta",
      "Robert De Niro",
      "Joe Pesci",
      "Lorraine Bracco",
      "Paul Sorvino"
    ],
    "argumento": "Henry Hill entra desde niño en la mafia de Nueva York y crece junto a dos gánsteres de su entorno. La historia recorre tres décadas de crímenes, lujos y traiciones hasta su caída.",
    "cartel": "../media/img/Peliculas/uno-de-los-nuestros.jpeg",
    "cartelWebp": "../media/img/Peliculas/uno-de-los-nuestros_optimizado",
    "video": "../media/video/uno-de-los-nuestros.mp4"
  },
  {
    "id": "the-bear",
    "titulo": "The Bear",
    "tipo": "serie",
    "genero": "Comedia",
    "anio": 2022,
    "temporadas": 5,
    "duracionEpisodio": 30,
    "creacion": [
      "Christopher Storer"
    ],
    "reparto": [
      "Jeremy Allen White",
      "Ayo Edebiri",
      "Ebon Moss-Bachrach",
      "Abby Elliott",
      "Lionel Boyce",
      "Liza Colón-Zayas",
      "Matty Matheson"
    ],
    "argumento": "Carmy, un chef de alta cocina, regresa a Chicago para hacerse cargo del negocio de bocadillos de su hermano fallecido. Entre deudas, tensiones familiares y un equipo difícil de coordinar, intenta transformar el restaurante y encontrar su lugar.",
    "cartel": "../media/img/Series/the-bear.jpg",
    "cartelWebp": "../media/img/Series/the-bear_optimizado"
  },
  {
    "id": "shogun",
    "titulo": "Shōgun",
    "tipo": "serie",
    "genero": "Drama",
    "anio": 2024,
    "temporadas": 1,
    "duracionEpisodio": 60,
    "creacion": [
      "Rachel Kondo",
      "Justin Marks"
    ],
    "reparto": [
      "Hiroyuki Sanada",
      "Cosmo Jarvis",
      "Anna Sawai",
      "Tadanobu Asano",
      "Takehiro Hira",
      "Fumi Nikaido",
      "Shinnosuke Abe"
    ],
    "argumento": "En el Japón de 1600, un navegante inglés llega a un país dividido por las luchas de poder. Su relación con el señor Toranaga y con la intérprete Mariko lo sitúa en el centro de una compleja disputa política y cultural.",
    "cartel": "../media/img/Series/shogun.jpg",
    "cartelWebp": "../media/img/Series/shogun_optimizado"
  },
  {
    "id": "separacion-severance",
    "titulo": "Separación",
    "tituloOriginal": "Severance",
    "tipo": "serie",
    "genero": "Ciencia ficción",
    "anio": 2022,
    "temporadas": 2,
    "duracionEpisodio": 50,
    "creacion": [
      "Dan Erickson"
    ],
    "reparto": [
      "Adam Scott",
      "Britt Lower",
      "Zach Cherry",
      "Tramell Tillman",
      "Patricia Arquette",
      "John Turturro",
      "Christopher Walken",
      "Dichen Lachman"
    ],
    "argumento": "Los empleados de Lumon se someten a una intervención que separa sus recuerdos laborales de los personales. Cuando Mark y sus compañeros comienzan a cuestionar su trabajo, descubren indicios de que la empresa oculta algo inquietante.",
    "cartel": "../media/img/Series/separacion-severance.jpg",
    "cartelWebp": "../media/img/Series/separacion-severance_optimizado"
  },
  {
    "id": "breaking-bad",
    "titulo": "Breaking Bad",
    "tipo": "serie",
    "genero": "Drama",
    "anio": 2008,
    "temporadas": 5,
    "duracionEpisodio": 45,
    "creacion": [
      "Vince Gilligan"
    ],
    "reparto": [
      "Bryan Cranston",
      "Aaron Paul",
      "Anna Gunn",
      "Dean Norris",
      "Betsy Brandt",
      "RJ Mitte",
      "Giancarlo Esposito",
      "Bob Odenkirk",
      "Jonathan Banks"
    ],
    "argumento": "Walter White, un profesor de química diagnosticado de cáncer, empieza a fabricar metanfetamina con un antiguo alumno para asegurar el futuro de su familia. Su entrada en el narcotráfico transforma sus relaciones y lo arrastra a una espiral de violencia y ambición.",
    "cartel": "../media/img/Series/breaking-bad.jpg",
    "cartelWebp": "../media/img/Series/breaking-bad_optimizado"
  },
  {
    "id": "dark",
    "titulo": "Dark",
    "tipo": "serie",
    "genero": "Ciencia ficción",
    "anio": 2017,
    "temporadas": 3,
    "duracionEpisodio": 55,
    "creacion": [
      "Baran bo Odar",
      "Jantje Friese"
    ],
    "reparto": [
      "Louis Hofmann",
      "Oliver Masucci",
      "Jördis Triebel",
      "Maja Schöne",
      "Karoline Eichhorn",
      "Lisa Vicari",
      "Andreas Pietschmann",
      "Mark Waschke"
    ],
    "argumento": "La desaparición de unos niños en Winden revela secretos que conectan a cuatro familias. La investigación descubre vínculos entre distintas épocas y un entramado de viajes temporales que pone en duda la posibilidad de cambiar el destino.",
    "cartel": "../media/img/Series/dark.jpg",
    "cartelWebp": "../media/img/Series/dark_optimizado"
  },
  {
    "id": "the-office",
    "titulo": "The Office",
    "tipo": "serie",
    "genero": "Comedia",
    "anio": 2005,
    "temporadas": 9,
    "duracionEpisodio": 22,
    "creacion": [
      "Greg Daniels"
    ],
    "reparto": [
      "Steve Carell",
      "Rainn Wilson",
      "John Krasinski",
      "Jenna Fischer",
      "B. J. Novak",
      "Mindy Kaling",
      "Ed Helms",
      "Angela Kinsey",
      "Brian Baumgartner"
    ],
    "argumento": "Un equipo documental sigue el día a día de los empleados de Dunder Mifflin, una empresa papelera de Scranton. Las ocurrencias de su jefe, las rivalidades y las relaciones entre compañeros convierten la rutina de oficina en una comedia incómoda.",
    "cartel": "../media/img/Series/the-office.jpg",
    "cartelWebp": "../media/img/Series/the-office_optimizado"
  },
  {
    "id": "hermanos-de-sangre",
    "titulo": "Hermanos de sangre",
    "tituloOriginal": "Band of Brothers",
    "tipo": "serie",
    "genero": "Bélico",
    "anio": 2001,
    "temporadas": 1,
    "duracionEpisodio": 60,
    "creacion": [
      "Tom Hanks",
      "Steven Spielberg"
    ],
    "reparto": [
      "Damian Lewis",
      "Ron Livingston",
      "Donnie Wahlberg",
      "Scott Grimes",
      "David Schwimmer",
      "Neal McDonough",
      "Michael Cudlitz",
      "Ross McCall"
    ],
    "argumento": "La miniserie reconstruye el recorrido de la Compañía Easy de paracaidistas estadounidenses durante la Segunda Guerra Mundial, desde su entrenamiento hasta el final del conflicto en Europa. Sus protagonistas afrontan el combate, las pérdidas y los vínculos entre soldados.",
    "cartel": "../media/img/Series/hermanos-de-sangre.jpg",
    "cartelWebp": "../media/img/Series/hermanos-de-sangre_optimizado"
  }
];
