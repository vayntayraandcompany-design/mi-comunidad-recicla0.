const MATERIALES = [
    ["todos", "Todos"],
    ["papel", "Papel"],
    ["plastico", "Plástico"],
    ["vidrio", "Vidrio"],
    ["metal", "Metal"],
    ["electronicos", "Electrónicos"],
    ["organico", "Orgánico"]
];

const ETIQUETA = {
    papel: "Papel y cartón",
    plastico: "Plástico",
    vidrio: "Vidrio",
    metal: "Metal",
    electronicos: "Electrónicos",
    organico: "Orgánico"
};

const NOTAS = {
    "vidrio": "No encontré un centro de acopio de vidrio de envases confirmado en Tultitlán. Los puntos de abajo son negocios de vidrio y aluminio que, según directorios, compran o venden vidrio usado. Llama antes para confirmar que reciben lo que llevas.",
    "electronicos": "No encontré un punto fijo de electrónicos confirmado en Tultitlán. Pregunta en los centros de metal de la lista si reciben cable o aparatos (no está confirmado) y consulta a la Dirección de Servicios Públicos del Ayuntamiento si habrá jornadas de acopio. Las jornadas del Reciclatrón son en la Ciudad de México.",
    "organico": "No encontré un centro de composta público en Tultitlán. El Reglamento de Limpia del municipio pide separar los residuos orgánicos y entregarlos al servicio de recolección. En casa puedes hacer composta con restos de fruta, verdura, cáscaras de huevo y café."
};

const PUNTOS = [
    {
        "id": 1,
        "nombre": "Banco de Materiales Reciclables (Alcamare)",
        "dir": "C. 16 de Septiembre 9, Mz 001, Col. Nativitas, C.P. 54900",
        "tel": "552 777 06 04 · 461 377 78 55",
        "horario": "Lun–Mié 8:00–17:30 (confirmar otros días)",
        "mats": [
            "papel",
            "plastico"
        ],
        "detalle": "Papel de archivo, periódico, revista, cartón y PET, HDPE y PP.",
        "q": "Banco de Materiales Reciclables, C. 16 de Septiembre 9, Nativitas, 54900 Tultitlán, Estado de México"
    },
    {
        "id": 2,
        "nombre": "Recsasi Tultitlán",
        "dir": "C. Ahuehuetes 1, Mz 081, Col. Lázaro Cárdenas, C.P. 54900",
        "tel": "558 871 40 64",
        "horario": "Lun–Vie 9:00–18:00 · Sáb 9:00–14:00",
        "mats": [
            "plastico",
            "metal"
        ],
        "detalle": "Residuos industriales y domésticos: plástico y metales.",
        "q": "Recsasi Tultitlán, C. Ahuehuetes 1, Lázaro Cárdenas, 54900 Tultitlán, Estado de México"
    },
    {
        "id": 3,
        "nombre": "Reciclados Marcos & Marcos",
        "dir": "C. 2da Sur 2, Bodega 1, Col. Independencia, C.P. 54915",
        "tel": "55 8986 2583",
        "horario": "Lun–Vie 9:00–16:00",
        "mats": [
            "plastico"
        ],
        "detalle": "Poliestireno expandido (unicel) y otros materiales. Llévalo limpio, sin restos de comida.",
        "q": "Reciclados Marcos & Marcos, Calle 2da Sur 2, Independencia, 54915 Tultitlán, Estado de México"
    },
    {
        "id": 4,
        "nombre": "Grupo Intermediario Acerero",
        "dir": "Av. La Palma 6, int. 1, Col. Isidro Fabela, C.P. 54900",
        "tel": "55 5888 3314 · 55 5888 3315",
        "horario": "Por confirmar",
        "mats": [
            "metal"
        ],
        "detalle": "Lámina, placa, chatarra mixta y metales no ferrosos.",
        "q": "Av. La Palma 6, Isidro Fabela, 54900 Tultitlán, Estado de México"
    },
    {
        "id": 5,
        "nombre": "Dago Reciclados",
        "dir": "Calle 2 No. 84, Parque Industrial Cartagena, C.P. 54918",
        "tel": "Sin dato",
        "horario": "Por confirmar",
        "mats": [
            "metal"
        ],
        "detalle": "Chatarra de aluminio, cobre, bronce e inoxidable.",
        "q": "Calle 2 84, Parque Industrial Cartagena, 54918 Tultitlán, Estado de México"
    },
    {
        "id": 6,
        "nombre": "Compra y venta de metales",
        "dir": "Av. José López Portillo 130-B, Sta. María Cuautepec, C.P. 54910",
        "tel": "55 6579 6763",
        "horario": "Por confirmar",
        "mats": [
            "metal"
        ],
        "detalle": "Compra de metales de desecho.",
        "q": "Av. José López Portillo 130 B, Santa María Cuautepec, 54910 Tultitlán, Estado de México"
    },
    {
        "id": 7,
        "nombre": "Compra-venta de vidrio y aluminio (Sergio Ángeles Rojo)",
        "dir": "Av. San Antonio 30, local A, Tultitlán",
        "tel": "Sin dato",
        "horario": "Por confirmar",
        "mats": [
            "vidrio",
            "metal"
        ],
        "detalle": "Compra-venta de vidrio y aluminio usados.",
        "q": "Av. San Antonio 30, Tultitlán, Estado de México"
    },
    {
        "id": 8,
        "nombre": "Compra-venta de vidrio y aluminio (Gregorio Ordaz Ramírez)",
        "dir": "Av. La Perla s/n, Col. Buenavista, Tultitlán",
        "tel": "Sin dato",
        "horario": "Por confirmar",
        "mats": [
            "vidrio",
            "metal"
        ],
        "detalle": "Venta de vidrio y aluminio; confirmar si recibe vidrio usado.",
        "q": "Av. La Perla, Buenavista, Tultitlán, Estado de México"
    }
];

const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const $ = id => document.getElementById(id);

function el(tag, attrs, text) {
    const e = document.createElement(tag);
    if (attrs) Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    if (text) e.textContent = text;
    return e;
}

let filtro = "todos";
let busqueda = "";
let sel = null;

function verMapa(q) {
    $("mapa").src = "https://www.google.com/maps?output=embed&q=" + encodeURIComponent(q);
    $("mapa").scrollIntoView({ behavior: "smooth", block: "center" });
}

document.querySelectorAll(".ver").forEach(b => {
    b.addEventListener("click", () => verMapa(b.dataset.q));
});

MATERIALES.forEach(([clave, texto]) => {
    const b = el("button", { type: "button", class: "chip" + (clave === filtro ? " on" : ""), "data-m": clave }, texto);
    b.addEventListener("click", () => {
        filtro = clave;
        sel = null;
        document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.m === clave));
        render();
    });
    $("chips").appendChild(b);
});

$("q").addEventListener("input", e => {
    busqueda = norm(e.target.value.trim());
    sel = null;
    render();
});

function coincide(p) {
    const porMaterial = filtro === "todos" || p.mats.includes(filtro);
    if (!porMaterial) return false;
    if (!busqueda) return true;
    const texto = norm([p.nombre, p.dir, p.detalle, p.mats.map(m => ETIQUETA[m]).join(" ")].join(" "));
    return texto.includes(busqueda);
}

function elegir(id) {
    sel = id;
    render();
    verMapa(PUNTOS.find(x => x.id === id).q);
}

function mapsUrl(p) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.q);
}

function linea(etiqueta, valor) {
    const p = el("p");
    p.appendChild(el("b", null, etiqueta + " "));
    p.appendChild(document.createTextNode(valor));
    return p;
}

function filtrarTarjetas() {
    let hayVisibles = false;
    document.querySelectorAll(".mat").forEach(card => {
        const cumpleMaterial = filtro === "todos" || card.dataset.m === filtro;
        let visibles = 0;
        card.querySelectorAll("li").forEach(li => {
            const cumpleTexto = !busqueda || norm(li.textContent + " " + card.querySelector("h3").textContent).includes(busqueda);
            li.hidden = !cumpleTexto;
            if (cumpleTexto) visibles++;
        });
        const tieneLista = card.querySelector("li") !== null;
        const cumpleTitulo = !busqueda || norm(card.querySelector("h3").textContent).includes(busqueda);
        const mostrar = cumpleMaterial && (tieneLista ? visibles > 0 : cumpleTitulo);
        card.hidden = !mostrar;
        if (mostrar) hayVisibles = true;
    });
    $("sin-res").hidden = hayVisibles;
}

function render() {
    filtrarTarjetas();
    const visibles = PUNTOS.filter(coincide);
    const ids = new Set(visibles.map(p => p.id));
    if (sel !== null && !ids.has(sel)) sel = null;

    const det = $("det");
    det.replaceChildren();

    if (NOTAS[filtro]) det.appendChild(el("div", { class: "nota" }, NOTAS[filtro]));

    const p = PUNTOS.find(x => x.id === sel);
    if (p) {
        det.appendChild(el("h4", null, p.id + ". " + p.nombre));
        const tags = el("div", { class: "tags" });
        p.mats.forEach(m => tags.appendChild(el("span", { class: "tag" }, ETIQUETA[m])));
        det.appendChild(tags);
        det.appendChild(el("p", null, p.detalle));
        det.appendChild(linea("Dirección:", p.dir));
        det.appendChild(linea("Teléfono:", p.tel));
        det.appendChild(linea("Horario:", p.horario));
        const pa = el("p");
        pa.appendChild(el("a", { href: mapsUrl(p), target: "_blank", rel: "noopener" }, "Abrir en Google Maps"));
        det.appendChild(pa);
    } else if (visibles.length) {
        det.appendChild(el("p", null, "Selecciona un punto de la lista para ver su dirección, teléfono, horario y ubicación en el mapa."));
    } else if (!NOTAS[filtro]) {
        det.appendChild(el("p", null, "No hay puntos que coincidan con tu búsqueda."));
    } else {
        det.appendChild(el("p", null, "Por ahora no hay puntos confirmados para este material."));
    }

    const lista = $("list");
    lista.replaceChildren();
    visibles.forEach(v => {
        const b = el("button", { type: "button", class: v.id === sel ? "on" : "" }, v.id + ". " + v.nombre);
        b.addEventListener("click", () => elegir(v.id));
        lista.appendChild(b);
    });
}

render();