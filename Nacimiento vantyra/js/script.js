var DATA = [
    { id: 1, n: "Centro de acopio Centro", z: "Centro", t: ["Papel", "Plástico", "Vidrio"], x: 118, y: 140, h: "Lun–Sáb, 9:00 a 17:00", d: "Recibe materiales limpios y secos. Aplana las cajas antes de llevarlas." },
    { id: 2, n: "Punto verde Lechería", z: "Lechería", t: ["Plástico", "Metal"], x: 262, y: 112, h: "Lun–Vie, 8:00 a 16:00", d: "Latas de aluminio, botellas PET y envases de plástico rígido." },
    { id: 3, n: "Módulo de vidrio", z: "San Mateo", t: ["Vidrio"], x: 196, y: 205, h: "Mar a Dom, 10:00 a 15:00", d: "Frascos y botellas sin tapa. No se aceptan focos ni espejos." },
    { id: 4, n: "Acopio de electrónicos", z: "Fuentes del Valle", t: ["Electrónicos", "Metal"], x: 320, y: 235, h: "Sáb, 9:00 a 14:00", d: "Celulares, cables, pilas y pequeños aparatos en desuso." },
    { id: 5, n: "Centro de papel y cartón", z: "Buenavista", t: ["Papel"], x: 75, y: 250, h: "Lun–Sáb, 9:00 a 18:00", d: "Periódico, cartón, archivo y revistas. Sin grasa ni humedad." },
    { id: 6, n: "Composta comunitaria", z: "Santa María", t: ["Orgánico"], x: 225, y: 305, h: "Mié y Sáb, 8:00 a 13:00", d: "Restos de frutas, verduras y poda. Sin carne ni lácteos." }
];
var MATS = ["Todos", "Papel", "Plástico", "Vidrio", "Metal", "Electrónicos", "Orgánico"];
var mat = "Todos", sel = 1, NS = "http://www.w3.org/2000/svg";
var chips = document.getElementById("chips"), pins = document.getElementById("pins"), det = document.getElementById("det"), list = document.getElementById("list"), q = document.getElementById("q");

function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") }
function match(p) {
    var s = norm(q.value);
    var ok = mat === "Todos" || p.t.indexOf(mat) > -1;
    return ok && (!s || norm(p.n + " " + p.z + " " + p.t.join(" ")).indexOf(s) > -1);
}
function drawChips() {
    chips.innerHTML = "";
    MATS.forEach(function (m) {
        var b = document.createElement("button");
        b.className = "chip" + (m === mat ? " on" : "");
        b.textContent = m;
        b.onclick = function () { mat = m; drawChips(); render() };
        chips.appendChild(b);
    });
}
function drawPins() {
    DATA.forEach(function (p) {
        var g = document.createElementNS(NS, "g");
        g.setAttribute("class", "pin"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", p.n);
        g.dataset.id = p.id;
        g.innerHTML = '<circle class="halo" cx="' + p.x + '" cy="' + p.y + '" r="16"/><circle class="dot" cx="' + p.x + '" cy="' + p.y + '" r="8"/>';
        g.onclick = function () { sel = p.id; render() };
        g.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sel = p.id; render() } };
        pins.appendChild(g);
    });
}
function render() {
    var vis = DATA.filter(match);
    Array.prototype.forEach.call(pins.children, function (g) {
        var id = +g.dataset.id, v = vis.some(function (p) { return p.id === id });
        g.setAttribute("class", "pin" + (v ? "" : " off") + (id === sel ? " sel" : ""));
    });
    var cur = vis.filter(function (p) { return p.id === sel })[0] || vis[0];
    if (cur) {
        sel = cur.id;
        det.innerHTML = '<h4>' + cur.n + '</h4><div class="tags">' + cur.t.map(function (t) { return '<span class="tag">' + t + '</span>' }).join("") + '</div><p><b>Zona:</b> ' + cur.z + '</p><p><b>Horario:</b> ' + cur.h + '</p><p>' + cur.d + '</p>';
    } else {
        det.innerHTML = '<p>No hay puntos con ese filtro. Prueba otra búsqueda.</p>';
    }
    list.innerHTML = "";
    vis.forEach(function (p) {
        var b = document.createElement("button");
        b.className = p.id === sel ? "on" : "";
        b.textContent = p.n;
        b.onclick = function () { sel = p.id; render() };
        list.appendChild(b);
    });
}
q.addEventListener("input", render);
drawChips(); drawPins(); render();