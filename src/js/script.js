/* =============================================================
   STREAMIA · script.js
   Interactividad con JavaScript y el DOM:
   1. Modo claro / oscuro (atributo data-bs-theme de <html>)
   2. Validación de formularios con los estilos de Bootstrap
   3. Botones "Mi lista" (guardados en localStorage)
   4. Búsqueda y filtros de buscar.html
   5. Botón "Reproducir": vídeo de la película (o aviso en las series)
   6. Ficha dinámica de detalle.html?id=... (datos de catalogo.js)
   7. Música de fondo (activar / desactivar)
   ============================================================= */

document.addEventListener("DOMContentLoaded", () => {
  iniciarTema();
  iniciarValidacion();
  iniciarDetalle();   // antes de Mi lista: fija el data-id del botón
  iniciarMiLista();
  iniciarBusqueda();
  iniciarReproductor();
  iniciarMusica();
});

/* Lectura y escritura segura de localStorage */
function leer(clave, porDefecto) {
  try {
    return localStorage.getItem(clave) ?? porDefecto;
  } catch (error) {
    return porDefecto;
  }
}

function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, valor);
  } catch (error) {
    /* Sin localStorage la web sigue funcionando, solo no recuerda */
  }
}

/* ---------- 1. MODO CLARO / OSCURO ---------- */
function iniciarTema() {
  const html = document.documentElement;
  const boton = document.getElementById("btn-tema");
  if (!boton) return;

  const texto = boton.querySelector(".btn-tema__texto");

  const aplicar = (tema) => {
    const oscuro = tema === "dark";
    html.setAttribute("data-bs-theme", tema);
    boton.setAttribute("aria-pressed", String(oscuro));
    boton.setAttribute("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
    if (texto) texto.textContent = oscuro ? "Modo claro" : "Modo oscuro";
  };

  aplicar(leer("streamia-tema", "light"));

  boton.addEventListener("click", () => {
    const nuevo = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    aplicar(nuevo);
    guardar("streamia-tema", nuevo);
  });
}

/* ---------- 2. VALIDACIÓN DE FORMULARIOS ---------- */
function iniciarValidacion() {
  const confirmar = document.getElementById("registro-confirmar");
  const clave = document.getElementById("registro-clave");

  // Regla personalizada: las dos contraseñas deben coincidir
  const comprobarClaves = () => {
    if (!confirmar || !clave) return;
    const distintas = confirmar.value !== "" && confirmar.value !== clave.value;
    confirmar.setCustomValidity(distintas || confirmar.value === "" ? "Las contraseñas no coinciden" : "");
  };

  if (confirmar && clave) {
    confirmar.addEventListener("input", comprobarClaves);
    clave.addEventListener("input", comprobarClaves);
  }

  document.querySelectorAll(".needs-validation").forEach((formulario) => {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault(); // Es una demo: no se envía a ningún servidor
      comprobarClaves();

      const mensaje = formulario.querySelector("[data-mensaje-exito]");

      if (!formulario.checkValidity()) {
        evento.stopPropagation();
        formulario.classList.add("was-validated");
        mensaje?.classList.add("d-none");
        formulario.querySelector(":invalid")?.focus();
        return;
      }

      formulario.classList.add("was-validated");

      // Mensaje de éxito creado desde el DOM
      const email = formulario.querySelector('input[type="email"]').value;
      if (mensaje) {
        mensaje.textContent = formulario.id === "form-registro"
          ? `Cuenta creada para ${email}. ¡Bienvenido/a a STREAMIA!`
          : `Sesión iniciada como ${email}.`;
        mensaje.classList.remove("d-none");
      }
    });
  });

  // Al cerrar el modal se limpian los formularios
  const modal = document.getElementById("modal-acceso");
  modal?.addEventListener("hidden.bs.modal", () => {
    modal.querySelectorAll("form").forEach((formulario) => {
      formulario.reset();
      formulario.classList.remove("was-validated");
      formulario.querySelector("[data-mensaje-exito]")?.classList.add("d-none");
    });
  });
}

/* ---------- 3. MI LISTA ---------- */
function obtenerMiLista() {
  try {
    return JSON.parse(leer("streamia-mi-lista", "[]"));
  } catch (error) {
    return [];
  }
}

function iniciarMiLista() {
  const botones = document.querySelectorAll(".btn-mi-lista");

  const pintar = (boton) => {
    const enLista = obtenerMiLista().includes(boton.dataset.id);
    boton.setAttribute("aria-pressed", String(enLista));
    // Se cambia solo el último nodo de texto para conservar el icono
    const nodoTexto = [...boton.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE).pop();
    if (nodoTexto) nodoTexto.textContent = enLista ? "En mi lista" : "Mi lista";
  };

  botones.forEach((boton) => {
    pintar(boton);
    boton.addEventListener("click", () => {
      const lista = obtenerMiLista();
      const id = boton.dataset.id;
      const nueva = lista.includes(id) ? lista.filter((x) => x !== id) : [...lista, id];
      guardar("streamia-mi-lista", JSON.stringify(nueva));
      pintar(boton);
    });
  });
}

/* ---------- 4. BÚSQUEDA Y FILTROS ---------- */
function iniciarBusqueda() {
  const lista = document.getElementById("lista-resultados");
  if (!lista) return; // Solo existe en buscar.html

  const campo = document.getElementById("campo-busqueda");
  const formulario = document.getElementById("form-busqueda");
  const botonesTipo = document.querySelectorAll(".filtro[data-tipo]");
  const selectGenero = document.getElementById("filtro-genero");
  const contador = document.getElementById("contador");
  const vacio = document.getElementById("sin-resultados");
  const tituloResultados = document.getElementById("resultados-titulo");
  const tarjetas = lista.querySelectorAll(".tarjeta");

  // Estado inicial a partir de la URL (?tipo=serie, ?lista=mi-lista, ?q=...)
  const parametros = new URLSearchParams(window.location.search);
  const estado = {
    tipo: parametros.get("tipo") || "todos",
    texto: parametros.get("q") || "",
    genero: "",
    soloMiLista: parametros.get("lista") === "mi-lista",
  };
  campo.value = estado.texto;

  // Marca en la cabecera la sección activa
  const navActiva = estado.soloMiLista ? "mi-lista"
    : estado.tipo === "pelicula" ? "peliculas"
    : estado.tipo === "serie" ? "series" : "buscar";
  document.querySelectorAll(".cabecera [data-nav]").forEach((enlace) => {
    if (enlace.dataset.nav === navActiva) enlace.setAttribute("aria-current", "page");
    else enlace.removeAttribute("aria-current");
  });
  if (estado.soloMiLista) tituloResultados.textContent = "Mi lista";

  const normalizar = (texto) => texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const filtrar = () => {
    const miLista = obtenerMiLista();
    const busqueda = normalizar(estado.texto.trim());
    let visibles = 0;

    tarjetas.forEach((tarjeta) => {
      const d = tarjeta.dataset;
      const coincide =
        (estado.tipo === "todos" || d.tipo === estado.tipo) &&
        (estado.genero === "" || d.genero === estado.genero) &&
        (!estado.soloMiLista || miLista.includes(d.id)) &&
        normalizar(d.titulo).includes(busqueda);

      tarjeta.parentElement.hidden = !coincide; // oculta el <li>
      if (coincide) visibles++;
    });

    contador.textContent = `${visibles} ${visibles === 1 ? "resultado" : "resultados"}`;
    vacio.classList.toggle("d-none", visibles > 0);

    botonesTipo.forEach((boton) => {
      boton.setAttribute("aria-pressed", String(boton.dataset.tipo === estado.tipo));
    });
  };

  campo.addEventListener("input", () => {
    estado.texto = campo.value;
    filtrar();
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Se filtra en la propia página
    filtrar();
  });

  botonesTipo.forEach((boton) => {
    boton.addEventListener("click", () => {
      estado.tipo = boton.dataset.tipo;
      filtrar();
    });
  });

  selectGenero.addEventListener("change", () => {
    estado.genero = selectGenero.value;
    filtrar();
  });

  filtrar();
}

/* ---------- 5. REPRODUCIR ---------- */
// Las películas abren su vídeo en un modal; las series (sin vídeo)
// siguen mostrando el aviso de "próximamente".
// El <video> no lleva src: tiene dos <source> (WebM primero, MP4 de respaldo)
// y el navegador usa el primero que sepa reproducir. Tampoco lleva poster en el HTML.
function iniciarReproductor() {
  const boton = document.getElementById("btn-reproducir");
  const aviso = document.getElementById("aviso-reproductor");
  if (!boton || !aviso || !window.bootstrap) return;

  const toast = bootstrap.Toast.getOrCreateInstance(aviso);
  const modal = document.getElementById("modal-video");
  const video = document.getElementById("video-reproductor");
  const fuenteWebm = document.getElementById("video-webm");
  const fuenteMp4 = document.getElementById("video-mp4");
  const descarga = document.getElementById("video-descarga");
  const musica = document.getElementById("musica-fondo");
  let musicaEnPausa = false;

  boton.addEventListener("click", () => {
    const mp4 = boton.dataset.video;
    if (!mp4 || !modal || !video || !fuenteWebm || !fuenteMp4) {
      toast.show();
      return;
    }
    // Si la ficha cambió de película, se actualizan las fuentes y el póster.
    // Tras cambiar un <source> hay que llamar a load(): el navegador
    // no vuelve a elegir fuente por sí solo.
    if (fuenteMp4.getAttribute("src") !== mp4) {
      fuenteWebm.setAttribute("src", boton.dataset.videoWebm);
      fuenteMp4.setAttribute("src", mp4);
      if (descarga) descarga.setAttribute("href", mp4);
      video.load();
    }
    // El póster se pone al pulsar Reproducir y no antes: así las fichas
    // no descargan una imagen que el usuario quizá nunca llegue a ver.
    if (boton.dataset.poster && video.getAttribute("poster") !== boton.dataset.poster) {
      video.setAttribute("poster", boton.dataset.poster);
    }
    bootstrap.Modal.getOrCreateInstance(modal).show();
  });

  if (!modal || !video) return;

  // Al abrir: se pausa la música de fondo y empieza el vídeo
  modal.addEventListener("shown.bs.modal", () => {
    if (musica && !musica.paused) {
      musica.pause();
      musicaEnPausa = true;
    }
    video.play().catch(() => { /* el usuario puede pulsar play */ });
  });

  // Al cerrar: se para el vídeo y vuelve la música si estaba sonando
  modal.addEventListener("hidden.bs.modal", () => {
    video.pause();
    video.currentTime = 0;
    if (musicaEnPausa) {
      musica.play().catch(() => {});
      musicaEnPausa = false;
    }
  });
}

/* Srcset WebP de un cartel a partir de su ruta base (catalogo.js): -300, -600 y, si existe, 896 px */
function srcsetCartel(item) {
  const tallas = [`${item.cartelWebp}-300.webp 300w`, `${item.cartelWebp}-600.webp 600w`];
  if (item.cartelWebp896) tallas.push(`${item.cartelWebp}.webp 896w`);
  return tallas.join(", ");
}

/* ---------- 6. FICHA DINÁMICA (detalle.html?id=...) ---------- */
function iniciarDetalle() {
  const titulo = document.getElementById("detalle-titulo");
  if (!titulo || typeof CATALOGO === "undefined") return; // Solo en detalle.html

  const id = new URLSearchParams(window.location.search).get("id") || "senderos-de-gloria";
  const item = CATALOGO.find((c) => c.id === id);

  // Id inexistente: se oculta la ficha y se muestra el aviso
  if (!item) {
    document.getElementById("detalle").hidden = true;
    document.getElementById("relacionadas").hidden = true;
    document.getElementById("detalle-no-encontrado").hidden = false;
    document.title = "STREAMIA · Título no encontrado";
    return;
  }

  const esSerie = item.tipo === "serie";
  const unir = (lista) => lista.join(", ");

  // Cabecera de la ficha
  document.title = `STREAMIA · ${item.titulo}`;
  titulo.textContent = item.titulo;
  document.getElementById("detalle-datos").textContent = esSerie
    ? `${item.anio} · ${item.temporadas} ${item.temporadas === 1 ? "temporada" : "temporadas"} · ${item.genero}`
    : `${item.anio} · ${item.duracion} min · ${item.genero}`;

  const cartel = document.getElementById("detalle-cartel");
  document.getElementById("detalle-cartel-webp").srcset = srcsetCartel(item);
  cartel.src = item.cartel;
  cartel.alt = `Cartel de ${item.titulo}`;

  document.getElementById("detalle-argumento").textContent = item.argumento;
  document.querySelector(".detalle .btn-mi-lista").dataset.id = item.id;

  // Vídeo del botón Reproducir (solo las películas tienen vídeo)
  const reproducir = document.getElementById("btn-reproducir");
  // video es el MP4; el WebM tiene el mismo nombre y el póster se llama <id>_poster.webp
  if (item.video) {
    reproducir.dataset.video = item.video;
    reproducir.dataset.videoWebm = item.video.replace(/\.mp4$/, ".webm");
    reproducir.dataset.poster = `../media/img/posters/${item.id}_poster.webp`;
  } else {
    delete reproducir.dataset.video;
    delete reproducir.dataset.videoWebm;
    delete reproducir.dataset.poster;
  }
  const tituloVideo = document.getElementById("modal-video-titulo");
  if (tituloVideo) tituloVideo.textContent = item.titulo;

  // Ficha técnica: se crean los <dt>/<dd> con el DOM
  const filas = [];
  if (item.tituloOriginal) filas.push(["Título original", item.tituloOriginal]);
  if (esSerie) {
    filas.push(["Año de inicio", item.anio], ["Temporadas", item.temporadas],
      ["Duración por episodio", `≈ ${item.duracionEpisodio} min`], ["Creación", unir(item.creacion)]);
  } else {
    filas.push(["Año", item.anio], ["Duración", `${item.duracion} min`], ["Dirección", unir(item.direccion)]);
  }
  filas.push(["Género", item.genero], ["Reparto", unir(item.reparto)]);

  const ficha = document.getElementById("detalle-ficha");
  ficha.replaceChildren(...filas.map(([etiqueta, valor]) => {
    const grupo = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = `${etiqueta}:`;
    dd.textContent = valor;
    grupo.append(dt, " ", dd);
    return grupo;
  }));

  // Recomendaciones relacionadas: mismo género primero y luego el resto
  const otros = CATALOGO.filter((c) => c.id !== item.id);
  const relacionadas = [
    ...otros.filter((c) => c.genero === item.genero),
    ...otros.filter((c) => c.genero !== item.genero && c.tipo === item.tipo),
  ].slice(0, 6);

  const plantilla = document.getElementById("plantilla-tarjeta");
  const lista = document.getElementById("lista-relacionadas");
  lista.replaceChildren(...relacionadas.map((c) => {
    const nodo = plantilla.content.cloneNode(true);
    const img = nodo.querySelector(".tarjeta__cartel");
    nodo.querySelector("source").srcset = srcsetCartel(c);
    const enlace = nodo.querySelector(".tarjeta__titulo a");
    img.src = c.cartel;
    img.alt = `Cartel de ${c.titulo}`;
    enlace.href = `detalle.html?id=${encodeURIComponent(c.id)}`;
    enlace.textContent = c.titulo;
    nodo.querySelector(".tarjeta__meta").textContent =
      `${c.anio} · ${c.tipo === "serie" ? "Serie" : "Película"} · ${c.genero}`;
    return nodo;
  }));
}

/* ---------- 7. MÚSICA DE FONDO ---------- */
// Empieza apagada. Se controla con el botón de la cabecera o con el reproductor
// del pie (<audio controls>); los dos se mantienen sincronizados escuchando los
// eventos play y pause del propio <audio>. Si se activa, se recuerda (localStorage)
// y al cambiar de página continúa por donde iba (sessionStorage). Si el navegador
// bloquea la reproducción automática, arranca con la primera interacción.
function iniciarMusica() {
  const boton = document.getElementById("btn-musica");
  const audio = document.getElementById("musica-fondo");
  if (!boton || !audio) return;

  audio.volume = 0.4;

  const pintar = (sonando) => {
    boton.setAttribute("aria-pressed", String(sonando));
    boton.setAttribute("aria-label", sonando ? "Desactivar música de fondo" : "Activar música de fondo");
  };

  const sonar = () => audio.play().then(() => pintar(true));

  boton.addEventListener("click", () => {
    if (audio.paused) {
      sonar().catch(() => pintar(false));
      guardar("streamia-musica", "on");
    } else {
      audio.pause();
      pintar(false);
      guardar("streamia-musica", "off");
    }
  });

  // El botón sigue al reproductor: cualquier play o pause del <audio> lo actualiza
  audio.addEventListener("play", () => pintar(true));
  audio.addEventListener("pause", () => pintar(false));

  // Si el usuario usa los controles del reproductor del pie, también se recuerda su elección.
  // Excepciones: la pausa que se hace sola al abrir un vídeo (el modal está abierto) y
  // cualquier pausa al salir de la página no cambian lo que el usuario había elegido.
  const modalVideo = document.getElementById("modal-video");
  let saliendo = false;
  window.addEventListener("pagehide", () => { saliendo = true; });
  audio.addEventListener("play", () => guardar("streamia-musica", "on"));
  audio.addEventListener("pause", () => {
    if (saliendo || modalVideo?.classList.contains("show")) return;
    guardar("streamia-musica", "off");
  });

  // Posición de la canción al salir de la página
  window.addEventListener("pagehide", () => {
    try {
      sessionStorage.setItem("streamia-musica-tiempo", String(audio.currentTime));
    } catch (error) { /* sin sessionStorage empieza desde el principio */ }
  });

  pintar(false);
  if (leer("streamia-musica", "off") !== "on") return;

  let tiempo = 0;
  try {
    tiempo = parseFloat(sessionStorage.getItem("streamia-musica-tiempo")) || 0;
  } catch (error) { /* se queda en 0 */ }
  audio.addEventListener("loadedmetadata", () => {
    if (tiempo < audio.duration) audio.currentTime = tiempo;
  }, { once: true });

  sonar().catch(() => {
    // Reproducción automática bloqueada: se espera a la primera interacción
    const reintentar = (evento) => {
      if (boton.contains(evento.target)) return; // el propio botón ya la gestiona
      document.removeEventListener("pointerdown", reintentar);
      document.removeEventListener("keydown", reintentar);
      if (leer("streamia-musica", "off") === "on" && audio.paused) sonar().catch(() => {});
    };
    document.addEventListener("pointerdown", reintentar);
    document.addEventListener("keydown", reintentar);
  });
}
