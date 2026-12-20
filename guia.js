(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const idiomas = ["es", "en", "de", "zh"];
  const pedido = new URLSearchParams(location.search).get("lang");
  const idioma = idiomas.includes(pedido) ? pedido : "es";
  const indice = idiomas.indexOf(idioma);
  const locale = { es: "es-PE", en: "en", de: "de", zh: "zh-CN" }[idioma];
  document.documentElement.lang = locale;
  const t = (key) => window.TextosBosque[key]?.[indice] || key;
  const txt = (key, values) =>
    t(key).replace(/\{(\w+)\}/g, (_, name) => values[name]);
  const fold = (v) =>
    String(v ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  const el = (tag, content, cls) => {
    const node = document.createElement(tag);
    if (content !== undefined) node.textContent = content;
    if (cls) node.className = cls;
    return node;
  };
  const dateFmt = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const fecha = (v) => dateFmt.format(new Date(v.slice(0, 10) + "T12:00:00Z"));
  const hrefAve = (sci) => "#ave=" + encodeURIComponent(sci);
  const enlace = (text, href) => {
    const a = el("a", text);
    a.href = href;
    if (
      ["http:", "https:"].includes(a.protocol) &&
      a.origin !== location.origin
    ) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  };
  function resource(path) {
    if (typeof path !== "string" || !path.trim()) return "";
    const url = new URL(path, location.href);
    return url.protocol === "https:" ||
      (url.origin === location.origin &&
        ["http:", "file:"].includes(url.protocol))
      ? url.href
      : "";
  }
  function registroXC(url) {
    return typeof url === "string"
      ? url.match(
          /^https:\/\/(?:www\.)?xeno-canto\.org\/(?:XC)?(\d+)\/?(?:[?#].*)?$/i,
        )?.[1] || ""
      : "";
  }
  function parseCsv(raw) {
    const s = raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
    const rows = [];
    let row = [],
      field = "",
      quoted = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '"' && quoted && s[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        quoted = !quoted;
      } else if (!quoted && c === ",") {
        row.push(field.trim());
        field = "";
      } else if (!quoted && c === "\n") {
        row.push(field.trim());
        if (row.some(Boolean)) rows.push(row);
        row = [];
        field = "";
      } else field += c;
    }
    if (quoted) throw new Error("CSV: comillas sin cerrar");
    row.push(field.trim());
    if (row.some(Boolean)) rows.push(row);
    const keys = rows.shift() || [];
    return {
      keys,
      rows: rows.map((cells, i) => {
        if (cells.length !== keys.length)
          throw new Error(
            "CSV: número de columnas incorrecto en la fila " + (i + 2),
          );
        return Object.fromEntries(keys.map((key, j) => [key, cells[j]]));
      }),
    };
  }
  async function load(path) {
    const r = await fetch("./datos/" + path, { cache: "no-cache" });
    if (!r.ok) throw new Error(path + " · " + r.status);
    return path.endsWith(".json") ? r.json() : parseCsv(await r.text());
  }
  const publicas = new Map();
  let puntos = [],
    registros = [],
    visibles = [],
    limit = 9;
  const dl = $("ficha");
  let previa = "#aves",
    ultimoFoco = null;
  document
    .querySelectorAll("[data-t]")
    .forEach((node) => {
      const value = t(node.dataset.t);
      if (!node.hasAttribute("data-rich")) {
        node.textContent = value;
        return;
      }
      const pieces = value.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
      node.replaceChildren(...pieces.map((piece) => {
        if (piece.startsWith("**")) return el("strong", piece.slice(2, -2));
        if (piece.startsWith("*")) return el("em", piece.slice(1, -1));
        return piece;
      }));
    });
  document
    .querySelectorAll("[data-aria]")
    .forEach((n) => n.setAttribute("aria-label", t(n.dataset.aria)));
  document
    .querySelectorAll("[data-ph]")
    .forEach((n) => (n.placeholder = t(n.dataset.ph)));
  document.querySelectorAll("[data-alt]").forEach((img) => {
    img.alt = t(img.dataset.alt);
  });
  document.title = t("brand") + " · Churumazú " + t("and") + " El Palmeral";
  $("idioma").value = idioma;
  $("idioma").addEventListener("change", () => {
    const url = new URL(location.href);
    url.searchParams.set("lang", $("idioma").value);
    location.href = url;
  });
  function nombre(s) {
    return s[idioma] || s.es || s.cientifico;
  }
  function credit(item) {
    const span = el("span");
    span.append(
      enlace(item.autor, resource(item.fuente)),
      " · ",
      enlace(item.licencia, resource(item.url_licencia)),
    );
    return span;
  }
  function portada() {
    const s =
      publicas.get("Iridosornis analis") ||
      [...publicas.values()].find((item) => item.foto);
    if (!s?.foto) {
      $("portada").hidden = true;
      document.querySelector(".hero").classList.add("sin-foto");
      return;
    }
    const img = $("hero-img");
    img.src = s.foto.archivo;
    img.alt = nombre(s);
    $("hero-name").textContent = nombre(s);
    $("hero-science").textContent = s.cientifico;
    const pie = $("hero-credit");
    pie.replaceChildren();
    if (s.foto.tipo === "ilustracion") pie.append(t("refIllustration") + " · ");
    pie.append(credit(s.foto));
  }
  const inventario = window.InventarioBosque;
  function mostrarCampana() {
    const fechaUTC = (iso) => new Date(iso + "T12:00:00Z");
    const meses = [
      "ene.",
      "feb.",
      "mar.",
      "abr.",
      "may.",
      "jun.",
      "jul.",
      "ago.",
      "set.",
      "oct.",
      "nov.",
      "dic.",
    ];
    const fechaBreve = (f) => f.getUTCDate() + " de " + meses[f.getUTCMonth()];
    const rangos = inventario.periodosGrabacion.map(([inicio, fin]) => {
      const a = fechaUTC(inicio),
        b = fechaUTC(fin);
      if (idioma === "es") {
        const desde =
          fechaBreve(a) +
          (a.getUTCFullYear() !== b.getUTCFullYear()
            ? " de " + a.getUTCFullYear()
            : "");
        const hasta = fechaBreve(b) + " de " + b.getUTCFullYear();
        return el("span", inicio === fin ? hasta : desde + " – " + hasta);
      }
      const rango = dateFmt.formatRange
        ? dateFmt.formatRange(a, b)
        : dateFmt.format(a) + " – " + dateFmt.format(b);
      return el("span", rango);
    });
    $("fechas-grabacion").replaceChildren(...rangos);
    const corte = $("fecha-actualizacion");
    corte.dateTime = inventario.actualizacion;
    corte.textContent = new Intl.DateTimeFormat(locale, {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(fechaUTC(inventario.actualizacion));
    const horas = inventario.horasGrabadas;
    const disponible =
      typeof horas === "number" && Number.isFinite(horas) && horas >= 0;
    $("s-horas").classList.toggle("pending", !disponible);
    $("s-horas").textContent = disponible
      ? new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(
          horas,
        )
      : t("pending");
  }
  mostrarCampana();
  function mostrarConservacion() {
    const evaluadas = [...publicas.keys()]
      .map((nombre) => inventario.conservacion[nombre])
      .filter(Boolean);
    const vu = evaluadas.filter((fila) => fila.categoria === "VU").length;
    $("s-vu").textContent =
      evaluadas.length || !publicas.size ? String(vu) : "—";
  }
  function options(id, data, label) {
    const select = $(id);
    select.replaceChildren(new Option(t(label), ""));
    for (const v of data) select.add(new Option(v, v));
  }
  function montar(especies, evidencia, perfiles) {
    for (const [tabla, campos] of [
      [especies, ["cientifico", "publicar"]],
      [evidencia, ["clip", "cientifico", "fecha", "punto"]],
    ]) {
      if (campos.some((k) => !tabla.keys.includes(k)))
        throw new Error("CSV: faltan columnas obligatorias");
    }
    const coord = new Set(puntos.map((p) => p.id)),
      ids = new Set(),
      lista = new Set(),
      porAve = new Map();
    for (const r of evidencia.rows) {
      if (
        !r.clip ||
        ids.has(r.clip) ||
        !r.cientifico ||
        !coord.has(r.punto) ||
        !/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(r.fecha) ||
        isNaN(Date.parse(r.fecha.replace(" ", "T") + "Z"))
      )
        throw new Error("Registro inválido: " + r.clip);
      ids.add(r.clip);
      if (!porAve.has(r.cientifico)) porAve.set(r.cientifico, []);
      porAve.get(r.cientifico).push(r);
    }
    for (const row of especies.rows) {
      const sci = row.cientifico,
        flag = fold(row.publicar);
      if (!sci || lista.has(sci) || !["si", "no"].includes(flag))
        throw new Error("Especie duplicada o estado inválido: " + sci);
      lista.add(sci);
      if (flag === "no" || !porAve.has(sci)) continue;
      const perfil = perfiles[sci] || {};
      const s = {
        ...perfil,
        cientifico: sci,
        es: row.nombre_es || perfil.es,
        en: row.nombre_en || perfil.en,
        familia: row.familia || perfil.familia || "",
        clips: porAve.get(sci).sort((a, b) => a.fecha.localeCompare(b.fecha)),
      };
      const cambio = inventario.referenciasXC?.[sci];
      if (cambio) {
        // Una referencia nueva elegida por quien edita la ficha tiene prioridad.
        if (cambio.anterior && registroXC(s.audio?.fuente) === cambio.anterior)
          s.audio = undefined;
        if (registroXC(s.xc) === cambio.anterior)
          s.xc = "https://xeno-canto.org/" + cambio.id;
      }
      s.grabacionXC = registroXC(s.audio?.fuente) || registroXC(s.xc);
      const referencia = window.AudiosCalidad?.[sci];
      const audioPersonalizado =
        s.audio?.archivo && !registroXC(s.audio.fuente);
      if (
        !audioPersonalizado &&
        referencia &&
        (s.grabacionXC === referencia.anterior ||
          s.grabacionXC === referencia.id)
      ) {
        const conservarArchivo =
          registroXC(s.audio?.fuente) === referencia.id &&
          resource(s.audio.archivo);
        s.audio = {
          ...referencia,
          fuente: "https://xeno-canto.org/" + referencia.id,
          archivo: conservarArchivo || referencia.archivoRemoto,
        };
        s.grabacionXC = referencia.id;
      }
      s.auditivo = Boolean(
        resource(s.audio?.archivo) ||
          s.grabacionXC ||
          s.clips.some((r) => resource(r.audio_local)),
      );
      s.indice = fold(
        [s.cientifico, s.es, s.en, s.de, s.zh, s.alias_es]
          .filter(Boolean)
          .join(" "),
      );
      publicas.set(sci, s);
    }
    registros = evidencia.rows.filter((r) => publicas.has(r.cientifico));
    const familias = [
      ...new Set([...publicas.values()].map((s) => s.familia).filter(Boolean)),
    ].sort();
    $("s-species").textContent = publicas.size;
    mostrarConservacion();
    $("s-points").textContent = puntos.length;
    $("s-family").textContent = familias.length;
    options("familia", familias, "allFamilies");
    options(
      "punto",
      puntos.map((p) => p.id),
      "allPoints",
    );
    portada();
  }
  function card(s) {
    const a = el("article", undefined, "card"),
      pic = enlace("", hrefAve(s.cientifico));
    pic.className = "picture";
    pic.tabIndex = -1;
    pic.setAttribute("aria-label", nombre(s));
    if (s.foto) {
      const img = el("img");
      img.src = s.foto.archivo;
      img.alt = nombre(s);
      img.loading = "lazy";
      img.decoding = "async";
      pic.append(img);
    } else {
      pic.classList.add("placeholder");
      pic.textContent = t("noPhoto");
    }
    const body = el("div", undefined, "card-body"),
      h = el("h3");
    h.append(enlace(nombre(s), hrefAve(s.cientifico)));
    body.append(
      el("span", s.familia, "family-tag"),
      h,
      el("i", s.cientifico, "scientific"),
    );
    if (s.auditivo) {
      const meta = el("div", undefined, "card-meta");
      meta.append(el("span", "♫ " + t("audio"), "audio-sign"));
      body.append(meta);
    }
    a.append(pic, body);
    if (s.foto) {
      const c = el("small", undefined, "card-credit");
      c.append(credit(s.foto));
      a.append(c);
    }
    return a;
  }
  function actualizar() {
    const busca = fold($("buscar").value),
      f = $("familia").value,
      p = $("punto").value,
      a = $("solo-audio").checked;
    visibles = [...publicas.values()].filter(
      (s) =>
        (!busca || s.indice.includes(busca)) &&
        (!f || s.familia === f) &&
        (!p || s.clips.some((r) => r.punto === p)) &&
        (!a || s.auditivo),
    );
    visibles.sort((a, b) => nombre(a).localeCompare(nombre(b), locale));
    $("catalogo").replaceChildren(...visibles.slice(0, limit).map(card));
    $("resultados").textContent = txt("counts", {
      n: visibles.length,
      m: publicas.size,
    });
    $("vacio").hidden = visibles.length > 0;
    $("mas").hidden = limit >= visibles.length;
    $("limpiar").hidden = !(busca || f || p || a);
  }
  function cambio() {
    limit = 9;
    actualizar();
  }
  function limpiar() {
    $("buscar").value = "";
    $("familia").value = "";
    $("punto").value = "";
    $("solo-audio").checked = false;
  }
  function filtrarPunto(id) {
    limpiar();
    $("punto").value = id;
    cambio();
    location.hash = "aves";
    $("buscar").focus({ preventScroll: true });
    $("aves").scrollIntoView();
  }
  function reproductor(path, label, alternativas = []) {
    const box = el("div"),
      audio = el("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.setAttribute("aria-label", label);
    const rutas = [
      ...new Set([path, ...alternativas].map(resource).filter(Boolean)),
    ];
    function avisar() {
      if (!box.querySelector("small")) box.append(el("small", t("errorAudio")));
    }
    if (rutas.length === 1) audio.src = rutas[0];
    else
      rutas.forEach((ruta, i) => {
        const fuente = el("source");
        fuente.src = ruta;
        if (i === rutas.length - 1) fuente.addEventListener("error", avisar);
        audio.append(fuente);
      });
    audio.addEventListener("error", avisar);
    audio.addEventListener("play", () =>
      dl.querySelectorAll("audio").forEach((a) => {
        if (a !== audio) a.pause();
      }),
    );
    box.append(audio);
    return box;
  }
  function referencia(s) {
    const grupo = el("section");
    grupo.append(el("h3", t("reference")));
    const etiqueta = t("reference") + " · " + nombre(s);
    const archivo = resource(s.audio?.archivo);
    const idXC = s.grabacionXC;
    const urlXC = idXC ? "https://xeno-canto.org/" + idXC : "";
    if (s.cientifico === "Ocreatus underwoodii")
      grupo.append(el("p", t("complexRecording"), "subtle"));
    if (archivo || idXC) {
      const descarga = idXC ? urlXC + "/download" : "";
      grupo.append(
        reproductor(archivo || descarga, etiqueta, [
          s.audio?.archivoRemoto,
          descarga,
        ]),
      );
    }
    if (s.audio?.autor) {
      const info = el("p", undefined, "credit");
      if (s.audio.calidad)
        info.append(t("quality") + " " + s.audio.calidad + " · ");
      info.append(credit(s.audio));
      if (s.audio.origen) info.append(" · " + s.audio.origen);
      grupo.append(info);
    }
    const destino = urlXC || resource(s.audio?.fuente) || resource(s.xc);
    if (destino)
      grupo.append(enlace(idXC ? t("refLink") : t("sourceAudio"), destino));
    else if (!archivo)
      grupo.append(
        enlace(
          t("xcSearch"),
          "https://xeno-canto.org/explore?query=" +
            encodeURIComponent(s.cientifico),
        ),
      );
    return grupo;
  }
  function detalle(s) {
    const box = el("div", undefined, "inside"),
      title = el("h2", nombre(s));
    title.id = "ficha-nombre";
    box.append(
      el("div", s.familia, "family-tag"),
      title,
      el("i", s.cientifico, "scientific"),
    );
    const evaluacion = inventario.conservacion[s.cientifico];
    const juntoAFoto = s.foto && (evaluacion || s.nota || s.rasgos);
    const resumen = juntoAFoto ? el("div", undefined, "species-summary") : box;
    const descripcion = juntoAFoto ? el("div", undefined, "species-description") : box;
    if (evaluacion) {
      const fuente = el("p", undefined, "subtle");
      fuente.append(
        enlace(t("redList") + " · " + evaluacion.categoria, evaluacion.url),
      );
      descripcion.append(fuente);
    }
    if (s.nota)
      descripcion.append(
        el(
          "p",
          s.cientifico === "Ocreatus underwoodii" ? t("split") : s.nota,
          "traits",
        ),
      );
    if (s.foto) {
      const fig = el("figure"),
        img = el("img");
      img.src = s.foto.archivo;
      img.alt = nombre(s);
      const c = el("figcaption");
      if (s.foto.tipo === "ilustracion") c.append(t("refIllustration") + " · ");
      c.append(credit(s.foto));
      fig.append(img, c);
      resumen.append(fig);
    }
    if (s.rasgos) {
      descripcion.append(el("h3", t("traits")));
      const traits = el("div", undefined, "traits");
      traits.append(
        el(
          "p",
          t("habitat") +
            " · " +
            t(s.rasgos.habitat === "forest" ? "forestHab" : s.rasgos.habitat),
        ),
        el("p", t("diet") + " · " + t(s.rasgos.dieta)),
        enlace(
          t("traitsSource"),
          "https://doi.org/10.6084/m9.figshare.16586228.v7",
        ),
      );
      descripcion.append(traits);
    }
    if (juntoAFoto) {
      resumen.append(descripcion);
      box.append(resumen);
    }
    box.append(el("h3", t("evidence")));
    const wrap = el("div", undefined, "table-scroll"),
      table = el("table"),
      hd = table.createTHead().insertRow();
    const local = s.clips.some((r) => resource(r.audio_local));
    for (const key of [
      "clip",
      "date",
      "point",
      ...(local ? ["localAudio"] : []),
    ]) {
      const th = el("th", t(key));
      th.scope = "col";
      hd.append(th);
    }
    const tb = table.createTBody();
    for (const r of s.clips) {
      const tr = tb.insertRow();
      [r.clip, fecha(r.fecha) + " · " + r.fecha.slice(11), r.punto].forEach(
        (v) => (tr.insertCell().textContent = v),
      );
      if (local) {
        const td = tr.insertCell();
        if (resource(r.audio_local))
          td.append(reproductor(r.audio_local, t("localAudio") + " " + r.clip));
        else td.textContent = "—";
      }
    }
    wrap.append(table);
    box.append(wrap);
    box.append(referencia(s));
    if (s.ebird) {
      const refs = el("p", undefined, "refs");
      const eb = new URL(s.ebird);
      eb.searchParams.set("siteLanguage", idioma === "zh" ? "zh_CN" : idioma);
      refs.append(enlace(t("ebird"), eb.href));
      box.append(refs);
    }
    return box;
  }
  function parar() {
    dl.querySelectorAll("audio").forEach((a) => a.pause());
  }
  function salir() {
    parar();
    if (dl.open) dl.close();
    if (location.hash.startsWith("#ave="))
      history.replaceState(
        null,
        "",
        location.pathname + location.search + (previa || "#aves"),
      );
    if (ultimoFoco?.isConnected) ultimoFoco.focus({ preventScroll: true });
  }
  function ruta() {
    if (!location.hash.startsWith("#ave=")) {
      if (dl.open) {
        parar();
        dl.close();
      }
      return;
    }
    let sci;
    try {
      sci = decodeURIComponent(location.hash.slice(5));
    } catch {
      return;
    }
    const s = publicas.get(sci);
    if (!s) {
      salir();
      return;
    }
    parar();
    $("ficha-contenido").replaceChildren(detalle(s));
    if (!dl.open) dl.showModal();
    dl.scrollTop = 0;
  }
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest?.('a[href^="#ave="]');
    if (!anchor || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    previa = location.hash.startsWith("#ave=")
      ? "#aves"
      : location.hash || "#aves";
    ultimoFoco = anchor;
    history.pushState(null, "", anchor.href);
    ruta();
  });
  dl.addEventListener("cancel", (e) => {
    e.preventDefault();
    salir();
  });
  dl.addEventListener("click", (e) => {
    if (e.target === dl) salir();
  });
  $("cerrar").addEventListener("click", salir);
  window.addEventListener("hashchange", ruta);
  $("buscar").addEventListener("input", cambio);
  ["familia", "punto", "solo-audio"].forEach((id) =>
    $(id).addEventListener("change", cambio),
  );
  $("limpiar").addEventListener("click", () => {
    limpiar();
    cambio();
  });
  $("mas").addEventListener("click", () => {
    const antes = limit;
    limit += 9;
    actualizar();
    $("catalogo")
      .children[antes]?.querySelector("h3 a")
      ?.focus({ preventScroll: true });
  });
  const archivos = [
    "especies.csv",
    "registros.csv",
    "fichas.json",
    "puntos.json",
  ];
  function presentar([especies, evidencia, perfiles, coords]) {
    publicas.clear();
    puntos = coords;
    montar(especies, evidencia, perfiles);
    actualizar();
    ruta();
    window.MapaBosque.iniciar({ puntos, registros, onPunto: filtrarPunto });
    $("error").hidden = true;
  }
  function errorDatos(err) {
    $("error").hidden = false;
    $("error").textContent = t("dataError") + " (" + err.message + ")";
  }
  if (location.protocol === "file:") {
    $("local-lector").hidden = false;
    $("local-files").addEventListener("change", async (e) => {
      const elegidos = new Map(Array.from(e.target.files, (f) => [f.name, f]));
      const faltan = archivos.filter((f) => !elegidos.has(f));
      $("local-status").textContent = faltan.length
        ? t("missing") + " · " + faltan.join(", ")
        : "";
      if (faltan.length) return;
      try {
        const datos = await Promise.all(
          archivos.map(async (nombre) => {
            const contenido = await elegidos.get(nombre).text();
            return nombre.endsWith(".csv")
              ? parseCsv(contenido)
              : JSON.parse(contenido);
          }),
        );
        presentar(datos);
        $("local-lector").hidden = true;
      } catch (err) {
        errorDatos(err);
      }
    });
  } else {
    Promise.all(archivos.map(load)).then(presentar).catch(errorDatos);
  }
})();
