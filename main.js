console.log("Guía JavaScript iniciada");

// =====================================================
// EJERCICIOS PRÁCTICOS
// =====================================================

// -------- EJERCICIO 1: Crear datos de un jugador --------
console.log("\n=== EJERCICIO 1: Crear datos de un jugador ===");
const nombre = "Luna";
let edad = 18;
let vida = 100;
let puntaje = 0;
let estaActivo = true;
console.log("Nombre:", nombre, "Edad:", edad, "Vida:", vida, "Puntaje:", puntaje, "Activo:", estaActivo);

// -------- EJERCICIO 2: Calcular puntaje final --------
console.log("\n=== EJERCICIO 2: Calcular puntaje final ===");
let puntosBase = 100;
let bonus = 50;
let penalizacion = 20;
let puntajeFinal = puntosBase + bonus - penalizacion;
console.log("Puntaje final:", puntajeFinal);

// -------- EJERCICIO 3: Convertir texto a número --------
console.log("\n=== EJERCICIO 3: Convertir texto a número ===");
// Se ejecuta cuando el usuario hace clic en el botón (ver evento más abajo)

// -------- EJERCICIO 4: Validar edad mínima --------
console.log("\n=== EJERCICIO 4: Validar edad mínima ===");
let edadJugador = 15;
if (edadJugador >= 13) {
  console.log("Puede jugar");
} else {
  console.log("No puede jugar todavía");
}

// -------- EJERCICIO 5: Estado del jugador según vida --------
console.log("\n=== EJERCICIO 5: Estado del jugador según vida ===");
function mostrarEstadoJugador(vidaJugador) {
  if (vidaJugador > 70) {
    console.log("Jugador en buen estado");
  } else if (vidaJugador >= 30 && vidaJugador <= 70) {
    console.log("Jugador herido");
  } else if (vidaJugador >= 1 && vidaJugador < 30) {
    console.log("Jugador en peligro");
  } else if (vidaJugador === 0) {
    console.log("Game Over");
  } else {
    console.log("Vida inválida");
  }
}
mostrarEstadoJugador(85);
mostrarEstadoJugador(50);
mostrarEstadoJugador(10);
mostrarEstadoJugador(0);

// -------- EJERCICIO 6: Menú de opciones --------
console.log("\n=== EJERCICIO 6: Menú de opciones ===");
let opcion = "iniciar";
switch (opcion) {
  case "iniciar":
    console.log("Iniciando el juego...");
    break;
  case "configuracion":
    console.log("Abriendo configuración...");
    break;
  case "creditos":
    console.log("Mostrando créditos...");
    break;
  case "salir":
    console.log("Saliendo del juego...");
    break;
  default:
    console.log("Opción no válida");
}

// -------- EJERCICIO 7: Cuenta regresiva --------
console.log("\n=== EJERCICIO 7: Cuenta regresiva ===");
for (let i = 3; i >= 1; i--) {
  console.log(i);
}
console.log("¡Comienza!");

// -------- EJERCICIO 8: Sumar puntos por rondas --------
console.log("\n=== EJERCICIO 8: Sumar puntos por rondas ===");
let puntajeTotalRondas = 0;
for (let ronda = 1; ronda <= 5; ronda++) {
  puntajeTotalRondas += 10;
}
console.log("Puntaje total después de 5 rondas:", puntajeTotalRondas);

// Desafío extra: diferentes puntos por ronda
let puntajeTotalDesafio = 0;
for (let ronda = 1; ronda <= 5; ronda++) {
  puntajeTotalDesafio += ronda * 10; // Cada ronda suma diferente cantidad
}
console.log("Puntaje total con desafío extra:", puntajeTotalDesafio);

// -------- EJERCICIO 9: Recorrer un inventario --------
console.log("\n=== EJERCICIO 9: Recorrer un inventario ===");
const inventario = ["espada", "poción", "llave", "escudo", "mapa"];
console.log("Primer objeto:", inventario[0]);
console.log("Último objeto:", inventario[inventario.length - 1]);
console.log("Cantidad total de objetos:", inventario.length);

// -------- EJERCICIO 10: Mostrar todos los objetos --------
console.log("\n=== EJERCICIO 10: Mostrar todos los objetos ===");
const inventario10 = ["espada", "poción", "llave", "escudo"];
for (let i = 0; i < inventario10.length; i++) {
  console.log("Objeto " + (i + 1) + ":", inventario10[i]);
}

// -------- EJERCICIO 11: Agregar y quitar elementos --------
console.log("\n=== EJERCICIO 11: Agregar y quitar elementos ===");
let mochila = [];
mochila.push("linterna");
mochila.push("comida");
mochila.push("mapa");
console.log("Mochila antes de quitar:", mochila);
mochila.pop();
console.log("Mochila después de quitar el último:", mochila);

// -------- EJERCICIO 12: Buscar un objeto en el inventario --------
console.log("\n=== EJERCICIO 12: Buscar un objeto en el inventario ===");
const inventario12 = ["espada", "poción", "llave", "escudo"];
if (inventario12.includes("llave")) {
  console.log("La puerta se abre");
} else {
  console.log("Necesitás una llave");
}

// -------- EJERCICIO 13: Crear una función de saludo --------
console.log("\n=== EJERCICIO 13: Crear una función de saludo ===");
function saludarUsuario(nombre) {
  console.log("Bienvenido/a, " + nombre);
}
saludarUsuario("Milo");

// -------- EJERCICIO 14: Función para calcular daño --------
console.log("\n=== EJERCICIO 14: Función para calcular daño ===");
function calcularVidaRestante(vida, danio) {
  return vida - danio;
}
let resultadoVida = calcularVidaRestante(100, 30);
console.log("Vida restante:", resultadoVida);

// -------- EJERCICIO 15: Usar arrow functions --------
console.log("\n=== EJERCICIO 15: Usar arrow functions ===");
const sumar = (a, b) => {
  return a + b;
};
console.log("Suma de 10 + 5:", sumar(10, 5));

// -------- EJERCICIO 16: Crear un objeto jugador --------
console.log("\n=== EJERCICIO 16: Crear un objeto jugador ===");
const jugador = {
  nombre: "Luna",
  vida: 100,
  energia: 80,
  nivel: 1,
  inventario: ["espada", "poción"]
};
console.log("Nombre del jugador:", jugador.nombre);
console.log("Vida:", jugador.vida);
console.log("Energía:", jugador.energia);
console.log("Nivel:", jugador.nivel);
console.log("Inventario:", jugador.inventario);

// -------- EJERCICIO 17: Modificar propiedades de un objeto --------
console.log("\n=== EJERCICIO 17: Modificar propiedades de un objeto ===");
const jugador17 = {
  nombre: "Kai",
  nivel: 1,
  monedas: 0
};
console.log("Jugador inicial:", jugador17);
jugador17.nivel += 1;
jugador17.monedas += 50;
console.log("Jugador después de actualizaciones:", jugador17);

// -------- EJERCICIO 18: Array de objetos --------
console.log("\n=== EJERCICIO 18: Array de objetos ===");
const personajesLocales = [
  { nombre: "Luna", vida: 100, tipo: "maga", nivel: 3 },
  { nombre: "Kai", vida: 120, tipo: "guerrero", nivel: 4 },
  { nombre: "Nina", vida: 90, tipo: "arquera", nivel: 2 }
];
for (let i = 0; i < personajesLocales.length; i++) {
  const p = personajesLocales[i];
  console.log(p.nombre + " es " + p.tipo + " y está en nivel " + p.nivel);
}

// -------- EJERCICIO 19: Filtrar personajes por nivel --------
console.log("\n=== EJERCICIO 19: Filtrar personajes por nivel ===");
const personajesFuertes = personajes.filter((personaje) => {
  return personaje.nivel >= 3;
});
console.log("Personajes fuertes (nivel >= 3):", personajesFuertes);

// -------- EJERCICIO 20: Obtener solo los nombres --------
console.log("\n=== EJERCICIO 20: Obtener solo los nombres ===");
const nombres = personajes.map((personaje) => {
  return personaje.nombre;
});
console.log("Nombres de los personajes:", nombres);

// -------- EJERCICIO 21: Buscar un personaje --------
console.log("\n=== EJERCICIO 21: Buscar un personaje ===");
const personajeEncontrado = personajes.find((personaje) => {
  return personaje.nombre === "Kai";
});
console.log("Personaje encontrado:", personajeEncontrado);

// -------- EJERCICIO 22: Calcular total de vida --------
console.log("\n=== EJERCICIO 22: Calcular total de vida ===");
const vidaTotal = personajes.reduce((acumulador, personaje) => {
  return acumulador + personaje.vida;
}, 0);
console.log("Vida total de todos los personajes:", vidaTotal);

// -------- EJERCICIO 23: Mostrar mensaje en pantalla (DOM) --------
console.log("\n=== EJERCICIO 23: Mostrar mensaje en pantalla ===");
const mensajeElement = document.getElementById("mensaje");
if (mensajeElement) {
  mensajeElement.textContent = "Bienvenido a la guía de JavaScript";
  mensajeElement.style.color = "#4CAF50";
}

// -------- EJERCICIO 24: Botón que suma puntos (EVENTOS) --------
console.log("\n=== EJERCICIO 24: Botón que suma puntos ===");
const boton = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");
let puntos = 0;

boton.addEventListener("click", function () {
  puntos += 10;
  mensaje.textContent = "Puntos: " + puntos;
});

// -------- EJERCICIO 25: Validar nombre de usuario --------
console.log("\n=== EJERCICIO 25: Validar nombre de usuario ===");
const inputDato = document.getElementById("dato");
const btnEjercicio25 = document.getElementById("btn");

// Solo se valida cuando hace clic en el botón (ver listener arriba)
// La función de validación se combina con el ejercicio 24

// -------- EJERCICIO 26: Guardar puntaje en LocalStorage --------
console.log("\n=== EJERCICIO 26: Guardar puntaje en LocalStorage ===");
const jugadorLS = {
  nombre: "Luna",
  puntaje: 1500
};

// Guardar en localStorage
localStorage.setItem("jugador", JSON.stringify(jugadorLS));
console.log("Jugador guardado en localStorage");

// Recuperar desde localStorage
const jugadorRecuperado = JSON.parse(localStorage.getItem("jugador"));
console.log("Jugador recuperado:", jugadorRecuperado);

// =====================================================
// INICIALIZAR - limpiar en cada recarga
// =====================================================

// Botón limpiar
const btnLimpiar = document.getElementById("btnLimpiar");
btnLimpiar.addEventListener("click", function () {
  inputDato.value = "";
  document.getElementById("dato2").value = "";
  mensaje.textContent = "Datos limpios";
  puntos = 0;
});
