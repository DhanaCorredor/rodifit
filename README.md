# RodiFit 🦵🔥

**Entrena fuerte. Rodillas a salvo.**

👉 **Demo:** https://rodifit.vercel.app/

RodiFit es una web app de entrenamiento para personas con lesión de rodilla que quieren seguir yendo al gimnasio y bajar de peso **sin impacto ni carga en la rodilla**. Incluye un plan de 30 días, seguro para cualquier rodilla, usando las máquinas habituales de cualquier gimnasio.

App personalizada para Esdras, que tiene las dos rodillas lesionadas y no sabía qué máquinas usar.

## Funcionalidades

- 👋 Bienvenida al abrir ("Bienvenido, Esdras") con lo que toca hoy, y una guía de "Cómo funciona" la primera vez (también en ⚙️).
- 📅 Plan de 30 días: 5 días de entrenamiento y 2 de descanso por semana, con progresión de series y de minutos de cardio.
- 🏋️ Sesión guiada por día: un ejercicio a la vez, con fotos de inicio y final del movimiento, máquina, series y repeticiones, y consejos.
- 🚫 Solo ejercicios en los que la rodilla casi no se mueve ni recibe impacto.
- 🔥 Cardio para quemar grasa: bicicleta, cuerdas de batalla sentado y cardio de brazos.
- ✅ Todo se guarda solo en el navegador (`localStorage`): días hechos, sesión en curso (ejercicio y series), peso y kg de cada máquina.
- ⏱ Duración de la sesión ajustable (45 min, 1 h o 1 h 20): cambia las series y los minutos de cardio.
- 🔄 Botón "Cambiar" para usar una alternativa (mismo músculo, segura para la rodilla) si no hay esa máquina; se recuerda para los próximos días.
- 🏋️ Peso por ejercicio con el de la última vez a la vista.
- 🦵 Al terminar la sesión: "¿cómo se sintió la rodilla?". Si un ejercicio dolió, se cambia por una alternativa; con dolor 2 sesiones seguidas o hinchazón/bloqueo, recomienda consultar a un profesional.
- ⚙️ Rueda de configuración: cambiar fecha o peso, reiniciar el mes o empezar desde cero.
- 📱 Diseño mobile-first, negro y naranja.

## Tecnología

HTML, CSS y JavaScript puro. Sin frameworks, sin dependencias, sin build ni backend.

## Estructura

```
├── index.html              # Pantallas (bienvenida, cómo funciona, inicio, plan, sesión)
├── css/
│   └── styles.css          # Estilos y tema
├── js/
│   ├── data.js             # Ejercicios, rutina semanal y fotos
│   └── app.js              # Navegación, generación del plan y sesiones
└── assets/img/exercises/   # Fotos de inicio (0.jpg) y final (1.jpg) de cada ejercicio
```

### Cómo añadir un ejercicio
1. Añádelo a `EX` en `js/data.js` (nombre, músculos, máquina, consejo y repeticiones).
2. Inclúyelo en algún día de `DAYS`.
3. Pon sus fotos en `assets/img/exercises/<Nombre>/0.jpg` y `1.jpg` y regístralas en `PH`.

## Ejecutar en local

Abre `index.html` en el navegador. También puedes usar un servidor local:

```bash
npx serve .
```

## Despliegue

Es un sitio estático: en Vercel, importa el repositorio y pulsa **Deploy** sin cambiar ninguna configuración.

## Créditos

Las fotos de los ejercicios vienen de [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (dominio público).

## Aviso

RodiFit no sustituye el consejo de un médico o fisioterapeuta. Antes de empezar cualquier plan de ejercicio con una lesión, consúltalo con un profesional.
