# Respuestas a Ejercicios Teóricos - Guía JavaScript

## Ejercicio 27: Diferencia entre `let`, `const` y `var`

### ¿Cuándo usarías `let`?

`let` es la forma moderna y recomendada para declarar variables que pueden cambiar de valor. Se utiliza cuando:
- Necesitas una variable cuyo valor puede variar
- Quieres evitar problemas de scope (tiene scope local por bloque)
- Estás trabajando en bucles o condicionales
- Deseas mejor control sobre el alcance de tus variables

**Ejemplo:**
```javascript
let edad = 18;
edad = 19; // Puedo cambiar el valor
if (true) {
  let nombre = "Luna"; // Solo existe dentro de este bloque
}
// console.log(nombre); // Error: nombre no existe aquí
```

### ¿Cuándo usarías `const`?

`const` se utiliza para declarar constantes (valores que no cambiarán). Se utiliza cuando:
- Tienes un valor que no debe cambiar
- Deseas una intención clara en el código de que algo es constante
- Trabaja mejor con objetos y arrays, ya que puedes modificar sus propiedades sin reasignar la variable
- Es la primera opción recomendada hoy en día

**Ejemplo:**
```javascript
const PI = 3.14159; // No puede cambiar de valor
const nombre = "Kai"; // Se recomienda para valores inmutables

const jugador = { vida: 100, nivel: 1 };
jugador.vida = 80; // Esto está permitido (modificar propiedad)
// jugador = {}; // Error: No puedo reasignar la variable
```

### ¿Por qué actualmente se recomienda evitar `var`?

`var` es la forma antigua de declarar variables y tiene varios problemas:

1. **Scope confuso**: `var` tiene scope a nivel de función, no de bloque. Esto puede causar comportamientos inesperados:
```javascript
if (true) {
  var x = 10;
}
console.log(x); // 10 - x existe aquí (comportamiento inesperado)

if (true) {
  let y = 10;
}
console.log(y); // Error: y no existe
```

2. **Hoisting**: Las variables `var` se "elevan" a la parte superior de su scope, causando confusión:
```javascript
console.log(z); // undefined (en lugar de error)
var z = 5;
```

3. **Redeclaración**: Puedes declarar `var` múltiples veces sin error:
```javascript
var nombre = "Luna";
var nombre = "Kai"; // No hay error (confuso)
```

**Recomendación moderna:** Usa `const` por defecto, `let` cuando necesites reasignar, y evita `var` completamente.

---

## Ejercicio 28: ¿Qué es el scope?

### Análisis del código:
```javascript
let nombre = "Global";
function mostrarNombre() {
  let nombre = "Local";
  console.log(nombre);
}
mostrarNombre();
console.log(nombre);
```

### ¿Qué se muestra primero?
Se muestra: **"Local"**

### ¿Qué se muestra después?
Se muestra: **"Global"**

### ¿Por qué?

El **scope** (alcance) es el área del código donde una variable existe y es accesible.

**Explicación:**

1. **Primera ejecución** (`mostrarNombre()`):
   - La función crea una variable local `nombre = "Local"`
   - Cuando ejecuta `console.log(nombre)`, encuentra la variable local
   - Imprime "Local"

2. **Segunda ejecución** (`console.log(nombre)`):
   - Se busca la variable `nombre` en el scope global
   - Encuentra `nombre = "Global"`
   - Imprime "Global"

**Concepto de Scope:**

JavaScript busca variables de adentro hacia afuera:
1. **Local scope**: Dentro de la función
2. **Global scope**: Fuera de cualquier función

Si la variable existe en ambos scopes, JavaScript usa la del scope más cercano (local scope). Esto se llama **shadowing** o "sombreado".

**Otro ejemplo:**
```javascript
let x = "global";
{
  let x = "bloque"; // Este x "sombrea" el x global
  console.log(x); // "bloque"
}
console.log(x); // "global"
```

---

## Ejercicio 29: Diferencia entre array y objeto

### Cuándo usar cada uno:

### **ARRAY** - Cuando tienes una colección ORDENADA de elementos del mismo tipo

Un array es ideal cuando:
- Tienes una lista de elementos similares
- El **orden importa**
- Necesitas acceder a elementos por posición (índice)
- Quieres usar métodos como `map()`, `filter()`, `forEach()`

**Ejemplo en un videojuego:**
```javascript
const inventario = ["espada", "poción", "llave", "antídoto", "mapa"];
// El primer elemento es siempre la espada
// El segundo es siempre la poción
// El orden es importante

// Acceso por posición:
console.log(inventario[0]); // "espada"
console.log(inventario[1]); // "poción"
```

### **OBJETO** - Cuando tienes datos CON NOMBRE y RELACIONADOS

Un objeto es ideal cuando:
- Tienes datos de diferentes tipos
- Cada dato tiene un **significado (propiedad)**
- El **orden no importa**
- Quieres acceder a datos por nombre, no por posición

**Ejemplo en un videojuego:**
```javascript
const jugador = {
  nombre: "Luna",
  vida: 100,
  energia: 80,
  nivel: 3,
  tipo: "maga",
  inventario: ["espada", "poción", "llave"]
};

// Acceso por nombre:
console.log(jugador.nombre); // "Luna"
console.log(jugador.vida); // 100
console.log(jugador.tipo); // "maga"

// Nota: el orden de las propiedades en el objeto no importa
```

### **Combinación - Lo mejor de ambos:**
```javascript
// Array de objetos - cada objeto es un personaje
const personajes = [
  { nombre: "Luna", vida: 100, tipo: "maga", nivel: 3 },
  { nombre: "Kai", vida: 120, tipo: "guerrero", nivel: 4 },
  { nombre: "Nina", vida: 90, tipo: "arquera", nivel: 2 }
];

// Tenemos una colección ordenada (array) de personajes con datos nombrados (objeto)
personajes[0].nombre; // "Luna"
```

### **Resumen:**
- **Usa ARRAY si:** Tienes una lista de items similares y el orden importa
- **Usa OBJETO si:** Tienes datos con propiedades significativas, independientemente del orden
- **Usa ARRAY DE OBJETOS si:** Tienes múltiples conjuntos de datos relacionados

---

## Ejercicio 30: Eventos en JavaScript

### Análisis del código:
```javascript
boton.addEventListener("click", function () {
  console.log("El usuario hizo clic");
});
```

### ¿Qué elemento escucha el evento?
El **botón** (elemento HTML con id="btn"). Específicamente el elemento referenciado en la variable `boton`.

### ¿Qué evento se está escuchando?
El evento **"click"** - se ejecuta cuando el usuario hace clic sobre el botón.

### ¿Qué acción se ejecuta?
Se ejecuta la **función callback** que imprime en consola: `"El usuario hizo clic"`

### Concepto de Eventos:

Un **evento** es cualquier acción que ocurre en la página web. Ejemplos:
- **"click"** - cuando el usuario hace clic
- **"mouseover"** - cuando el cursor pasa sobre un elemento
- **"input"** - cuando el usuario escribe en un campo de texto
- **"submit"** - cuando se envía un formulario
- **"load"** - cuando la página carga completamente
- **"keydown"** - cuando se presiona una tecla

### ¿Dónde podríamos aplicar esto en una página web o videojuego?

**Ejemplos prácticos:**

1. **Sistema de juego:**
```javascript
// Botón para iniciar juego
iniciarBtn.addEventListener("click", () => {
  abrirPantallaJuego();
  comenzarPartida();
});

// Botón para pausar
pausarBtn.addEventListener("click", () => {
  pausarJuego();
});
```

2. **Entrada de datos:**
```javascript
// Campo de búsqueda
inputBusqueda.addEventListener("input", (event) => {
  filtrarResultados(event.target.value);
});
```

3. **Control del juego:**
```javascript
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    moverJugadorArriba();
  }
  if (event.key === "ArrowDown") {
    moverJugadorAbajo();
  }
});
```

4. **Acciones del usuario:**
```javascript
// Comprar artículo en tienda
comprarBtn.addEventListener("click", () => {
  if (jugador.monedas >= precioArticulo) {
    jugador.monedas -= precioArticulo;
    agregarAlInventario(articulo);
    mostrarMensaje("Artículo comprado");
  } else {
    mostrarMensaje("No tienes suficientes monedas");
  }
});
```

5. **Guardar estado:**
```javascript
// Guardar progreso al cerrar la página
window.addEventListener("beforeunload", () => {
  guardarEnLocalStorage(estadoJuego);
});
```

### Resumen:
Los eventos son la base de la interactividad en JavaScript. Permiten que tu aplicación reaccione a las acciones del usuario. Sin eventos, los sitios web serían estáticos y sin capacidad de respuesta.
