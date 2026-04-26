const elementos = [
  {s:"H", n:"Hidrógeno", num:1, c:1, r:1, tipo:"no-metal", peso:1.008, oxidacion:"+1, -1"},
  {s:"He", n:"Helio", num:2, c:18, r:1, tipo:"gas-noble", peso:4.0026, oxidacion:"0"},
  {s:"Li", n:"Litio", num:3, c:1, r:2, tipo:"alcalino", peso:6.94, oxidacion:"+1", proceso:"El litio se obtiene de salares y minerales como la espodumena. En los salares se extrae evaporando el agua rica en sales. Es fundamental en baterías recargables usadas en celulares y autos eléctricos.", img:"litio.jpg"},
  {s:"Be", n:"Berilio", num:4, c:2, r:2, tipo:"alcalinoterreo", peso:9.0122, oxidacion:"+2"},
  {s:"B", n:"Boro", num:5, c:13, r:2, tipo:"metaloide", peso:10.81, oxidacion:"+3"},
  {s:"C", n:"Carbono", num:6, c:14, r:2, tipo:"no-metal", peso: 12.01,oxidacion:"+4, -4"},
  {s:"N", n:"Nitrógeno", num:7, c:15, r:2, tipo:"no-metal", peso:14.01, oxidacion:"-3", proceso:"El nitrógeno se obtiene principalmente del aire mediante destilación fraccionada del aire líquido. Es esencial en la producción de fertilizantes, explosivos y productos químicos industriales.", img:"nitrogeno.png"},
  {s:"O", n:"Oxígeno", num:8, c:16, r:2, tipo:"no-metal", peso:16, oxidacion:"-2"},
  {s:"F", n:"Flúor", num:9, c:17, r:2, tipo:"halogeno", peso:19, oxidacion:"-1", proceso:"El flúor no se encuentra libre en la naturaleza, sino en minerales como la fluorita. Se obtiene mediante electrólisis de compuestos fluorados. Se utiliza en la fabricación de pastas dentales, productos químicos y materiales industriales.", img:"fluor.png"},
  {s:"Ne", n:"Neón", num:10, c:18, r:2, tipo:"gas-noble", peso:20.18, oxidacion:"0"},
  {s:"Na", n:"Sodio", num:11, c:1, r:3, tipo:"alcalino", peso:22.99, oxidacion:"+1"},
  {s:"Mg", n:"Magnesio", num:12, c:2, r:3, tipo:"alcalinoterreo", peso: 24.31, oxidacion:"+2"},
  {s:"Al", n:"Aluminio", num:13, c:13, r:3, tipo:"post-transicion", peso: 26.98, oxidacion:"+3"},
  {s:"Si", n:"Silicio", num:14, c:14, r:3, tipo:"metaloide", peso:28.09, oxidacion:"+4, -4"},
  {s:"P", n:"Fósforo", num:15, c:15, r:3, tipo:"no-metal", peso:30.97, oxidacion:"-3"},
  {s:"S", n:"Azufre", num:16, c:16, r:3, tipo:"no-metal", peso:32.07, oxidacion:"-2"},
  {s:"Cl", n:"Cloro", num:17, c:17, r:3, tipo:"halogeno", peso:35.45, oxidacion:"-1"},
  {s:"Ar", n:"Argón", num:18, c:18, r:3, tipo:"gas-noble", peso:39.95, oxidacion:"0"},
  {s:"K", n:"Potasio", num:19, c:1, r:4, tipo:"alcalino", peso:39.1, oxidacion:"+1"},
  {s:"Ca", n:"Calcio", num:20, c:2, r:4, tipo:"alcalinoterreo", peso:40.08, oxidacion:"+2"},
  {s:"Sc", n:"Escandio", num:21, c:3, r:4, tipo:"transicion", peso:44.96, oxidacion:"+3"},
  {s:"Ti", n:"Titanio", num:22, c:4, r:4, tipo:"transicion", peso:47.87, oxidacion:"+4, 3, 2"},
  {s:"V", n:"Vanadio", num:23, c:5, r:4, tipo:"transicion", peso:50.94, oxidacion:"+5, 2, 3, 4"},
  {s:"Cr", n:"Cromo", num:24, c:6, r:4, tipo:"transicion", peso:52.00, oxidacion:"+3, 2, 6"},
  {s:"Mn", n:"Manganeso", num:25, c:7, r:4, tipo:"transicion", peso:54.94, oxidacion:"+2, 3, 4, 6, 7"},
  {s:"Fe", n:"Hierro", num:26, c:8, r:4, tipo:"transicion", peso:55.85, oxidacion:"+3, 2", proceso:"El hierro se obtiene de minerales como la hematita y magnetita. Se extrae en minas y se procesa en altos hornos donde se funde junto con coque y caliza para producir hierro fundido. Es la base para fabricar acero, uno de los materiales más utilizados en construcción.", img:"hierro.png"},
  {s:"Co", n:"Cobalto", num:27, c:9, r:4, tipo:"transicion", peso:58.93, oxidacion:"+2, 3"},
  {s:"Ni", n:"Níquel", num:28, c:10, r:4, tipo:"transicion", peso:58.69, oxidacion:"+2, 3"},
  {s:"Cu", n:"Cobre", num:29, c:11, r:4, tipo:"transicion", peso:63.55, oxidacion:"+2, 1", proceso:"El cobre se extrae de minerales como la calcopirita. Se procesa mediante trituración, flotación y fundición. Posteriormente se purifica por electrólisis. Es muy usado en cables eléctricos por su excelente conductividad.", img:"cobre.jpg"},
  {s:"Zn", n:"Zinc", num:30, c:12, r:4, tipo:"transicion", peso:65.38, oxidacion:"+2", proceso:"El zinc se extrae de minerales como la esfalerita. Se obtiene mediante procesos de flotación, tostación y electrólisis. Se utiliza para galvanizar acero y protegerlo contra la corrosión.", img:"zinc.png"},
  {s:"Ga", n:"Galio", num:31, c:13, r:4, tipo:"post-transicion", peso:69.72, oxidacion:"+3"},
  {s:"Ge", n:"Germanio", num:32, c:14, r:4, tipo:"metaloide", peso:72.63, oxidacion:"+4, 2"},
  {s:"As", n:"Arsénico", num:33, c:15, r:4, tipo:"metaloide", peso:74.92, oxidacion:"+3, -3, +5"},
  {s:"Se", n:"Selenio", num:34, c:16, r:4, tipo:"no-metal", peso:78.97, oxidacion:"+4,−2,+6"},
  {s:"Br", n:"Bromo", num:35, c:17, r:4, tipo:"halogeno", peso:79.90, oxidacion:"+1, -1, +5"},
  {s:"Kr", n:"Kriptón", num:36, c:18, r:4, tipo:"gas-noble", peso:83.80, oxidacion:"0"},
  {s:"Rb", n:"Rubidio", num:37, c:1, r:5, tipo:"alcalino", peso:85.47, oxidacion:"1"},
  {s:"Sr", n:"Estroncio", num:38, c:2, r:5, tipo:"alcalinoterreo", peso:87.62, oxidacion:"+2"},
  {s:"Y", n:"Itrio", num:39, c:3, r:5, tipo:"transicion", peso:88.91, oxidacion:"+3"},
  {s:"Zr", n:"Circonio", num:40, c:4, r:5, tipo:"transicion", peso:91.22, oxidacion:"+4"},
  {s:"Nb", n:"Niobio", num:41, c:5, r:5, tipo:"transicion", peso:92.91, oxidacion:"+5, 3"},
  {s:"Mo", n:"Molibdeno", num:42, c:6, r:5, tipo:"transicion", peso:95.95, oxidacion:"+6, 3, 5", proceso:"El molibdeno se extrae principalmente del mineral molibdenita. Se obtiene mediante flotación y luego se convierte en óxido de molibdeno antes de ser reducido a metal puro. Se usa en aleaciones de acero para mejorar su resistencia y dureza.", img:"Molibdeno.png"},
  {s:"Tc", n:"Tecnecio", num:43, c:7, r:5, tipo:"transicion", peso:98.00, oxidacion:"+7, 4, 6"},
  {s:"Ru", n:"Rutenio", num:44, c:8, r:5, tipo:"transicion", peso:101.1, oxidacion:"+4, 3, 6, 8"},
  {s:"Rh", n:"Rodio", num:45, c:9, r:5, tipo:"transicion", peso:102.9, oxidacion:"+3, 4, 6"},
  {s:"Pd", n:"Paladio", num:46, c:10, r:5, tipo:"transicion", peso:106.4, oxidacion:"+2, 4"},
  {s:"Ag", n:"Plata", num:47, c:11, r:5, tipo:"transicion", peso:107.9, oxidacion:"+1", proceso:"La plata se extrae principalmente de minerales como la argentita y la galena. Su obtención se realiza mediante procesos de trituración, molienda y fundición. Posteriormente se purifica por electrólisis. Es muy utilizada en joyería, electrónica y fotografía por su alta conductividad eléctrica.", img:"plata.png"},
  {s:"Cd", n:"Cadmio", num:48, c:12, r:5, tipo:"transicion", peso:112.4, oxidacion:"+2"},
  {s:"In", n:"Indio", num:49, c:13, r:5, tipo:"post-transicion", peso:114.8, oxidacion:"+3"},
  {s:"Sn", n:"Estaño", num:50, c:14, r:5, tipo:"post-transicion", peso:118.7, oxidacion:"+4, 2"},
  {s:"Sb", n:"Antimonio", num:51, c:15, r:5, tipo:"metaloide", peso:121.8, oxidacion:"+3, 5"},
  {s:"Te", n:"Telurio", num:52, c:16, r:5, tipo:"metaloide", peso:127.6, oxidacion:"+4, 6, -2"},
  {s:"I", n:"Yodo", num:53, c:17, r:5, tipo:"halogeno", peso:126.9, oxidacion:"-1, +5, 7"},
  {s:"Xe", n:"Xenón", num:54, c:18, r:5, tipo:"gas-noble", peso:131.3, oxidacion:"0"},
  {s:"Cs", n:"Cesio", num:55, c:1, r:6, tipo:"alcalino", peso:132.9, oxidacion:"+1"},
  {s:"Ba", n:"Bario", num:56, c:2, r:6, tipo:"alcalinoterreo", peso:137.3, oxidacion:"+2"},
  {s:"La", n:"Lantano", num:57, c:3, r:6, tipo:"lantanido", peso:138.9, oxidacion:"+3"},
  {s:"Hf", n:"Hafnio", num:72, c:4, r:6, tipo:"transicion", peso:178.5, oxidacion:"+4"},
  {s:"Ta", n:"Tantalio", num:73, c:5, r:6, tipo:"transicion", peso:178.5, oxidacion:"+5"},
  {s:"W", n:"Wolframio", num:74, c:6, r:6, tipo:"transicion", peso:183.8, oxidacion:"+6, 4"},
  {s:"Re", n:"Renio", num:75, c:7, r:6, tipo:"transicion", peso:186.2, oxidacion:"+7, 4, 6"},
  {s:"Os", n:"Osmio", num:76, c:8, r:6, tipo:"transicion", peso:190.2, oxidacion:"+4, 6, 8"},
  {s:"Ir", n:"Iridio", num:77, c:9, r:6, tipo:"transicion", peso:192.2, oxidacion:"+4, 3, 6"},
  {s:"Pt", n:"Platino", num:78, c:10, r:6, tipo:"transicion", peso:195.1, oxidacion:"+4, 2"},
  {s:"Au", n:"Oro", num:79, c:11, r:6, tipo:"transicion", peso:197.00, oxidacion:"+3, 1", proceso:"El oro se encuentra en estado nativo en la naturaleza. Se extrae mediante minería a cielo abierto o subterránea. Para separarlo se usan procesos como la cianuración. Es muy valorado en joyería, electrónica y como reserva económica.", img:"oro.png"},
  {s:"Hg", n:"Mercurio", num:80, c:12, r:6, tipo:"transicion", peso:200.6, oxidacion:"+2, 1"},
  {s:"Tl", n:"Talio", num:81, c:13, r:6, tipo:"post-transicion", peso:204.4, oxidacion:"+1, 3"},
  {s:"Pb", n:"Plomo", num:82, c:14, r:6, tipo:"post-transicion", peso:207.2, oxidacion:"+2, 4", proceso:"El plomo se obtiene principalmente del mineral galena. Se extrae mediante minería y se refina por fundición. Se utiliza en baterías, protección contra radiación y algunas aleaciones.", img:"plomo.png"},
  {s:"Bi", n:"Bismuto", num:83, c:15, r:6, tipo:"post-transicion", peso:209.00, oxidacion:"+3, 5"},
  {s:"Po", n:"Polonio", num:84, c:16, r:6, tipo:"metaloide", peso:209, oxidacion:"+4, 2"},
  {s:"At", n:"Astato", num:85, c:17, r:6, tipo:"halogeno", peso:210, oxidacion:"-1, +1, 3, 5, 7"},
  {s:"Rn", n:"Radón", num:86, c:18, r:6, tipo:"gas-noble", peso:222, oxidacion:"0"},
  {s:"Fr", n:"Francio", num:87, c:1, r:7, tipo:"alcalino", peso:223, oxidacion:"+1"},
  {s:"Ra", n:"Radio", num:88, c:2, r:7, tipo:"alcalinoterreo", peso:226, oxidacion:"+2"},
  {s:"Ac", n:"Actinio", num:89, c:3, r:7, tipo:"actinido", peso:227, oxidacion:"+3"},
  {s:"Rf", n:"Rutherfordio", num:104, c:4, r:7, tipo:"transicion", peso:267, oxidacion:"+4"},
  {s:"Db", n:"Dubnio", num:105, c:5, r:7, tipo:"transicion", peso:268, oxidacion:"+5"},
  {s:"Sg", n:"Seaborgio", num:106, c:6, r:7, tipo:"transicion", peso:269, oxidacion:"+6"},
  {s:"Bh", n:"Bohrio", num:107, c:7, r:7, tipo:"transicion", peso:270, oxidacion:"+7,+5,+3"},
  {s:"Hs", n:"Hassio", num:108, c:8, r:7, tipo:"transicion", peso:269, oxidacion:"+8,+6,+4,+2"},
  {s:"Mt", n:"Meitnerio", num:109, c:9, r:7, tipo:"transicion", peso:278, oxidacion:"+3,+1"},
  {s:"Ds", n:"Darmstadtio", num:110, c:10, r:7, tipo:"transicion", peso:281, oxidacion:"+2,+4"},
  {s:"Rg", n:"Roentgenio", num:111, c:11, r:7, tipo:"transicion", peso:281, oxidacion:"+1,+3"},
  {s:"Cn", n:"Copernicio", num:112, c:12, r:7, tipo:"transicion", peso:285, oxidacion:"+2" },
  {s:"Nh", n:"Nihonio", num:113, c:13, r:7, tipo:"post-transicion", peso:289, oxidacion:"+1,+3"},
  {s:"Fl", n:"Flerovio", num:114, c:14, r:7, tipo:"post-transicion", peso:289, oxidacion:"+2,+4"},
  {s:"Mc", n:"Moscovio", num:115, c:15, r:7, tipo:"post-transicion", peso:289, oxidacion:"+1,+3,+5"},
  {s:"Lv", n:"Livermorio", num:116, c:16, r:7, tipo:"post-transicion", peso:293, oxidacion:"+2,+4,+6"},
  {s:"Ts", n:"Teneso", num:117, c:17, r:7, tipo:"halogeno", peso:294, oxidacion:"-1,+1,+3,+5,+7"},
  {s:"Og", n:"Oganesón", num:118, c:18, r:7, tipo:"gas-noble", peso:294, oxidacion:"0,+2"},
  {s:"Ce", n:"Cerio", num:58, c:4, r:8, tipo:"lantanido", peso:140.1, oxidacion:"+3, 4"},
  {s:"Pr", n:"Praseodimio", num:59, c:5, r:8, tipo:"lantanido", peso:140.9, oxidacion:"+3"},
  {s:"Nd", n:"Neodimio", num:60, c:6, r:8, tipo:"lantanido", peso:144.2, oxidacion:"+3"},
  {s:"Pm", n:"Prometio", num:61, c:7, r:8, tipo:"lantanido", peso:145, oxidacion:"3"},
  {s:"Sm", n:"Samario", num:62, c:8, r:8, tipo:"lantanido", peso:150.4, oxidacion:"+3, 2"},
  {s:"Eu", n:"Europio", num:63, c:9, r:8, tipo:"lantanido", peso:152.00, oxidacion:"+3, 2"},
  {s:"Gd", n:"Gadolinio", num:64, c:10, r:8, tipo:"lantanido", peso:157.3, oxidacion:"+3"},
  {s:"Tb", n:"Terbio", num:65, c:11, r:8, tipo:"lantanido", peso:158.9, oxidacion:"+3, 4"},
  {s:"Dy", n:"Disprosio", num:66, c:12, r:8, tipo:"lantanido", peso:162.5, oxidacion:"+3"},
  {s:"Ho", n:"Holmio", num:67, c:13, r:8, tipo:"lantanido", peso:164.9, oxidacion:"+3"},
  {s:"Er", n:"Erbio", num:68, c:14, r:8, tipo:"lantanido", peso:167.3, oxidacion:"+3"},
  {s:"Tm", n:"Tulio", num:69, c:15, r:8, tipo:"lantanido", peso:168.9, oxidacion:"+3, 2"},
  {s:"Yb", n:"Iterbio", num:70, c:16, r:8, tipo:"lantanido", peso:173.04, oxidacion:"+3, 2"},
  {s:"Lu", n:"Lutecio", num:71, c:17, r:8, tipo:"lantanido", peso:175.00, oxidacion:"+3"},
  {s:"Th", n:"Torio", num:90, c:4, r:9, tipo:"actinido", peso:232, oxidacion:"+4"},
  {s:"Pa", n:"Protactinio", num:91, c:5, r:9, tipo:"actinido", peso:231.00, oxidacion:"+5, 4"},
  {s:"U", n:"Uranio", num:92, c:6, r:9, tipo:"actinido", peso:238.00, oxidacion:"+6, 3, 4, 5 "},
  {s:"Np", n:"Neptunio", num:93, c:7, r:9, tipo:"actinido", peso:237, oxidacion:"+5, 3, 4, 6"},
  {s:"Pu", n:"Plutonio", num:94, c:8, r:9, tipo:"actinido", peso:244, oxidacion:"+4, 3, 5, 6"},
  {s:"Am", n:"Americio", num:95, c:9, r:9, tipo:"actinido", peso:243, oxidacion:"+3, 4, 5, 6"},
  {s:"Cm", n:"Curio", num:96, c:10, r:9, tipo:"actinido", peso:247, oxidacion:"+3"},
  {s:"Bk", n:"Berkelio", num:97, c:11, r:9, tipo:"actinido", peso:247, oxidacion:"+3, 4"},
  {s:"Cf", n:"Californio", num:98, c:12, r:9, tipo:"actinido", peso:251, oxidacion:"+3"},
  {s:"Es", n:"Einsteinio", num:99, c:13, r:9, tipo:"actinido", peso:252, oxidacion:"+3"},
  {s:"Fm", n:"Fermio", num:100, c:14, r:9, tipo:"actinido", peso:257, oxidacion:"+3"},
  {s:"Md", n:"Mendelevio", num:101, c:15, r:9, tipo:"actinido", peso:258, oxidacion:"+3, 2"},
  {s:"No", n:"Nobelio", num:102, c:16, r:9, tipo:"actinido", peso:259, oxidacion:"+2, 3"},
  {s:"Lr", n:"Lawrencio", num:103, c:17, r:9, tipo:"actinido", peso:262, oxidacion:"3"},
];

const tabla = document.getElementById("tabla");

function generarInfo(e) {
  if (e.tipo === "transicion") {
    return "Metal de transición usado en la industria. Se obtiene de minerales mediante procesos de minería, fundición y refinación.";
  }
  if (e.tipo === "alcalino") {
    return "Metal alcalino muy reactivo. Se obtiene de compuestos mediante electrólisis y se usa en baterías y química.";
  }
  if (e.tipo === "alcalinoterreo") {
    return "Metal alcalinotérreo presente en minerales. Se usa en construcción y procesos industriales.";
  }
  if (e.tipo === "halogeno") {
    return "Elemento muy reactivo que se encuentra en sales. Se usa en desinfección y productos químicos.";
  }
  if (e.tipo === "gas-noble") {
    return "Gas noble inerte presente en la atmósfera. Se usa en iluminación y tecnología.";
  }
  if (e.tipo === "metaloide") {
    return "Elemento con propiedades intermedias. Se usa en electrónica y semiconductores.";
  }
  if (e.tipo === "no-metal") {
    return "No metal esencial para la vida o procesos químicos. Se obtiene del aire o compuestos naturales.";
  }
  if (e.tipo === "lantanido") {
    return "Lantánido usado en tecnología avanzada como imanes y pantallas.";
  }
  if (e.tipo === "actinido") {
    return "Actínido generalmente radiactivo usado en energía nuclear.";
  }

  return "Elemento químico con aplicaciones industriales.";
}

elementos.forEach(e => {
  const div = document.createElement("div");
  div.className = "elemento";
  div.classList.add(e.tipo);
  div.style.gridColumn = e.c;
  div.style.gridRow = e.r;

 div.innerHTML = `
  <span class="numero">${e.num}</span>
  <span class="simbolo">${e.s}</span>
  <span class="nombre">${e.n}</span>
`;

  div.onclick = () => mostrarElemento(e);
  tabla.appendChild(div);
});

function mostrarElemento(e) {
  document.getElementById("nombre").textContent = e.n;
  document.getElementById("numero").textContent = "Número atómico: " + e.num;
  document.getElementById("peso").textContent = "Peso atómico: " + (e.peso || "");
  document.getElementById("grupo").textContent = "Grupo: " + e.c;
  document.getElementById("periodo").textContent = "Periodo: " + e.r;
  document.getElementById("oxidacion").textContent = "Oxidación: " + (e.oxidacion || "");
  document.getElementById("tipo").textContent = "Clasificación: " + e.tipo;

  const infoExtra = document.getElementById("infoExtra");
  const textoInfo = generarInfo(e);

  if (textoInfo) {
    infoExtra.textContent = textoInfo;
    infoExtra.style.display = "block";
  } else {
    infoExtra.style.display = "none";
  }

  const proceso = document.getElementById("proceso");

  if (e.proceso) {
    proceso.textContent = "Obtención y uso: " + e.proceso;
    proceso.style.display = "block";
  } else {
    proceso.style.display = "none";
  }

  const img = document.getElementById("imagenElemento");

if (e.img) {
  img.src = e.img;
  img.style.display = "block";
} else {
  img.style.display = "none";
}

  document.getElementById("info").classList.remove("oculto");
}



function cerrar() {
  document.getElementById("info").classList.add("oculto");
}