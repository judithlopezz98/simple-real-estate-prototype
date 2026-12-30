"use strict";

/* ---------- I18N ES / EN ---------- */
let LANG = "es";
try { LANG = localStorage.getItem("simple-bcn-lang") === "en" ? "en" : "es"; } catch(e) {}
const STR = {
es: {
  docTitle:"Simple BCN - Viviendas y arquitectura en el Maresme y Barcelona",
  metaDesc:"Prototipo interactivo de Simple Real Estate: viviendas seleccionadas, arquitectura y reformas en Cabrera de Mar, el Maresme y Barcelona.",
  skip:"Saltar al contenido", logoAria:"Simple BCN, inicio", navAria:"Navegación principal",
  navHomes:"Viviendas", navArch:"Arquitectura", navServices:"Servicios", navStudio:"Estudio",
  langAria:"Idioma", contact:"Contactar", menuOpen:"Abrir menú", menuClose:"Cerrar menú",
  footerDesc:"Inmobiliaria y estudio de arquitectura fundado en 2016 en Cabrera de Mar. Especialistas en el Maresme y Barcelona.",
  office:"Oficina", follow:"Síguenos",
  footerNote:"Prototipo de diseño. Las viviendas, precios y datos de contacto son de ejemplo y los formularios no recogen datos.",
  langToast:"Versión en español.",
  cardView:"Ver {name}, {price}", baGroup:"Comparar antes y después", after:"Después", before:"Antes",
  homeTitle:"Viviendas con luz propia y arquitectura a medida",
  homeLead:"Pisos, casas y lofts seleccionados en las mejores zonas del Maresme y Barcelona. Gestión inmobiliaria cercana, diseño de interiores y reformas integrales dirigidas por nuestro arquitecto.",
  searchBtn:"Buscar viviendas",
  heroAlt:"Vivienda unifamiliar reformada con piscina y vistas al mar en Cabrera de Mar",
  heroCaption:"Cabrera de Mar · Vivienda unifamiliar reformada · 380 m²", archBrand:"Arquitectura Simple BCN",
  featuredEyebrow:"Cartera seleccionada", featuredTitle:"Viviendas destacadas",
  tabsAria:"Filtrar destacadas por operación", all:"Todas", rent:"Alquiler", sale:"Venta",
  viewCatalog:"Ver todo el catálogo",
  archEyebrow:"Arquitectura & interiorismo",
  archTitle:"Diseñamos y transformamos viviendas con criterio arquitectónico",
  archLead:"Uno de nuestros socios fundadores es arquitecto. Acompañamos tanto a particulares como a inversores desde la búsqueda del inmueble hasta el proyecto de reforma integral y diseño de interiores.",
  check1:"Estudios de viabilidad antes de comprar o invertir",
  check2:"Redistribución espacial para maximizar la luz natural",
  check3:"Entrega llave en mano: amueblado o listo para decorar",
  archCta:"Consultar reforma o inversión",
  baCaption:"Sant Vicenç de Montalt · 165 m² · Reforma 2025",
  reformaAlt:"Salón y cocina reformados con vigas de madera y vistas al mar",
  specEyebrow:"Especialidades", specTitle:"TU inmobiliaria en el Maresme y Barcelona",
  spec1Eyebrow:"01 · Alquiler", spec1Title:"Viviendas listas o a tu gusto",
  spec1Text:"Amplia cartera en alquiler en Cabrera de Mar, el Maresme y Barcelona. Pisos amueblados listos para entrar o espacios vacíos para decorar.",
  spec1Link:"Explorar alquileres →",
  spec2Eyebrow:"02 · Compraventa", spec2Title:"Asesoramiento e inversión",
  spec2Text:"Acompañamiento integral para comprar, vender o invertir con seguridad en activos residenciales de alta demanda en la costa catalana.",
  spec2Link:"Hablar con un asesor →",
  spec3Eyebrow:"03 · Reformas", spec3Title:"Arquitectura e interiorismo",
  spec3Text:"Rediseñamos viviendas desde la arquitectura: distribución, materiales nobles, eficiencia energética y dirección completa de obra.",
  spec3Link:"Ver proyectos →",
  contactEyebrow:"Búsqueda personalizada",
  contactTitle:"Cuéntanos qué vivienda buscas y la encontramos por ti",
  contactLead:"Envíanos tus peticiones sin compromiso. Atendemos personalmente desde nuestra oficina en Cabrera de Mar.",
  phoneLine:"677 988 152 (WhatsApp / Tel.)",
  whatNeed:"¿Qué necesitas? (Alquiler, compra, reforma o inversión)",
  emailPlaceholder:"laura@ejemplo.com",
  msgPlaceholder:"Busco casa luminosa en Cabrera de Mar o Alella, 3-4 habitaciones...",
  contactSuccess:"Petición enviada (demo). Te contactaríamos en menos de 24 h laborables.",
  catalogEyebrow:"Cartera Maresme & Barcelona", catalogTitle:"Catálogo de viviendas",
  catalogLead:"Casas, pisos y lofts con luz natural en alquiler y venta. Opciones listas para entrar o sin amueblar para decorar a tu gusto.",
  filtersAria:"Filtros del catálogo", zoneAllCat:"Maresme y Barcelona", zoneAllHome:"Maresme & Barcelona",
  ctaEyebrow:"Encargo directo", ctaTitle:"¿Buscas algo específico en el Maresme o Barcelona?",
  ctaText:"Envíanos tus criterios a hola@simplebcn.com o llámanos al 677 988 152 y encontramos la vivienda ideal por ti.",
  emptyTitle:"Sin resultados con estos filtros",
  emptyText:"Prueba a cambiar la operación, la zona o el equipamiento, o cuéntanos qué buscas y lo encontramos por ti.",
  countOne:"1 vivienda disponible", countMany:"{n} viviendas disponibles",
  backToCatalog:"Volver al catálogo", galleryAria:"Galería de fotos",
  photoAria:"Ver foto {n} de {name}",
  thumbAria:"Ver foto {n} de {total} de {name}",
  prevPhoto:"Foto anterior", nextPhoto:"Foto siguiente",
  photoCounter:"Foto {n} de {total}",
  galleryHint:"Usa las flechas, las miniaturas o las teclas de flecha para ver las fotos",
  areaLabel:"Superficie", bedrooms:"Dormitorios", bathrooms:"Baños",
  bedsUnit:"{n} hab.", bathsUnit:"{n} baños", plotLabel:"Parcela",
  archNote:"Nota del arquitecto · Simple BCN",
  visitAria:"Concertar visita", visitEyebrow:"Agenda una visita", visitTitle:"Concertar visita privada",
  visitText:"Visitas presenciales o por videollamada con nuestro equipo en Cabrera de Mar.",
  contactPlaceholder:"marc@ejemplo.com · 600 000 000",
  modeInPerson:"Visita presencial en Cabrera de Mar", modeVideo:"Videollamada",
  modeInfo:"Primero quiero más información", requestVisit:"Solicitar visita",
  visitSuccess:"Visita solicitada (demo). Te confirmaríamos día y hora por email.",
  monthlyRent:"Renta mensual", salePrice:"Precio de venta",
  archPageEyebrow:"Arquitectura & reformas integrales",
  archPageTitle:"Diseño arquitectónico que multiplica el valor de cada espacio",
  archPageLead:"Dirigido por nuestro socio arquitecto desde Cabrera de Mar, proyectamos reformas integrales, redistribuciones luminosas e interiorismo llave en mano para propietarios e inversores.",
  ctaStudy:"Solicitar estudio de reforma", viewProjects:"Ver proyectos",
  archAlt:"Planos de arquitectura del estudio Simple BCN",
  studioCaption:"Estudio Simple BCN · Cabrera de Mar",
  projectsEyebrow:"Proyectos realizados", projectsTitle:"Transformaciones en Maresme y Barcelona",
  case1Eyebrow:"Caso 01 · Sant Vicenç de Montalt", case1Title:"Apertura al Mediterráneo",
  case1Text:"Eliminamos tabiques oscuros de los años 70 para crear una planta diáfana con cocina en roble natural, pavimento de microcemento y luz cruzada hacia el mar.",
  case1Alt:"Salón y cocina reformados en Sant Vicenç de Montalt",
  case2Eyebrow:"Caso 02 · Poblenou, Barcelona", case2Title:"Loft industrial en doble altura",
  case2Text:"Reconversión de antiguo taller textil en vivienda de inversión con altillo de roble, carpintería de acero y aislamiento acústico de alta eficiencia.",
  case2Alt:"Loft industrial en doble altura en Poblenou",
  scope:"Alcance", case1Scope:"Reforma integral", case2Scope:"Cambio de uso y obra",
  methodEyebrow:"Metodología", methodTitle:"De la compra a las llaves en mano",
  m1Eyebrow:"01 · Viabilidad", m1Title:"Análisis previo",
  m1Text:"Visitamos el inmueble contigo antes de comprar para estimar potencial, costes y normativa.",
  m2Eyebrow:"02 · Proyecto", m2Title:"Diseño a medida",
  m2Text:"Planos de distribución, iluminación natural, selección de piedra, madera y presupuestos cerrados.",
  m3Eyebrow:"03 · Obra", m3Title:"Dirección técnica",
  m3Text:"Control semanal de obra, licencias municipales y coordinación directa de industriales.",
  m4Eyebrow:"04 · Entrega", m4Title:"Interiorismo final",
  m4Text:"Mobiliario a medida y estilismo, o gestión directa de alquiler y rentabilidad.",
  consultEyebrow:"Consulta con el arquitecto",
  consultTitle:"¿Tienes una vivienda para reformar o buscas invertir?",
  consultText:"Agenda una reunión en Pla del Molí nº 22 (Cabrera de Mar) o escríbenos a hola@simplebcn.com.",
  requestMeeting:"Solicitar reunión",
  operation:"Operación", zone:"Zona", furnishing:"Equipamiento", stateLabel:"Estado", allZones:"Todas", typeLabel:"Tipología",
  maxPrice:"Precio máximo", bedroomsFilter:"Habitaciones", fullName:"Nombre completo",
  email:"Correo electrónico", emailOrPhone:"Email o teléfono", mode:"Modalidad",
  rentAndSale:"Alquiler y Venta", any:"Indiferente", furnished:"Amueblado",
  unfurnished:"Sin amueblar", ready:"Listo para entrar", designerReno:"Reforma de autor",
  exclusive:"Exclusiva", allTypes:"Todas", house:"Casa", villa:"Villa", flat:"Piso",
  loft:"Loft", penthouse:"Ático", noLimit:"Sin límite",
  rentUpTo2000:"Alquiler hasta 2.000 €/mes", rentUpTo2500:"Alquiler hasta 2.500 €/mes",
  saleUpTo600:"Venta hasta 600.000 €", saleUpTo1300:"Venta hasta 1.300.000 €",
  saleUpTo1500:"Venta hasta 1.500.000 €", orMore:"{n} o más",
  clearFilters:"Limpiar filtros", sendRequest:"Enviar petición"
},
en: {
  docTitle:"Simple BCN - Homes and architecture in the Maresme and Barcelona",
  metaDesc:"Interactive prototype of the Simple Real Estate website: selected homes, architecture and renovations in Cabrera de Mar, the Maresme and Barcelona.",
  skip:"Skip to content", logoAria:"Simple BCN, home", navAria:"Main navigation",
  navHomes:"Homes", navArch:"Architecture", navServices:"Services", navStudio:"Studio",
  langAria:"Language", contact:"Contact", menuOpen:"Open menu", menuClose:"Close menu",
  footerDesc:"Real estate agency and architecture studio founded in 2016 in Cabrera de Mar. Specialists in the Maresme and Barcelona.",
  office:"Office", follow:"Follow us",
  footerNote:"Design prototype. Homes, prices and contact details are examples and the forms collect no data.",
  langToast:"English version.",
  cardView:"View {name}, {price}", baGroup:"Compare before and after", after:"After", before:"Before",
  homeTitle:"Homes full of light, architecture made to measure",
  homeLead:"Selected flats, houses and lofts in the best areas of the Maresme and Barcelona. Close, personal real estate management, interior design and full renovations led by our architect.",
  searchBtn:"Search homes",
  heroAlt:"Renovated detached house with pool and sea views in Cabrera de Mar",
  heroCaption:"Cabrera de Mar · Renovated detached house · 380 m²", archBrand:"Simple BCN Architecture",
  featuredEyebrow:"Selected portfolio", featuredTitle:"Featured homes",
  tabsAria:"Filter featured homes by operation", all:"All", rent:"Rent", sale:"Sale",
  viewCatalog:"View the full catalogue",
  archEyebrow:"Architecture & interior design",
  archTitle:"We design and transform homes with an architect's eye",
  archLead:"One of our founding partners is an architect. We support homeowners and investors from the property search through to the full renovation project and interior design.",
  check1:"Feasibility studies before buying or investing",
  check2:"Spatial redistribution to maximise natural light",
  check3:"Turnkey delivery: furnished or ready to decorate",
  archCta:"Ask about a renovation or investment",
  baCaption:"Sant Vicenç de Montalt · 165 m² · 2025 renovation",
  reformaAlt:"Renovated living room and kitchen with wooden beams and sea views",
  specEyebrow:"Specialities", specTitle:"YOUR real estate agency in the Maresme and Barcelona",
  spec1Eyebrow:"01 · Rentals", spec1Title:"Homes ready to move into, or to make your own",
  spec1Text:"A wide rental portfolio in Cabrera de Mar, the Maresme and Barcelona. Furnished flats ready to move into, or empty spaces to decorate your way.",
  spec1Link:"Explore rentals →",
  spec2Eyebrow:"02 · Buying and selling", spec2Title:"Advice and investment",
  spec2Text:"End-to-end support to buy, sell or invest with confidence in high-demand residential assets on the Catalan coast.",
  spec2Link:"Talk to an advisor →",
  spec3Eyebrow:"03 · Renovations", spec3Title:"Architecture and interior design",
  spec3Text:"We redesign homes from the architecture up: layout, noble materials, energy efficiency and full works management.",
  spec3Link:"View projects →",
  contactEyebrow:"Personalised search",
  contactTitle:"Tell us what home you are looking for and we will find it for you",
  contactLead:"Send us your requests with no obligation. We handle everything personally from our office in Cabrera de Mar.",
  phoneLine:"677 988 152 (WhatsApp / Phone)",
  whatNeed:"What do you need? (Rent, purchase, renovation or investment)",
  emailPlaceholder:"laura@example.com",
  msgPlaceholder:"I am looking for a bright house in Cabrera de Mar or Alella, 3-4 bedrooms...",
  contactSuccess:"Request sent (demo). We would get back to you within one working day.",
  catalogEyebrow:"Maresme & Barcelona portfolio", catalogTitle:"Home catalogue",
  catalogLead:"Houses, flats and lofts full of natural light, for rent and for sale. Ready to move into, or unfurnished to decorate your way.",
  filtersAria:"Catalogue filters", zoneAllCat:"Maresme and Barcelona", zoneAllHome:"Maresme & Barcelona",
  ctaEyebrow:"Direct brief", ctaTitle:"Looking for something specific in the Maresme or Barcelona?",
  ctaText:"Send your criteria to hola@simplebcn.com or call us on 677 988 152 and we will find the ideal home for you.",
  emptyTitle:"No results with these filters",
  emptyText:"Try changing the operation, area or furnishing, or tell us what you are looking for and we will find it for you.",
  countOne:"1 home available", countMany:"{n} homes available",
  backToCatalog:"Back to the catalogue", galleryAria:"Photo gallery",
  photoAria:"View photo {n} of {name}",
  thumbAria:"View photo {n} of {total} of {name}",
  prevPhoto:"Previous photo", nextPhoto:"Next photo",
  photoCounter:"Photo {n} of {total}",
  galleryHint:"Use the arrows, the thumbnails or the arrow keys to browse the photos",
  areaLabel:"Floor area", bedrooms:"Bedrooms", bathrooms:"Bathrooms",
  bedsUnit:"{n} beds", bathsUnit:"{n} baths", plotLabel:"Plot",
  archNote:"Architect's note · Simple BCN",
  visitAria:"Book a viewing", visitEyebrow:"Book a viewing", visitTitle:"Book a private viewing",
  visitText:"In-person or video-call viewings with our team in Cabrera de Mar.",
  contactPlaceholder:"marc@example.com · 600 000 000",
  modeInPerson:"In-person viewing in Cabrera de Mar", modeVideo:"Video call",
  modeInfo:"I would like more information first", requestVisit:"Request viewing",
  visitSuccess:"Viewing requested (demo). We would confirm the day and time by email.",
  monthlyRent:"Monthly rent", salePrice:"Sale price",
  archPageEyebrow:"Architecture & full renovations",
  archPageTitle:"Architectural design that multiplies the value of every space",
  archPageLead:"Led by our architect partner from Cabrera de Mar, we design full renovations, light-filled redistributions and turnkey interiors for homeowners and investors.",
  ctaStudy:"Request a renovation study", viewProjects:"View projects",
  archAlt:"Architecture plans at the Simple BCN studio",
  studioCaption:"Simple BCN Studio · Cabrera de Mar",
  projectsEyebrow:"Completed projects", projectsTitle:"Transformations in the Maresme and Barcelona",
  case1Eyebrow:"Case 01 · Sant Vicenç de Montalt", case1Title:"Opening up to the Mediterranean",
  case1Text:"We removed dark 1970s partition walls to create an open-plan floor with a natural oak kitchen, microcement flooring and cross light towards the sea.",
  case1Alt:"Renovated living room and kitchen in Sant Vicenç de Montalt",
  case2Eyebrow:"Case 02 · Poblenou, Barcelona", case2Title:"Industrial double-height loft",
  case2Text:"Conversion of a former textile workshop into an investment home with an oak mezzanine, steel joinery and high-efficiency acoustic insulation.",
  case2Alt:"Industrial double-height loft in Poblenou",
  scope:"Scope", case1Scope:"Full renovation", case2Scope:"Change of use and works",
  methodEyebrow:"Methodology", methodTitle:"From purchase to keys in hand",
  m1Eyebrow:"01 · Feasibility", m1Title:"Initial analysis",
  m1Text:"We visit the property with you before you buy to estimate its potential, costs and regulations.",
  m2Eyebrow:"02 · Project", m2Title:"Bespoke design",
  m2Text:"Layout plans, natural lighting, stone and wood selection, and fixed budgets.",
  m3Eyebrow:"03 · Works", m3Title:"Technical direction",
  m3Text:"Weekly works supervision, municipal licences and direct coordination of trades.",
  m4Eyebrow:"04 · Handover", m4Title:"Final interior design",
  m4Text:"Bespoke furniture and styling, or direct rental and yield management.",
  consultEyebrow:"Consult the architect",
  consultTitle:"Have a home to renovate, or looking to invest?",
  consultText:"Book a meeting at Pla del Molí nº 22 (Cabrera de Mar) or write to hola@simplebcn.com.",
  requestMeeting:"Request a meeting",
  operation:"Operation", zone:"Area", furnishing:"Furnishing", stateLabel:"State", allZones:"All", typeLabel:"Property type",
  maxPrice:"Maximum price", bedroomsFilter:"Bedrooms", fullName:"Full name",
  email:"Email address", emailOrPhone:"Email or phone", mode:"Viewing type",
  rentAndSale:"Rent and Sale", any:"No preference", furnished:"Furnished",
  unfurnished:"Unfurnished", ready:"Ready to move in", designerReno:"Designer renovation",
  exclusive:"Exclusive", allTypes:"All", house:"House", villa:"Villa", flat:"Flat",
  loft:"Loft", penthouse:"Penthouse", noLimit:"No limit",
  rentUpTo2000:"Rent up to €2,000/month", rentUpTo2500:"Rent up to €2,500/month",
  saleUpTo600:"Sale up to €600,000", saleUpTo1300:"Sale up to €1,300,000",
  saleUpTo1500:"Sale up to €1,500,000", orMore:"{n} or more",
  clearFilters:"Clear filters", sendRequest:"Send request"
}};
function t(key, vars){
  let s = (STR[LANG] && STR[LANG][key]) || STR.es[key] || key;
  if(vars) Object.entries(vars).forEach(([k,v])=>{ s = s.split("{"+k+"}").join(v); });
  return s;
}
const PROP_EN = {
  "casa-mediterranea": { name:"Mediterranean House in Cabrera", detailName:"Mediterranean House in Cabrera de Mar",
    badge:"Rent · Furnished", priceLabel:"€2,400/month", typeLabel:"House",
    meta:"Cabrera de Mar · 240 m² · 4 beds · Private garden and pool",
    sub:"Cabrera de Mar, El Maresme · 5 minutes from the sea and 25 minutes from Barcelona",
    headline:"Natural light, private garden and bespoke furniture",
    desc:["Set on a quiet street in Cabrera de Mar, this detached house stands out for its south-facing orientation and the fluid relationship between the interior and the garden with pool.",
          "It comes fully furnished with natural oak pieces, linen textiles and an equipped kitchen, ready to move into from day one. An unfurnished option is also available for long-term stays."],
    note:"In the 2024 renovation we opened the living area into a single continuous volume towards the porch, adding minimal thermal aluminium joinery, continuous microcement flooring and high-efficiency aerothermal heating.",
    features:["Saltwater pool and established garden","South-facing, light all day","Aerothermal climate control","Private garage for 2 vehicles"] },
  "loft-eixample": { name:"Loft with Catalan Vault in l'Eixample", detailName:"Loft with Catalan Vault in l'Eixample",
    badge:"Rent · Unfurnished", priceLabel:"€1,850/month", typeLabel:"Loft",
    meta:"Barcelona · 115 m² · 2 beds · High ceilings and natural light",
    sub:"L'Eixample, Barcelona · Original Catalan vault and dual aspect",
    headline:"Catalan vault, high ceilings and morning light",
    desc:["Loft in a period Eixample building with the recovered Catalan vault, restored wooden joinery and an open living area that breathes.",
          "Rented unfurnished so you can decorate it your way, with an equipped kitchen and two full bathrooms."],
    note:"We recovered the original vault by removing the false ceiling and left the structure exposed: the space gained height, light and character without touching the layout.",
    features:["Original Catalan vault","3.4 m ceilings","Dual aspect","Equipped kitchen"] },
  "villa-alella": { name:"Minimalist Villa in Alella", detailName:"Minimalist Villa in Alella",
    badge:"Sale · Designer renovation", priceLabel:"€1,280,000", typeLabel:"Villa", plot:"1,450 m²",
    meta:"Alella · 360 m² · 5 beds · Open sea views",
    sub:"Alella, El Maresme · Open views over the sea and the vineyards",
    headline:"Stone, glass and open views over the Mediterranean",
    desc:["Contemporary villa in the upper area of Alella, with local stone volumes and large glass panels facing the sea.",
          "Designer renovation led by our studio: complete redistribution, energy rating A and noble materials in every room."],
    note:"The house opens to the landscape with a cantilevered terrace over the slope. Every main room looks out to sea, even the kitchen.",
    features:["Open sea views","Energy certificate A","Pool and Mediterranean garden","Full home automation"] },
  "atico-mataro": { name:"Penthouse with Terrace in Mataró", detailName:"Penthouse with Terrace in Mataró",
    badge:"Sale · Ready to move in", priceLabel:"€540,000", typeLabel:"Penthouse", plot:"60 m² terrace",
    meta:"Mataró · 145 m² · 3 beds · 60 m² terrace facing the sea",
    sub:"Mataró, El Maresme · Seafront, ready to move in",
    headline:"A 60 m² terrace facing the sea",
    desc:["Renovated penthouse on the Mataró seafront, with the living area fully open to a 60 m² terrace with a wooden pergola.",
          "Ready to move in: new kitchen, renovated bathrooms and thermally broken joinery."],
    note:"We demolished the wall between the living room and the terrace and unified the flooring. The home is lived in as a single space looking out to sea.",
    features:["60 m² terrace","Seafront","Wooden pergola","Parking space"] },
  "villa-sant-vicenc": { name:"Villa in Sant Vicenç de Montalt", detailName:"Villa in Sant Vicenç de Montalt",
    badge:"Sale · Exclusive", priceLabel:"€1,490,000", typeLabel:"Villa", plot:"1,900 m²",
    meta:"Sant Vicenç de Montalt · 410 m² · 5 beds · Infinity pool",
    sub:"Sant Vicenç de Montalt, El Maresme · Simple BCN exclusive",
    headline:"Infinity pool over the Maresme coast",
    desc:["Exclusive villa in the residential area of Sant Vicenç de Montalt, with an infinity pool, guest house and an established pine garden.",
          "Five en-suite bedrooms, gym, wine cellar and a living area that opens completely to the porch and the pool."],
    note:"A house designed for summer: pine shade, sea breeze and every living space connected to the outdoors.",
    features:["Infinity pool","Guest house","1,900 m² garden","Gym and wine cellar"] },
  "piso-gracia": { name:"Modernista Flat in Vila de Gràcia", detailName:"Modernista Flat in Vila de Gràcia",
    badge:"Rent · Furnished", priceLabel:"€1,950/month", typeLabel:"Flat",
    meta:"Barcelona · 98 m² · 2 beds · Original hydraulic tile floor",
    sub:"Vila de Gràcia, Barcelona · Hydraulic tile floor and street balconies",
    headline:"Original hydraulic tile floor in the heart of Gràcia",
    desc:["Furnished modernista flat with its original hydraulic tile floor, coffered ceilings and balconies over a quiet Vila de Gràcia street.",
          "Ideal for couples or professionals who want the character of Gràcia with the comfort of moving straight in."],
    note:"We restored the hydraulic tile floor piece by piece and updated the kitchen and bathroom without losing the flat's modernista soul.",
    features:["Original hydraulic tile floor","Furnished with designer pieces","Street balconies","Air conditioning"] }
};
function loc(p){ return LANG === "en" ? Object.assign({}, p, PROP_EN[p.id] || {}) : p; }


const PROPERTIES = [
  { id:"casa-mediterranea", name:"Casa Mediterránea en Cabrera", detailName:"Casa Mediterránea en Cabrera de Mar",
    op:"alquiler", badge:"Alquiler · Amueblado", zone:"Cabrera de Mar", area:"maresme", price:2400, priceLabel:"2.400 €/mes",
    m2:240, beds:4, baths:3, plot:"620 m²", type:"casa", typeLabel:"Casa", equip:"amueblado",
    meta:"Cabrera de Mar · 240 m² · 4 hab · Jardín y piscina privada", img:"assets/casa-mediterranea-v2.jpg",
    sub:"Cabrera de Mar, El Maresme · A 5 minutos del mar y 25 minutos de Barcelona", ref:"SB-014",
    headline:"Luz natural, jardín privado y mobiliario a medida",
    desc:["Situada en una calle tranquila de Cabrera de Mar, esta vivienda unifamiliar destaca por su orientación sur y su relación fluida entre el interior y el jardín con piscina.",
          "Se entrega completamente amueblada con piezas de roble natural, textiles de lino y cocina equipada, lista para instalarse desde el primer día. También ofrecemos opción sin amueblar para estancias de larga duración."],
    note:"En la reforma de 2024 abrimos la zona de día en un único volumen continuo hacia el porche, incorporando carpintería mínima de aluminio térmico, pavimento continuo de microcemento y aerotermia de alta eficiencia.",
    features:["Piscina salina y jardín consolidado","Orientación sur con luz todo el día","Climatización por aerotermia","Garaje privado para 2 vehículos"],
    gallery:["assets/detail-main-v2.jpg","assets/detail-1-v2.jpg","assets/detail-2-v2.jpg","assets/detail-3-v2.jpg","assets/gallery-23.jpg","assets/gallery-02.jpg","assets/gallery-32.jpg","assets/gallery-09.jpg","assets/gallery-30.jpg","assets/gallery-04.jpg"] },
  { id:"loft-eixample", name:"Loft con Volta en l'Eixample", detailName:"Loft con Volta en l'Eixample",
    op:"alquiler", badge:"Alquiler · Sin amueblar", zone:"Barcelona", area:"barcelona", price:1850, priceLabel:"1.850 €/mes",
    m2:115, beds:2, baths:2, plot:"-", type:"loft", typeLabel:"Loft", equip:"sin-amueblar",
    meta:"Barcelona · 115 m² · 2 hab · Techos altos y luz natural", img:"assets/loft-eixample-v2.jpg",
    sub:"L'Eixample, Barcelona · Volta catalana original y doble orientación", ref:"SB-021",
    headline:"Volta catalana, techos altos y luz de mañana",
    desc:["Loft en finca regia del Eixample con la volta catalana recuperada, carpinterías de madera restauradas y una zona de día abierta que respira.",
          "Se alquila sin amueblar para que lo decores a tu gusto, con cocina equipada y dos baños completos."],
    note:"Recuperamos la volta original retirando el falso techo y dejamos la estructura vista: el espacio ganó altura, luz y carácter sin tocar la distribución.",
    features:["Volta catalana original","Techos de 3,4 m","Doble orientación","Cocina equipada"],
    gallery:["assets/loft-eixample-v2.jpg","assets/gallery-46.jpg","assets/gallery-08.jpg","assets/gallery-18.jpg","assets/gallery-22.jpg","assets/gallery-34.jpg","assets/gallery-29.jpg","assets/gallery-19.jpg","assets/gallery-45.jpg","assets/gallery-20.jpg"] },
  { id:"villa-alella", name:"Villa Minimalista en Alella", detailName:"Villa Minimalista en Alella",
    op:"venta", badge:"Venta · Reforma de autor", zone:"Alella", area:"maresme", price:1280000, priceLabel:"1.280.000 €",
    m2:360, beds:5, baths:4, plot:"1.450 m²", type:"villa", typeLabel:"Villa", equip:"reforma",
    meta:"Alella · 360 m² · 5 hab · Vistas abiertas al mar", img:"assets/villa-alella-v2.jpg",
    sub:"Alella, El Maresme · Vistas abiertas al mar y a la viña", ref:"SB-007",
    headline:"Piedra, vidrio y vistas abiertas al Mediterráneo",
    desc:["Villa de arquitectura contemporánea en la zona alta de Alella, con volúmenes de piedra local y grandes paños de vidrio orientados al mar.",
          "Reforma de autor dirigida por nuestro estudio: redistribución completa, eficiencia energética A y materiales nobles en cada estancia."],
    note:"La casa se abre al paisaje con una terraza en voladizo sobre la ladera. Cada estancia principal mira al mar, incluso la cocina.",
    features:["Vistas abiertas al mar","Certificado energético A","Piscina y jardín mediterráneo","Domótica integral"],
    gallery:["assets/villa-alella-v2.jpg","assets/gallery-01.jpg","assets/gallery-24.jpg","assets/gallery-37.jpg","assets/gallery-05.jpg","assets/gallery-14.jpg","assets/gallery-12.jpg","assets/gallery-10.jpg","assets/gallery-44.jpg","assets/gallery-33.jpg"] },
  { id:"atico-mataro", name:"Ático con Terraza en Mataró", detailName:"Ático con Terraza en Mataró",
    op:"venta", badge:"Venta · Listo para entrar", zone:"Mataró", area:"maresme", price:540000, priceLabel:"540.000 €",
    m2:145, beds:3, baths:2, plot:"Terraza 60 m²", type:"atico", typeLabel:"Ático", equip:"listo",
    meta:"Mataró · 145 m² · 3 hab · Terraza 60 m² frente al mar", img:"assets/atico-mataro-v2.jpg",
    sub:"Mataró, El Maresme · Primera línea de mar, listo para entrar", ref:"SB-018",
    headline:"Una terraza de 60 m² frente al mar",
    desc:["Ático reformado en primera línea de Mataró, con la zona de día completamente abierta a una terraza de 60 m² con pérgola de madera.",
          "Listo para entrar: cocina nueva, baños renovados y carpinterías con rotura de puente térmico."],
    note:"Derribamos el tabique entre salón y terraza y unificamos el pavimento. La vivienda se vive como un único espacio mirando al mar.",
    features:["Terraza de 60 m²","Primera línea de mar","Pérgola de madera","Plaza de aparcamiento"],
    gallery:["assets/atico-mataro-v2.jpg","assets/gallery-21.jpg","assets/gallery-11.jpg","assets/gallery-15.jpg","assets/gallery-47.jpg","assets/gallery-39.jpg","assets/gallery-36.jpg","assets/gallery-31.jpg","assets/detail-3-v2.jpg","assets/gallery-16.jpg"] },
  { id:"villa-sant-vicenc", name:"Villa en Sant Vicenç de Montalt", detailName:"Villa en Sant Vicenç de Montalt",
    op:"venta", badge:"Venta · Exclusiva", zone:"Sant Vicenç de Montalt", area:"maresme", price:1490000, priceLabel:"1.490.000 €",
    m2:410, beds:5, baths:5, plot:"1.900 m²", type:"villa", typeLabel:"Villa", equip:"exclusiva",
    meta:"Sant Vicenç de Montalt · 410 m² · 5 hab · Piscina desbordante", img:"assets/villa-sant-vicenc-v2.jpg",
    sub:"Sant Vicenç de Montalt, El Maresme · Exclusiva Simple BCN", ref:"SB-003",
    headline:"Piscina desbordante sobre la costa del Maresme",
    desc:["Villa exclusiva en la zona residencial de Sant Vicenç de Montalt, con piscina desbordante, casa de invitados y jardín consolidado de pinos.",
          "Cinco dormitorios en suite, gimnasio, bodega y una zona de día que se abre por completo al porche y a la piscina."],
    note:"Una casa pensada para el verano: sombra de pinos, brisa del mar y todos los espacios de día conectados con el exterior.",
    features:["Piscina desbordante","Casa de invitados","Jardín de 1.900 m²","Gimnasio y bodega"],
    gallery:["assets/villa-sant-vicenc-v2.jpg","assets/hero-v2.jpg","assets/gallery-28.jpg","assets/gallery-25.jpg","assets/gallery-43.jpg","assets/gallery-06.jpg","assets/gallery-27.jpg","assets/gallery-00.jpg","assets/gallery-33.jpg","assets/gallery-04.jpg"] },
  { id:"piso-gracia", name:"Piso Modernista en Vila de Gràcia", detailName:"Piso Modernista en Vila de Gràcia",
    op:"alquiler", badge:"Alquiler · Amueblado", zone:"Barcelona", area:"barcelona", price:1950, priceLabel:"1.950 €/mes",
    m2:98, beds:2, baths:1, plot:"-", type:"piso", typeLabel:"Piso", equip:"amueblado",
    meta:"Barcelona · 98 m² · 2 hab · Suelo hidráulico original", img:"assets/piso-gracia-v2.jpg",
    sub:"Vila de Gràcia, Barcelona · Suelo hidráulico y balcones a la calle", ref:"SB-026",
    headline:"Suelo hidráulico original en el corazón de Gràcia",
    desc:["Piso modernista amueblado con suelo hidráulico original, techos artesonados y balcones sobre una calle tranquila de la Vila de Gràcia.",
          "Ideal para parejas o profesionales que buscan el carácter de Gràcia con la comodidad de entrar a vivir."],
    note:"Restauramos el suelo hidráulico pieza a pieza y actualizamos cocina y baño sin perder el alma modernista del piso.",
    features:["Suelo hidráulico original","Amueblado con piezas de autor","Balcones a la calle","Aire acondicionado"],
    gallery:["assets/piso-gracia-v2.jpg","assets/gallery-13.jpg","assets/gallery-20.jpg","assets/gallery-45.jpg","assets/gallery-16.jpg","assets/gallery-34.jpg","assets/gallery-31.jpg","assets/gallery-14.jpg","assets/gallery-39.jpg","assets/detail-2-v2.jpg"] }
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
  leaf:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15zM5 19c3-6 7-10 11-12"/></svg>',
  chevPrev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>',
  chevNext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg>'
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
  const q = loc(p);
  return `<a class="card" href="#/vivienda/${p.id}" aria-label="${esc(t("cardView",{name:q.name,price:q.priceLabel}))}">
    <div class="card-media"><img src="${p.img}" alt="${esc(q.name)}" loading="lazy"><span class="badge">${esc(q.badge)}</span></div>
    <div class="card-body"><div class="card-top"><h3>${esc(q.name)}</h3><span class="price">${esc(q.priceLabel)}</span></div>
    <p class="card-meta">${esc(q.meta)}</p></div></a>`;
}

function beforeAfterHTML(id, img, alt){
  return `<div class="before-after">
    <div class="ba-toggle" role="group" aria-label="${t('baGroup')}">
      <button type="button" class="ba-btn" data-ba="${id}" data-state="despues" aria-pressed="true">${t('after')}</button>
      <button type="button" class="ba-btn" data-ba="${id}" data-state="antes" aria-pressed="false">${t('before')}</button>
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
    <h1>${t('homeTitle')}</h1>
    <p class="lead">${t('homeLead')}</p>
    <form class="search-bar" id="heroSearch">
      <div class="field"><label for="hs-op">${t('operation')}</label>
        <select id="hs-op"><option value="">${t('rentAndSale')}</option><option value="alquiler">${t('rent')}</option><option value="venta">${t('sale')}</option></select></div>
      <div class="field"><label for="hs-zone">${t('zone')}</label>
        <select id="hs-zone"><option value="" id="hs-zone-all">${t('zoneAllHome')}</option><option value="maresme">Maresme</option><option value="barcelona">Barcelona</option></select></div>
      <div class="field"><label for="hs-equip"><span class="lbl-wide">${t('furnishing')}</span><span class="lbl-narrow">${t('stateLabel')}</span></label>
        <select id="hs-equip"><option value="">${t('any')}</option><option value="amueblado">${t('furnished')}</option><option value="sin-amueblar">${t('unfurnished')}</option><option value="listo">${t('ready')}</option></select></div>
      <button class="btn btn-dark" type="submit">${ICONS.search} ${t('searchBtn')}</button>
    </form>
    <figure class="hero-figure">
      <img src="assets/hero-v2.jpg" alt="${t('heroAlt')}">
      <figcaption><span>${t('heroCaption')}</span><b>${t('archBrand')}</b></figcaption>
    </figure>
  </div>

  <section class="block"><div class="wrap">
    <div class="section-head">
      <div><p class="eyebrow">${t('featuredEyebrow')}</p><h2>${t('featuredTitle')}</h2></div>
      <div class="tabs" role="tablist" aria-label="${t('tabsAria')}">
        <button class="tab" role="tab" data-tab="" aria-selected="true">${t('all')} (${featured.length})</button>
        <button class="tab" role="tab" data-tab="alquiler" aria-selected="false">${t('rent')} (${featured.filter(p=>p.op==="alquiler").length})</button>
        <button class="tab" role="tab" data-tab="venta" aria-selected="false">${t('sale')} (${featured.filter(p=>p.op==="venta").length})</button>
      </div>
    </div>
    <div class="cards" id="featuredCards">${featured.map(cardHTML).join("")}</div>
    <p style="margin:34px 0 0"><a class="btn btn-light" href="#/viviendas">${t('viewCatalog')} ${ICONS.arrow}</a></p>
  </div></section>

  <section class="block alt"><div class="wrap split">
    <div>
      <p class="eyebrow">${t('archEyebrow')}</p>
      <h2>${t('archTitle')}</h2>
      <p class="lead">${t('archLead')}</p>
      <ul class="check-list">
        <li>${ICONS.compass} ${t('check1')}</li>
        <li>${ICONS.sun} ${t('check2')}</li>
        <li>${ICONS.key} ${t('check3')}</li>
      </ul>
      <a class="btn btn-light" href="#/arquitectura">${t('archCta')}</a>
    </div>
    <div>
      <p class="ba-caption">${t('baCaption')}</p>
      ${beforeAfterHTML("home","assets/reforma-despues-v2.jpg",t("reformaAlt"))}
    </div>
  </div></section>

  <section class="block" id="especialidades"><div class="wrap">
    <p class="eyebrow">${t('specEyebrow')}</p>
    <h2 style="font-size:clamp(30px,3.6vw,44px)">${t('specTitle')}</h2>
    <div class="spec-grid">
      <article class="spec"><p class="eyebrow">${t('spec1Eyebrow')}</p><h3>${t('spec1Title')}</h3>
        <p>${t('spec1Text')}</p>
        <a href="#/viviendas?op=alquiler">${t('spec1Link')}</a></article>
      <article class="spec"><p class="eyebrow">${t('spec2Eyebrow')}</p><h3>${t('spec2Title')}</h3>
        <p>${t('spec2Text')}</p>
        <a href="#/contacto">${t('spec2Link')}</a></article>
      <article class="spec"><p class="eyebrow">${t('spec3Eyebrow')}</p><h3>${t('spec3Title')}</h3>
        <p>${t('spec3Text')}</p>
        <a href="#/arquitectura">${t('spec3Link')}</a></article>
    </div>
  </div></section>

  <section class="block" id="contacto" style="padding-top:0"><div class="wrap">
    <div class="contact-panel">
      <div>
        <p class="eyebrow">${t('contactEyebrow')}</p>
        <h2>${t('contactTitle')}</h2>
        <p class="lead">${t('contactLead')}</p>
        <ul class="contact-lines">
          <li>${ICONS.mail} <a href="mailto:hola@simplebcn.com">hola@simplebcn.com</a></li>
          <li>${ICONS.phone} ${t('phoneLine')}</li>
          <li>${ICONS.pin} Pla del Molí nº 22, 08349 Cabrera de Mar</li>
        </ul>
      </div>
      <form id="contactForm" novalidate>
        <div class="form-grid">
          <div class="field"><label for="cf-name">${t('fullName')}</label><input id="cf-name" name="name" type="text" placeholder="Laura Soler" autocomplete="name" required></div>
          <div class="field"><label for="cf-email">${t('email')}</label><input id="cf-email" name="email" type="email" placeholder="${t('emailPlaceholder')}" autocomplete="email" required></div>
          <div class="field full"><label for="cf-msg">${t('whatNeed')}</label>
            <textarea id="cf-msg" name="msg" placeholder="${t('msgPlaceholder')}" required></textarea></div>
        </div>
        <p style="margin:20px 0 0"><button class="btn btn-dark" type="submit">${t('sendRequest')}</button></p>
        <p class="form-msg" aria-live="polite"></p>
      </form>
    </div>
  </div></section>`;


  const zoneAll = document.getElementById("hs-zone-all");
  const syncZoneLabel = ()=>{ zoneAll.textContent = window.innerWidth <= 820 ? t('allZones') : t('zoneAllHome'); };
  syncZoneLabel();
  window.addEventListener("resize", syncZoneLabel);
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
  demoForm(document.getElementById("contactForm"), t("contactSuccess"));
}

/* ---------- CATALOG ---------- */
/* The catalogue search is deliberately the same bar as the home hero
   and Judith's design: Operation, Area and Furnishing only, with the
   dark green Search homes button. No extra filter fields. */
const FILTERS = { op:"", area:"", equip:"" };
function viewCatalog(params){
  FILTERS.op = params.get("op") || "";
  FILTERS.area = params.get("area") || "";
  FILTERS.equip = params.get("equip") || "";
  /* Older catalogue links could carry a specific zone. Map it to the
     same Area field used by the home search instead of adding a field. */
  if(!FILTERS.area && params.get("zone")){
    const match = PROPERTIES.find(p=>p.zone===params.get("zone"));
    if(match) FILTERS.area = match.area;
  }
  main.innerHTML = `
  <div class="wrap">
    <div class="page-head">
      <p class="eyebrow">${t('catalogEyebrow')}</p>
      <div class="head-row">
        <div><h1>${t('catalogTitle')}</h1>
        <p class="lead">${t('catalogLead')}</p></div>
        <p class="count" id="resultCount" aria-live="polite"></p>
      </div>
    </div>
    <form class="search-bar catalog-search" id="filters" aria-label="${t('filtersAria')}">
      <div class="field"><label for="f-op">${t('operation')}</label>
        <select id="f-op"><option value="">${t('rentAndSale')}</option><option value="alquiler">${t('rent')}</option><option value="venta">${t('sale')}</option></select></div>
      <div class="field"><label for="f-zone">${t('zone')}</label>
        <select id="f-zone"><option value="" id="f-zone-all">${t('zoneAllHome')}</option><option value="maresme">Maresme</option><option value="barcelona">Barcelona</option></select></div>
      <div class="field"><label for="f-equip"><span class="lbl-wide">${t('furnishing')}</span><span class="lbl-narrow">${t('stateLabel')}</span></label>
        <select id="f-equip"><option value="">${t('any')}</option><option value="amueblado">${t('furnished')}</option><option value="sin-amueblar">${t('unfurnished')}</option><option value="listo">${t('ready')}</option></select></div>
      <button class="btn btn-dark" type="submit">${ICONS.search} ${t('searchBtn')}</button>
    </form>
    <div class="cards" id="catalogCards"></div>
    <div class="cta-panel">
      <div><p class="eyebrow">${t('ctaEyebrow')}</p>
        <h2>${t('ctaTitle')}</h2>
        <p>${t('ctaText')}</p></div>
      <a class="btn btn-dark" href="#/contacto">${t('sendRequest')}</a>
    </div>
    <div style="height:70px"></div>
  </div>`;

  const els = { op:"f-op", area:"f-zone", equip:"f-equip" };
  Object.entries(els).forEach(([k,id])=>{ document.getElementById(id).value = FILTERS[k] || ""; });
  const zoneAll = document.getElementById("f-zone-all");
  const syncZoneLabel = ()=>{ zoneAll.textContent = window.innerWidth <= 820 ? t('allZones') : t('zoneAllHome'); };
  syncZoneLabel();
  window.addEventListener("resize", syncZoneLabel);

  function apply(){
    Object.entries(els).forEach(([k,id])=>{ FILTERS[k] = document.getElementById(id).value; });
    const list = PROPERTIES.filter(p=>{
      if(FILTERS.op && p.op!==FILTERS.op) return false;
      if(FILTERS.area && p.area!==FILTERS.area) return false;
      if(FILTERS.equip && p.equip!==FILTERS.equip) return false;
      return true;
    });
    document.getElementById("resultCount").textContent =
      t(list.length === 1 ? "countOne" : "countMany", {n:list.length});
    document.getElementById("catalogCards").innerHTML = list.length
      ? list.map(cardHTML).join("")
      : `<div class="empty" style="grid-column:1/-1"><h3>${t('emptyTitle')}</h3>
         <p>${t('emptyText')}</p>
         <button class="btn btn-dark" type="button" id="emptyClear">${t('clearFilters')}</button></div>`;
    const ec = document.getElementById("emptyClear");
    if(ec) ec.addEventListener("click", clearAll);
  }
  function clearAll(){
    Object.keys(FILTERS).forEach(k=>FILTERS[k]="");
    Object.values(els).forEach(id=>document.getElementById(id).value="");
    apply();
    updateCatalogueHash();
  }
  function updateCatalogueHash(){
    const q = new URLSearchParams();
    if(FILTERS.op) q.set("op",FILTERS.op);
    if(FILTERS.area) q.set("area",FILTERS.area);
    if(FILTERS.equip) q.set("equip",FILTERS.equip);
    const hash = "#/viviendas" + (q.toString() ? "?" + q.toString() : "");
    try {
      history.replaceState(null, "", location.pathname + location.search + hash);
    } catch(e) {}
  }
  Object.values(els).forEach(id=>document.getElementById(id).addEventListener("change", apply));
  document.getElementById("filters").addEventListener("submit", e=>{
    e.preventDefault();
    apply();
    updateCatalogueHash();
  });
  apply();
}

/* ---------- DETAIL ---------- */
/* Keeps the gallery position when the language switch rerenders the
   same property, so the photo being viewed does not jump back. */
const galleryState = { id:null, index:0 };
function viewDetail(id){
  const p = loc(PROPERTIES.find(x=>x.id===id) || PROPERTIES[0]);
  if(galleryState.id !== p.id){ galleryState.id = p.id; galleryState.index = 0; }
  const startIndex = Math.min(galleryState.index, p.gallery.length - 1);
  const priceLabel = p.op==="alquiler" ? t("monthlyRent") : t("salePrice");
  main.innerHTML = `
  <div class="wrap">
    <a class="back-link" href="#/viviendas">${ICONS.back} ${t('backToCatalog')}</a>
    <div class="detail-head">
      <div>
        <div class="detail-tags"><span class="tag">${esc(p.badge)}</span><span class="ref">Ref. ${esc(p.ref)}</span></div>
        <h1>${esc(p.detailName)}</h1>
        <p class="detail-sub">${esc(p.sub)}</p>
      </div>
      <div class="detail-price"><p class="eyebrow">${priceLabel}</p><strong>${esc(p.priceLabel)}</strong></div>
    </div>
    <div class="gallery" id="gallery">
      <div class="gallery-main" tabindex="0" role="region" aria-roledescription="carousel"
           aria-label="${t('galleryAria')}: ${esc(p.detailName)}" aria-describedby="galleryHint">
        <img id="galleryMain" src="${p.gallery[startIndex]}"
             alt="${esc(t('photoCounter',{n:startIndex+1,total:p.gallery.length}))} · ${esc(p.detailName)}">
        <button type="button" class="gallery-arrow gallery-prev" id="galleryPrev" aria-label="${t('prevPhoto')}">${ICONS.chevPrev}</button>
        <button type="button" class="gallery-arrow gallery-next" id="galleryNext" aria-label="${t('nextPhoto')}">${ICONS.chevNext}</button>
        <span class="gallery-counter" id="galleryCounter" aria-hidden="true">${startIndex+1} / ${p.gallery.length}</span>
        <span class="sr-only" id="galleryStatus" aria-live="polite"></span>
        <span class="sr-only" id="galleryHint">${t('galleryHint')}</span>
      </div>
      <div class="gallery-thumbs" role="group" aria-label="${t('galleryAria')}">
        ${p.gallery.map((g,i)=>`<button type="button" class="thumb${i===startIndex ? " is-active" : ""}" data-src="${g}" data-index="${i}" tabindex="${i===startIndex ? 0 : -1}" aria-pressed="${i===startIndex}" aria-label="${esc(t('thumbAria',{n:i+1,total:p.gallery.length,name:p.detailName}))}"><img src="${g}" alt="" loading="lazy"></button>`).join("")}
      </div>
    </div>
    <div class="detail-grid">
      <div>
        <div class="specs">
          <div><span>${t('areaLabel')}</span><strong>${p.m2} m²</strong></div>
          <div><span>${t('bedrooms')}</span><strong>${t('bedsUnit',{n:p.beds})}</strong></div>
          <div><span>${t('bathrooms')}</span><strong>${t('bathsUnit',{n:p.baths})}</strong></div>
          <div><span>${p.type==="piso"||p.type==="loft" ? t("typeLabel") : t("plotLabel")}</span><strong>${p.plot==="-" ? p.typeLabel : esc(p.plot)}</strong></div>
        </div>
        <h2>${esc(p.headline)}</h2>
        ${p.desc.map(d=>`<p>${esc(d)}</p>`).join("")}
        <div class="arch-note">
          <p class="eyebrow">${t('archNote')}</p>
          <p>“${esc(p.note)}”</p>
        </div>
        <ul class="features">
          ${p.features.map((f,i)=>`<li>${FEATURE_ICONS[i%FEATURE_ICONS.length]} ${esc(f)}</li>`).join("")}
        </ul>
      </div>
      <aside class="visit-card" aria-label="${t('visitAria')}">
        <p class="eyebrow">${t('visitEyebrow')}</p>
        <h2>${t('visitTitle')}</h2>
        <p>${t('visitText')}</p>
        <form id="visitForm" novalidate>
          <div class="field"><label for="vf-name">${t('fullName')}</label>
            <input id="vf-name" type="text" placeholder="Marc Puig" autocomplete="name" required></div>
          <div class="field"><label for="vf-contact">${t('emailOrPhone')}</label>
            <input id="vf-contact" type="text" placeholder="${t('contactPlaceholder')}" autocomplete="email" required></div>
          <div class="field"><label for="vf-mode">${t('mode')}</label>
            <select id="vf-mode"><option>${t('modeInPerson')}</option><option>${t('modeVideo')}</option><option>${t('modeInfo')}</option></select></div>
          <button class="btn btn-dark" type="submit">${t('requestVisit')}</button>
          <p class="form-msg" aria-live="polite"></p>
        </form>
        <div class="visit-contact">
          <span>${ICONS.phone} 677 988 152 (WhatsApp)</span>
          <a href="mailto:hola@simplebcn.com">${ICONS.mail} hola@simplebcn.com</a>
        </div>
      </aside>
    </div>
  </div>`;
  const galleryEl = document.getElementById("gallery");
  const mainImg = document.getElementById("galleryMain");
  const counter = document.getElementById("galleryCounter");
  const status = document.getElementById("galleryStatus");
  const thumbs = [...main.querySelectorAll(".thumb")];
  const total = p.gallery.length;
  let current = startIndex;
  function showPhoto(index, scrollThumb){
    current = ((index % total) + total) % total;
    galleryState.index = current;
    mainImg.src = p.gallery[current];
    mainImg.alt = t("photoCounter",{n:current+1,total}) + " · " + p.detailName;
    counter.textContent = (current+1) + " / " + total;
    status.textContent = t("photoCounter",{n:current+1,total});
    thumbs.forEach((thumb,i)=>{
      const active = i === current;
      thumb.setAttribute("aria-pressed", String(active));
      thumb.classList.toggle("is-active", active);
      thumb.tabIndex = active ? 0 : -1;
      if(active && scrollThumb){
        thumb.scrollIntoView({block:"nearest", inline:"nearest",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
      }
    });
    /* Preload neighbours so the arrows feel instant. */
    [current-1, current+1].forEach(i=>{
      const img = new Image();
      img.src = p.gallery[((i % total) + total) % total];
    });
  }
  document.getElementById("galleryPrev").addEventListener("click", ()=>showPhoto(current-1, true));
  document.getElementById("galleryNext").addEventListener("click", ()=>showPhoto(current+1, true));
  thumbs.forEach(thumb=>{
    thumb.addEventListener("click", ()=>showPhoto(Number(thumb.dataset.index), false));
  });
  galleryEl.addEventListener("keydown", e=>{
    const fromThumb = e.target.classList && e.target.classList.contains("thumb");
    if(e.key === "ArrowLeft"){ e.preventDefault(); showPhoto(current-1, true); }
    else if(e.key === "ArrowRight"){ e.preventDefault(); showPhoto(current+1, true); }
    else if(e.key === "Home"){ e.preventDefault(); showPhoto(0, true); }
    else if(e.key === "End"){ e.preventDefault(); showPhoto(total-1, true); }
    else return;
    if(fromThumb) thumbs[current].focus();
  });
  /* Swipe on the main photo (touch and mouse drag). */
  const stage = galleryEl.querySelector(".gallery-main");
  let swipeX = null;
  stage.addEventListener("pointerdown", e=>{
    if(e.target.closest(".gallery-arrow")) return;
    swipeX = e.clientX;
  });
  stage.addEventListener("pointerup", e=>{
    if(swipeX === null) return;
    const dx = e.clientX - swipeX;
    swipeX = null;
    if(Math.abs(dx) > 40) showPhoto(current + (dx < 0 ? 1 : -1), true);
  });
  stage.addEventListener("pointercancel", ()=>{ swipeX = null; });
  demoForm(document.getElementById("visitForm"), t("visitSuccess"));
}

/* ---------- ARCHITECTURE ---------- */
function viewArchitecture(){
  main.innerHTML = `
  <div class="wrap arch-hero">
    <div>
      <p class="eyebrow">${t('archPageEyebrow')}</p>
      <h1>${t('archPageTitle')}</h1>
      <p class="lead">${t('archPageLead')}</p>
      <div class="actions">
        <a class="btn btn-dark" href="#/contacto">${t('ctaStudy')}</a>
        <a class="btn btn-light" href="#/arquitectura" data-scroll="proyectos">${t('viewProjects')}</a>
      </div>
    </div>
    <figure class="arch-figure">
      <img src="assets/arquitecta-v2.jpg" alt="${t('archAlt')}">
      <figcaption><span>${t('studioCaption')}</span><b>Pla del Molí 22</b></figcaption>
    </figure>
  </div>

  <section class="block alt" id="proyectos"><div class="wrap">
    <p class="eyebrow">${t('projectsEyebrow')}</p>
    <h2 style="font-size:clamp(30px,3.6vw,44px);margin-bottom:36px">${t('projectsTitle')}</h2>

    <article class="case">
      <div>
        <p class="eyebrow">${t('case1Eyebrow')}</p>
        <h3>${t('case1Title')}</h3>
        <p>${t('case1Text')}</p>
        <div class="case-specs">
          <div><span>${t('areaLabel')}</span><strong>165 m²</strong></div>
          <div><span>${t('scope')}</span><strong>${t('case1Scope')}</strong></div>
        </div>
      </div>
      <div class="case-media">${beforeAfterHTML("caso01","assets/caso-01-v2.jpg",t("case1Alt"))}</div>
    </article>

    <article class="case reverse">
      <div class="case-media"><img src="assets/caso-02-v2.jpg" alt="${t('case2Alt')}" style="border-radius:18px"></div>
      <div>
        <p class="eyebrow">${t('case2Eyebrow')}</p>
        <h3>${t('case2Title')}</h3>
        <p>${t('case2Text')}</p>
        <div class="case-specs">
          <div><span>${t('areaLabel')}</span><strong>140 m²</strong></div>
          <div><span>${t('scope')}</span><strong>${t('case2Scope')}</strong></div>
        </div>
      </div>
    </article>
  </div></section>

  <section class="block" id="metodologia"><div class="wrap">
    <p class="eyebrow">${t('methodEyebrow')}</p>
    <h2 style="font-size:clamp(30px,3.6vw,44px)">${t('methodTitle')}</h2>
    <div class="method-grid">
      <article class="method"><p class="eyebrow">${t('m1Eyebrow')}</p><h3>${t('m1Title')}</h3>
        <p>${t('m1Text')}</p></article>
      <article class="method"><p class="eyebrow">${t('m2Eyebrow')}</p><h3>${t('m2Title')}</h3>
        <p>${t('m2Text')}</p></article>
      <article class="method"><p class="eyebrow">${t('m3Eyebrow')}</p><h3>${t('m3Title')}</h3>
        <p>${t('m3Text')}</p></article>
      <article class="method"><p class="eyebrow">${t('m4Eyebrow')}</p><h3>${t('m4Title')}</h3>
        <p>${t('m4Text')}</p></article>
    </div>
    <div class="cta-panel">
      <div><p class="eyebrow">${t('consultEyebrow')}</p>
        <h2>${t('consultTitle')}</h2>
        <p>${t('consultText')}</p></div>
      <a class="btn btn-dark" href="#/contacto">${t('requestMeeting')}</a>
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
function route(options = {}){
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(query || "");
  const nav = document.getElementById("mainNav");
  nav.classList.remove("open");
  document.getElementById("menuBtn").setAttribute("aria-expanded","false");
  document.getElementById("menuBtn").setAttribute("aria-label", t("menuOpen"));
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
  if(options.preserveScroll){
    /* Language changes rerender the same view without navigating, so the
       router must not jump to the top or to a section anchor. */
  } else if(scrollTo){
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
  menuBtn.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
});
function applyLanguage(lang, rerender){
  const snapshot = rerender ? {
    values: Object.fromEntries([...document.querySelectorAll("input[id],select[id],textarea[id]")].map(el=>[el.id, el.value])),
    tab: (document.querySelector("[data-tab][aria-selected=\"true\"]")||{}).dataset?.tab || "",
    ba: [...document.querySelectorAll("[data-ba][aria-pressed=\"true\"]")].map(b=>[b.dataset.ba, b.dataset.state]),
    thumb: (document.querySelector(".thumb[aria-pressed=\"true\"]")||{}).dataset?.src || "",
    scrollX: window.scrollX,
    scrollY: window.scrollY,
    mainHeight: main.getBoundingClientRect().height
  } : null;
  LANG = lang === "en" ? "en" : "es";
  try { localStorage.setItem("simple-bcn-lang", LANG); } catch(e) {}
  document.documentElement.lang = LANG;
  document.title = t("docTitle");
  const meta = document.querySelector('meta[name="description"]');
  if(meta) meta.setAttribute("content", t("metaDesc"));
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el=>{ el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll(".lang-btn").forEach(b=>{
    b.classList.toggle("is-active", b.dataset.lang===LANG);
    b.setAttribute("aria-pressed", String(b.dataset.lang===LANG));
  });
  menuBtn.setAttribute("aria-label", menuBtn.getAttribute("aria-expanded")==="true" ? t("menuClose") : t("menuOpen"));
  if(!rerender) return;
  /* Keep the old page height during the rerender so the browser cannot
     clamp the scroll position while the translated content is inserted. */
  main.style.minHeight = `${snapshot.mainHeight}px`;
  route({preserveScroll:true});
  Object.entries(snapshot.values).forEach(([id,value])=>{
    const el = document.getElementById(id);
    if(el) el.value = value;
  });
  if(document.getElementById("filters")){
    document.getElementById("f-op").dispatchEvent(new Event("change"));
  }
  if(snapshot.tab){
    const tab = document.querySelector(`[data-tab="${snapshot.tab}"]`);
    if(tab) tab.click();
  }
  snapshot.ba.forEach(([id,state])=>{
    if(state==="antes"){
      const btn = document.querySelector(`[data-ba="${id}"][data-state="antes"]`);
      if(btn) btn.click();
    }
  });
  if(snapshot.thumb){
    const thumb = document.querySelector(`.thumb[data-src="${snapshot.thumb}"]`);
    if(thumb) thumb.click();
  }
  const restoreScroll = ()=>{
    window.scrollTo({
      left:snapshot.scrollX,
      top:snapshot.scrollY,
      behavior:"instant"
    });
  };
  restoreScroll();
  main.style.minHeight = "";
  restoreScroll();
  /* Translated text and lazy images can settle over the next frames.
     Reassert the exact position instantly, never with smooth scrolling. */
  requestAnimationFrame(()=>{
    restoreScroll();
    requestAnimationFrame(restoreScroll);
  });
  showToast(t("langToast"));
}
document.querySelectorAll(".lang-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    if(btn.dataset.lang !== LANG) applyLanguage(btn.dataset.lang, true);
  });
});
applyLanguage(LANG, false);

route();
