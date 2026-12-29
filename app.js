"use strict";

const PROPERTIES = [
  { id:"casa-mediterranea", name:"Casa Mediterránea en Cabrera", detailName:"Casa Mediterránea en Cabrera de Mar",
    op:"alquiler", badge:"Alquiler · Amueblado", zone:"Cabrera de Mar", area:"maresme", price:2400, priceLabel:"2.400 €/mes",
    m2:240, beds:4, baths:3, plot:"620 m²", type:"casa", typeLabel:"Casa", equip:"amueblado",
    meta:"Cabrera de Mar · 240 m² · 4 hab · Jardín y piscina privada", img:"assets/casa-mediterranea.jpg",
    sub:"Cabrera de Mar, El Maresme · A 5 minutos del mar y 25 minutos de Barcelona", ref:"SB-014",
    headline:"Luz natural, jardín privado y mobiliario a medida",
    desc:["Situada en una calle tranquila de Cabrera de Mar, esta vivienda unifamiliar destaca por su orientación sur y su relación fluida entre el interior y el jardín con piscina.",
          "Se entrega completamente amueblada con piezas de roble natural, textiles de lino y cocina equipada, lista para instalarse desde el primer día. También ofrecemos opción sin amueblar para estancias de larga duración."],
    note:"En la reforma de 2024 abrimos la zona de día en un único volumen continuo hacia el porche, incorporando carpintería mínima de aluminio térmico, pavimento continuo de microcemento y aerotermia de alta eficiencia.",
    features:["Piscina salina y jardín consolidado","Orientación sur con luz todo el día","Climatización por aerotermia","Garaje privado para 2 vehículos"],
    gallery:["assets/detail-main.jpg","assets/detail-1.jpg","assets/detail-2.jpg","assets/detail-3.jpg"] },
  { id:"loft-eixample", name:"Loft con Volta en l'Eixample", detailName:"Loft con Volta en l'Eixample",
    op:"alquiler", badge:"Alquiler · Sin amueblar", zone:"Barcelona", area:"barcelona", price:1850, priceLabel:"1.850 €/mes",
    m2:115, beds:2, baths:2, plot:"-", type:"loft", typeLabel:"Loft", equip:"sin-amueblar",
    meta:"Barcelona · 115 m² · 2 hab · Techos altos y luz natural", img:"assets/loft-eixample.jpg",
    sub:"L'Eixample, Barcelona · Volta catalana original y doble orientación", ref:"SB-021",
    headline:"Volta catalana, techos altos y luz de mañana",
    desc:["Loft en finca regia del Eixample con la volta catalana recuperada, carpinterías de madera restauradas y una zona de día abierta que respira.",
          "Se alquila sin amueblar para que lo decores a tu gusto, con cocina equipada y dos baños completos."],
    note:"Recuperamos la volta original retirando el falso techo y dejamos la estructura vista: el espacio ganó altura, luz y carácter sin tocar la distribución.",
    features:["Volta catalana original","Techos de 3,4 m","Doble orientación","Cocina equipada"],
    gallery:["assets/loft-eixample.jpg","assets/piso-gracia.jpg","assets/caso-02.jpg"] },
  { id:"villa-alella", name:"Villa Minimalista en Alella", detailName:"Villa Minimalista en Alella",
    op:"venta", badge:"Venta · Reforma de autor", zone:"Alella", area:"maresme", price:1280000, priceLabel:"1.280.000 €",
    m2:360, beds:5, baths:4, plot:"1.450 m²", type:"villa", typeLabel:"Villa", equip:"reforma",
    meta:"Alella · 360 m² · 5 hab · Vistas abiertas al mar", img:"assets/villa-alella.jpg",
    sub:"Alella, El Maresme · Vistas abiertas al mar y a la viña", ref:"SB-007",
    headline:"Piedra, vidrio y vistas abiertas al Mediterráneo",
    desc:["Villa de arquitectura contemporánea en la zona alta de Alella, con volúmenes de piedra local y grandes paños de vidrio orientados al mar.",
          "Reforma de autor dirigida por nuestro estudio: redistribución completa, eficiencia energética A y materiales nobles en cada estancia."],
    note:"La casa se abre al paisaje con una terraza en voladizo sobre la ladera. Cada estancia principal mira al mar, incluso la cocina.",
    features:["Vistas abiertas al mar","Certificado energético A","Piscina y jardín mediterráneo","Domótica integral"],
    gallery:["assets/villa-alella.jpg","assets/hero.jpg","assets/villa-sant-vicenc.jpg"] },
  { id:"atico-mataro", name:"Ático con Terraza en Mataró", detailName:"Ático con Terraza en Mataró",
    op:"venta", badge:"Venta · Listo para entrar", zone:"Mataró", area:"maresme", price:540000, priceLabel:"540.000 €",
    m2:145, beds:3, baths:2, plot:"Terraza 60 m²", type:"atico", typeLabel:"Ático", equip:"listo",
    meta:"Mataró · 145 m² · 3 hab · Terraza 60 m² frente al mar", img:"assets/atico-mataro.jpg",
    sub:"Mataró, El Maresme · Primera línea de mar, listo para entrar", ref:"SB-018",
    headline:"Una terraza de 60 m² frente al mar",
    desc:["Ático reformado en primera línea de Mataró, con la zona de día completamente abierta a una terraza de 60 m² con pérgola de madera.",
          "Listo para entrar: cocina nueva, baños renovados y carpinterías con rotura de puente térmico."],
    note:"Derribamos el tabique entre salón y terraza y unificamos el pavimento. La vivienda se vive como un único espacio mirando al mar.",
    features:["Terraza de 60 m²","Primera línea de mar","Pérgola de madera","Plaza de aparcamiento"],
    gallery:["assets/atico-mataro.jpg","assets/detail-3.jpg","assets/casa-mediterranea.jpg"] },
  { id:"villa-sant-vicenc", name:"Villa en Sant Vicenç de Montalt", detailName:"Villa en Sant Vicenç de Montalt",
    op:"venta", badge:"Venta · Exclusiva", zone:"Sant Vicenç de Montalt", area:"maresme", price:1490000, priceLabel:"1.490.000 €",
    m2:410, beds:5, baths:5, plot:"1.900 m²", type:"villa", typeLabel:"Villa", equip:"exclusiva",
    meta:"Sant Vicenç de Montalt · 410 m² · 5 hab · Piscina desbordante", img:"assets/villa-sant-vicenc.jpg",
    sub:"Sant Vicenç de Montalt, El Maresme · Exclusiva Simple BCN", ref:"SB-003",
    headline:"Piscina desbordante sobre la costa del Maresme",
    desc:["Villa exclusiva en la zona residencial de Sant Vicenç de Montalt, con piscina desbordante, casa de invitados y jardín consolidado de pinos.",
          "Cinco dormitorios en suite, gimnasio, bodega y una zona de día que se abre por completo al porche y a la piscina."],
    note:"Una casa pensada para el verano: sombra de pinos, brisa del mar y todos los espacios de día conectados con el exterior.",
    features:["Piscina desbordante","Casa de invitados","Jardín de 1.900 m²","Gimnasio y bodega"],
    gallery:["assets/villa-sant-vicenc.jpg","assets/hero.jpg","assets/villa-alella.jpg"] },
  { id:"piso-gracia", name:"Piso Modernista en Vila de Gràcia", detailName:"Piso Modernista en Vila de Gràcia",
    op:"alquiler", badge:"Alquiler · Amueblado", zone:"Barcelona", area:"barcelona", price:1950, priceLabel:"1.950 €/mes",
    m2:98, beds:2, baths:1, plot:"-", type:"piso", typeLabel:"Piso", equip:"amueblado",
    meta:"Barcelona · 98 m² · 2 hab · Suelo hidráulico original", img:"assets/piso-gracia.jpg",
    sub:"Vila de Gràcia, Barcelona · Suelo hidráulico y balcones a la calle", ref:"SB-026",
    headline:"Suelo hidráulico original en el corazón de Gràcia",
    desc:["Piso modernista amueblado con suelo hidráulico original, techos artesonados y balcones sobre una calle tranquila de la Vila de Gràcia.",
          "Ideal para parejas o profesionales que buscan el carácter de Gràcia con la comodidad de entrar a vivir."],
    note:"Restauramos el suelo hidráulico pieza a pieza y actualizamos cocina y baño sin perder el alma modernista del piso.",
    features:["Suelo hidráulico original","Amueblado con piezas de autor","Balcones a la calle","Aire acondicionado"],
    gallery:["assets/piso-gracia.jpg","assets/loft-eixample.jpg","assets/detail-2.jpg"] }
];

const ICONS = {
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
  reset:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg>',
  compass:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.5 4.5l1.5 1.5M18 18l1.5 1.5M19.5 4.5 18 6M6 18l-1.5 1.5"/></svg>',
  key:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M17 6l3 3M14 9l2.5 2.5"/></svg>',
  mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  pool:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 17c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 21c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M7 15V5a2 2 0 0 1 4 0M14 15V5a2 2 0 0 1 4 0M7 9h11"/></svg>',
  car:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16 5.6 9.5A2 2 0 0 1 7.5 8h9a2 2 0 0 1 1.9 1.5L20 16M4 16h16M4 16v3M20 16v3M7.5 13h.01M16.5 13h.01"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15zM5 19c3-6 7-10 11-12"/></svg>'
};
const FEATURE_ICONS = [ICONS.pool, ICONS.sun, ICONS.leaf, ICONS.car];

const main = document.getElementById("main");
const toast = document.getElementById("toast");
let toastTimer = null;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"), 4200);
}
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

function cardHTML(p){
  return `<a class="card" href="#/vivienda/${p.id}" aria-label="Ver ${esc(p.name)}, ${esc(p.priceLabel)}">
    <div class="card-media"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy"><span class="badge">${esc(p.badge)}</span></div>
    <div class="card-body"><div class="card-top"><h3>${esc(p.name)}</h3><span class="price">${esc(p.priceLabel)}</span></div>
    <p class="card-meta">${esc(p.meta)}</p></div></a>`;
}

function beforeAfterHTML(id, img, alt){
  return `<div class="before-after">
    <div class="ba-toggle" role="group" aria-label="Comparar antes y después">
      <button type="button" class="ba-btn" data-ba="${id}" data-state="despues" aria-pressed="true">Después</button>
      <button type="button" class="ba-btn" data-ba="${id}" data-state="antes" aria-pressed="false">Antes</button>
    </div>
    <img class="ba-img" id="ba-${id}" src="${img}" alt="${esc(alt)}">
  </div>`;
}
function bindBeforeAfter(scope){
  scope.querySelectorAll("[data-ba]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.ba, state = btn.dataset.state;
      scope.querySelectorAll(`[data-ba="${id}"]`).forEach(b=>b.setAttribute("aria-pressed", String(b===btn)));
      const img = document.getElementById("ba-"+id);
      if(img) img.classList.toggle("is-before", state==="antes");
    });
  });
}

function demoForm(form, successMsg){
  form.addEventListener("submit", e=>{
    e.preventDefault();
    const msg = form.querySelector(".form-msg");
    if(msg) msg.textContent = successMsg;
    showToast(successMsg);
    form.reset();
  });
}

/* ---------- HOME ---------- */
function viewHome(){
  const featured = PROPERTIES.slice(0,4);
  main.innerHTML = `
  <div class="wrap hero">
    <p class="eyebrow">Cabrera de Mar · Maresme · Barcelona</p>
    <h1>Viviendas con luz propia y arquitectura a medida</h1>
    <p class="lead">Pisos, casas y lofts seleccionados en las mejores zonas del Maresme y Barcelona. Gestión inmobiliaria cercana, diseño de interiores y reformas integrales dirigidas por nuestro arquitecto.</p>
    <form class="search-bar" id="heroSearch">
      <div class="field"><label for="hs-op">Operación</label>
        <select id="hs-op"><option value="">Alquiler y Venta</option><option value="alquiler">Alquiler</option><option value="venta">Venta</option></select></div>
      <div class="field"><label for="hs-zone">Zona</label>
        <select id="hs-zone"><option value="">Maresme &amp; Barcelona</option><option value="maresme">Maresme</option><option value="barcelona">Barcelona</option></select></div>
      <div class="field"><label for="hs-equip">Equipamiento</label>
        <select id="hs-equip"><option value="">Indiferente</option><option value="amueblado">Amueblado</option><option value="sin-amueblar">Sin amueblar</option><option value="listo">Listo para entrar</option></select></div>
      <button class="btn btn-dark" type="submit">${ICONS.search} Buscar viviendas</button>
    </form>
    <figure class="hero-figure">
      <img src="assets/hero.jpg" alt="Vivienda unifamiliar reformada con piscina y vistas al mar en Cabrera de Mar">
      <figcaption><span>Cabrera de Mar · Vivienda unifamiliar reformada · 380 m²</span><b>Arquitectura Simple BCN</b></figcaption>
    </figure>
  </div>

  <section class="block"><div class="wrap">
    <div class="section-head">
      <div><p class="eyebrow">Cartera seleccionada</p><h2>Viviendas destacadas</h2></div>
      <div class="tabs" role="tablist" aria-label="Filtrar destacadas por operación">
        <button class="tab" role="tab" data-tab="" aria-selected="true">Todas (${featured.length})</button>
        <button class="tab" role="tab" data-tab="alquiler" aria-selected="false">Alquiler</button>
        <button class="tab" role="tab" data-tab="venta" aria-selected="false">Venta</button>
      </div>
    </div>
    <div class="cards" id="featuredCards">${featured.map(cardHTML).join("")}</div>
    <p style="margin:34px 0 0"><a class="btn btn-light" href="#/viviendas">Ver todo el catálogo ${ICONS.arrow}</a></p>
  </div></section>

  <section class="block alt"><div class="wrap split">
    <div>
      <p class="eyebrow">Arquitectura &amp; interiorismo</p>
      <h2>Diseñamos y transformamos viviendas con criterio arquitectónico</h2>
      <p class="lead">Uno de nuestros socios fundadores es arquitecto. Acompañamos tanto a particulares como a inversores desde la búsqueda del inmueble hasta el proyecto de reforma integral y diseño de interiores.</p>
      <ul class="check-list">
        <li>${ICONS.compass} Estudios de viabilidad antes de comprar o invertir</li>
        <li>${ICONS.sun} Redistribución espacial para maximizar la luz natural</li>
        <li>${ICONS.key} Entrega llave en mano: amueblado o listo para decorar</li>
      </ul>
      <a class="btn btn-light" href="#/arquitectura">Consultar reforma o inversión</a>
    </div>
    <div>
      <p class="ba-caption">Sant Vicenç de Montalt · 165 m² · Reforma 2025</p>
      ${beforeAfterHTML("home","assets/reforma-despues.jpg","Salón y cocina reformados con vigas de madera y vistas al mar")}
    </div>
  </div></section>

  <section class="block" id="especialidades"><div class="wrap">
    <p class="eyebrow">Especialidades</p>
    <h2 style="font-size:clamp(30px,3.6vw,44px)">TU inmobiliaria en el Maresme y Barcelona</h2>
    <div class="spec-grid">
      <article class="spec"><p class="eyebrow">01 · Alquiler</p><h3>Viviendas listas o a tu gusto</h3>
        <p>Amplia cartera en alquiler en Cabrera de Mar, el Maresme y Barcelona. Pisos amueblados listos para entrar o espacios vacíos para decorar.</p>
        <a href="#/viviendas?op=alquiler">Explorar alquileres →</a></article>
      <article class="spec"><p class="eyebrow">02 · Compraventa</p><h3>Asesoramiento e inversión</h3>
        <p>Acompañamiento integral para comprar, vender o invertir con seguridad en activos residenciales de alta demanda en la costa catalana.</p>
        <a href="#/contacto">Hablar con un asesor →</a></article>
      <article class="spec"><p class="eyebrow">03 · Reformas</p><h3>Arquitectura e interiorismo</h3>
        <p>Rediseñamos viviendas desde la arquitectura: distribución, materiales nobles, eficiencia energética y dirección completa de obra.</p>
        <a href="#/arquitectura">Ver proyectos →</a></article>
    </div>
  </div></section>

  <section class="block" id="contacto" style="padding-top:0"><div class="wrap">
    <div class="contact-panel">
      <div>
        <p class="eyebrow">Búsqueda personalizada</p>
        <h2>Cuéntanos qué vivienda buscas y la encontramos por ti</h2>
        <p class="lead">Envíanos tus peticiones sin compromiso. Atendemos personalmente desde nuestra oficina en Cabrera de Mar.</p>
        <ul class="contact-lines">
          <li>${ICONS.mail} <a href="mailto:hola@simplebcn.com">hola@simplebcn.com</a></li>
          <li>${ICONS.phone} 677 988 152 (WhatsApp / Tel.)</li>
          <li>${ICONS.pin} Pla del Molí nº 22, 08349 Cabrera de Mar</li>
        </ul>
      </div>
      <form id="contactForm" novalidate>
        <div class="form-grid">
          <div class="field"><label for="cf-name">Nombre completo</label><input id="cf-name" name="name" type="text" placeholder="Laura Soler" autocomplete="name" required></div>
          <div class="field"><label for="cf-email">Correo electrónico</label><input id="cf-email" name="email" type="email" placeholder="laura@ejemplo.com" autocomplete="email" required></div>
          <div class="field full"><label for="cf-msg">¿Qué necesitas? (Alquiler, compra, reforma o inversión)</label>
            <textarea id="cf-msg" name="msg" placeholder="Busco casa luminosa en Cabrera de Mar o Alella, 3-4 habitaciones..." required></textarea></div>
        </div>
        <p style="margin:20px 0 0"><button class="btn btn-dark" type="submit">Enviar petición</button></p>
        <p class="form-msg" aria-live="polite"></p>
      </form>
    </div>
  </div></section>`;

  document.getElementById("heroSearch").addEventListener("submit", e=>{
    e.preventDefault();
    const q = new URLSearchParams();
    const op = document.getElementById("hs-op").value;
    const zone = document.getElementById("hs-zone").value;
    const equip = document.getElementById("hs-equip").value;
    if(op) q.set("op",op); if(zone) q.set("area",zone); if(equip) q.set("equip",equip);
    location.hash = "#/viviendas" + (q.toString() ? "?" + q.toString() : "");
  });
  main.querySelectorAll("[data-tab]").forEach(tab=>{
    tab.addEventListener("click", ()=>{
      main.querySelectorAll("[data-tab]").forEach(t=>t.setAttribute("aria-selected", String(t===tab)));
      const list = tab.dataset.tab ? featured.filter(p=>p.op===tab.dataset.tab) : featured;
      document.getElementById("featuredCards").innerHTML = list.map(cardHTML).join("");
    });
  });
  bindBeforeAfter(main);
  demoForm(document.getElementById("contactForm"), "Petición enviada (demo). Te contactaríamos en menos de 24 h laborables.");
}

/* ---------- CATALOG ---------- */
const FILTERS = { op:"", area:"", zone:"", type:"", equip:"", price:"", beds:"" };
function viewCatalog(params){
  Object.keys(FILTERS).forEach(k=>{ FILTERS[k] = params.get(k) || ""; });
  main.innerHTML = `
  <div class="wrap">
    <div class="page-head">
      <p class="eyebrow">Cartera Maresme &amp; Barcelona</p>
      <div class="head-row">
        <div><h1>Catálogo de viviendas</h1>
        <p class="lead">Casas, pisos y lofts con luz natural en alquiler y venta. Opciones listas para entrar o sin amueblar para decorar a tu gusto.</p></div>
        <p class="count" id="resultCount" aria-live="polite"></p>
      </div>
    </div>
    <form class="filters" id="filters" aria-label="Filtros del catálogo">
      <div class="field"><label for="f-op">Operación</label>
        <select id="f-op"><option value="">Alquiler y Venta</option><option value="alquiler">Alquiler</option><option value="venta">Venta</option></select></div>
      <div class="field"><label for="f-zone">Zona</label>
        <select id="f-zone"><option value="">Maresme y Barcelona</option>
          <option value="Cabrera de Mar">Cabrera de Mar</option><option value="Alella">Alella</option>
          <option value="Mataró">Mataró</option><option value="Sant Vicenç de Montalt">Sant Vicenç de Montalt</option>
          <option value="Barcelona">Barcelona</option></select></div>
      <div class="field"><label for="f-type">Tipología</label>
        <select id="f-type"><option value="">Todas</option><option value="casa">Casa</option><option value="villa">Villa</option>
          <option value="piso">Piso</option><option value="loft">Loft</option><option value="atico">Ático</option></select></div>
      <div class="field"><label for="f-equip">Equipamiento</label>
        <select id="f-equip"><option value="">Indiferente</option><option value="amueblado">Amueblado</option>
          <option value="sin-amueblar">Sin amueblar</option><option value="listo">Listo para entrar</option>
          <option value="reforma">Reforma de autor</option><option value="exclusiva">Exclusiva</option></select></div>
      <div class="field"><label for="f-price">Precio máximo</label>
        <select id="f-price"><option value="">Sin límite</option>
          <option value="2000">Alquiler hasta 2.000 €/mes</option><option value="2500">Alquiler hasta 2.500 €/mes</option>
          <option value="600000">Venta hasta 600.000 €</option><option value="1300000">Venta hasta 1.300.000 €</option>
          <option value="1500000">Venta hasta 1.500.000 €</option></select></div>
      <div class="field"><label for="f-beds">Habitaciones</label>
        <select id="f-beds"><option value="">Indiferente</option><option value="2">2 o más</option>
          <option value="3">3 o más</option><option value="4">4 o más</option><option value="5">5 o más</option></select></div>
      <div class="clear-cell"><button class="btn btn-light" type="button" id="clearFilters">${ICONS.reset} Limpiar filtros</button></div>
    </form>
    <div class="cards" id="catalogCards"></div>
    <div class="cta-panel">
      <div><p class="eyebrow">Encargo directo</p>
        <h2>¿Buscas algo específico en el Maresme o Barcelona?</h2>
        <p>Envíanos tus criterios a hola@simplebcn.com o llámanos al 677 988 152 y encontramos la vivienda ideal por ti.</p></div>
      <a class="btn btn-dark" href="#/contacto">Enviar petición</a>
    </div>
    <div style="height:70px"></div>
  </div>`;

  const els = { op:"f-op", zone:"f-zone", type:"f-type", equip:"f-equip", price:"f-price", beds:"f-beds" };
  Object.entries(els).forEach(([k,id])=>{ document.getElementById(id).value = FILTERS[k] || ""; });
  if(FILTERS.area && !FILTERS.zone){
    /* area from home search: keep as hidden constraint until user picks a zone */
  }
  function apply(){
    Object.entries(els).forEach(([k,id])=>{ FILTERS[k] = document.getElementById(id).value; });
    if(FILTERS.zone) FILTERS.area = "";
    const list = PROPERTIES.filter(p=>{
      if(FILTERS.op && p.op!==FILTERS.op) return false;
      if(FILTERS.area && p.area!==FILTERS.area) return false;
      if(FILTERS.zone && p.zone!==FILTERS.zone) return false;
      if(FILTERS.type && p.type!==FILTERS.type) return false;
      if(FILTERS.equip && p.equip!==FILTERS.equip) return false;
      if(FILTERS.price && p.price > Number(FILTERS.price)) return false;
      if(FILTERS.beds && p.beds < Number(FILTERS.beds)) return false;
      return true;
    });
    document.getElementById("resultCount").textContent =
      list.length === 1 ? "1 vivienda disponible" : list.length + " viviendas disponibles";
    document.getElementById("catalogCards").innerHTML = list.length
      ? list.map(cardHTML).join("")
      : `<div class="empty" style="grid-column:1/-1"><h3>Sin resultados con estos filtros</h3>
         <p>Prueba a ampliar la zona o el precio, o cuéntanos qué buscas y lo encontramos por ti.</p>
         <button class="btn btn-dark" type="button" id="emptyClear">Limpiar filtros</button></div>`;
    const ec = document.getElementById("emptyClear");
    if(ec) ec.addEventListener("click", clearAll);
  }
  function clearAll(){
    Object.keys(FILTERS).forEach(k=>FILTERS[k]="");
    Object.values(els).forEach(id=>document.getElementById(id).value="");
    apply();
  }
  Object.values(els).forEach(id=>document.getElementById(id).addEventListener("change", apply));
  document.getElementById("clearFilters").addEventListener("click", clearAll);
  apply();
}

/* ---------- DETAIL ---------- */
function viewDetail(id){
  const p = PROPERTIES.find(x=>x.id===id) || PROPERTIES[0];
  const priceLabel = p.op==="alquiler" ? "Renta mensual" : "Precio de venta";
  main.innerHTML = `
  <div class="wrap">
    <a class="back-link" href="#/viviendas">${ICONS.back} Volver al catálogo</a>
    <div class="detail-head">
      <div>
        <div class="detail-tags"><span class="tag">${esc(p.badge)}</span><span class="ref">Ref. ${esc(p.ref)}</span></div>
        <h1>${esc(p.detailName)}</h1>
        <p class="detail-sub">${esc(p.sub)}</p>
      </div>
      <div class="detail-price"><p class="eyebrow">${priceLabel}</p><strong>${esc(p.priceLabel)}</strong></div>
    </div>
    <div class="gallery">
      <div class="gallery-main"><img id="galleryMain" src="${p.gallery[0]}" alt="${esc(p.detailName)}"></div>
      <div class="gallery-thumbs" role="group" aria-label="Galería de fotos">
        ${p.gallery.slice(1).map((g,i)=>`<button type="button" class="thumb" data-src="${g}" aria-pressed="false" aria-label="Ver foto ${i+2} de ${esc(p.detailName)}"><img src="${g}" alt="" loading="lazy"></button>`).join("")}
      </div>
    </div>
    <div class="detail-grid">
      <div>
        <div class="specs">
          <div><span>Superficie</span><strong>${p.m2} m²</strong></div>
          <div><span>Dormitorios</span><strong>${p.beds} hab.</strong></div>
          <div><span>Baños</span><strong>${p.baths} baños</strong></div>
          <div><span>${p.type==="piso"||p.type==="loft" ? "Tipología" : "Parcela"}</span><strong>${p.plot==="-" ? p.typeLabel : esc(p.plot)}</strong></div>
        </div>
        <h2>${esc(p.headline)}</h2>
        ${p.desc.map(d=>`<p>${esc(d)}</p>`).join("")}
        <div class="arch-note">
          <p class="eyebrow">Nota del arquitecto · Simple BCN</p>
          <p>“${esc(p.note)}”</p>
        </div>
        <ul class="features">
          ${p.features.map((f,i)=>`<li>${FEATURE_ICONS[i%FEATURE_ICONS.length]} ${esc(f)}</li>`).join("")}
        </ul>
      </div>
      <aside class="visit-card" aria-label="Concertar visita">
        <p class="eyebrow">Agenda una visita</p>
        <h2>Concertar visita privada</h2>
        <p>Visitas presenciales o por videollamada con nuestro equipo en Cabrera de Mar.</p>
        <form id="visitForm" novalidate>
          <div class="field"><label for="vf-name">Nombre completo</label>
            <input id="vf-name" type="text" placeholder="Marc Puig" autocomplete="name" required></div>
          <div class="field"><label for="vf-contact">Email o teléfono</label>
            <input id="vf-contact" type="text" placeholder="marc@ejemplo.com · 600 000 000" autocomplete="email" required></div>
          <div class="field"><label for="vf-mode">Modalidad</label>
            <select id="vf-mode"><option>Visita presencial en Cabrera de Mar</option><option>Videollamada</option><option>Primero quiero más información</option></select></div>
          <button class="btn btn-dark" type="submit">Solicitar visita</button>
          <p class="form-msg" aria-live="polite"></p>
        </form>
        <div class="visit-contact">
          <span>${ICONS.phone} 677 988 152 (WhatsApp)</span>
          <a href="mailto:hola@simplebcn.com">${ICONS.mail} hola@simplebcn.com</a>
        </div>
      </aside>
    </div>
  </div>`;
  const mainImg = document.getElementById("galleryMain");
  const firstSrc = p.gallery[0];
  main.querySelectorAll(".thumb").forEach(t=>{
    t.addEventListener("click", ()=>{
      const wasActive = t.getAttribute("aria-pressed")==="true";
      main.querySelectorAll(".thumb").forEach(x=>x.setAttribute("aria-pressed","false"));
      if(wasActive){ mainImg.src = firstSrc; }
      else { t.setAttribute("aria-pressed","true"); mainImg.src = t.dataset.src; }
    });
  });
  demoForm(document.getElementById("visitForm"), "Visita solicitada (demo). Te confirmaríamos día y hora por email.");
}

/* ---------- ARCHITECTURE ---------- */
function viewArchitecture(){
  main.innerHTML = `
  <div class="wrap arch-hero">
    <div>
      <p class="eyebrow">Arquitectura &amp; reformas integrales</p>
      <h1>Diseño arquitectónico que multiplica el valor de cada espacio</h1>
      <p class="lead">Dirigido por nuestro socio arquitecto desde Cabrera de Mar, proyectamos reformas integrales, redistribuciones luminosas e interiorismo llave en mano para propietarios e inversores.</p>
      <div class="actions">
        <a class="btn btn-dark" href="#/contacto">Solicitar estudio de reforma</a>
        <a class="btn btn-light" href="#/arquitectura" data-scroll="proyectos">Ver proyectos</a>
      </div>
    </div>
    <figure class="arch-figure">
      <img src="assets/arquitecta.jpg" alt="Arquitecta del estudio Simple BCN trabajando sobre planos">
      <figcaption><span>Estudio Simple BCN · Cabrera de Mar</span><b>Pla del Molí 22</b></figcaption>
    </figure>
  </div>

  <section class="block alt" id="proyectos"><div class="wrap">
    <p class="eyebrow">Proyectos realizados</p>
    <h2 style="font-size:clamp(30px,3.6vw,44px);margin-bottom:36px">Transformaciones en Maresme y Barcelona</h2>

    <article class="case">
      <div>
        <p class="eyebrow">Caso 01 · Sant Vicenç de Montalt</p>
        <h3>Apertura al Mediterráneo</h3>
        <p>Eliminamos tabiques oscuros de los años 70 para crear una planta diáfana con cocina en roble natural, pavimento de microcemento y luz cruzada hacia el mar.</p>
        <div class="case-specs">
          <div><span>Superficie</span><strong>165 m²</strong></div>
          <div><span>Alcance</span><strong>Reforma integral</strong></div>
        </div>
      </div>
      <div class="case-media">${beforeAfterHTML("caso01","assets/caso-01.jpg","Salón y cocina reformados en Sant Vicenç de Montalt")}</div>
    </article>

    <article class="case reverse">
      <div class="case-media"><img src="assets/caso-02.jpg" alt="Loft industrial en doble altura en Poblenou" style="border-radius:18px"></div>
      <div>
        <p class="eyebrow">Caso 02 · Poblenou, Barcelona</p>
        <h3>Loft industrial en doble altura</h3>
        <p>Reconversión de antiguo taller textil en vivienda de inversión con altillo de roble, carpintería de acero y aislamiento acústico de alta eficiencia.</p>
        <div class="case-specs">
          <div><span>Superficie</span><strong>140 m²</strong></div>
          <div><span>Alcance</span><strong>Cambio de uso y obra</strong></div>
        </div>
      </div>
    </article>
  </div></section>

  <section class="block" id="metodologia"><div class="wrap">
    <p class="eyebrow">Metodología</p>
    <h2 style="font-size:clamp(30px,3.6vw,44px)">De la compra a las llaves en mano</h2>
    <div class="method-grid">
      <article class="method"><p class="eyebrow">01 · Viabilidad</p><h3>Análisis previo</h3>
        <p>Visitamos el inmueble contigo antes de comprar para estimar potencial, costes y normativa.</p></article>
      <article class="method"><p class="eyebrow">02 · Proyecto</p><h3>Diseño a medida</h3>
        <p>Planos de distribución, iluminación natural, selección de piedra, madera y presupuestos cerrados.</p></article>
      <article class="method"><p class="eyebrow">03 · Obra</p><h3>Dirección técnica</h3>
        <p>Control semanal de obra, licencias municipales y coordinación directa de industriales.</p></article>
      <article class="method"><p class="eyebrow">04 · Entrega</p><h3>Interiorismo final</h3>
        <p>Mobiliario a medida y estilismo, o gestión directa de alquiler y rentabilidad.</p></article>
    </div>
    <div class="cta-panel">
      <div><p class="eyebrow">Consulta con el arquitecto</p>
        <h2>¿Tienes una vivienda para reformar o buscas invertir?</h2>
        <p>Agenda una reunión en Pla del Molí nº 22 (Cabrera de Mar) o escríbenos a hola@simplebcn.com.</p></div>
      <a class="btn btn-dark" href="#/contacto">Solicitar reunión</a>
    </div>
  </div></section>`;
  bindBeforeAfter(main);
  main.querySelectorAll("[data-scroll]").forEach(a=>{
    a.addEventListener("click", e=>{
      e.preventDefault();
      const el = document.getElementById(a.dataset.scroll);
      if(el) el.scrollIntoView({behavior:"smooth"});
    });
  });
}

/* ---------- ROUTER ---------- */
const NAV_MAP = { "":"", viviendas:"viviendas", vivienda:"viviendas", arquitectura:"arquitectura",
                  servicios:"servicios", estudio:"estudio", contacto:"" };
function route(){
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(query || "");
  const nav = document.getElementById("mainNav");
  nav.classList.remove("open");
  document.getElementById("menuBtn").setAttribute("aria-expanded","false");
  document.querySelectorAll("[data-nav]").forEach(a=>{
    if(a.dataset.nav === (NAV_MAP[parts[0]||""] ?? "")) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  let scrollTo = null;
  if(parts.length===0){ viewHome(); }
  else if(parts[0]==="viviendas"){ viewCatalog(params); }
  else if(parts[0]==="vivienda"){ viewDetail(parts[1]); }
  else if(parts[0]==="arquitectura"){ viewArchitecture(); }
  else if(parts[0]==="servicios"){ viewHome(); scrollTo = "especialidades"; }
  else if(parts[0]==="estudio"){ viewArchitecture(); scrollTo = "metodologia"; }
  else if(parts[0]==="contacto"){ viewHome(); scrollTo = "contacto"; }
  else { viewHome(); }
  if(scrollTo){
    requestAnimationFrame(()=>{
      const el = document.getElementById(scrollTo);
      if(el) el.scrollIntoView({behavior:"smooth"});
    });
  } else {
    window.scrollTo({top:0});
  }
}
window.addEventListener("hashchange", route);

/* Menu + language */
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", ()=>{
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
document.querySelectorAll(".lang-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll(".lang-btn").forEach(b=>{
      b.classList.toggle("is-active", b===btn);
      b.setAttribute("aria-pressed", String(b===btn));
    });
    if(btn.dataset.lang==="en"){
      showToast("English version coming soon. This prototype is in Spanish.");
    } else {
      showToast("Versión en español.");
    }
  });
});

route();
