# RodiFit 🦵🔥

**Entrena fuerte. Rodillas a salvo.**

👉 **Demo:** https://rodifit.vercel.app/

RodiFit es una web app de entrenamiento para personas con lesión de rodilla que quieren seguir yendo al gimnasio y bajar de peso **sin impacto ni carga en la rodilla**. Genera un plan de 30 días adaptado al tipo de lesión, usando las máquinas habituales de un gimnasio tipo Basic-Fit.

Nació como un regalo para un amigo con las rodillas lesionadas que no sabía qué máquinas usar.

## Funcionalidades

- 🎁 Pantalla de bienvenida personalizada (regalo).
- 🩹 Selección del tipo de lesión: menisco, LCA, rótula, tendinitis rotuliana, artrosis o general.
- 📅 Plan de 30 días: 5 días de entrenamiento y 2 de descanso por semana, con progresión de series y de minutos de cardio.
- 🏋️ Sesión guiada por día: un ejercicio a la vez, con fotos de inicio y final del movimiento, máquina, series y repeticiones, y consejos.
- 🚫 Solo ejercicios en los que la rodilla casi no se mueve ni recibe impacto; los ejercicios se filtran también según la lesión.
- 🔥 Cardio para quemar grasa: bicicleta, cuerdas de batalla sentado y cardio de brazos.
- ✅ Progreso guardado en el navegador (`localStorage`).
- 📱 Diseño mobile-first, negro y naranja.

## Tecnología

HTML, CSS y JavaScript puro. Sin frameworks, sin dependencias, sin build ni backend.

## Estructura

```
├── index.html              # Pantallas (regalo, inicio, lesión, plan, sesión)
├── css/
│   └── styles.css          # Estilos y tema
├── js/
│   ├── data.js             # Lesiones, ejercicios, rutina semanal y fotos
│   └── app.js              # Navegación, generación del plan y sesiones
└── assets/img/exercises/   # Fotos de inicio (0.jpg) y final (1.jpg) de cada ejercicio
```

### Cómo añadir un ejercicio
1. Añádelo a `EX` en `js/data.js` (nombre, máquina, consejo, repeticiones y lesiones excluidas en `x`).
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
