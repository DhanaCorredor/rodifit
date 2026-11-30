// Datos: ejercicios, rutina semanal y fotos
// Todos los ejercicios: 0 impacto en la rodilla y la rodilla casi quieta.
const EX={
 gluteo:{n:'Hip thrust en máquina',mu:'Glúteo mayor, femoral',m:'Máquina de hip thrust o barra apoyado en un banco',t:'Empuja con los talones y aprieta el glúteo arriba 1 segundo.',r:'12'},
 abd:{n:'Abductor',mu:'Glúteo medio, abductores',m:'Máquina de abductores (abrir piernas)',t:'Movimiento lento, sin rebotes.',r:'15'},
 add:{n:'Aductor',mu:'Aductores (interior del muslo)',m:'Máquina de aductores (cerrar piernas)',t:'Rango cómodo, no fuerces la apertura.',r:'15'},
 rdl:{n:'Peso muerto rumano con mancuernas',mu:'Femoral, glúteo, zona lumbar',m:'Mancuernas',t:'Rodillas un poco flexionadas y quietas. Baja con la espalda recta.',r:'10'},
 gemelo:{n:'Gemelo sentado',mu:'Sóleo y gemelos',m:'Máquina de gemelos sentado',t:'Sube y baja despacio solo con el tobillo.',r:'15'},
 puente:{n:'Puente de glúteo en el suelo',mu:'Glúteo, femoral, core',m:'Esterilla',t:'Pies cerca del culo, sube la cadera sin arquear la espalda.',r:'15'},
 chest:{n:'Press de pecho en máquina',mu:'Pectoral, tríceps, hombro frontal',m:'Chest press',t:'Agarres a la altura del pecho. Espalda pegada al respaldo.',r:'10'},
 jalon:{n:'Jalón al pecho',mu:'Dorsal ancho, bíceps, romboides',m:'Máquina de jalón / polea alta',t:'Lleva la barra al pecho, no detrás de la nuca.',r:'10'},
 remo:{n:'Remo sentado en máquina',mu:'Espalda media (romboides, trapecio), dorsal, bíceps',m:'Máquina de remo con apoyo en el pecho',t:'Saca el pecho y junta las escápulas.',r:'10'},
 hombro:{n:'Press de hombro en máquina',mu:'Deltoides (hombro), tríceps',m:'Shoulder press (sentado)',t:'Siempre sentado: así no cargas las rodillas.',r:'10'},
 pec:{n:'Aperturas en pec deck',mu:'Pectoral',m:'Pec deck / butterfly',t:'Codos ligeramente flexionados.',r:'12'},
 biceps:{n:'Curl de bíceps en polea',mu:'Bíceps, antebrazo',m:'Polea baja',t:'Codos pegados al cuerpo.',r:'12'},
 triceps:{n:'Extensión de tríceps en polea',mu:'Tríceps',m:'Polea alta con cuerda',t:'Solo se mueve el antebrazo.',r:'12'},
 face:{n:'Face pull',mu:'Hombro posterior, trapecio, manguito rotador',m:'Polea alta con cuerda',t:'Tira hacia la cara abriendo los codos. Bueno para la postura.',r:'15'},
 plancha:{n:'Plancha',mu:'Abdomen, core, hombros',m:'Esterilla',t:'Cuerpo recto, aprieta abdomen y glúteo.',r:'30 s'},
 crunch:{n:'Crunch en máquina abdominal',mu:'Abdomen (recto abdominal)',m:'Máquina de abdominales',t:'Exhala al subir, sin tirar del cuello.',r:'15'},
 bici:{n:'Bicicleta estática',mu:'Cardio: cuádriceps, glúteo, corazón',m:'Bici estática o reclinada',t:'Sillín alto: la rodilla casi estirada abajo. Resistencia baja-media.',r:''},
 cuerdas:{n:'Cuerdas de batalla (sentado)',mu:'Cardio: hombros, brazos, core',m:'Cuerdas de batalla (zona funcional)',t:'Siéntate en un banco para no cargar las rodillas. 30 s a tope y 30 s de descanso.',r:'10 × 30 s'},
 circulos:{n:'Círculos de brazos rápidos',mu:'Cardio: hombros',m:'Sin material (de pie o sentado)',t:'Brazos estirados, círculos pequeños y rápidos. Cambia de sentido a mitad.',r:'4 × 45 s'}
};
const DAYS={
 pierna:{n:'Pierna y core 🦵',e:['gluteo','rdl','abd','add','gemelo','plancha','bici']},
 torso:{n:'Torso 💪',e:['chest','jalon','remo','hombro','pec','biceps','triceps','face','bici']},
 pierna2:{n:'Glúteo, femoral y core 🍑',e:['puente','gluteo','rdl','abd','crunch','plancha','bici']},
 cardio:{n:'Cardio sin impacto 🚴',e:['bici','cuerdas','circulos','crunch']},
 rest:{n:'Descanso 😴',e:[]}
};
const WEEK=['pierna','torso','cardio','pierna2','torso','rest','rest'];
// Fotos reales (inicio/final) de free-exercise-db, dominio público
const IMG='assets/img/exercises/';
const PH={gluteo:'Barbell_Hip_Thrust',abd:'Thigh_Abductor',add:'Thigh_Adductor',rdl:'Stiff-Legged_Dumbbell_Deadlift',gemelo:'Seated_Calf_Raise',puente:'Butt_Lift_Bridge',chest:'Leverage_Chest_Press',jalon:'Wide-Grip_Lat_Pulldown',remo:'Seated_Cable_Rows',hombro:'Leverage_Shoulder_Press',pec:'Butterfly',biceps:'Standing_Biceps_Cable_Curl',triceps:'Triceps_Pushdown_-_Rope_Attachment',face:'Face_Pull',plancha:'Plank',crunch:'Ab_Crunch_Machine',bici:'Bicycling_Stationary',cuerdas:'Battling_Ropes',circulos:'Arm_Circles'};
// Frases de motivación al terminar una sesión (una distinta cada día)
const FRASES=[
 '¡Vamos mi negro, te estás poniendo divino! 🔥',
 'Tus rodillas están crujientes como tú 😂🦵',
 'Esdras, queremos ver esas tetas cuadradas jajajaj 💪😂',
 'Cree en ti mismo mmgvo, vive el proceso, disfruta tu caos mientras te estás poniendo divino ✨',
 'Cada sesión cuenta. Hoy has sumado una más 💪',
 'Tus rodillas te dan las gracias. Tu cuerpo también 🙌',
 'No hace falta saltar para avanzar. Lo estás demostrando 🔥',
 'Lo difícil era venir. Y has venido 👏',
 'Un día más fuerte que ayer 💥',
 'La constancia gana a la intensidad. Sigue así 🐢➡️🏆',
 'Hoy entrenaste cuando podías poner excusas. Eso es carácter 😎',
 'Paso a paso, kilo a kilo 📉',
 'Tu yo del mes que viene te lo va a agradecer 🙏',
 'Cuidar tus rodillas también es entrenar con cabeza 🧠',
 'Esto ya no es motivación, es disciplina 🔒',
 'Sudado y orgulloso. Así se hace 💦',
 'Cada repetición te acerca a tu objetivo 🎯',
 'Descansa bien hoy: el músculo crece cuando descansas 😴',
 '¡Vamos juntos! Uno menos para terminar el mes 🤝',
 'No es suerte, es trabajo. Y lo estás haciendo 🛠️',
 'Más fuerte, más ligero, más tú ⚡',
 'Si fuera fácil, todos lo harían. Tú lo estás haciendo 🥇',
 'Bebe agua y come rico y sano: el gimnasio es solo la mitad 🥗',
 'Hoy ganaste tú, no la pereza 🛋️❌',
 'Tus rodillas y tú, cada día más fuertes 🦵💪'
];
