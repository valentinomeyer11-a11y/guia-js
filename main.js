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
// Se ejecuta cuando el usuario hace clic en el botón (ver evento más abajo)const input = document.getElementById("dato");
const boton = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
 const valor = input.value;

 // Convertir valor a número
 // Sumar 10
 // Mostrar el resultado en pantalla
});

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
    return "Jugador en buen estado";
  } else if (vidaJugador >= 30 && vidaJugador <= 70) {
    return "Jugador herido";
  } else if (vidaJugador >= 1 && vidaJugador < 30) {
    return "Jugador en peligro";
  } else if (vidaJugador === 0) {
    return "Game Over";
  } else {
    return "Vida inválida";
  }
}
console.log("Vida 85:", mostrarEstadoJugador(85));
console.log("Vida 50:", mostrarEstadoJugador(50));
console.log("Vida 10:", mostrarEstadoJugador(10));
console.log("Vida 0:", mostrarEstadoJugador(0));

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
  return "Bienvenido/a, " + nombre;
}
console.log(saludarUsuario("Milo"));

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
// FUNCIONES PARA EJERCICIOS INTERACTIVOS
// =====================================================

// Función para ejecutar ejercicio seleccionado
function ejecutarEjercicioInteractivo() {
  const ejercicioSelect = document.getElementById("ejercicioSelect");
  const ejercicio = ejercicioSelect.value;
  const inputDato = document.getElementById("dato");
  const inputDato2 = document.getElementById("dato2");
  const inputNumero = document.getElementById("numeroInput");
  const mensaje = document.getElementById("mensaje");
  const resultados = document.getElementById("resultados");

  let resultado = "";

  switch (ejercicio) {
    case "3":
      // Convertir texto a número
      const valor = inputDato.value;
      if (valor.trim() !== "") {
        let numero;

        // Intentar convertir directamente primero
        numero = Number(valor);

        // Si no es un número válido, intentar extraer números de texto alfanumérico
        if (isNaN(numero)) {
          // Usar expresión regular para extraer el primer número encontrado
          const numeroExtraido = valor.match(/(\d+)/);
          if (numeroExtraido) {
            numero = Number(numeroExtraido[0]);
            const resultadoSuma = numero + 10;
            resultado = `Ejercicio 3: "${valor}" contiene "${numeroExtraido[0]}", convertido a número es ${numero}, sumado 10 = ${resultadoSuma}`;
          } else {
            resultado = "Ejercicio 3: No se encontró ningún número en el texto ingresado";
          }
        } else {
          // Es un número válido directamente
          const resultadoSuma = numero + 10;
          resultado = `Ejercicio 3: "${valor}" convertido a número es ${numero}, sumado 10 = ${resultadoSuma}`;
        }
      } else {
        resultado = "Ejercicio 3: Ingresa un valor en el primer campo";
      }
      break;

    case "5":
      // Estado del jugador según vida
      const vidaInput = parseInt(inputNumero.value);
      if (!isNaN(vidaInput)) {
        resultado = `Ejercicio 5: ${mostrarEstadoJugador(vidaInput)}`;
      } else {
        resultado = "Ejercicio 5: Ingresa un número válido para la vida";
      }
      break;

    case "12":
      // Buscar objeto en inventario
      const objetoBuscar = inputDato.value.toLowerCase();
      if (objetoBuscar) {
        const inventarioBusqueda = ["espada", "poción", "llave", "escudo"];
        if (inventarioBusqueda.includes(objetoBuscar)) {
          resultado = `Ejercicio 12: ¡La puerta se abre! Encontraste "${objetoBuscar}"`;
        } else {
          resultado = `Ejercicio 12: Necesitás una llave. "${objetoBuscar}" no está en el inventario`;
        }
      } else {
        resultado = "Ejercicio 12: Ingresa el nombre de un objeto a buscar";
      }
      break;

    case "13":
      // Función de saludo
      const nombreSaludo = inputDato.value;
      if (nombreSaludo) {
        resultado = `Ejercicio 13: ${saludarUsuario(nombreSaludo)}`;
      } else {
        resultado = "Ejercicio 13: Ingresa un nombre para saludar";
      }
      break;

    case "14":
      // Calcular daño
      const vidaCalc = parseInt(inputDato.value);
      const danioCalc = parseInt(inputDato2.value);
      if (!isNaN(vidaCalc) && !isNaN(danioCalc)) {
        const vidaRestante = calcularVidaRestante(vidaCalc, danioCalc);
        resultado = `Ejercicio 14: Vida inicial: ${vidaCalc}, Daño: ${danioCalc}, Vida restante: ${vidaRestante}`;
      } else {
        resultado = "Ejercicio 14: Ingresa números válidos para vida y daño";
      }
      break;

    case "15":
      // Arrow functions (suma)
      const num1 = parseFloat(inputDato.value);
      const num2 = parseFloat(inputDato2.value);
      if (!isNaN(num1) && !isNaN(num2)) {
        resultado = `Ejercicio 15: ${num1} + ${num2} = ${sumar(num1, num2)}`;
      } else {
        resultado = "Ejercicio 15: Ingresa dos números para sumar";
      }
      break;

    case "21":
      // Buscar personaje
      const nombreBuscar = inputDato.value;
      if (nombreBuscar) {
        const personajeEncontrado = personajes.find(p => p.nombre.toLowerCase() === nombreBuscar.toLowerCase());
        if (personajeEncontrado) {
          resultado = `Ejercicio 21: Personaje encontrado: ${personajeEncontrado.nombre} (${personajeEncontrado.tipo}, Nivel ${personajeEncontrado.nivel}, Vida ${personajeEncontrado.vida})`;
        } else {
          resultado = `Ejercicio 21: No se encontró el personaje "${nombreBuscar}"`;
        }
      } else {
        resultado = "Ejercicio 21: Ingresa el nombre de un personaje a buscar";
      }
      break;

    case "24":
      // Sumar puntos (ya implementado)
      resultado = "Ejercicio 24: Usa el botón 'Ejecutar' para sumar puntos (se acumulan)";
      break;

    case "25":
      // Validar nombre de usuario
      const nombreValidar = inputDato.value;
      if (nombreValidar.trim() === "") {
        resultado = "Ejercicio 25: Ingresá un nombre para continuar";
      } else {
        resultado = `Ejercicio 25: Bienvenido/a, ${nombreValidar}`;
      }
      break;

    case "26":
      // LocalStorage
      const nombreLS = inputDato.value || "Jugador";
      const puntajeLS = parseInt(inputNumero.value) || 1000;
      const jugadorParaGuardar = { nombre: nombreLS, puntaje: puntajeLS };

      localStorage.setItem("jugadorActual", JSON.stringify(jugadorParaGuardar));
      const recuperado = JSON.parse(localStorage.getItem("jugadorActual"));

      resultado = `Ejercicio 26: Guardado en LocalStorage: ${JSON.stringify(recuperado)}`;
      break;

    default:
      resultado = "Selecciona un ejercicio válido";
  }

  mensaje.textContent = resultado;
  resultados.innerHTML = `<div style="padding: 10px; background: #e8f5e8; border-radius: 5px;">${resultado}</div>`;
}

// Función para mostrar todos los resultados
function mostrarTodosLosResultados() {
  const resultados = document.getElementById("resultados");
  const mensaje = document.getElementById("mensaje");

  let html = "<h3>📊 Todos los Resultados de Ejercicios</h3>";

  // Ejercicios básicos
  html += "<h4>🔢 Ejercicios Básicos</h4>";
  html += `<p><strong>Ej. 1:</strong> Jugador: ${nombre}, Edad: ${edad}, Vida: ${vida}</p>`;
  html += `<p><strong>Ej. 2:</strong> Puntaje final: ${puntajeFinal}</p>`;
  html += `<p><strong>Ej. 4:</strong> Edad ${edadJugador}: ${edadJugador >= 13 ? 'Puede jugar' : 'No puede jugar todavía'}</p>`;

  // Estados de vida
  html += "<h4>❤️ Estados de Vida</h4>";
  html += `<p><strong>Ej. 5:</strong> Vida 85: ${mostrarEstadoJugador(85)}</p>`;
  html += `<p><strong>Ej. 5:</strong> Vida 50: ${mostrarEstadoJugador(50)}</p>`;
  html += `<p><strong>Ej. 5:</strong> Vida 10: ${mostrarEstadoJugador(10)}</p>`;

  // Inventario
  html += "<h4>🎒 Inventario</h4>";
  html += `<p><strong>Ej. 9:</strong> Primer objeto: ${inventario[0]}, Último: ${inventario[inventario.length - 1]}</p>`;
  html += `<p><strong>Ej. 11:</strong> Mochila final: ${JSON.stringify(mochila)}</p>`;

  // Funciones
  html += "<h4>⚡ Funciones</h4>";
  html += `<p><strong>Ej. 13:</strong> ${saludarUsuario("Usuario")}</p>`;
  html += `<p><strong>Ej. 14:</strong> Vida restante: ${calcularVidaRestante(100, 30)}</p>`;
  html += `<p><strong>Ej. 15:</strong> 10 + 5 = ${sumar(10, 5)}</p>`;

  // Arrays y objetos
  html += "<h4>📋 Arrays y Objetos</h4>";
  html += `<p><strong>Ej. 19:</strong> Personajes fuertes: ${personajesFuertes.map(p => p.nombre).join(", ")}</p>`;
  html += `<p><strong>Ej. 20:</strong> Nombres: ${nombres.join(", ")}</p>`;
  html += `<p><strong>Ej. 22:</strong> Vida total: ${vidaTotal}</p>`;

  // LocalStorage
  html += "<h4>💾 LocalStorage</h4>";
  html += `<p><strong>Ej. 26:</strong> Recuperado: ${JSON.stringify(jugadorRecuperado)}</p>`;

  resultados.innerHTML = html;
  mensaje.textContent = "Mostrando todos los resultados - Revisa la zona de abajo";
}

// =====================================================
// INICIALIZACIÓN DE EVENTOS
// =====================================================

// Configuración de placeholders y datos para cada ejercicio
const ejerciciosConfig = {
  "3": {
    descripcion: "Ejercicio 3: Convertir texto a número",
    placeholder1: "Ej: 25, \"abc123def\" o \"puntos: 50\"",
    placeholder2: "",
    placeholderNumero: "",
    ayuda: "Ingresa un número o texto alfanumérico - extraerá el primer número encontrado y le sumará 10"
  },
  "5": {
    descripcion: "Ejercicio 5: Estado del jugador según vida",
    placeholder1: "",
    placeholder2: "",
    placeholderNumero: "Ej: 85, 50, 10 o 0 (vida del jugador)",
    ayuda: "Ingresa la vida del jugador (0-100) para ver su estado"
  },
  "12": {
    descripcion: "Ejercicio 12: Buscar objeto en inventario",
    placeholder1: "Ej: espada, poción, llave o escudo",
    placeholder2: "",
    placeholderNumero: "",
    ayuda: "Busca objetos en el inventario: espada, poción, llave, escudo"
  },
  "13": {
    descripcion: "Ejercicio 13: Función de saludo",
    placeholder1: "Ej: Juan",
    placeholder2: "",
    placeholderNumero: "",
    ayuda: "Ingresa tu nombre para recibir un saludo personalizado"
  },
  "14": {
    descripcion: "Ejercicio 14: Calcular daño",
    placeholder1: "Ej: 100 (vida del jugador)",
    placeholder2: "Ej: 30 (daño a recibir)",
    placeholderNumero: "",
    ayuda: "Ingresa vida y daño para calcular la vida restante"
  },
  "15": {
    descripcion: "Ejercicio 15: Arrow functions (suma)",
    placeholder1: "Ej: 10 (primer número)",
    placeholder2: "Ej: 5 (segundo número)",
    placeholderNumero: "",
    ayuda: "Ingresa dos números para sumarlos usando arrow functions"
  },
  "21": {
    descripcion: "Ejercicio 21: Buscar personaje",
    placeholder1: "Ej: Kai, Luna, Nina o Vex",
    placeholder2: "",
    placeholderNumero: "",
    ayuda: "Ingresa el nombre de un personaje disponible"
  },
  "24": {
    descripcion: "Ejercicio 24: Sumar puntos",
    placeholder1: "",
    placeholder2: "",
    placeholderNumero: "",
    ayuda: "Haz clic en Ejecutar para sumar 10 puntos (se acumulan)"
  },
  "25": {
    descripcion: "Ejercicio 25: Validar nombre de usuario",
    placeholder1: "Ej: MiNombreDeUsuario",
    placeholder2: "",
    placeholderNumero: "",
    ayuda: "Ingresa un nombre de usuario válido (no vacío)"
  },
  "26": {
    descripcion: "Ejercicio 26: LocalStorage",
    placeholder1: "Ej: Luna",
    placeholder2: "",
    placeholderNumero: "Ej: 1500 (puntaje)",
    ayuda: "Ingresa nombre y puntaje para guardar en LocalStorage"
  }
};

// Función para actualizar los placeholders según el ejercicio seleccionado
function actualizarPlaceholders() {
  const ejercicioSelect = document.getElementById("ejercicioSelect");
  const ejercicio = ejercicioSelect.value;
  const config = ejerciciosConfig[ejercicio];
  const labelEjercicio = document.getElementById("etiquetaEjercicio");
  const inputDato = document.getElementById("dato");
  const inputDato2 = document.getElementById("dato2");
  const inputNumero = document.getElementById("numeroInput");
  const ayudaElement = document.getElementById("ayudaEjercicio");

  if (config) {
    // Actualizar etiqueta
    if (labelEjercicio) {
      labelEjercicio.textContent = config.descripcion;
    }

    // Actualizar placeholders
    inputDato.placeholder = config.placeholder1 || "Ingresá un dato";
    inputDato2.placeholder = config.placeholder2 || "Ingresá otro dato (opcional)";
    inputNumero.placeholder = config.placeholderNumero || "Ingresá un número";

    // Actualizar ayuda
    if (ayudaElement) {
      ayudaElement.textContent = "ℹ️ " + config.ayuda;
    }

    // Mostrar/ocultar inputs innecesarios
    inputDato.style.display = config.placeholder1 ? "block" : "none";
    inputDato2.style.display = config.placeholder2 ? "block" : "none";
    inputNumero.style.display = config.placeholderNumero ? "block" : "none";
  }
}

document.addEventListener("DOMContentLoaded", function() {
  const btnEjecutar = document.getElementById("btn");
  const btnLimpiar = document.getElementById("btnLimpiar");
  const btnMostrarTodos = document.getElementById("btnMostrarTodos");
  const ejercicioSelect = document.getElementById("ejercicioSelect");

  // Evento para cambiar ejercicio
  ejercicioSelect.addEventListener("change", actualizarPlaceholders);

  // Evento para ejecutar ejercicio seleccionado
  btnEjecutar.addEventListener("click", ejecutarEjercicioInteractivo);

  // Evento para limpiar
  btnLimpiar.addEventListener("click", function () {
    document.getElementById("dato").value = "";
    document.getElementById("dato2").value = "";
    document.getElementById("numeroInput").value = "";
    document.getElementById("mensaje").textContent = "Datos limpios";
    document.getElementById("resultados").innerHTML = "";
  });

  // Evento para mostrar todos los resultados
  btnMostrarTodos.addEventListener("click", mostrarTodosLosResultados);

  // Inicializar placeholders al cargar
  actualizarPlaceholders();
});
