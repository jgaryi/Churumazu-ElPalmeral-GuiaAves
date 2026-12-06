/* Mapa de los puntos de monitoreo. Leaflet y el relieve regional se sirven localmente. */
(() => {
  "use strict";
  const cartografia = {
    es: {
      sitio: "Punto",
      puntos: "puntos",
      elegir: "Seleccionar un punto",
      todos: "Vista general",
      mas: "Acercar",
      menos: "Alejar",
      relieve: "Relieve local",
      calles: "Calles · en línea",
      capas: "Capas del mapa",
      ampliar: "Ampliar este grupo",
      sinMapa: "Consulta las coordenadas en el selector de puntos.",
      sinCalles:
        "La capa de calles no está disponible. Se muestra el relieve local.",
      especies: "Especies en este punto",
      ir: "Ver especies",
      mapa: "Mapa de puntos de monitoreo",
      cerrar: "Cerrar",
      escala: "Escala",
      verLimite: "Ver límite",
      fuente: "Fuente del perímetro",
      faltaPalmeral: "El Palmeral · perímetro pendiente.",
    },
    en: {
      sitio: "Point",
      puntos: "points",
      elegir: "Select a point",
      todos: "Overview",
      mas: "Zoom in",
      menos: "Zoom out",
      relieve: "Local terrain",
      calles: "Streets · online",
      capas: "Map layers",
      ampliar: "Zoom to this group",
      sinMapa: "Use the point selector to view coordinates.",
      sinCalles: "The street layer is unavailable. Local terrain is shown.",
      especies: "Species at this point",
      ir: "View species",
      mapa: "Monitoring points map",
      cerrar: "Close",
      escala: "Scale",
      verLimite: "View boundary",
      fuente: "Boundary source",
      faltaPalmeral: "El Palmeral · boundary pending.",
    },
    de: {
      sitio: "Punkt",
      puntos: "Punkte",
      elegir: "Punkt auswählen",
      todos: "Gesamtansicht",
      mas: "Vergrößern",
      menos: "Verkleinern",
      relieve: "Lokales Relief",
      calles: "Straßen · online",
      capas: "Kartenschichten",
      ampliar: "Punktgruppe vergrößern",
      sinMapa: "Die Koordinaten sind in der Punktauswahl verfügbar.",
      sinCalles:
        "Die Straßenkarte ist nicht verfügbar. Das lokale Relief wird angezeigt.",
      especies: "Arten an diesem Punkt",
      ir: "Arten anzeigen",
      mapa: "Karte der Aufnahmepunkte",
      cerrar: "Schließen",
      escala: "Maßstab",
      verLimite: "Grenze anzeigen",
      fuente: "Quelle der Gebietsgrenze",
      faltaPalmeral: "El Palmeral · Gebietsgrenze noch ausstehend.",
    },
    zh: {
      sitio: "监测点",
      puntos: "个监测点",
      elegir: "选择监测点",
      todos: "总览",
      mas: "放大",
      menos: "缩小",
      relieve: "本地地形图",
      calles: "街道地图（在线）",
      capas: "地图图层",
      ampliar: "放大查看此组",
      sinMapa: "可通过监测点选择器查看坐标。",
      sinCalles: "在线街道图不可用，现显示本地地形。",
      especies: "此监测点的鸟种",
      ir: "查看鸟种",
      mapa: "监测点地图",
      cerrar: "关闭",
      escala: "比例尺",
      verLimite: "查看边界",
      fuente: "边界来源",
      faltaPalmeral: "El Palmeral 的边界资料尚待补充。",
    },
  };

  // Los límites corresponden a los bordes de píxel del relieve en Web Mercator.
  const area = [
    [-10.68996008, -75.57014465],
    [-10.51988099, -75.36998749],
  ];
  const lugares = [
    ["Oxapampa", -10.5744142, -75.4044292],
    ["Chontabamba", -10.6027218, -75.4386853],
    ["El Tingo", -10.6086971, -75.4990661],
    ["Dos de Mayo", -10.5957283, -75.4494459],
    ["San José", -10.5938855, -75.4201271],
    ["Tsachopen", -10.5429533, -75.4410594],
  ];
  const creditoOSM =
    '© <a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  const creditoRelieve =
    '<a target="_blank" rel="noopener noreferrer" href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen · USGS</a>';
  let terminar = () => {};

  function crear(etiqueta, texto, clase) {
    const e = document.createElement(etiqueta);
    if (texto) e.textContent = texto;
    if (clase) e.className = clase;
    return e;
  }

  function iniciar({ puntos, registros, onPunto }) {
    terminar();
    const t =
      cartografia[document.documentElement.lang.split("-")[0]] ||
      cartografia.es;
    const cuadro = document.getElementById("mapa-interactivo");
    const lista = document.getElementById("lista-puntos");
    if (!cuadro || !lista) return;
    cuadro.replaceChildren();
    lista.replaceChildren();
    cuadro.setAttribute("aria-label", t.mapa);
    cuadro.setAttribute("role", "region");
    const nombre = (p) => t.sitio + " " + p.id;
    const select = crear("select");
    select.setAttribute("aria-label", t.elegir);
    select.add(new Option(t.elegir, ""));
    puntos.forEach((p) => select.add(new Option(nombre(p), p.id)));
    const reset = crear("button", t.todos, "map-general");
    reset.type = "button";
    const detalle = crear("div", "", "map-detalle");
    detalle.hidden = true;
    detalle.setAttribute("aria-live", "polite");
    const avisos = crear("small", "", "map-aviso");
    avisos.setAttribute("role", "status");
    lista.append(select, reset, detalle, avisos);

    const nEspecies = new Map();
    for (const r of registros) {
      if (!nEspecies.has(r.punto)) nEspecies.set(r.punto, new Set());
      nEspecies.get(r.punto).add(r.cientifico);
    }
    function textoEspecies(p) {
      return t.especies + " · " + (nEspecies.get(p.id)?.size || 0);
    }
    function enlaceEspecies(p) {
      const b = crear("button", t.ir, "map-catalogo");
      b.type = "button";
      b.addEventListener("click", () => onPunto(p.id));
      return b;
    }
    let elegirEnMapa = () => {};
    let verTodos = () => {};
    function seleccionar(p, enfocar) {
      select.value = p.id;
      const coords = crear(
        "span",
        p.utm + "  ·  " + p.lat.toFixed(6) + "°, " + p.lon.toFixed(6) + "°",
      );
      detalle.replaceChildren(
        crear("strong", textoEspecies(p)),
        coords,
        enlaceEspecies(p),
      );
      detalle.hidden = false;
      elegirEnMapa(p, enfocar);
    }
    function general() {
      detalle.hidden = true;
      select.value = "";
      verTodos();
    }
    select.addEventListener("change", () => {
      const p = puntos.find((p) => p.id === select.value);
      if (p) seleccionar(p, true);
      else general();
    });
    reset.addEventListener("click", general);
    if (!window.L || !puntos.length) {
      cuadro.textContent = t.sinMapa;
      return;
    }

    const L = window.L;
    const map = L.map(cuadro, {
      scrollWheelZoom: false,
      zoomControl: false,
      maxZoom: 19,
      minZoom: 11,
      zoomSnap: 0.25,
    });
    map.attributionControl.setPrefix(
      '<a target="_blank" rel="noopener noreferrer" href="https://leafletjs.com">Leaflet</a>',
    );
    L.control.zoom({ zoomInTitle: t.mas, zoomOutTitle: t.menos }).addTo(map);
    L.control
      .scale({ imperial: false })
      .addTo(map)
      .getContainer()
      .setAttribute("aria-label", t.escala);
    const relieve = L.imageOverlay("vendor/relieve.webp", area, {
      attribution: creditoOSM + " · " + creditoRelieve,
    });
    const localidades = lugares.map(([nombreLugar, lat, lon]) =>
      L.marker([lat, lon], {
        keyboard: false,
        interactive: false,
        zIndexOffset: -1000,
        icon: L.divIcon({
          className: "map-lugar",
          iconSize: [0, 0],
          html: crear("span", nombreLugar),
        }),
      }),
    );
    const local = L.layerGroup([relieve, ...localidades]).addTo(map);
    const calles = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution: creditoOSM,
        referrerPolicy: "strict-origin-when-cross-origin",
      },
    );
    const capas = L.control
      .layers(
        { [t.relieve]: local, [t.calles]: calles },
        {},
        { collapsed: true },
      )
      .addTo(map);
    const btnCapas = capas
      .getContainer()
      .querySelector(".leaflet-control-layers-toggle");
    btnCapas.title = t.capas;
    btnCapas.setAttribute("aria-label", t.capas);
    let errores = 0;
    let buenas = 0;
    calles.on("loading", () => {
      errores = 0;
      buenas = 0;
      avisos.textContent = "";
    });
    calles.on("tileerror", () => {
      errores++;
    });
    calles.on("tileload", () => {
      buenas++;
    });
    calles.on("load", () => {
      if (map.hasLayer(calles) && errores && !buenas) {
        map.removeLayer(calles);
        local.addTo(map);
        avisos.textContent = t.sinCalles;
      }
    });
    map.on("baselayerchange", () => (avisos.textContent = ""));
    const pos = (p) => L.latLng(p.lat, p.lon);
    const limites = L.latLngBounds(puntos.map(pos));
    const bosques = window.LimitesBosques?.features || [];
    for (const bosque of bosques) {
      if (!["Polygon", "MultiPolygon"].includes(bosque.geometry?.type))
        continue;
      const { nombre, codigo, fuente, url } = bosque.properties;
      const capa = L.geoJSON(bosque, {
        style: {
          color: codigo === "ACP123" ? "#15586c" : "#974b17",
          weight: 3,
          fillOpacity: 0.14,
        },
      })
        .bindTooltip(crear("span", nombre), { sticky: true })
        .addTo(map);
      const extension = capa.getBounds();
      if (!extension.isValid()) continue;
      limites.extend(extension);
      capas.addOverlay(capa, crear("span", nombre).outerHTML);
      const ver = crear("button", t.verLimite + " · " + nombre, "map-general");
      ver.type = "button";
      ver.addEventListener("click", () => {
        detalle.hidden = true;
        select.value = "";
        map.closePopup();
        capa.addTo(map);
        map.fitBounds(extension, { padding: [28, 28], maxZoom: 18 });
      });
      lista.append(ver);
      if (fuente && url && /^https:\/\//.test(url)) {
        const enlace = crear("a", t.fuente + " · " + fuente);
        enlace.href = url;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        lista.append(enlace);
      }
    }
    if (!bosques.some((f) => f.properties?.nombre === "El Palmeral"))
      lista.append(crear("small", t.faltaPalmeral, "map-aviso"));
    const marcadores = L.layerGroup().addTo(map);
    const margen = () => Math.min(52, Math.max(24, cuadro.clientWidth / 16));
    verTodos = () => {
      map.closePopup();
      const m = margen();
      map.fitBounds(limites, { padding: [m, m], maxZoom: 16, animate: false });
    };
    elegirEnMapa = (p, enfocar) => {
      if (enfocar) map.setView(pos(p), 18, { animate: false });
      const tarjeta = crear("div", "", "map-ficha");
      tarjeta.append(
        crear("strong", nombre(p)),
        crear("span", textoEspecies(p)),
        enlaceEspecies(p),
      );
      const popup = L.popup({ offset: [0, -10], maxWidth: 235 })
        .setLatLng(pos(p))
        .setContent(tarjeta)
        .openOn(map);
      const cerrar = popup
        .getElement()
        ?.querySelector(".leaflet-popup-close-button");
      if (cerrar) {
        cerrar.title = t.cerrar;
        cerrar.setAttribute("aria-label", t.cerrar);
      }
    };
    function dibujar() {
      marcadores.clearLayers();
      const grupos = [];
      // A escala regional los puntos se solapan. Se agrupan por distancia en pantalla.
      for (const p of puntos) {
        const xy = map.latLngToLayerPoint(pos(p));
        const vecinos = grupos.filter((g) =>
          g.some((q) => xy.distanceTo(q.xy) < 31),
        );
        const miembros = vecinos.flat();
        for (const g of vecinos) grupos.splice(grupos.indexOf(g), 1);
        grupos.push([...miembros, { p, xy }]);
      }
      for (const grupo of grupos) {
        const varios = grupo.length > 1;
        const p = grupo[0].p;
        const bounds = L.latLngBounds(grupo.map((v) => pos(v.p)));
        const rotulo = varios
          ? grupo.length + " " + t.puntos + " · " + t.ampliar
          : nombre(p);
        const tam = varios ? 38 : 22;
        const icon = L.divIcon({
          className: varios ? "map-grupo" : "map-punto",
          iconSize: [tam, tam],
          html: crear("span", varios ? String(grupo.length) : ""),
        });
        const m = L.marker(bounds.getCenter(), {
          title: rotulo,
          alt: rotulo,
          icon,
        }).addTo(marcadores);
        m.getElement().setAttribute("aria-label", rotulo);
        m.on("click", () => {
          if (varios)
            map.fitBounds(bounds, {
              padding: [50, 50],
              maxZoom: 19,
              animate: false,
            });
          else seleccionar(p, false);
        });
      }
    }
    verTodos();
    map.on("zoomend", dibujar);
    dibujar();
    let anchoAnterior = cuadro.clientWidth;
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            const anterior = anchoAnterior;
            anchoAnterior = cuadro.clientWidth;
            map.invalidateSize();
            if (anchoAnterior > 0 && anterior === 0) verTodos();
          });
    observer?.observe(cuadro);
    terminar = () => {
      observer?.disconnect();
      map.remove();
      terminar = () => {};
    };
  }
  window.MapaBosque = { iniciar };
})();
