/* Conflictos incorporados en la v0.3: India–Pakistán y Haití */
window.CANDIDATES = [];

window.CONFLICTS.push({
  id: "india-pakistan",
  name: "India – Pakistán",
  fullName: "Conflicto India – Pakistán",
  sub: "Dos potencias nucleares · Cachemira · guerra de cuatro días en 2025 · disputa por las aguas del Indo",
  region: "Asia meridional",
  status: "Latente · riesgo nuclear",
  level: 3,
  since: "1947-10-22",
  center: [74.5, 32.5],
  sides: {
    A: { name: "India", desc: "Controla dos tercios de Cachemira. Acusa a Pakistán de patrocinar a grupos armados como Lashkar-e-Taiba y Jaish-e-Mohammed." },
    B: { name: "Pakistán", desc: "Controla Azad Cachemira y Gilgit-Baltistán. Socio militar de China y, desde 2025, del pacto de defensa con Arabia Saudita." }
  },
  keyFacts: [
    { k: "Guerra de mayo de 2025", v: "4 días", n: "7 al 10 de mayo" },
    { k: "Ojivas nucleares estimadas", v: "180 / 170", n: "India / Pakistán (SIPRI 2025)" },
    { k: "Tratado de Aguas del Indo", v: "Suspendido", n: "por India desde abril de 2025" },
    { k: "Fallo de La Haya (31-ago-2026)", v: "Rechazado", n: "India no acepta restablecer el tratado" }
  ],
  summary: "<p>India y Pakistán pelearon tres guerras (1947, 1965, 1971) y el conflicto de Kargil (1999), y desde 1998 ambos tienen armas nucleares. Cachemira, dividida por la Línea de Control, es el núcleo de la disputa.</p><p>El 22 de abril de 2025 un atentado mató a 26 turistas en Pahalgam. India culpó a Pakistán, suspendió el Tratado de Aguas del Indo y el 7 de mayo lanzó la Operación Sindoor contra nueve sitios en Pakistán. Siguieron cuatro días de ataques con misiles, drones y artillería, incluidos golpes indios sobre bases aéreas pakistaníes, hasta el alto el fuego del 10 de mayo. En 2026 no hubo combates confirmados, pero la disputa se trasladó al agua: India rechazó el fallo de La Haya que ordena restablecer el tratado y Pakistán advierte que cualquier restricción del caudal sería un \"acto de guerra\".</p>",
  fronts: [
    { n: "Línea de Control (Cachemira)", s: "Alto el fuego", l: 2, t: "Vigente desde mayo de 2025." },
    { n: "Aguas del Indo", s: "Disputa escalando", l: 3, t: "India retiene el tratado en suspenso; Pakistán habla de guerra." },
    { n: "Insurgencia en Cachemira india", s: "Atentados esporádicos", l: 2, t: "" }
  ],
  nonState: [
    { name: "Lashkar-e-Taiba / TRF", side: "B2", where: "Cachemira" },
    { name: "Jaish-e-Mohammed", side: "B2", where: "Cachemira, Punyab pakistaní" }
  ],
  map: { bbox: [[66, 23], [82, 37]], start: "2025-04-01" },
  roles: [
    { c: "India", es: "India", r: "A", from: "2025-04-01" },
    { c: "Pakistan", es: "Pakistán", r: "B", from: "2025-04-01" },
    { c: "Siachen Glacier", es: "Glaciar de Siachen", r: "Z", from: "2025-04-01", n: "Ocupado por India desde 1984" },
    { c: "China", es: "China", r: "B2", from: "2025-04-01", n: "Principal proveedor de armas de Pakistán; controla Aksai Chin" },
    { c: "Afghanistan", es: "Afganistán", r: "M", from: "2025-04-01" },
    { c: "Nepal", es: "Nepal", r: "M", from: "2025-04-01" }
  ],
  events: [
    { d: "2025-04-22", lat: 34.01, lon: 75.32, t: "atentado", h: "Atentado de Pahalgam", x: "Militantes matan a 26 turistas en Cachemira; Nueva Delhi culpa a Pakistán." },
    { d: "2025-04-23", lat: 28.61, lon: 77.21, t: "politico", h: "India suspende el Tratado de Aguas del Indo", x: "Además expulsa diplomáticos y cierra el paso de Attari." },
    { d: "2025-05-07", lat: 29.39, lon: 71.68, t: "aereo", h: "Operación Sindoor", x: "India ataca nueve sitios, entre ellos Bahawalpur, Muzaffarabad y Kotli." },
    { d: "2025-05-07", lat: 33.77, lon: 74.09, t: "terrestre", h: "Artillería pakistaní sobre Poonch", x: "Al menos 13 civiles muertos en Cachemira india." },
    { d: "2025-05-10", lat: 33.62, lon: 73.10, t: "aereo", h: "India golpea bases aéreas pakistaníes", x: "Nur Khan, Rafiqui, Murid; Pakistán responde con la operación Bunyanum Marsoos." },
    { d: "2025-05-10", lat: 28.62, lon: 77.22, t: "diplomacia", h: "Alto el fuego", x: "Acordado entre los jefes de operaciones militares." },
    { d: "2026-03-20", lat: 28.61, lon: 77.21, t: "diplomacia", h: "India mantiene suspendido el tratado del Indo", x: "Hasta que Pakistán \"deje de apoyar el terrorismo\", dice en la ONU." },
    { d: "2026-06-22", lat: 33.69, lon: 73.05, t: "politico", h: "Pakistán amenaza con guerra por el agua", x: "El ministro de Defensa Khawaja Asif." },
    { d: "2026-08-31", lat: 52.08, lon: 4.30, t: "diplomacia", h: "Fallo de La Haya sobre el Indo", x: "La Corte Permanente de Arbitraje ordena restablecer el tratado; India lo rechaza.", nomap: true },
    { d: "2026-10-21", lat: 33.70, lon: 73.06, t: "politico", h: "Sharif: violar el tratado sería \"acto de guerra\"", x: "El agua, \"línea roja\" para Pakistán." },
    {"d": "2026-11-02", "lat": 33.7, "lon": 73.06, "t": "politico", "h": "Gillani: bloquear el agua del Indo sería un \"acto de guerra\"", "x": "El presidente del Senado pakistaní dijo en la Semana del Agua que el tratado sigue vigente y que cualquier intento de cortar o desviar la parte de Pakistán se trataría como un acto de guerra.", "u": "https://www.arabnews.pk/pakistan/pakistan-wont-allow-water-to-be-used-as-instrument-of-geopolitical-pressure-official-says-3005877", "st": "Arab News Pakistan", "nomap": true},
    {"d": "2026-11-10", "lat": 33.69, "lon": 73.05, "t": "diplomacia", "h": "Dar: Pakistán no aceptará que se use el agua del Indo como arma", "x": "En la apertura del Margalla Dialogue, el canciller Ishaq Dar prometió defender los derechos de Pakistán bajo el tratado y reivindicó la respuesta militar de mayo de 2025.", "u": "https://tribune.com.pk/story/2639562/dar-vows-to-safeguard-pakistans-water-rights-under-iwt-oppose-attempts-to-weaponise-water", "st": "The Express Tribune"},
    {"d": "2026-11-11", "lat": 33.31, "lon": 75.77, "t": "politico", "h": "India apura dos represas en el Chenab con el tratado del Indo suspendido", "x": "Pakal Dul (1.000 MW) y Kiru (624 MW) empezarían a operar a fin de diciembre; serían los primeros proyectos en los ríos occidentales desde la suspensión del tratado.", "u": "https://theprint.in/india/indus-treaty-on-hold-india-inching-closer-to-commissioning-two-crucial-hydro-power-projects-on-chenab/3095943/", "st": "ThePrint"},
    {"d": "2026-11-14", "lat": 33.42, "lon": 75.63, "t": "terrestre", "h": "Gran operativo antiterrorista en Kishtwar tras el asesinato de dos policías", "x": "El ejército y la policía de Jammu y Cachemira rastrean los bosques de la zona, donde el 12 aparecieron muertos dos agentes; según IANS, se hallaron vainas de munición de origen pakistaní.", "u": "https://ianslive.in/joint-forces-start-massive-anti-terror-operation-in-jks-kishtwar--20261114125850", "st": "IANS"},
    {"d": "2026-11-15", "lat": 33.31, "lon": 75.77, "t": "politico", "h": "Polémica política por la muerte de dos policías en Kishtwar", "x": "El jefe del Congreso en Jammu y Cachemira sugirió que soldados pudieron confundir a los dos agentes con milicianos y pidió una investigación; el BJP le exigió una disculpa. El operativo de búsqueda continúa.", "u": "https://aninews.in/news/national/politics/soldiers-on-duty-may-have-mistaken-them-for-militants-j-k-congress-chief-karra-questions-circumstances-of-spos8217-deaths-in-kishtwar20261116090032/", "st": "ANI"},
    { "d":"2026-11-16","lat":33.64,"lon":75.02,"t":"terrestre","h":"Mueren dos milicianos en Kulgam, uno de Lashkar-e-Taiba","x":"Las fuerzas de seguridad mataron a dos milicianos en Khudwani, días después del ataque a un puesto de la CRPF en la zona.","u":"https://outlookindia.com/national/let-operative-among-2-terrorists-killed-days-after-crpf-post-attack-in-jk","st":"Outlook India" },
    {"d":"2026-11-14","nomap":true,"t":"diplomacia","h":"Un ministro pakistaní irá a Nueva Delhi, el primero desde la guerra de 2025","x":"Musadik Malik participará del 20 al 22 de noviembre de un foro de la Organización de Cooperación de Shanghái; es la primera visita de un ministro federal pakistaní en más de tres años.","u":"https://www.arabnews.pk/world/pakistan-says-minister-to-make-rare-india-visit-for-regional-talks-3007023","st":"Arab News Pakistan"},
    {"d":"2026-11-18","lat":33.62,"lon":75.08,"t":"terrestre","h":"Fuerzas indias matan en Kulgam a Lateef Bhat, comandante local del LeT","x":"Tras ocho días de cerco, el ejército, la policía y la CRPF mataron al miliciano, al que acusan del ataque del 11 de noviembre contra un puesto de la CRPF; no informaron bajas propias.","u":"https://m.thewire.in/article/security/lets-last-surviving-local-commander-lateef-bhat-killed-in-kulgam-encounter","st":"The Wire"},
    {"d": "2026-11-20", "lat": 28.61, "lon": 77.21, "t": "diplomacia", "h": "Llega a Nueva Delhi el primer ministro pakistaní desde la guerra de 2025", "x": "Musadik Malik, ministro de Cambio Climático, encabeza la delegación pakistaní en un foro de la Organización de Cooperación de Shanghái hasta el 22. Los dos gobiernos lo presentan como una visita multilateral, sin reunión bilateral.", "u": "https://www.aljazeera.com/news-analysis/2026/11/20/pakistan-minister-visits-india-for-first-time-since-2025-war", "st": "Al Jazeera"},
    {"d": "2026-11-21", "lat": 28.61, "lon": 77.24, "t": "diplomacia", "h": "Musadik Malik habla en el foro de la OCS en Nueva Delhi", "x": "El ministro pakistaní de Cambio Climático presentó la posición de su país en el Purana Qila y llamó al cambio climático enemigo común de las civilizaciones. Se reunió con delegados de Tayikistán e Irán, pero no se informaron encuentros con funcionarios indios.", "u": "https://www.dawn.com/news/2046214/musadik-calls-climate-change-enemy-in-india", "st": "Dawn"},
    {"d": "2026-11-20", "nomap": true, "t": "diplomacia", "h": "Pakistán rechaza las críticas de India en el Consejo de Seguridad", "x": "Islamabad calificó de irresponsables los dichos del enviado indio sobre el papel de los militares pakistaníes en la minería y volvió a acusar a Nueva Delhi de apoyar la violencia en Baluchistán y Khyber Pakhtunkhwa, algo que India niega.", "u": "https://www.arabnews.pk/pakistan/pakistan-says-it-excluded-afghanistan-from-regional-conference-over-taliban-recognition-3007593", "st": "Arab News Pakistan"},
    {"d": "2026-11-22", "lat": 28.61, "lon": 77.24, "t": "diplomacia", "h": "Termina el foro de la OCS en Nueva Delhi sin contacto bilateral", "x": "El foro cerró con un comunicado sobre cooperación cultural. El ministro pakistaní Musadik Malik dijo esperar una mejora en la relación pero aclaró que no hubo temas bilaterales; el BJP se burló de él en redes.", "u": "https://www.thedailyjagran.com/india/news/bjp-sharp-jibe-at-pakistan-shares-video-of-musadik-malik-clapping-at-purana-qila-event-calls-it-new-indias-response-10337239", "st": "Dainik Jagran"},
    {"d": "2026-12-03", "lat": 33.64, "lon": 75.02, "t": "terrestre", "h": "Allanamientos en Kulgam tras la detención de un pakistaní en la Línea de Control", "x": "La agencia antiterrorista india NIA revisó varias localidades del distrito después de que el 28 de noviembre fuera detenido un ciudadano pakistaní en Poonch.", "u": "https://thenewsmill.com/2026/12/nia-raids-in-kulgam-follow-arrest-of-pakistani-national-at-loc/", "st": "The News Mill (ANI)"},
    {"d":"2026-12-02","lat":33.98,"lon":73.78,"t":"atentado","h":"Un ataque contra un puesto policial en Bagh, en la Cachemira paquistaní, mata a un agente","x":"Hombres armados atacaron el control y dejaron un muerto y cuatro heridos de la Frontier Constabulary; la policía culpó a elementos terroristas sin nombrar a ningún grupo, en medio de protestas en Rawalakot.","u":"https://www.dawn.com/news/2048697","st":"Dawn"},
    {"d": "2026-12-06", "lat": 28.61, "lon": 77.21, "t": "diplomacia", "h": "La India rechaza la acusación pakistaní por el ataque a la mina Reko Diq", "x": "El ministro del Interior pakistaní, Mohsin Naqvi, atribuyó el asalto a la agencia de inteligencia india RAW. Nueva Delhi calificó el cargo de infundado y pidió a Islamabad ocuparse de sus fallas internas; el ataque se lo adjudicó el Frente de Liberación Baluche.", "u": "https://asianews.network/india-categorically-rejects-pakistans-allegations-over-mining-project-attack/", "st": "Asia News Network"},
    {"d": "2026-12-06", "lat": 33.86, "lon": 73.76, "t": "politico", "h": "Termina la protesta de seis meses en Rawalakot, en la Cachemira pakistaní", "x": "El Comité de Acción Awami, proscripto por el gobierno, levantó las sentadas y los cortes tras una mediación encabezada por el ex presidente regional Masood Khan. El plan incluye frenar las detenciones y facilitar excarcelaciones; el 5 de noviembre habían muerto al menos tres personas en un operativo de desalojo.", "u": "https://www.arabnews.pk/pakistan/banned-azad-kashmir-group-ends-six-month-long-protest-citing-successful-talks-3009180", "st": "Arab News"},
    {"d": "2026-12-12", "lat": 32.55, "lon": 75.1, "t": "terrestre", "h": "La BSF frena otro intento de infiltración en Samba", "x": "Tropas fronterizas indias detectaron a presuntos militantes en Ghagwal y hubo explosiones y disparos, sin víctimas. Es el segundo intento en una semana.", "u": "https://www.theweek.in/news/india/2026/12/12/bsf-foils-infiltration-attempt-in-samba.html", "st": "The Week"},
    {"d": "2026-12-22", "lat": 33.72, "lon": 73.09, "nomap": true, "t": "diplomacia", "h": "Pakistán rechaza los cambios de la India en la delimitación electoral de Cachemira", "x": "La Cancillería pakistaní rechazó las enmiendas constitucionales y legales indias sobre la representación en la Cachemira administrada por la India y reiteró su rechazo a la revocación de su autonomía en 2019.", "u": "https://www.dawn.com/news/2053059/pakistan-rejects-indias-unilateral-legislative-changes-on-delimitation-in-occupied-kashmir", "st": "Dawn"}
  ],
  timeline: [
    { d: "1947", era: "Partición", h: "Partición de la India británica", x: "Entre cientos de miles y dos millones de muertos, y unos 15 millones de desplazados. El maharajá de Cachemira se adhiere a India; primera guerra." },
    { d: "1949", era: "Partición", h: "Línea de alto el fuego en Cachemira", x: "" },
    { d: "1960", era: "Partición", h: "Tratado de Aguas del Indo", x: "Mediado por el Banco Mundial; sobrevivió a todas las guerras hasta 2025." },
    { d: "1965", era: "Guerras", h: "Segunda guerra", x: "" },
    { d: "1971", era: "Guerras", h: "Tercera guerra e independencia de Bangladés", x: "" },
    { d: "1984", era: "Guerras", h: "India ocupa el glaciar de Siachen", x: "" },
    { d: "1989", era: "Insurgencia", h: "Insurgencia armada en Cachemira india", x: "" },
    { d: "1998", era: "Nuclear", h: "Ensayos nucleares de ambos países", x: "" },
    { d: "1999", era: "Nuclear", h: "Guerra de Kargil", x: "" },
    { d: "2008", era: "Nuclear", h: "Atentados de Bombay", x: "166 muertos; Lashkar-e-Taiba." },
    { d: "2019", era: "Nuclear", h: "Pulwama, Balakot y fin de la autonomía de Cachemira", x: "" },
    { d: "2025", era: "Nuclear", h: "Pahalgam y la guerra de cuatro días", x: "" },
    { d: "2026", era: "Nuclear", h: "Disputa por el Indo", x: "" }
  ],
  history: [
    { h: "Una herida de la partición", b: "<p>La partición de 1947 dejó a Cachemira, de mayoría musulmana y gobernada por un maharajá hindú, en disputa. Su adhesión a India durante una invasión de milicias tribales apoyadas por Pakistán originó la primera guerra y una división que dura hasta hoy.</p>" },
    { h: "La guerra bajo el paraguas nuclear", b: "<p>Desde 1998 ambos tienen la bomba, lo que limita la escala de los choques pero no los evita: Kargil (1999), Balakot (2019) y Sindoor (2025) muestran un patrón de atentado, represalia y desescalada rápida con mediación externa. El agua es el nuevo frente: Pakistán depende del Indo para su agricultura y la suspensión del tratado convierte una disputa territorial en una cuestión de supervivencia.</p>" }
  ],
  alt: [
    { lvl: "doc", h: "Pakistán y los grupos armados", x: "El apoyo histórico del ISI a grupos como Lashkar-e-Taiba está documentado. Pakistán niega su participación en Pahalgam y pidió una investigación neutral." }
  ],
  sources: [
    { t: "GlobalSecurity — Operation Sindoor", u: "https://www.globalsecurity.org/military/world/war/kashmir-operation-sindoor.htm" },
    { t: "Al Jazeera — India rejects Hague court order on Indus Waters (31-ago-2026)", u: "https://www.aljazeera.com/news/2026/8/31/india-rejects-hague-court-order-to-restore-indus-waters-pact-with-pakistan" },
    { t: "Pakistan Today — Indus violation would be act of war (21-oct-2026)", u: "https://www.pakistantoday.com.pk/2026/10/21/pm-warns-india-any-indus-waters-treaty-violation-will-be-act-of-war" }
  ]
});

window.CONFLICTS.push({
 "id": "haiti",
 "name": "Haití",
 "fullName": "Crisis armada de Haití",
 "sub": "Coaliciones de pandillas contra un Estado colapsado · Fuerza de Supresión de Pandillas autorizada por la ONU",
 "region": "Caribe",
 "status": "Colapso estatal · guerra de pandillas",
 "level": 4,
 "since": "2021-07-07",
 "center": [
  -72.5,
  18.9
 ],
 "sides": {
  "A": {
   "name": "Pandillas (Viv Ansanm y otras)",
   "desc": "Coalición formada en 2023 por el G9 y el G-Pèp, liderada por Jimmy \"Barbecue\" Chérizier y designada organización terrorista por EE.UU. en 2025, más pandillas regionales como Gran Grif."
  },
  "B": {
   "name": "Estado haitiano y fuerza internacional",
   "desc": "Policía y Fuerzas Armadas de Haití, el gobierno interino del primer ministro Fils-Aimé y la Fuerza de Supresión de Pandillas autorizada por la ONU."
  }
 },
 "keyFacts": [
  {
   "k": "Muertos en 2025",
   "v": "5.915",
   "n": "BINUH/ONU; además 2.708 heridos y 647 secuestros"
  },
  {
   "k": "Muertos 2026 (ene–oct)",
   "v": "4.595",
   "n": "ACNUDH (ONU, independiente), 17-nov-2026: además 2.050 heridos; al menos 514 muertos en operativos de las fuerzas nacionales · antes (BINUH, ene–sep): 4.217; trimestres: 1.642 (T1), ≥1.408 (T2) y 1.167 (T3)"
  },
  {
   "k": "Desplazados internos",
   "v": "~1,5 millones",
   "n": "OIM, septiembre de 2026; récord histórico"
  },
  {
   "k": "Fuerza de Supresión de Pandillas",
   "v": "≈ 2.200 de 5.550 autorizados",
   "n": "AFP, 16-nov-2026: efectivos de siete países al mando del general mongol Erdenebat Batsuuri (19-oct, AP: >2.000); mandato hasta 31-mar-2027"
  }
 ],
 "summary": "<p>Haití vive la peor crisis de seguridad de su historia moderna. Tras el asesinato del presidente Jovenel Moïse en 2021, las pandillas de Puerto Príncipe se unieron en la coalición Viv Ansanm (2023), forzaron la renuncia del primer ministro Ariel Henry en marzo de 2024 y hoy controlan cerca del 70% de la capital y las principales rutas de salida. La ONU registró al menos 5.915 muertos en 2025 y, en 2026, 1.642 muertos en el primer trimestre y al menos 1.408 en el segundo; desde 2025, la mayoría de las víctimas registradas se producen en operaciones de las fuerzas de seguridad (a veces con drones de una empresa militar privada), además de las matanzas de pandillas y de grupos de autodefensa. Casi 1,5 millones de personas están desplazadas, cifra récord según la OIM.</p><p>En el plano político, el Consejo Presidencial de Transición terminó su mandato el 7 de febrero de 2026 sin sucesor, dejando al primer ministro Alix Didier Fils-Aimé como única autoridad ejecutiva. En el plano de seguridad, la misión keniana (MSS) fue reemplazada por la Fuerza de Supresión de Pandillas, autorizada por el Consejo de Seguridad el 30 de septiembre de 2025 con hasta 5.550 efectivos; sus primeras tropas (Chad) llegaron en abril de 2026, pero en octubre de 2026 tenía algo más de 2.000 efectivos y su mandato fue prorrogado hasta el 31 de marzo de 2027. En octubre de 2026 las pandillas lanzaron su mayor ataque contra la fuerza internacional en Croix-des-Bouquets, y el Consejo Electoral Provisional suspendió la campaña y postergó sin nueva fecha las elecciones previstas para el 13 de diciembre.</p>",
 "fronts": [
  {
   "n": "Puerto Príncipe",
   "s": "Control de pandillas",
   "l": 4,
   "t": "Cerca del 70% de la capital y las rutas de salida."
  },
  {
   "n": "Croix-des-Bouquets y el este",
   "s": "Combates con la GSF",
   "l": 4,
   "t": "Mayor ataque contra la fuerza internacional (18-oct-2026)."
  },
  {
   "n": "Artibonite",
   "s": "Masacres",
   "l": 4,
   "t": "Gran Grif contra grupos de autodefensa."
  }
 ],
 "nonState": [
  {
   "name": "Viv Ansanm",
   "side": "A",
   "where": "Alianza formada en sept. 2023 entre G9 y G-Pèp; portavoz Jimmy 'Barbecue' Chérizier; designada organización terrorista por EE.UU. en mayo de 2025"
  },
  {
   "name": "400 Mawozo",
   "side": "A",
   "where": "Croix-des-Bouquets; líder Lanmo Sanjou, sancionado por ONU y EE.UU."
  },
  {
   "name": "Kraze Baryè",
   "side": "A",
   "where": "Líder Vitelhomme Innocent, sancionado por ONU y EE.UU."
  },
  {
   "name": "Chèn Méchan",
   "side": "A",
   "where": "Activa en Croix-des-Bouquets"
  },
  {
   "name": "Gran Grif",
   "side": "A",
   "where": "Artibonite (Petite-Rivière); masacres contra grupos de autodefensa"
  },
  {
   "name": "Fuerza de Supresión de Pandillas (GSF)",
   "side": "B2",
   "where": "Res. 2793; tropas de Chad, Sri Lanka, Guatemala, El Salvador, Jamaica, Mongolia, Bangladés, Bahamas, Belice; comandante mongol Erdenebat Batsuuri"
  },
  {
   "name": "Grupos de autodefensa / 'Bwa Kale'",
   "side": "M",
   "where": "Responsables de linchamientos; 4–6% de las víctimas según la ONU"
  }
 ],
 "map": {
  "bbox": [
   [
    -74.6,
    17.8
   ],
   [
    -71.4,
    20.2
   ]
  ],
  "start": "2021-06-15"
 },
 "roles": [
  {
   "c": "Haiti",
   "es": "Haití",
   "r": "Z",
   "from": "2021-06-15"
  },
  {
   "c": "Dominican Rep.",
   "es": "República Dominicana",
   "r": "M",
   "from": "2021-06-15",
   "n": "Frontera militarizada y deportaciones masivas"
  },
  {
   "c": "United States of America",
   "es": "Estados Unidos",
   "r": "B2",
   "from": "2021-06-15",
   "n": "Principal financista de la misión internacional"
  },
  {
   "c": "Cuba",
   "es": "Cuba",
   "r": "M",
   "from": "2021-06-15"
  },
  {
   "c": "Jamaica",
   "es": "Jamaica",
   "r": "B2",
   "from": "2024-06-25",
   "n": "Aporta efectivos"
  },
  {
   "c": "Bahamas",
   "es": "Bahamas",
   "r": "B2",
   "from": "2024-06-25",
   "n": "Aporta efectivos"
  },
  {
   "c": "Kenya",
   "es": "Kenia",
   "r": "B2",
   "from": "2024-06-25",
   "to": "2026-03-31",
   "n": "Lideró la misión MSS"
  },
  {
   "c": "Chad",
   "es": "Chad",
   "r": "B2",
   "from": "2026-04-01",
   "n": "Primeras tropas de la GSF"
  }
 ],
 "events": [
  {"d": "2026-10-05", "lat": 18.5425, "lon": -72.3386, "t": "politico", "h": "Elecciones postergadas sin fecha", "x": "El Consejo Electoral Provisional suspende la campaña; la primera vuelta estaba prevista para el 13 de diciembre."},
  {
   "d": "2021-07-07",
   "lat": 18.5115,
   "lon": -72.289,
   "t": "atentado",
   "h": "Asesinato del presidente Jovenel Moïse",
   "x": "Un comando de mercenarios mata a Moïse en su residencia de Pèlerin (Puerto Príncipe), abriendo un vacío de poder que aprovechan las pandillas."
  },
  {
   "d": "2023-09-01",
   "lat": 18.5425,
   "lon": -72.3386,
   "t": "politico",
   "h": "Nace la coalición de pandillas Viv Ansanm",
   "x": "Jimmy \"Barbecue\" Chérizier anuncia la alianza entre el G9 y su rival G-Pèp para derrocar al primer ministro Ariel Henry.",
   "p": "m"
  },
  {
   "d": "2024-03-12",
   "lat": 18.5425,
   "lon": -72.3386,
   "t": "politico",
   "h": "Renuncia el primer ministro Ariel Henry",
   "x": "Tras los ataques coordinados de Viv Ansanm contra instalaciones estatales, aeropuertos y puertos, Henry renuncia."
  },
  {
   "d": "2024-06-25",
   "lat": 18.58,
   "lon": -72.2925,
   "t": "terrestre",
   "h": "Llegan los primeros policías kenianos (misión MSS)",
   "x": "Un primer contingente de 400 policías de Kenia aterriza en Puerto Príncipe para encabezar la Misión Multinacional de Apoyo a la Seguridad."
  },
  {
   "d": "2025-09-30",
   "lat": 40.749,
   "lon": -73.968,
   "t": "diplomacia",
   "h": "La ONU autoriza la Fuerza de Supresión de Pandillas",
   "x": "El Consejo de Seguridad aprueba la Resolución 2793, que transforma la misión keniana en una fuerza de hasta 5.550 efectivos.",
   "nomap": true
  },
  {
   "d": "2026-02-07",
   "lat": 18.5425,
   "lon": -72.3386,
   "t": "politico",
   "h": "Termina el mandato del Consejo Presidencial de Transición",
   "x": "El consejo se disuelve sin plan de sucesión y el primer ministro Alix Didier Fils-Aimé asume en solitario la autoridad ejecutiva."
  },
  {
   "d": "2026-03-29",
   "lat": 19.133,
   "lon": -72.478,
   "t": "terrestre",
   "h": "Masacre de Gran Grif en Petite-Rivière-de-l'Artibonite",
   "x": "La pandilla Gran Grif mata al menos a 16 personas en combates con un grupo de autodefensa; activistas hablan de más de 30 muertos."
  },
  {
   "d": "2026-04-01",
   "lat": 18.58,
   "lon": -72.2925,
   "t": "terrestre",
   "h": "Llegan las primeras tropas de la GSF (Chad)",
   "x": "Un equipo de avanzada chadiano inicia el despliegue de la Fuerza de Supresión de Pandillas, que reemplaza a la misión keniana."
  },
  {
   "d": "2026-09-29",
   "lat": 40.749,
   "lon": -73.968,
   "t": "diplomacia",
   "h": "La ONU prorroga la GSF hasta marzo de 2027",
   "x": "El Consejo de Seguridad extiende seis meses el mandato (12 votos a favor; abstenciones de Rusia, China y Pakistán); la fuerza sigue muy por debajo de los 5.500 efectivos.",
   "nomap": true
  },
  {
   "d": "2026-10-18",
   "lat": 18.578,
   "lon": -72.225,
   "t": "terrestre",
   "h": "Mayor ataque de pandillas contra la GSF en Croix-des-Bouquets",
   "x": "Pandillas atacan con explosivos un blindado con cuatro técnicos salvadoreños, que quedan desaparecidos; helicópteros salvadoreños también reciben fuego."
  },
  {"d":"2026-10-27", "lat":18.54, "lon":-72.34, "t":"terrestre", "h":"El Salvador envía unos 1.000 soldados a Haití", "x":"Llegaron en vuelos con apoyo de aviones C-130 de EE.UU., después de la emboscada del 18 de octubre en la que desaparecieron cuatro salvadoreños de la GSF. No se sabe quién los comandará ni por cuánto tiempo.", "u":"https://yahoo.com/news/articles/around-1-000-soldiers-el-172815445.html", "st":"Reuters"},
  {"d": "2026-10-28", "lat": 18.5425, "lon": -72.3386, "t": "politico", "h": "Las elecciones pasan al 18 de julio de 2027", "x": "El Consejo Electoral Provisional fijó una nueva fecha para la primera vuelta presidencial y legislativa, que estaba prevista para el 13 de diciembre, por la falta de seguridad. Haití no vota desde 2016.", "u": "https://www.infobae.com/america/agencias/2026/10/29/haiti-aplaza-de-nuevo-las-elecciones-presidenciales-y-legislativas-al-18-de-julio-de-2027/", "st": "Infobae (EFE)"},
  {"d": "2026-10-28", "lat": 18.54, "lon": -72.34, "t": "politico", "h": "El Salvador eleva a más de 2.000 los soldados para Haití", "x": "La cancillería salvadoreña anunció el envío para buscar a los cuatro técnicos desaparecidos el 18-oct y combatir a las pandillas; no está claro si se integrarán a la GSF.", "u": "https://aljazeera.com/news/2026/10/29/el-salvador-pledges-more-than-2000-soldiers-as-haiti-delays-elections", "st": "Al Jazeera"},
  {"d": "2026-10-28", "lat": 0, "lon": 0, "nomap": true, "t": "politico", "h": "Récord de hambre: 5,94 millones de haitianos en inseguridad alimentaria aguda", "x": "El nuevo análisis internacional ubica a 1,8 millones en fase de emergencia y proyecta 6,35 millones para mediados de 2027.", "u": "https://aljazeera.com/news/2026/10/29/el-salvador-pledges-more-than-2000-soldiers-as-haiti-delays-elections", "st": "Al Jazeera"},
  {"d": "2026-10-30", "lat": 18.58, "lon": -72.27, "t": "terrestre", "h": "Tropas salvadoreñas montan una base en Tabarre y empiezan a patrullar", "x": "Con blindados y cobertura de helicópteros recorrieron el entorno del aeropuerto, Tabarre y la zona de Santo, en Croix-des-Bouquets, en busca de los cuatro militares desaparecidos desde la emboscada del 18 de octubre.", "u": "https://www.infobae.com/el-salvador/2026/10/31/militares-salvadorenos-montan-base-cerca-de-embajada-de-ee-uu-e-inician-patrullajes-en-puerto-principe-haiti/", "st": "Infobae"},
  {"d": "2026-10-31", "lat": 18.6, "lon": -72.2, "nomap": true, "t": "politico", "h": "Bukele niega bombardeos contra civiles en Haití", "x": "Una asociación de la diáspora haitiana denunció ante Guterres ataques aéreos sobre Croix-des-Bouquets y Canaán desde el 22 de octubre. Bukele respondió que la misión no lleva bombas y que sus helicópteros, llegados el 29, todavía no hicieron ninguna misión.", "u": "https://diariolibre.com/mundo/haiti/2026/10/31/bukele-rechaza-acusaciones-de-bombardeos-contra-civiles-en-haiti/3707004", "st": "EFE vía Diario Libre"},
    {"d": "2026-11-02", "lat": 18.6, "lon": -72.29, "t": "terrestre", "h": "Primera ofensiva terrestre salvadoreña contra las pandillas", "x": "Con una decena de blindados, las tropas de El Salvador avanzaron sobre Santo y Croix-des-Missions, en la llanura de Cul-de-Sac, contra Chen Mechan y 400 Mawozo, mientras la policía haitiana opera con la fuerza de la ONU. Medios haitianos hablan de al menos diez pandilleros muertos. El jefe de 400 Mawozo le pidió a Guterres una mediación; la ONU confirmó la carta, aclaró que no lo reconoce y recordó que la mayoría de las tropas salvadoreñas no integra la fuerza que autorizó el Consejo de Seguridad.", "u": "https://www.infobae.com/el-salvador/2026/11/03/las-fuerzas-salvadorenas-lanzan-su-primera-ofensiva-terrestre-contra-pandillas-al-noreste-de-puerto-principe/", "st": "Infobae (EFE)"},
    {"d": "2026-11-02", "lat": 40.75, "lon": -73.97, "t": "diplomacia", "h": "La ONU recibe la carta del jefe de 400 Mawozo, sin reconocerlo", "x": "El vocero Stéphane Dujarric confirmó la carta en la que Wilson Joseph pide una delegación para negociar, pero aclaró que eso no implica reconocimiento y que toda operación debe respetar el derecho humanitario. La mayoría de las tropas salvadoreñas no integra la fuerza de la ONU.", "u": "https://news.un.org/fr/story/2026/11/1159776", "st": "ONU Info", "nomap": true},
    {"d": "2026-11-03", "lat": 18.58, "lon": -72.23, "t": "aereo", "h": "Helicópteros salvadoreños disparan contra pandillas en Croix-des-Bouquets", "x": "Bukele difundió imágenes de helicópteros que apoyaban a tropas chadianas de la fuerza internacional atacadas por pandillas, y vecinos de la llanura del Cul-de-Sac confirmaron los disparos desde el aire. No hubo balance de víctimas.", "u": "https://www.aljazeera.com/news/2026/11/5/el-salvadors-bukele-touts-military-intervention-in-haiti", "st": "Al Jazeera"},
    {"d": "2026-11-03", "lat": 18.59, "lon": -72.22, "t": "terrestre", "h": "Aparece quemado el camión de los técnicos salvadoreños desaparecidos", "x": "Un operativo conjunto halló en Santo los restos incendiados del vehículo de los cuatro aerotécnicos desaparecidos el 18 de octubre, que siguen sin aparecer. El jefe de 400 Mawozo dice que murieron; El Salvador cree que están vivos.", "u": "https://www.aljazeera.com/news/2026/11/5/el-salvadors-bukele-touts-military-intervention-in-haiti", "st": "Al Jazeera"},
    {"d": "2026-11-05", "lat": 40.42, "lon": -3.7, "t": "diplomacia", "h": "El Salvador defiende su despliegue en Haití en la Cumbre Iberoamericana", "x": "El vicepresidente Félix Ulloa negó que sea una fuerza de ocupación y dijo que el objetivo es recuperar a los cuatro técnicos; Bukele afirmó que su país paga cerca del 90% de la operación y que retirará las tropas cuando se los devuelvan.", "u": "https://www.infobae.com/el-salvador/2026/11/05/vicepresidente-afirma-en-la-cumbre-iberoamericana-que-las-tropas-salvadorenas-en-haiti-no-son-una-fuerza-de-ocupacion/", "st": "Infobae"},
    {"d": "2026-11-06", "nomap": true, "lat": 13.69, "lon": -89.19, "t": "diplomacia", "h": "El Salvador y Haití definirán este mes el futuro de las tropas", "x": "El vicepresidente Félix Ulloa dijo que una reunión bilateral en San Salvador decidirá qué pasa con los cerca de 2.000 efectivos; el primer ministro Fils-Aimé viajará el 16 y 17 de noviembre.", "u": "https://www.infobae.com/el-salvador/2026/11/06/el-futuro-de-las-2000-tropas-salvadorenas-en-haiti-se-definira-este-mes-en-una-reunion-bilateral-en-san-salvador/", "st": "EFE (vía Infobae)"},
    {"d": "2026-11-04", "lat": 18.77, "lon": -72.51, "t": "terrestre", "h": "Represalias de pandillas en Arcahaie: 16 muertos en tres días", "x": "Tras un operativo policial del 29 de octubre en el que murió el jefe \"Galaxy\", las bandas atacaron la comuna durante varios días; entre los muertos hay integrantes de brigadas de autodefensa.", "u": "https://lenouvelliste.com/article/273535/16-dead-after-three-days-of-armed-gang-attacks-in-arcahaie", "st": "Le Nouvelliste"},
    {"d": "2026-11-06", "lat": 18.58, "lon": -72.33, "t": "aereo", "h": "Muere Mathias Saintil, jefe de la banda Boston de Cité Soleil", "x": "El primer ministro Fils-Aimé anunció la muerte del líder de la banda, parte de Viv Ansanm. Una red de derechos humanos dice que lo hirió un dron explosivo el 5 por la noche; la policía habla de disparos durante un operativo.", "u": "https://www.yahoo.com/news/world/articles/haiti-gang-leader-killed-drone-223037822.html", "st": "Miami Herald"},
    {"d": "2026-11-05", "lat": 18.58, "lon": -72.33, "t": "aereo", "h": "Al menos siete drones kamikaze en una noche contra las pandillas", "x": "La fuerza de drones que depende del primer ministro, con apoyo de la firma Vectus Global, atacó Cité Soleil, Tabarre, Croix-des-Missions y el Cul-de-Sac. Una red de derechos humanos habla de pandilleros y civiles muertos.", "u": "https://www.yahoo.com/news/world/articles/haiti-gang-leader-killed-drone-223037822.html", "st": "Miami Herald"},
    {"d": "2026-11-08", "lat": 18.58, "lon": -72.23, "t": "aereo", "h": "Drones y tropas salvadoreñas destruyen la casa del jefe de 400 Mawozo", "x": "La fuerza de drones de la policía, con soldados y helicópteros salvadoreños, demolió de madrugada la casa de Wilson Joseph, \"Lanmò San Jou\", que no estaba allí. Hay versiones de hasta 20 pistoleros muertos, sin confirmar; Joseph había propuesto negociar desde el 18 de noviembre.", "u": "https://www.yahoo.com/news/world/articles/haiti-police-salvadoran-troops-destroy-161358636.html", "st": "AP (vía Yahoo)"},
    {"d": "2026-11-09", "lat": 13.69, "lon": -89.19, "nomap": true, "t": "diplomacia", "h": "El primer ministro haitiano viajará a El Salvador por el futuro de las tropas", "x": "Un funcionario salvadoreño le confirmó a AP que Alix Didier Fils-Aimé viajará la semana próxima para definir la continuidad de los al menos 2.500 soldados salvadoreños desplegados en Haití.", "u": "https://www.wral.com/news/ap/c0986-haitian-leader-to-visit-el-salvador-to-discuss-future-of-salvadoran-troops-offensive-in-haiti/", "st": "AP (vía WRAL)"},
    {"d": "2026-11-10", "lat": 18.58, "lon": -72.23, "t": "terrestre", "h": "Unos 20 muertos en el ataque a 400 Mawozo y Amnistía pide transparencia", "x": "Según el Miami Herald, el operativo contra el cuartel de la banda en Croix-des-Bouquets dejó unos 20 muertos; Fils-Aimé agradeció a Bukele y Amnistía Internacional pidió publicar el acuerdo de despliegue e investigar los abusos.", "u": "https://www.aljazeera.com/news/2026/11/10/salvadoran-troops-target-haitian-gang-leaving-20-dead", "st": "Al Jazeera"},
    {"d": "2026-11-11", "lat": 18.59, "lon": -72.29, "t": "terrestre", "h": "La fuerza antipandillas incauta armas al norte del aeropuerto", "x": "La misión dijo que seguirá \"zona por zona\"; según Axios, la embajada de EE.UU. en San Salvador protestó porque las tropas salvadoreñas no se coordinan con ella, y el gobierno de Bukele lo rechazó.", "u": "https://www.diariolibre.com/mundo/haiti/2026/11/11/fuerza-antipandillas-incauta-armas-y-municiones-en-haiti/3718157", "st": "Diario Libre"},
    {"d": "2026-11-11", "lat": 18.54, "lon": -72.34, "nomap": true, "t": "politico", "h": "La ONU cuenta 1.167 muertos entre julio y septiembre", "x": "El informe trimestral de la BINUH suma 459 heridos en el período y 4.217 muertos por la violencia en los primeros nueve meses de 2026.", "u": "https://proceso.com.do/2026/11/11/la-onu-denuncia-mas-de-mil-personas-han-muerto-en-haiti-en-2026-por-violencia-de-las-bandas-armadas/", "st": "Proceso.com.do"},
    {"d":"2026-11-12","lat":18.54,"lon":-72.34,"t":"terrestre","h":"Recuperan el estadio Sylvio Cator, en manos de las pandillas desde 2024","x":"La policía haitiana, con tropas salvadoreñas y las fuerzas armadas, retomó el estadio nacional, en el centro de Puerto Príncipe, que ocupaba la coalición Viv Ansanm. Bukele anunció que allí se instalará una base operativa.","u":"https://www.rtn.ch/rtn/Sport/Football/20261113-Haiti-le-stade-de-l-equipe-nationale-de-football-repris-aux-gangs.html","st":"ATS (vía RTN)"},
    {"d":"2026-11-12","lat":18.58,"lon":-72.33,"t":"terrestre","h":"Operativo de la fuerza antipandillas en Cité Soleil","x":"Según su informe, la Fuerza de Supresión de Pandillas mató a un presunto pandillero, hirió a dos e incautó armas, municiones y cócteles molotov en un operativo de madrugada.","u":"https://www.hpninfo.com/post/ha%C3%AFti-s%C3%A9curit%C3%A9-la-pnh-les-fad-h-la-frg-et-les-militaires-salvadoriens-passent-%C3%A0-l-offensive-pour","st":"HPN"},
    {"d": "2026-11-13", "lat": 18.53, "lon": -72.36, "t": "aereo", "h": "Drones policiales y explosiones en Martissant y el centro de Puerto Príncipe", "x": "Al anochecer hubo explosiones fuertes y, según los reportes, la fuerza de tarea de la policía usó drones con explosivos en Martissant mientras helicópteros sobrevolaban bastiones de pandillas. No hay balance oficial.", "u": "https://lenouvelliste.com/article/273907/in-port-au-prince-bandits-killed-helicopters-fly-over-several-gang-strongholds", "st": "Le Nouvelliste"},
    {"d": "2026-11-13", "nomap": true, "lat": 13.69, "lon": -89.19, "t": "politico", "h": "Bukele anuncia una nueva ofensiva y pide a las pandillas dejar la zona", "x": "Dijo que ahora tienen ventaja en el terreno y que El Salvador paga el 90% del costo. La OIM cuenta al menos 2.000 desplazados por la operación del estadio.", "u": "https://www.cibercuba.com/noticias/2026-11-13-u1-e74-s27061-nid345638-bukele-anuncia-avances-contra-pandillas-haiti-ahora", "st": "CiberCuba"},
    {"d": "2026-11-13", "lat": 45.42, "lon": -75.7, "nomap": true, "t": "diplomacia", "h": "Canadá reúne a más de 100 socios en apoyo de la fuerza antipandillas", "x": "Ottawa convocó a más de 100 socios diplomáticos y a un funcionario del Departamento de Estado para reforzar la cooperación con la Fuerza de Supresión de Pandillas.", "u": "https://lenouvelliste.com/article/273884/haiti-le-canada-mobilise-plus-de-100-partenaires-internationaux-en-soutien-a-la-gsf", "st": "Le Nouvelliste"},
    {"d": "2026-11-13", "lat": 18.54, "lon": -72.34, "t": "politico", "h": "Estudiantes marchan en Puerto Príncipe en apoyo a Bukele", "x": "Decenas de secundarios marcharon hasta el Champ-de-Mars en respaldo a las tropas salvadoreñas; la inseguridad afectó los exámenes de la semana.", "u": "https://deultimominuto.com/internacionales/estudiantes-haitianos-marchan/", "st": "EFE (vía De Último Minuto)"},
    {"d":"2026-11-16","nomap":true,"t":"diplomacia","h":"El Salvador ata la salida de sus tropas a recuperar a cuatro aerotécnicos","x":"El vicepresidente Félix Ulloa dijo que los cerca de 2.500 militares volverán cuando aparezcan los técnicos desaparecidos desde el 18 de octubre, y que el acuerdo con Haití no se hará público.","u":"https://www.infobae.com/el-salvador/2026/11/16/gobierno-de-el-salvador-reafirma-que-retirara-sus-tropas-de-haiti-tras-recuperar-a-cuatro-aerotecnicos/","st":"Infobae"},
    {"d":"2026-11-17","lat":18.54,"lon":-72.34,"t":"politico","h":"Miles marchan en Haití en apoyo a Bukele y a las tropas salvadoreñas","x":"Hubo marchas en Puerto Príncipe y otras ciudades contra las pandillas. La ONU calcula casi 2.000 desplazados desde la llegada de los soldados salvadoreños.","u":"https://www.aljazeera.com/news/2026/11/17/haitians-protest-in-support-of-el-salvadors-anti-gang-troop-deployment","st":"Al Jazeera"},
    {"d":"2026-11-17","nomap":true,"t":"politico","h":"Crisis Group advierte que Haití no tiene una estrategia de seguridad","x":"El informe dice que los drones rinden cada vez menos sin cambiar el control territorial y que la policía no supera los 8.000 agentes activos.","u":"https://abcnews.com/International/wireStory/thousands-demonstrate-haitis-capital-praise-bukele-salvadoran-troops-138217031","st":"AP vía ABC News"},
    {"d":"2026-11-18","lat":18.66,"lon":-72.29,"t":"aereo","h":"Tropas salvadoreñas destruyen la casa del jefe pandillero Jeff Larose","x":"Bukele difundió un video de helicópteros disparando contra la vivienda en Canaan y la presentó como regalo por el aniversario de Vertières; no se sabe si Larose murió y la Fuerza de Supresión de Pandillas dijo no haber participado.","u":"https://abcnews.com/International/wireStory/el-salvadors-president-confirms-celebrates-attack-home-key-138251283","st":"AP vía ABC News"},
    {"d":"2026-11-17","nomap":true,"t":"diplomacia","h":"Haití aprueba un acuerdo de cooperación con El Salvador que no se hará público","x":"El Consejo de Ministros haitiano aprobó un acuerdo de cooperación con El Salvador; el vicepresidente salvadoreño Félix Ulloa dijo que el texto no se publicará y el ministro de Justicia haitiano, Patrick Pélissier, aseguró que las tropas de Bukele no tienen fecha de salida.","u":"https://es.euronews.com/2026/11/18/haiti-acuerdo-el-salvador-bukele-lucha-contra-pandillas","st":"Euronews"},
    {"d": "2026-11-19", "lat": 18.527, "lon": -72.36, "t": "terrestre", "h": "La policía dice haber matado a 34 pandilleros en Martissant", "x": "Es la primera gran operación en cinco años en este barrio sobre la ruta de salida hacia el sur, en manos de pandillas desde 2021. La hizo la policía con una fuerza de tarea que incluye a la empresa privada Vectus Global, sin las tropas salvadoreñas.", "u": "https://www.aljazeera.com/news/2026/11/19/haiti-police-say-at-least-34-suspected-gang-members-killed-in-raid", "st": "Al Jazeera (AP)"},
    {"d": "2026-11-20", "lat": 18.52, "lon": -72.36, "t": "terrestre", "h": "Otros 20 pandilleros muertos en Martissant: 54 en dos días", "x": "La Policía Nacional informó más de 20 presuntos pandilleros muertos en Martissant 2A, con apoyo de la Task Force que integra la empresa privada Vectus Global, drones y blindados. El objetivo es el bastión de Grand-Ravine, de «Ti Lapli»; las cifras son policiales y no fueron verificadas.", "u": "https://www.lenouvelliste.com/article/274138/offensive-a-matissant-plus-de-20-nouveaux-morts-dans-le-camp-des-bandits", "st": "Le Nouvelliste"},
    {"d": "2026-11-20", "nomap": true, "t": "terrestre", "h": "Mueren tres soldados salvadoreños al manipular explosivos en un campamento", "x": "La Fuerza Armada de El Salvador informó que tres militares murieron y uno resultó herido en una explosión accidental; el tercero falleció tras ser trasladado a República Dominicana. El Salvador mantiene más de 2.000 efectivos en Haití desde la desaparición de cuatro aerotécnicos el 18 de octubre.", "u": "https://cnnespanol.cnn.com/2026/11/20/latinoamerica/mueren-soldados-salvadorenos-haiti-explosivos-orix", "st": "CNN en Español"},
    {"d": "2026-11-20", "nomap": true, "t": "diplomacia", "h": "Haití acuerda con El Salvador construir tres cárceles", "x": "El ministro de Justicia, Patrick Pélissier, anunció el acuerdo tras visitar el Cecot salvadoreño. No se informaron capacidad ni ubicación de los penales.", "u": "https://www.local10.com/espanol/2026/11/20/haiti-llega-a-un-acuerdo-con-el-salvador-para-construir-nuevas-carceles-tras-la-visita-del-ministro/", "st": "AP"},
    {"d": "2026-11-22", "lat": 18.522, "lon": -72.365, "t": "terrestre", "h": "Nueva fase de la ofensiva policial en Gran Ravin y Ti Bwa", "x": "Desde la madrugada del domingo, la policía avanzó sobre las zonas de las pandillas de «Ti Lapli» y «Krisla», en Martissant, con cortes en la ruta nacional 2 hacia el sur. No hubo balance oficial.", "u": "https://www.juno7.ht/martissant-operation-policiere-gran-ravin-ti-bwa/", "st": "Juno7"},
    {"d": "2026-11-22", "lat": 18.58, "lon": -72.27, "t": "terrestre", "h": "La fuerza antipandillas dice haber matado a seis pandilleros en Tabarre", "x": "La Fuerza de Represión de Pandillas informó seis muertos y armas de grueso calibre recuperadas cerca del puente Marassa, y operativos en Cité Soleil y el Artibonite. Son cifras de las fuerzas de seguridad.", "u": "https://rezonodwes.com/2026/11/haiti-pres-dune-trentaine-de-membres-de-gangs-tues-a-martissant-tabarre-cite-soleil-et-dans-lartibonite-annoncent-les-forces-de-securite/", "st": "Rezo Nòdwès"},
    {"d": "2026-11-23", "nomap": true, "t": "politico", "h": "Bukele cuenta cómo murieron los tres soldados salvadoreños en Haití", "x": "Según Bukele, murieron al intentar desactivar a mano una granada de un dron. Prometió una compensación a las familias y dijo que quien quiera volver podrá hacerlo sin represalias. La AP cuenta más de 70 pandilleros muertos en la batalla por Martissant.", "u": "https://www.washingtonpost.com/world/2026/11/23/haiti-el-salvador-bukele-gangs-killed/6d95c95e-e74f-11f1-8db0-6f1e3c389e7c_story.html", "st": "The Washington Post (AP)"},
    {"d": "2026-11-22", "lat": 19.67, "lon": -72.68, "t": "terrestre", "h": "La fuerza antipandillas dice avanzar contra Kokorat San Ras en Gros-Morne", "x": "La GSF informó un tiroteo en Pandou, armas incautadas y avances en el norte de la comuna, en el Artibonite. No hay confirmación independiente ni cifra de bajas.", "u": "https://www.riotimesonline.com/haiti-gang-suppression-force-gros-morne-pandou-2026", "st": "The Rio Times"},
    {"d": "2026-11-23", "nomap": true, "t": "politico", "h": "El gobierno planea rehabilitar las rutas nacionales 1 y 2 tras la ofensiva", "x": "Obras Públicas anunció trabajos en tramos de la RN1 y de la RN2, que pasa por Martissant. Por ahora es sólo un diagnóstico, sin presupuesto ni plazos.", "u": "https://www.diariolibre.com/mundo/haiti/2026/11/24/rehabilitacion-de-carreteras-en-haiti-tras-control-de-pandillas/3730065", "st": "Diario Libre"},
    {"d": "2026-11-24", "nomap": true, "t": "politico", "h": "Fils-Aimé defiende el acuerdo militar con El Salvador", "x": "Ante el pedido de Amnistía Internacional de publicar el acuerdo y las reglas de uso de la fuerza, el primer ministro dijo que los haitianos tienen derecho a vivir sin miedo y descartó una tregua con las pandillas. El contingente salvadoreño pasó de unos 100 a unos 2.500 militares.", "u": "https://www.infobae.com/el-salvador/2026/11/25/primer-ministro-haitiano-defiende-acuerdo-con-el-salvador-contra-las-pandillas-la-poblacion-tiene-derecho-a-un-pais-sin-miedo/", "st": "Infobae"},
    {"d": "2026-11-25", "lat": 18.43, "lon": -72.29, "t": "atentado", "h": "Una pandilla ataca un mercado en Kenscoff: diez muertos", "x": "Según la Policía Nacional, el ataque de madrugada en Bongard, zona de Clemenceau, dejó además siete heridos; no se identificó a la banda.", "u": "https://www.infobae.com/el-salvador/2026/11/26/diez-muertos-en-un-ataque-de-bandas-armadas-contra-un-mercado-de-haiti/", "st": "Infobae (EFE)"},
    {"d": "2026-11-26", "lat": 18.525, "lon": -72.36, "t": "terrestre", "h": "La Policía mata a varios pandilleros en Martissant 2B y destruye la casa de un jefe", "x": "En la noche del 25 al 26 siguió la ofensiva: varios hombres armados murieron y fue demolida la casa de un jefe de pandilla. La PNH no dio cifras.", "u": "https://lenouvelliste.com/article/274304/operation-de-la-pnh-a-martissant-plusieurs-individus-armes-tues-la-maison-dun-chef-de-gang-detruite", "st": "Le Nouvelliste"},
    {"d": "2026-11-26", "lat": 19.15, "lon": -72.6, "t": "terrestre", "h": "Gran Grif mata al menos a cuatro personas en Drouet", "x": "La pandilla disparó contra vecinos que habían levantado una barricada en el Bajo Artibonito; un sindicato de productores habla de cuatro muertos, entre ellos un niño. Las autoridades no confirmaron la cifra.", "u": "https://rezonodwes.com/2026/11/haiti-bas-artibonite-quatre-morts-dont-un-enfant-dans-une-nouvelle-attaque-du-gang-gran-grif-selon-le-spvda/", "st": "Rezo Nòdwès"},
    {"d": "2026-11-29", "lat": 13.69, "lon": -89.19, "nomap": true, "t": "politico", "h": "Bukele da un ultimátum a las pandillas haitianas", "x": "En un mensaje en creole les pidió rendirse y advirtió que lo que sigue «no será lindo»; cuatro técnicos salvadoreños siguen secuestrados desde octubre.", "u": "https://www.aljazeera.com/news/2026/11/29/bukele-threatens-haitian-gang-members-if-they-do-not-surrender", "st": "Al Jazeera"},
    {"d": "2026-11-30", "lat": 18.53, "lon": -72.37, "t": "terrestre", "h": "La Policía asalta un bastión de pandillas en Grand Ravine y Jamaica refuerza sus costas", "x": "Según la Policía haitiana, la operación en Grand Ravine, junto a Martissant, terminó con pandilleros muertos y unas 25 armas secuestradas. El primer ministro jamaiquino, Andrew Holness, advirtió que su país no será refugio para pandilleros que huyan de Haití.", "u": "https://www.spokesman.com/stories/2026/nov/30/haitian-police-attack-gang-stronghold-kidnapping-l/", "st": "AP (vía The Spokesman-Review)"},
    {"d": "2026-12-01", "lat": 18.55, "lon": -72.31, "t": "terrestre", "h": "Policía, ejército y la fuerza antipandillas toman el barrio Maranata", "x": "El operativo, con apoyo de militares salvadoreños, entró en el bastión de Renel Destina, «Ti Lapli», y buscaba también a cuatro técnicos de la fuerza desaparecidos desde octubre. No se informaron bajas.", "u": "https://www.infobae.com/america/america-latina/2026/12/01/las-fuerzas-de-seguridad-de-haiti-tomaron-el-control-de-un-barrio-en-poder-de-las-pandillas/", "st": "Infobae"},
    {"d": "2026-12-02", "lat": 18.54, "lon": -72.4, "t": "terrestre", "h": "Ofensiva en Carrefour con soldados salvadoreños; reabre el Hospital General", "x": "La Policía, el ejército y militares salvadoreños entraron en Carrefour, en manos de las pandillas desde hace unos tres años, y las bandas incendiaron una comisaría vacía. En Puerto Príncipe reabrió el Hospital Universitario del Estado, cerrado desde febrero de 2024.", "u": "https://www.jamaicaobserver.com/2026/12/02/haiti-launches-new-operation-gang-controlled-territory/", "st": "Jamaica Observer (AFP)"},
    {"d":"2026-12-02","lat":18.6,"lon":-72.29,"t":"terrestre","h":"La fuerza respaldada por la ONU detiene a 40 presuntos pandilleros en Sarthe","x":"La operación se hizo al norte del aeropuerto de Puerto Príncipe; un menor fue entregado a protección infantil.","u":"https://abcnews.com/International/wireStory/forces-snatch-critical-territory-back-haitian-gangs-celebrate-138634005","st":"AP (vía ABC News)"},
    {"d":"2026-12-03","lat":18.535,"lon":-72.405,"t":"terrestre","h":"Recuperan una central eléctrica y la base de la Guardia Costera en Carrefour","x":"La policía, la Guardia Costera, tropas salvadoreñas y la contratista Vectus Global avanzaron durante la noche; no hubo cifras de víctimas.","u":"https://abcnews.com/International/wireStory/forces-snatch-critical-territory-back-haitian-gangs-celebrate-138634005","st":"AP (vía ABC News)"},
    {"d": "2026-12-02", "lat": 18.54, "lon": -72.34, "t": "terrestre", "h": "El ejército retoma la Penitenciaría Nacional", "x": "Las Fuerzas Armadas de Haití instalaron un puesto avanzado en la cárcel más grande del país, saqueada por las pandillas en 2024 y muy dañada por el fuego.", "u": "https://lenouvelliste.com/article/274533/the-fadh-sets-up-a-forward-post-in-the-vandalized-premises-of-the-national-penitentiary", "st": "Le Nouvelliste"},
    {"d": "2026-12-03", "lat": 18.54, "lon": -72.4, "t": "terrestre", "h": "En Carrefour siguen los peajes de las pandillas pese a la llegada de las fuerzas", "x": "No hay transporte público entre Carrefour y el centro de Puerto Príncipe, las escuelas siguen cerradas y hombres armados todavía cobran 150 gourdes por moto.", "u": "https://lenouvelliste.com/article/274535/carrefour-circulation-fortement-perturbee-apres-une-situation-de-tension", "st": "Le Nouvelliste"},
    {"d": "2026-12-03", "lat": 19.15, "lon": -72.61, "t": "politico", "h": "El primer ministro visita la base de la fuerza antipandillas en Pont-Sondé", "x": "Fils-Aimé fue al bajo Artibonite con la jefa de la BINUH; llamó a la ofensiva una «nueva fase» y pidió retener el terreno recuperado.", "u": "https://www.lenouvelliste.com/article/274552/visite-du-premier-ministre-alix-didier-fils-aime-a-la-base-militaire-de-la-frg-dans-le-bas-artibonite", "st": "Le Nouvelliste"},
    {"d": "2026-12-07", "lat": 18.53, "lon": -72.36, "t": "terrestre", "h": "Nueva operación en Martissant destruye una casa que usaban las pandillas", "x": "La hicieron en la mañana del lunes la Policía Nacional y la Task Force antipandillas. No se conoce el saldo de víctimas.", "u": "https://lenouvelliste.com/en/article/274677/pnh-and-task-force-conduct-operation-against-gangs-in-martissant", "st": "Le Nouvelliste"},
    {"d": "2026-12-07", "lat": 18.54, "lon": -72.4, "t": "terrestre", "h": "Miles de vecinos huyen de Carrefour mientras las pandillas contraatacan", "x": "Vecinos cuentan que las bandas los usaban como escudos y no los dejaban salir; ahora escapan mientras policías, soldados y efectivos salvadoreños siguen la ofensiva con drones. Escuelas y comercios están cerrados.", "u": "https://www.africanews.com/2026/12/08/residents-of-haitian-capital-neighbourhood-flee-as-anti-gang-forces-fight-back/", "st": "Africanews (con AP)"},
    {"d": "2026-12-09", "lat": 18.54, "lon": -72.4, "t": "terrestre", "h": "En Carrefour, una pandilla cobra hasta 200 dólares para dejar salir a los vecinos", "x": "Según la AP, la banda de Ti Bois golpea o mata a quien no paga; no funcionan hospitales ni ambulancias, y una ONG local dice que la zona sigue sin recuperarse una semana después de la llegada de las tropas salvadoreñas.", "u": "https://abcnews.com/International/wireStory/hundreds-flee-critical-crossroads-haiti-forces-intensify-attack-138794331", "st": "AP (vía ABC News)"},
    {"d": "2026-12-09", "nomap": true, "lat": 18.54, "lon": -72.34, "t": "diplomacia", "h": "Rubio dice que la fuerza antipandillas es la primera que retiene el terreno recuperado", "x": "Pidió más aportes económicos internacionales y destacó el papel de Canadá.", "u": "https://www.arabnews.com/world/rubio-cites-progress-in-haiti-against-gangs-praises-canada-3015857", "st": "Arab News (con Reuters)"},
    {"d": "2026-12-12", "lat": 18.54, "lon": -72.4, "t": "terrestre", "h": "Evacúan en barco a miles de vecinos de Carrefour", "x": "La oficina de migración haitiana organizó el traslado por mar desde el puerto de Kwawolli hasta Puerto Príncipe y luego a Léogâne, donde se usan escuelas como refugio. OCHA y la OIM cuentan unos 2.586 desplazados en Puerto Príncipe y Carrefour desde el 30 de noviembre.", "u": "https://www.cp24.com/news/world/2026/12/13/thousands-evacuated-from-a-city-near-haitis-capital-as-international-forces-battle-local-gangs/", "st": "AP (vía CP24)"},
    {"d": "2026-12-12", "lat": 19.67, "lon": -72.68, "t": "terrestre", "h": "La fuerza antipandillas dice haber abatido a dos pandilleros cerca de Gros-Morne", "x": "Según la propia fuerza, una patrulla se tiroteó con un grupo armado en Pandou, al norte de Gros-Morne, en el Artibonito; murieron dos pandilleros y se secuestraron armas y municiones.", "u": "https://rezonodwes.com/2026/12/haiti-artibonite-deux-membres-de-gang-neutralises-pres-de-gros-morne-annonce-la-frg/", "st": "Rezo Nòdwès"},
    {"d": "2026-12-15", "lat": 18.54, "lon": -72.4, "t": "terrestre", "h": "Mueren tres soldados salvadoreños en choques con pandillas", "x": "Las Fuerzas Armadas de El Salvador informaron tres muertos y dos heridos sin precisar dónde; el gobierno haitiano dijo que el ataque fue el martes 15 y se declaró indignado.", "u": "https://www.aljazeera.com/news/2026/12/16/three-salvadoran-soldiers-killed-in-haiti-amid-anti-gang-offensive", "st": "Al Jazeera (con AFP y Reuters)"},
    {"d": "2026-12-16", "lat": 18.54, "lon": -72.4, "t": "politico", "h": "La ONU cuenta 297 muertos en la ofensiva de Carrefour y pide investigar", "x": "Volker Türk registró al menos 297 muertos y 150 heridos entre el 2 y el 10 de diciembre en operaciones con drones y helicópteros de la policía, tropas salvadoreñas y la empresa Vectus Global, y dijo que la cifra plantea dudas sobre cómo se hicieron; más de 16.000 personas huyeron.", "u": "https://www.africanews.com/2026/12/16/haiti-crackdown-leaves-hundreds-dead-un-urges-investigation/", "st": "AP (vía Africanews)"},
    {"d": "2026-12-17", "lat": 18.54, "lon": -72.4, "nomap": true, "t": "politico", "h": "Más de 30.000 personas huyeron de Puerto Príncipe desde el 30 de noviembre", "x": "La policía dice haber matado a decenas de pandilleros y consolidado posiciones en Carrefour, mientras la ONU cuenta más de 30.000 desplazados de la capital en dos semanas y 90% de las escuelas cerradas. Bukele creó un fondo para las familias de los tres soldados salvadoreños muertos.", "u": "https://abcnews.com/International/wireStory/police-haiti-tout-victories-gangs-human-rights-concerns-139018852", "st": "AP (vía ABC News)"},
    {"d": "2026-12-18", "lat": 18.54, "lon": -72.34, "t": "terrestre", "h": "La policía dice que recupera el control de zonas de Puerto Príncipe", "x": "El vocero policial afirmó que, con apoyo de tropas salvadoreñas, las pandillas ya no podrán refugiarse en ciudades más chicas; la ONU sigue pidiendo investigar los 297 muertos de la ofensiva de Carrefour.", "u": "https://www.africanews.com/2026/12/18/haiti-police-says-reasserting-control-in-battle-against-gangs/", "st": "Africanews"},
    {"d": "2026-12-20", "lat": 18.54, "lon": -72.4, "t": "terrestre", "h": "Vecinos de Carrefour huyen en barco de los combates", "x": "Cientos de personas hicieron fila en la terminal de Khawly para escapar de los enfrentamientos entre las fuerzas de seguridad y las pandillas; muchos duermen a la intemperie y tienen problemas para conseguir comida.", "u": "https://www.euronews.com/video/2026/12/22/haitians-flee-by-boat-as-fighting-with-gangs-grips-port-au-prince-area", "st": "Euronews"},
    {"d": "2026-12-23", "lat": 18.54, "lon": -72.4, "nomap": true, "t": "politico", "h": "La ONU dice que 340.000 personas necesitan ayuda urgente tras la ofensiva contra las pandillas", "x": "Más de 39.000 personas huyeron de los combates en Carrefour, según la ONU, y la OCHA lanzó un plan de emergencia de US$ 60 millones para 184.000 afectados. Médicos Sin Fronteras dice que Carrefour sigue siendo un desastre.", "u": "https://www.ewn.co.za/2026/12/24/urgent-assistance-needed-for-340-000-people-in-haiti-un", "st": "AFP (vía EWN)"}
  ],
 "timeline": [
  {
   "d": "1804",
   "era": "Orígenes",
   "h": "Independencia",
   "x": "Primera república negra, tras la única rebelión de esclavos triunfante; Francia le impone en 1825 una deuda de independencia que pagó durante más de un siglo."
  },
  {
   "d": "1915–1934",
   "era": "Orígenes",
   "h": "Ocupación estadounidense",
   "x": ""
  },
  {
   "d": "1957–1986",
   "era": "Dictadura",
   "h": "Duvalier padre e hijo",
   "x": "Milicia de los tonton macoutes."
  },
  {
   "d": "1991–2004",
   "era": "Inestabilidad",
   "h": "Golpes contra Aristide",
   "x": "Intervención de EE.UU. en 1994; segundo derrocamiento en 2004."
  },
  {
   "d": "2004–2017",
   "era": "Inestabilidad",
   "h": "Misión de la ONU (MINUSTAH)",
   "x": "Liderada por Brasil; brote de cólera introducido por cascos azules."
  },
  {
   "d": "2010",
   "era": "Inestabilidad",
   "h": "Terremoto",
   "x": "Más de 200.000 muertos."
  },
  {
   "d": "2021",
   "era": "Colapso",
   "h": "Asesinato de Jovenel Moïse",
   "x": ""
  },
  {
   "d": "2023",
   "era": "Colapso",
   "h": "Nace Viv Ansanm",
   "x": ""
  },
  {
   "d": "2024",
   "era": "Colapso",
   "h": "Renuncia de Henry y llegada de la misión keniana",
   "x": ""
  },
  {
   "d": "2025",
   "era": "Colapso",
   "h": "La ONU autoriza la Fuerza de Supresión de Pandillas",
   "x": ""
  },
  {
   "d": "2026",
   "era": "Colapso",
   "h": "Fin del Consejo de Transición, llegada de la GSF y elecciones postergadas",
   "x": ""
  },
  {"d": "2026-11-14", "lat": 19.1, "lon": -72.6, "nomap": true, "t": "atentado", "h": "Un ataque atribuido a Gran Grif mata al menos a diez campesinos", "x": "Según AFP, que cita a Radio Télé Galaxie, las víctimas iban camino a un mercado en Morne-Robert, en Artibonite.", "u": "https://www.dhnet.be/actu/monde/2026/11/16/haiti-cinq-membres-presumes-de-gang-tues-dans-une-operation-internationale-LOV6G2AV7RCJXMCQJSLXOPCCPY/", "st": "AFP vía La DH"},
  {"d": "2026-11-15", "lat": 19.67, "lon": -72.68, "t": "terrestre", "h": "La fuerza antipandillas mata a cinco presuntos pandilleros en Gros-Morne", "x": "En el sector Carnifice la fuerza recuperó una iglesia y una escuela usadas como bastiones y levantó barricadas de la Ruta Nacional 5. La misión suma unos 2.200 efectivos de siete países.", "u": "https://www.dhnet.be/actu/monde/2026/11/16/haiti-cinq-membres-presumes-de-gang-tues-dans-une-operation-internationale-LOV6G2AV7RCJXMCQJSLXOPCCPY/", "st": "AFP vía La DH"}
 ],
 "history": [
  {
   "h": "Un Estado debilitado desde el origen",
   "b": "<p>Haití arrastra dos siglos de deuda externa, ocupaciones, dictaduras y golpes. Las élites políticas y económicas usaron históricamente a grupos armados de barrio para controlar votos y territorios. Tras el terremoto de 2010 y la salida de la misión de la ONU en 2017, esas bandas ganaron autonomía económica con secuestros, extorsión y control de rutas y puertos.</p>"
  },
  {
   "h": "De herramienta política a poder propio",
   "b": "<p>El asesinato de Moïse en 2021 dejó al país sin presidente ni parlamento. Las pandillas dejaron de ser instrumentos de los políticos para disputarles el poder: en 2024 forzaron la renuncia del primer ministro y hoy dominan la capital. La respuesta internacional fue tardía y subfinanciada: la misión keniana nunca llegó a su dotación prevista y la nueva fuerza de la ONU tiene menos de la mitad de sus efectivos.</p>"
  }
 ],
 "alt": [
  {
   "lvl": "doc",
   "h": "Las víctimas del Estado",
   "x": "Según la ONU, desde 2025 la mayoría de los muertos registrados caen en operaciones de las fuerzas de seguridad, algunas con drones operados por una empresa militar privada contratada por el gobierno, no en ataques de pandillas."
  }
 ],
 "sources": [
  {
   "t": "AP vía NY1 — Gangs target foreign troops (19-oct-2026)",
   "u": "https://ny1.com/nyc/all-boroughs/ap-top-news/2026/10/19/gangs-in-haiti-target-foreign-troops-in-biggest-attack-since-new-force-began-operations"
  },
  {
   "t": "Al Jazeera — First troops of gang suppression force arrive (abr-2026)",
   "u": "https://www.aljazeera.com/news/2026/4/2/first-troops-from-un-backed-gang-suppression-force-arrive-in-haiti"
  },
  {
   "t": "Citizen Digital — UN extends Haiti anti-gang force",
   "u": "https://citizen.digital/article/un-security-council-extends-haiti-anti-gang-force-by-6-months-n391143"
  }
 ]
});
window.ALERTS.push({"id": "haiti", "level": 4, "tag": "Escalada", "date": "2026-12-23", "title": "Haití: la ONU pide ayuda urgente para 340.000 personas tras la ofensiva contra las pandillas", "text": "El 23, la ONU dijo que unas 340.000 personas necesitan ayuda urgente tras tres semanas de ofensiva de la policía y las tropas salvadoreñas contra las pandillas, y la OCHA lanzó un plan de US$ 60 millones para 184.000 afectados en Carrefour. Más de 39.000 personas huyeron de los combates allí. La ONU ya había contado 297 muertos y 150 heridos entre el 2 y el 10 de diciembre en esa ofensiva, y el 15 murieron tres soldados salvadoreños.", "u": "https://www.ewn.co.za/2026/12/24/urgent-assistance-needed-for-340-000-people-in-haiti-un", "st": "AFP (vía EWN)"});

/* Conflicto incorporado el 2026-11-03 por la actualización diaria: guerra en el norte de Etiopía */
window.CONFLICTS.push({
  id: "etiopia",
  name: "Etiopía (Tigray)",
  fullName: "Guerra en el norte de Etiopía",
  sub: "Gobierno de Abiy Ahmed contra la alianza del TPLF y el Fano · Tigray, Afar y Amhara · ruptura con Eritrea",
  region: "Cuerno de África",
  status: "Guerra civil reabierta",
  level: 4,
  since: "2026-09-23",
  center: [39.3, 13.0],
  sides: {
    A: { name: "Gobierno federal etíope", desc: "Fuerzas de Defensa Nacional (ENDF), fuerza aérea con drones, policía federal, fuerzas regionales de Amhara y la Fuerza de Paz de Tigray, formada por disidentes del TPLF." },
    B: { name: "Alianza de Fuerzas Populares Etíopes por la Supervivencia", desc: "Coalición anunciada el 20-sep-2026 para derrocar a Abiy. La encabeza el TPLF con sus Fuerzas de Defensa de Tigray (TDF); según ACLED, a fines de septiembre sólo combatían el TPLF, el Movimiento Nacional Fano de Amhara y Ugugumo." }
  },
  keyFacts: [
    { k: "Ofensiva tigriña", v: "23-sep-2026", n: "toma de los aeropuertos de Mekelle, Axum y Shire; choques desde el 1-ago (ACLED)" },
    { k: "Mekelle", v: "En manos federales", n: "desde el 4-oct-2026, tras el repliegue del TPLF" },
    { k: "Ataque al campo de desplazados Jaari 2 (Amhara)", v: "≥ 15 muertos", n: "30-oct-2026, fuentes del rescate citadas por Reuters" },
    { k: "Acuerdo de paz de Pretoria (nov-2022)", v: "Roto", n: "el TPLF lo dio por muerto en jul-2026" }
  ],
  summary: "<p>La guerra de Tigray de 2020–2022 terminó con el acuerdo de Pretoria, firmado en noviembre de 2022, pero quedaron sin resolver los territorios disputados con Amhara, el regreso de los desplazados y el desarme de las fuerzas tigriñas. En julio de 2026 el TPLF dio el acuerdo por muerto, en agosto hubo choques cerca de la frontera con Sudán y el 20 de septiembre siete grupos armados y políticos anunciaron una alianza para derrocar al primer ministro Abiy Ahmed.</p><p>El <strong>23 de septiembre</strong> las fuerzas tigriñas tomaron los aeropuertos de Mekelle, Axum y Shire y avanzaron sobre Afar y Amhara, en lo que el TPLF llamó una \"guerra defensiva\". El gobierno respondió con drones y una contraofensiva: retomó Sekota y Alamata, y el 4 de octubre entró en Mekelle tras el repliegue del TPLF; después tomó Adigrat, Adwa y Shire. Abiy designó un consejo interino para Tigray por seis meses, pero las TDF contraatacan en el centro de la región y el Fano disputa rutas en Amhara.</p><p>El conflicto tiene dimensión regional: Etiopía rompió relaciones con Eritrea el 1 de octubre y la acusa de financiar a los rebeldes; AP informó de tropas eritreas en Adigrat. Egipto, Eritrea, Sudán y Somalia se acercaron en una cumbre en New Alamein, y Sudán acusa a Etiopía de lanzar drones contra su territorio. La OMS advierte que el sistema de salud del norte está al borde del colapso.</p>",
  fronts: [
    { n: "Centro y norte de Tigray", s: "Contraofensiva tigriña", l: 4, t: "Las fuerzas federales controlan las ciudades (Mekelle, Adigrat, Adwa, Shire); las TDF contraatacan en el interior." },
    { n: "Frontera con Eritrea", s: "Tensión extrema", l: 4, t: "Relaciones rotas desde el 1-oct; Etiopía denuncia tropas eritreas en su territorio y las atacó con drones." },
    { n: "Amhara (Fano)", s: "Combates en rutas", l: 3, t: "El Fano disputa la ruta B22 cerca de Woldia y el camino a Sekota." },
    { n: "Afar", s: "Disputado", l: 3, t: "Los avances tigriños sobre Abala y Erebti amenazaron el corredor Semera–Yibuti, principal vía de importación del país." }
  ],
  nonState: [
    { name: "TPLF / Fuerzas de Defensa de Tigray", side: "B", where: "Tigray" },
    { name: "Movimiento Nacional Fano de Amhara", side: "B2", where: "Amhara" },
    { name: "Ejército de Liberación Oromo", side: "B2", where: "Oromía (miembro de la alianza)" },
    { name: "Fuerza de Paz de Tigray", side: "A2", where: "Tigray" }
  ],
  map: { bbox: [[34, 8.5], [43.5, 15.8]], start: "2026-08-01" },
  roles: [
    { c: "Ethiopia", es: "Etiopía", r: "A", from: "2026-08-01" },
    { c: "Eritrea", es: "Eritrea", r: "B2", from: "2026-09-29", n: "Acusada por Etiopía de financiar a los rebeldes; lo niega. AP informó de tropas eritreas en Adigrat" },
    { c: "Egypt", es: "Egipto", r: "M", from: "2026-08-01", n: "Acusado por Etiopía de respaldar a los rebeldes; lo niega" },
    { c: "Sudan", es: "Sudán", r: "M", from: "2026-08-01", n: "Acusa a Etiopía de lanzar drones desde su territorio" },
    { c: "Somalia", es: "Somalia", r: "M", from: "2026-08-01" },
    { c: "Djibouti", es: "Yibuti", r: "M", from: "2026-08-01", n: "Puerto por el que entra la mayor parte de las importaciones etíopes" }
  ],
  events: [
    { d: "2026-08-01", lat: 14.29, lon: 36.62, t: "terrestre", h: "Primeros choques cerca de la frontera con Sudán", x: "Según ACLED, fuerzas tigriñas y federales empezaron a enfrentarse en el oeste de Tigray, una zona disputada con Amhara.", u: "https://www.aljazeera.com/news/2026/10/2/how-the-fighting-in-ethiopia-spread-beyond-tigray-in-maps-and-charts", st: "Al Jazeera" },
    { d: "2026-09-20", lat: 9.03, lon: 38.74, nomap: true, t: "politico", h: "Nace una alianza armada para derrocar a Abiy", x: "Siete movimientos, entre ellos el TPLF, el Fano amhara y el Ejército de Liberación Oromo, anunciaron la Alianza de Fuerzas Populares Etíopes por la Supervivencia. El gobierno acusa a Eritrea de financiarla.", u: "https://www.aljazeera.com/news/2026/9/24/fighting-widens-across-ethiopia-as-tigray-clashes-escalate", st: "Al Jazeera" },
    { d: "2026-09-22", lat: 12.42, lon: 39.56, t: "aereo", h: "Drones federales sobre Alamata", x: "ACLED registró entre 15 y 17 ataques con drones sobre la ciudad, incluidas varias escuelas y un hospital.", u: "https://www.aljazeera.com/news/2026/10/2/how-the-fighting-in-ethiopia-spread-beyond-tigray-in-maps-and-charts", st: "Al Jazeera" },
    { d: "2026-09-23", lat: 13.47, lon: 39.53, t: "terrestre", h: "Las fuerzas tigriñas toman los aeropuertos de Mekelle, Axum y Shire", x: "Avanzaron además sobre Afar, donde tomaron Abala, y sobre Amhara. El TPLF habló de \"guerra defensiva\" y el gobierno de \"ofensiva total\"; Ethiopian Airlines suspendió los vuelos a Tigray.", u: "https://www.aljazeera.com/news/2026/9/24/fighting-widens-across-ethiopia-as-tigray-clashes-escalate", st: "Al Jazeera" },
    { d: "2026-09-27", lat: 12.63, lon: 39.03, t: "terrestre", h: "El gobierno retoma Sekota", x: "Las fuerzas federales recuperaron la capital de la zona de Wag Hemra, en Amhara.", u: "https://www.aljazeera.com/news/2026/10/2/how-the-fighting-in-ethiopia-spread-beyond-tigray-in-maps-and-charts", st: "Al Jazeera" },
    { d: "2026-09-28", lat: 12.42, lon: 39.56, t: "terrestre", h: "Fuerzas progubernamentales toman Alamata", x: "Es el principal nudo de abastecimiento del sur de Tigray, a unos 120 km de Mekelle.", u: "https://www.aljazeera.com/news/2026/10/2/how-the-fighting-in-ethiopia-spread-beyond-tigray-in-maps-and-charts", st: "Al Jazeera" },
    { d: "2026-10-01", lat: 15.34, lon: 38.93, t: "diplomacia", h: "Etiopía y Eritrea rompen relaciones", x: "Addis Abeba cerró su embajada en Asmara y expulsó a diez diplomáticos eritreos por \"actos hostiles\"; Eritrea cortó los lazos y niega apoyar a los rebeldes.", u: "https://www.aljazeera.com/news/2026/10/5/ethiopias-forces-retake-mekelle-amid-renewed-tigray-fighting", st: "Al Jazeera" },
    { d: "2026-10-04", lat: 13.5, lon: 39.47, t: "terrestre", h: "Las fuerzas federales entran en Mekelle", x: "El TPLF confirmó que se retiró de la capital regional y que gobernará desde otro lugar; el ejército y la Fuerza de Paz de Tigray tomaron el aeropuerto y otros puntos clave.", u: "https://www.aljazeera.com/news/2026/10/5/ethiopias-forces-retake-mekelle-amid-renewed-tigray-fighting", st: "Al Jazeera" },
    { d: "2026-10-04", lat: 30.83, lon: 28.95, nomap: true, t: "diplomacia", h: "Cumbre de Egipto, Eritrea, Sudán y Somalia en New Alamein", x: "Prometieron más cooperación y respeto a la soberanía y la integridad territorial, sin formar una alianza militar. Egipto ve como amenazas la gran represa etíope y cualquier salida de Etiopía al mar Rojo.", u: "https://www.aljazeera.com/news/2026/10/9/will-ethiopias-neighbours-intervene-as-tigray-war-escalates", st: "Al Jazeera" },
    { d: "2026-10-08", lat: 14.1, lon: 38.28, t: "terrestre", h: "El ejército toma Shire", x: "Es la ciudad más occidental de Tigray sobre la ruta B30.", u: "https://www.criticalthreats.org/briefs/ethiopia-war-security-review/october-23-2026", st: "Critical Threats (AEI)" },
    { d: "2026-10-09", lat: 14.28, lon: 39.46, t: "terrestre", h: "AP informa de tropas eritreas en Adigrat", x: "La agencia dio cuenta de soldados eritreos en Adigrat e Idaga Hamus, en el norte de Tigray; Asmara no lo confirmó ni lo desmintió.", u: "https://www.aljazeera.com/news/2026/10/9/will-ethiopias-neighbours-intervene-as-tigray-war-escalates", st: "Al Jazeera (AP)" },
    { d: "2026-10-16", lat: 13.5, lon: 39.47, t: "politico", h: "Abiy designa un consejo interino para Tigray", x: "Gobernará seis meses, hasta elecciones regionales, con miembros de escisiones del TPLF.", u: "https://www.criticalthreats.org/briefs/ethiopia-war-security-review/october-23-2026", st: "Critical Threats (AEI)" },
    { d: "2026-10-22", lat: 13.62, lon: 39.0, t: "terrestre", h: "Contraofensiva tigriña y combates en el centro de Tigray", x: "Mientras el ejército tomaba Zana y Abiy Addi, las TDF contraatacaban en el centro de la región y el Fano cortaba la ruta B22 cerca de Woldia; los rebeldes tomaron Abergele el 23.", u: "https://www.criticalthreats.org/briefs/ethiopia-war-security-review/october-23-2026", st: "Critical Threats (AEI)" },
    { d: "2026-10-30", lat: 11.5, lon: 39.6, nomap: true, t: "aereo", h: "Drones contra un campo de desplazados en Amhara: al menos 15 muertos", x: "El ataque al campo Jaari 2 mató a varios niños, según fuentes del rescate citadas por Reuters; no se sabe quién lo hizo. Por otra parte murieron varias personas que buscaban comida en Rama, en Tigray.", u: "https://www.aljazeera.com/news/2026/11/2/violence-in-northern-ethiopia-pushing-health-system-towards-collapse-who", st: "Al Jazeera (Reuters, AP)" },
    { d: "2026-11-02", lat: 9.03, lon: 38.74, nomap: true, t: "politico", h: "La OMS: el sistema de salud del norte, al borde del colapso", x: "Tedros Adhanom Ghebreyesus advirtió por la falta de personal, medicamentos y ambulancias y por la inseguridad que bloquea los suministros.", u: "https://www.aljazeera.com/news/2026/11/2/violence-in-northern-ethiopia-pushing-health-system-towards-collapse-who", st: "Al Jazeera" },
    {"d": "2026-10-31", "lat": 14.12, "lon": 38.72, "t": "terrestre", "h": "El TPLF dice haber matado a 500 soldados cerca de Axum", "x": "Según la radio tigriña Dimtsi Weyane, la contraofensiva causó 500 muertos y 800 heridos al ejército federal; es una cifra de parte, sin verificación ni respuesta del gobierno. La zona está sin teléfono ni internet.", "u": "https://www.africanews.com/amp/2026/11/03/ethiopias-tigray-rebels-claim-to-have-inflicted-heavy-losses-on-army/", "st": "Africanews"},
    {"d": "2026-11-02", "lat": 3.53, "lon": 39.05, "t": "terrestre", "h": "Choques entre Oromía y la región Somalí cruzan a Kenia en Moyale", "x": "Granadas cayeron en el lado keniano de Moyale, en una escuela y en la oficina meteorológica, y una mujer de 65 años murió por una bala perdida. Unos 50.000 refugiados cruzaron a Kenia desde el 22 de octubre.", "u": "https://www.the-star.co.ke/counties/north-eastern/2026-11-03-moyale-woman-killed-by-suspected-stray-bullet-as-ethiopia-clashes-escalate", "st": "The Star (Kenia)"},
    { d: "2026-10-30", lat: 14.4, lon: 38.78, t: "aereo", h: "Un dron mata a una docena de civiles en Rama (Tigray)", x: "El ataque alcanzó a jóvenes que juntaban grano de un camión cerca de la frontera con Eritrea; ACLED cuenta 12 civiles muertos y AFP entre 11 y 13. Los monitores lo atribuyen al ejército federal, que no se pronunció.", u: "https://mereja.com/index/838644", st: "Mereja (BBC Amárico, ACLED, AFP)" },
    { d: "2026-11-04", lat: 10.07, lon: 34.53, t: "diplomacia", h: "Etiopía expulsa a los diplomáticos sudaneses de Asosa", x: "Adís Abeba cerró el consulado de Sudán en Asosa (Benishangul) y Jartum respondió con el cierre del consulado etíope en Gedaref. Es la tercera ruptura con un vecino desde septiembre, tras la de Eritrea y la expulsión de un diplomático egipcio.", u: "https://www.aljazeera.com/news/2026/11/4/sudan-ethiopia-order-tit-for-tat-diplomatic-expulsions", st: "Al Jazeera" },
    { d: "2026-11-04", nomap: true, t: "politico", h: "EE.UU. avisa que siguen los combates en Tigray central y en la frontera eritrea", x: "La embajada estadounidense informó combates en el centro de Tigray y cerca de Eritrea, con los vuelos a Axum y Shire suspendidos, y pidió a sus ciudadanos salir de Tigray, Amhara y Afar.", u: "https://et.usembassy.gov/security-alert-u-s-embassy-addis-ababa-ethiopia-november-4-2026/", st: "Embajada de EE.UU. en Etiopía" },
    { d: "2026-11-04", lat: 14.35, lon: 37.85, t: "terrestre", h: "La ONU: miles de desplazados vuelven a huir en Tigray y Amhara", x: "Familias que habían regresado a Tahtay Adiyabo tuvieron que irse otra vez y hay miles de desplazados en Shire y Debre Birhan; la inseguridad corta las rutas de Gondar hacia Debark y Metema.", u: "https://allafrica.com/stories/202611040531.html", st: "Addis Standard (vía allAfrica)" },
    { d: "2026-11-04", lat: 9.03, lon: 38.74, t: "diplomacia", h: "Llega a Adís Abeba el enviado chino para África", x: "Liu Xianfa habló con el canciller Gedion Timothewos sobre la seguridad en el Cuerno de África; Pekín anunció que su enviado para el Cuerno viajará también a Eritrea.", u: "https://www.fanamc.com/english/ethiopia-and-china-exchange-views-on-regional-stability-and-cooperation-for-peace-and-security-in-africa/", st: "FBC (medio estatal etíope)" },
    {"d": "2026-11-03", "lat": 14.4, "lon": 37.77, "t": "terrestre", "h": "Tropas federales entran en Sheraro", "x": "El ejército ocupó la ciudad del noroeste de Tigray, que había quedado sin control desde la retirada de eritreos y fuerzas tigriñas el 12 de octubre.", "u": "https://acleddata.com/ethiopia-alerts-archive", "st": "ACLED"},
    {"d": "2026-11-05", "lat": 13.5, "lon": 39.47, "t": "politico", "h": "Toque de queda en Mekele y plazo para entregar armas", "x": "Las fuerzas federales impusieron desde el 6 un toque de queda nocturno para vehículos y dieron tres días para entregar armas ilegales; unos 5.500 excombatientes tigriños fueron desarmados.", "u": "https://acleddata.com/ethiopia-alerts-archive", "st": "ACLED"},
    {"d": "2026-11-09", "lat": 3.53, "lon": 39.05, "t": "diplomacia", "h": "Kenia pide a Etiopía frenar los choques en Moyale", "x": "El canciller Mudavadi reclamó a Adís Abeba que intervenga en los enfrentamientos entre fuerzas regionales de Oromía y Somalí, que llevan casi tres semanas y empujaron a más de 40.000 personas hacia Kenia.", "u": "https://wazema.substack.com/p/kenya-seeks-ethiopian-intervention", "st": "Wazema Radio"},
    {"d": "2026-11-11", "lat": 13.5, "lon": 39.47, "nomap": true, "t": "politico", "h": "La administración de Tigray empieza a pagar sueldos atrasados", "x": "Cobran sólo los empleados públicos que volvieron a sus puestos, de unos 140.000, con fondos federales de monto no informado.", "u": "https://wazema.substack.com/p/fighting-reported-in-badme-as-ethiopian", "st": "Wazema Radio"},
    {"d": "2026-11-10", "lat": 3.53, "lon": 39.05, "t": "politico", "h": "Hasta 50.000 etíopes cruzan a Kenia por los choques en Moyale", "x": "La OIM y ACNUR elevaron la estimación desde 36.000; el conflicto entre oromos borana y somalíes garre dejó más de una decena de muertos y se extendió a siete distritos.", "u": "https://www.africanews.com/2026/11/10/up-to-50000-ethiopians-flee-to-kenya-as-clashes-escalate/", "st": "Africanews"},
    {"d":"2026-11-09","lat":14.38,"lon":38.78,"t":"terrestre","h":"Choques cerca de la frontera eritrea con una fuerza rebelde conjunta","x":"Según Wazema Radio, tropas federales chocaron en Rama y Gemahalo con una fuerza del TPLF, el Fano y rebeldes afar; la presencia del Fano no se pudo confirmar. Residentes dicen que las tropas eritreas se retiraron de Badme.","u":"https://wazema.substack.com/p/fighting-reported-in-badme-as-ethiopian","st":"Wazema Radio"},
    {"d":"2026-11-10","lat":9,"lon":38.75,"nomap":true,"t":"politico","h":"FEWS NET prevé hambre de emergencia en Tigray, Amhara y Afar","x":"Proyecta niveles de emergencia (fase 4) desde febrero de 2027 en el este, sudeste y sur de Tigray y en partes de Amhara, por la sequía y los combates. La ayuda alimentaria de septiembre cayó 73% respecto de agosto.","u":"https://allafrica.com/stories/202611120598.html","st":"Addis Standard (vía AllAfrica)"},
    {"d":"2026-11-12","lat":14.4,"lon":37.77,"t":"terrestre","h":"Siguen los combates con artillería y drones cerca de Sheraro","x":"Residentes contaron a la BBC que hay combates en el centro, el norte y el noroeste de Tigray, aunque el gobierno da la guerra por terminada. Fuentes militares dicen que Eritrea ordenó salir de su territorio a los dirigentes políticos del TPLF.","u":"https://www.yahoo.com/news/world/articles/neither-war-nor-peace-tigray-002030600.html","st":"BBC (vía Yahoo News)"},
    {"d": "2026-11-11", "lat": 13.85, "lon": 38.7, "t": "terrestre", "h": "Choques entre fuerzas federales y tigriñas cerca de Semema", "x": "Hubo enfrentamientos al sur de Axum y siguieron los combates en Rama entre el 9 y el 11 de noviembre.", "u": "https://www.criticalthreats.org/analysis/november-13-2026", "st": "Critical Threats (AEI-ISW)"},
    {"d": "2026-11-12", "nomap": true, "lat": 9.03, "lon": 38.74, "t": "politico", "h": "Denuncian reclutamiento forzado para el frente de Tigray", "x": "Vecinos de Oromía y Adís Abeba contaron que las fuerzas de seguridad se llevan civiles a la fuerza y que algunos fueron enviados al norte.", "u": "https://www.criticalthreats.org/analysis/november-13-2026", "st": "Critical Threats (AEI-ISW)"},
    {"d": "2026-11-12", "nomap": true, "lat": 15.33, "lon": 38.93, "t": "diplomacia", "h": "Eritrea acusa a Etiopía de invadirla y el G7 pide máxima contención", "x": "El Ministerio de Información eritreo denunció una invasión etíope y los cancilleres del G7, reunidos en París, expresaron gran preocupación por la tensión entre los dos países.", "u": "https://www.hngn.com/articles/273829/20261113/g7-warns-ethiopia-eritrea-escalation-border-clashes-reported.htm", "st": "HNGN"},
    {"d": "2026-11-13", "lat": 14.73, "lon": 37.8, "t": "terrestre", "h": "Duelo de artillería entre Etiopía y Eritrea alrededor de Badme", "x": "Según varios reportes, los dos ejércitos intercambiaron fuego entre el 11 y el 13 y Etiopía atacó con drones posiciones eritreas. El control del pueblo no está claro: ACLED dice que no lo tiene ninguno de los dos, y parte de las versiones no está verificada.", "u": "https://www.criticalthreats.org/analysis/november-13-2026", "st": "Critical Threats (AEI-ISW)"},
    {"d": "2026-11-13", "lat": 3.53, "lon": 39.05, "t": "terrestre", "h": "Se recrudecen los combates en Moyale y la frontera con Kenia sigue cerrada", "x": "Hubo tiroteos y artillería del lado etíope en la noche del 13 y proyectiles cayeron del lado keniano. Hay al menos 12 muertos de los dos lados, 22 heridos y más de 10.000 desplazados en Kenia.", "u": "https://www.kenyans.co.ke/news/129369-night-gunfire-and-explosions-fighting-escalates-near-kenya-border", "st": "Kenyans.co.ke"},
    {"d": "2026-11-14", "lat": 9.03, "lon": 38.74, "t": "politico", "h": "El jefe del ejército etíope acusa a Eritrea y Egipto de dirigir la ofensiva tigriña", "x": "El mariscal Birhanu Jula dijo que Eritrea encabezó una nueva ofensiva del TPLF sobre Amhara y Afar con apoyo egipcio, que fue rechazada, y que sus jefes se refugiaron en Eritrea. No hubo respuesta ni verificación independiente.", "u": "https://www.aa.com.tr/en/africa/ethiopia-accuses-eritrea-of-leading-tigray-rebel-offensive-with-egyptian-support/4125272", "st": "Anadolu"},
    {"d": "2026-11-13", "lat": 3.53, "lon": 39.05, "t": "terrestre", "h": "Dos muertos más del lado keniano por los bombardeos en Moyale", "x": "La policía de Kenia informó otras dos víctimas por proyectiles y la detonación de 12 granadas sin explotar. El paso fronterizo sigue cerrado.", "u": "https://www.kenyans.co.ke/news/129369-night-gunfire-and-explosions-fighting-escalates-near-kenya-border", "st": "Kenyans.co.ke"},
    {"d": "2026-11-14", "lat": 4.0, "lon": 41.3, "t": "atentado", "h": "Una milicia mata a ocho civiles somalíes cerca de la frontera con Kenia", "x": "Las autoridades locales de la zona Dawa culpan a una milicia oromo del ataque en Malkamari, en el que murieron mujeres y niños. No hay verificación independiente.", "u": "https://www.aa.com.tr/en/africa/8-killed-in-militia-attack-near-kenya-ethiopia-border/4125217", "st": "Anadolu"},
    {"d":"2026-11-15","lat":14.73,"lon":37.8,"t":"terrestre","h":"Eritrea vuelve a controlar Badme, según ACLED","x":"Tras varios días de disputa con el ejército etíope, las fuerzas eritreas recuperaron Badme y enviaron refuerzos hacia Gomahalo.","u":"https://www.criticalthreats.org/briefs/ethiopia-war-security-review/november-17-2026","st":"CTP-ISW (con ACLED)"},
    {"d":"2026-11-16","lat":14.45,"lon":39.62,"t":"terrestre","h":"Choques y drones en el distrito de Irob","x":"Hubo combates y presuntos ataques con drones del ejército etíope cerca de la frontera con Eritrea entre el 14 y el 16 de noviembre.","u":"https://www.criticalthreats.org/briefs/ethiopia-war-security-review/november-17-2026","st":"CTP-ISW (con DW)"},
    {"d":"2026-11-16","lat":10.66,"lon":38.16,"t":"terrestre","h":"Fano ataca Debre Werq, en Gojam Oriental","x":"Las milicias Fano chocaron con el ejército federal sobre la ruta B31 y dijeron haber tomado la ciudad, algo que no está confirmado.","u":"https://www.criticalthreats.org/briefs/ethiopia-war-security-review/november-17-2026","st":"CTP-ISW"},
    {"d":"2026-11-17","lat":13.5,"lon":39.47,"t":"diplomacia","h":"Una delegación de la ONU y embajadores llega a Mekelle","x":"Funcionarios de la ONU y diplomáticos, entre ellos el embajador de EE.UU., empezaron una visita de dos días para reunirse con el gobierno interino de Tigray.","u":"https://www.criticalthreats.org/briefs/ethiopia-war-security-review/november-17-2026","st":"CTP-ISW (con Fana)"},
    {"d":"2026-11-18","lat":14.73,"lon":37.8,"t":"terrestre","h":"Etiopía y Eritrea concentran tropas en la frontera cerca de Badme","x":"Según ACLED, Crisis Group y fuentes de milicias citadas por Reuters, los dos ejércitos están a distancia de ataque, con artillería y choques desde la semana anterior; Eritrea lo llama propaganda y Reuters no pudo confirmar los combates.","u":"https://www.timeslive.co.za/news/africa/2026-11-18-ethiopia-and-eritrea-amass-forces-along-border-heightening-war-fears-sources-say/","st":"Reuters vía TimesLIVE"},
    {"d":"2026-11-17","lat":13.5,"lon":39.47,"t":"politico","h":"La administración interina de Tigray acusa a la cúpula del TPLF de huir a Eritrea con 830 vehículos","x":"Ante diplomáticos y la delegación de la ONU en Mekelle, el jefe administrativo Asefa Abraha dijo que los líderes del TPLF se refugiaron en Eritrea con más de 830 vehículos públicos y pidió una condena internacional. Es una acusación de parte, sin respuesta del TPLF ni de Eritrea.","u":"https://www.fanamc.com/english/tplf-leaders-flee-to-eritrea-with-more-than-830-looted-public-vehicles-tigray-caretaker-administration-says/","st":"Fana (medio estatal etíope)"},
    {"d": "2026-11-16", "lat": 3.53, "lon": 39.05, "t": "terrestre", "h": "Siguen los choques con artillería en Moyale y crece el éxodo a Kenia", "x": "Fuerzas de las regiones Somalí y Oromía volvieron a combatir con armas pesadas en la ciudad fronteriza. Según la Cruz Roja, unas 59.000 personas cruzaron a Kenia desde el 20 de octubre.", "u": "https://www.dhnet.be/dernieres-depeches/2026/11/16/ethiopie-nouveaux-affrontements-a-larme-lourde-dans-le-sud-XDP6NKB5TFA6ZACCGFL4BFGKBM/", "st": "AFP vía DH"},
    {"d": "2026-11-19", "lat": 14.73, "lon": 37.8, "t": "aereo", "h": "Un dron golpea Badme y vecinos huyen del pueblo", "x": "Según registros de ACLED, un dron atribuido al ejército etíope atacó el pueblo fronterizo, otra vez en manos eritreas, y parte de los vecinos se fue. Ninguno de los dos gobiernos habló del ataque.", "u": "https://www.riotimesonline.com/ethiopia-badme-drone-strike-civilians-2026/", "st": "The Rio Times (datos de ACLED)"},
    {"d": "2026-11-24", "nomap": true, "t": "politico", "h": "Amnistía pide investigar como crímenes de guerra los bombardeos en Tigray", "x": "La organización dijo que la artillería del ejército federal y de milicias aliadas sobre zonas urbanas del norte de Tigray debe investigarse, y acusó al TPLF de exponer a civiles en la batalla de Alamata de septiembre.", "u": "https://justsecurity.org/165763/early-edition-november-24-2026", "st": "Just Security (resumen de Reuters)"},
    {"d": "2026-11-24", "lat": 9.03, "lon": 38.74, "t": "diplomacia", "h": "Abiy se ofrece como mediador en Sudán y Jartum lo rechaza", "x": "El primer ministro invitó a las partes sudanesas a negociar en Etiopía; el gobierno sudanés respondió que Adís Abeba no es neutral y la acusó de apoyar a las RSF.", "u": "https://www.nation.com.pk/25-Nov-2026/sudan-rejects-ethiopia-s-offer-host-peace-talks-questions-neutrality", "st": "The Nation (Anadolu)"},
    {"d": "2026-11-22", "lat": 14.55, "lon": 37.85, "t": "terrestre", "h": "Choques en Biyara y Adi Asmerom mientras el ejército lleva artillería a Badme", "x": "El ejército federal llevó tropas y artillería pesada hacia Badme y combatió con las fuerzas tigriñas. ACLED dice que tomó Biyara y Adi Asmerom; otros registros sostienen que fue rechazado.", "u": "https://www.criticalthreats.org/briefs/ethiopia-war-security-review/ethiopia-war-security-review-november-24-2026", "st": "Critical Threats (AEI)"},
    {"d": "2026-11-25", "lat": 14.73, "lon": 37.8, "t": "terrestre", "h": "El ejército federal avanza sobre Gemhalo y Waela Nihbi, cerca de Badme", "x": "Según el informe de EEPA, tomó esas zonas del noroeste de Tigray y disparó artillería hacia Gual Gemhalo, en manos de fuerzas eritreas y del TPLF. No hay confirmación de los gobiernos.", "u": "https://www.eepa.be/situation-report-hundreds-displaced-in-west-kordofan-drone-strikes-in-blue-nile-kill-19-amnesty-calls-for-investigation-of-attacks-in-alamata/", "st": "EEPA"},
    {"d": "2026-11-26", "lat": 3.53, "lon": 39.05, "t": "politico", "h": "Addis Abeba anuncia un alto el fuego en Moyale", "x": "El gobierno declaró un alto el fuego tras 34 días de combates entre fuerzas oromo y somalíes y encargó a la policía federal restablecer el orden. Tropas etíopes escoltaron a más de 300 camioneros kenianos varados.", "u": "https://citizen.digital/article/ethiopian-troops-escort-300-kenyan-trucks-across-volatile-moyale-border-n394642", "st": "Citizen Digital"},
    {"d": "2026-11-26", "lat": 14.73, "lon": 37.78, "t": "terrestre", "h": "El ejército federal toma Gual Gemhalo, a unos diez kilómetros de Badme", "x": "Según ACLED, las fuerzas federales ocuparon la localidad entre Shiraro y Badme y siguen hacia Geza Tagaru y Sembel; no está claro si las tropas eritreas que defendían la zona se retiraron.", "u": "https://www.ethiopiaobserver.com/2026/11/28/fighting-intensifies-near-eritrean-border-between-federal-forces-tigrayan-troops/", "st": "Ethiopia Observer"},
    {"d": "2026-11-29", "lat": 11.6, "lon": 37.4, "t": "aereo", "h": "Un dron ataca una base militar en Bahir Dar", "x": "Un grupo afín a Fano dice haber destruido un avión y un dron y matado a soldados; la AFP y ACLED no pudieron confirmar los daños y el ejército no respondió.", "u": "https://www.arabnews.pk/world/drone-strike-hits-ethiopian-army-base-in-northern-amhara-3008521", "st": "Arab News (AFP)"},
    {"d": "2026-11-29", "lat": 14.45, "lon": 39.62, "t": "aereo", "h": "Un dron del ejército federal mata a tres civiles en Irob, Tigray", "x": "Alcanzó un camión en Dewhan, según el informe de situación de EEPA del 3 de diciembre, que también recoge versiones de fuerzas del TPLF que vuelven a entrar al noroeste de Tigray desde Eritrea.", "u": "https://eepa.be/situation-report-uae-withdraws-from-quad-group-donors-pledge-1-5-billion-for-2027-unhcr-funding-suspension-of-ethiopian-newspaper-lifted", "st": "EEPA"},
    {"d": "2026-12-08", "nomap": true, "t": "diplomacia", "h": "Egipto avisa que ayudaría a Sudán ante una concentración de tropas en la frontera", "x": "Fuentes de seguridad egipcias citadas por The National dicen que hay tropas etíopes concentradas cerca de Sudán y que El Cairo le hizo saber a Addis Abeba, por terceros, que respaldaría a Jartum. Ni Etiopía ni Sudán lo comentaron oficialmente.", "u": "https://www.thenationalnews.com/news/mena/2026/12/08/egypt-issues-warning-after-reports-of-ethiopian-military-build-up-on-sudan-border/", "st": "The National"},
    {"d": "2026-12-12", "lat": 13.9, "lon": 39.6, "t": "terrestre", "h": "Choque entre el ejército etíope y el TPLF en el este de Tigré", "x": "Las fuerzas federales y las del TPLF se enfrentaron en Enda Mikael Emba; el TPLF habla de una emboscada y no hay cifra de víctimas. El 11, combates con milicias Fano en Wollo dejaron cinco civiles muertos.", "u": "https://martinplaut.com/2026/12/17/eepa-situation-report-horn-of-africa-no-789-17-december-2026/", "st": "EEPA (vía Martin Plaut)"},
    {"d": "2026-12-11", "lat": 11.6, "lon": 39.6, "t": "terrestre", "h": "Combates entre el ejército y Fano en Wollo dejan cinco civiles muertos", "x": "Los enfrentamientos en Wollo Norte y Sur, en Amhara, desplazaron vecinos y cortaron rutas de transporte.", "u": "https://martinplaut.com/2026/12/17/eepa-situation-report-horn-of-africa-no-789-17-december-2026/", "st": "EEPA (vía Martin Plaut)"},
    {"d": "2026-12-17", "lat": 14.4, "lon": 38.78, "t": "aereo", "h": "HRW atribuye al gobierno un ataque con dron que mató a 14 civiles en Rama", "x": "Según Human Rights Watch, el 30 de octubre un dron golpeó a civiles que juntaban sorgo de un camión dañado cerca de la frontera con Eritrea; hubo al menos 18 heridos y pide investigarlo como posible crimen de guerra.", "u": "https://www.hrw.org/news/2026/12/17/ethiopia-drone-strike-in-tigray-kills-civilians", "st": "Human Rights Watch"},
    {"d": "2026-12-21", "lat": 13.86, "lon": 39.73, "t": "politico", "h": "El TPLF advierte de hambruna en Tigré: siete muertos por hambre en Atsbi", "x": "El TPLF acusa al gobierno federal de asedio y bloqueo económico y pide ayuda con supervisión internacional; más de 72.000 vecinos de Atsbi están en riesgo, según un funcionario local citado por Tigrai TV.", "u": "https://allafrica.com/stories/202612220505.html", "st": "Addis Standard (vía allAfrica)"},
    {"d": "2026-12-21", "lat": 10.63, "lon": 37.15, "t": "terrestre", "h": "Fano ataca el centro de entrenamiento militar de Birsheleko, en Gojjam Occidental", "x": "El Movimiento Nacional Fano de Amhara dijo haber causado muchas bajas; fuentes afines al ejército dicen que el ataque fue rechazado. Ese día un general de Fano anunció que atacará a combatientes de las RSF que estarían en el norte de Amhara.", "u": "https://www.criticalthreats.org/briefs/ethiopia-war-security-review/december-22-2026", "st": "Critical Threats (AEI)"}
  ],
  timeline: [
    { d: "1991", era: "Antecedentes", h: "El TPLF llega al poder", x: "Encabeza la coalición que derroca al Derg y domina la política etíope durante casi tres décadas." },
    { d: "2018", era: "Antecedentes", h: "Abiy Ahmed, primer ministro", x: "Firma la paz con Eritrea y desplaza al TPLF del centro del poder." },
    { d: "2020–2022", era: "Primera guerra", h: "Guerra de Tigray", x: "Fuerzas federales, eritreas y amharas contra el TPLF; cientos de miles de muertos según estimaciones." },
    { d: "2022", era: "Primera guerra", h: "Acuerdo de Pretoria", x: "Mediado por la Unión Africana; deja pendientes los territorios disputados y el desarme." },
    { d: "2026", era: "Segunda guerra", h: "El TPLF da por muerto el acuerdo (julio) y lanza su ofensiva (septiembre)", x: "" },
    { d: "2026", era: "Segunda guerra", h: "Las fuerzas federales retoman Mekelle y Etiopía rompe con Eritrea (octubre)", x: "" }
  ],
  history: [
    { h: "Una paz que dejó todo pendiente", b: "<p>El acuerdo de Pretoria frenó la guerra de 2020–2022 pero no resolvió el oeste de Tigray, disputado con Amhara, ni el regreso de los desplazados ni el desarme. El TPLF se partió entre la conducción de Debretsion Gebremichael y los sectores que se acercaron a Abiy, como Getachew Reda, hoy asesor del primer ministro.</p>" },
    { h: "El mar Rojo de fondo", b: "<p>Abiy reclama una salida al mar para Etiopía, que perdió la costa con la independencia de Eritrea en 1993, y Asmara lo lee como una amenaza sobre el puerto de Assab. Egipto, enfrentado con Addis Abeba por la gran represa del Nilo, se acercó a Eritrea, Sudán y Somalia. Por eso la guerra en Tigray puede volverse un conflicto entre Estados.</p>" }
  ],
  alt: [
    { lvl: "doc", h: "El papel de Eritrea", x: "Etiopía acusa a Eritrea de financiar a la alianza rebelde y AP informó de tropas eritreas en Tigray; Asmara niega apoyar a los rebeldes y no confirmó la presencia de sus soldados." }
  ],
  sources: [
    { t: "Al Jazeera — Fighting widens across Ethiopia as Tigray clashes escalate (24-sep-2026)", u: "https://www.aljazeera.com/news/2026/9/24/fighting-widens-across-ethiopia-as-tigray-clashes-escalate" },
    { t: "Al Jazeera — How the fighting in Ethiopia spread beyond Tigray (2-oct-2026)", u: "https://www.aljazeera.com/news/2026/10/2/how-the-fighting-in-ethiopia-spread-beyond-tigray-in-maps-and-charts" },
    { t: "Al Jazeera — Ethiopia's forces retake Mekelle (5-oct-2026)", u: "https://www.aljazeera.com/news/2026/10/5/ethiopias-forces-retake-mekelle-amid-renewed-tigray-fighting" },
    { t: "Critical Threats — Ethiopia War Security Review (23-oct-2026)", u: "https://www.criticalthreats.org/briefs/ethiopia-war-security-review/october-23-2026" },
    { t: "Al Jazeera — WHO: violence pushing health system towards collapse (2-nov-2026)", u: "https://www.aljazeera.com/news/2026/11/2/violence-in-northern-ethiopia-pushing-health-system-towards-collapse-who" }
  ]
});
