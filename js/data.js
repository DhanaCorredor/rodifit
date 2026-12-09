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
// Alternativas (por si en el gym no hay esa máquina). Mismos músculos, 0 impacto,
// sin flexión profunda, sin arrodillarse y sin carga pesada sobre la columna.
// Las que no tienen foto muestran la máquina que hay que buscar.
Object.assign(EX,{
 hipbanco:{n:'Hip thrust con mancuerna en banco',mu:'Glúteo mayor, femoral',m:'Banco plano + mancuerna o barra',t:'Espalda alta en el banco, mancuerna sobre la cadera. Empuja con los talones.',r:'12'},
 pullthrough:{n:'Pull-through en polea',mu:'Glúteo, femoral',m:'Polea baja con cuerda',t:'De espaldas a la polea, cuerda entre las piernas. Lleva la cadera atrás con las rodillas quietas y sube apretando glúteo.',r:'12'},
 hiper45:{n:'Hiperextensión en banco 45°',mu:'Femoral, glúteo, zona lumbar',m:'Banco de hiperextensiones (45°)',t:'Rodillas estiradas y quietas. Baja despacio y sube hasta alinear el cuerpo, sin pasarte.',r:'12'},
 abdbanda:{n:'Abducción sentado con banda',mu:'Glúteo medio, abductores',m:'Banda elástica (minibanda) y un banco',t:'Banda por encima de las rodillas. Abre las piernas despacio y vuelve controlando.',r:'20'},
 addbalon:{n:'Aducción sentado con balón',mu:'Aductores (interior del muslo)',m:'Balón o esterilla doblada y un banco',t:'Aprieta el balón entre las rodillas 5 segundos y suelta.',r:'12'},
 gemprensa:{n:'Gemelo en prensa',mu:'Gemelos y sóleo',m:'Prensa de piernas',t:'Piernas casi estiradas y quietas. Solo empuja con la punta de los pies. Pon los seguros.',r:'15'},
 pressmanc:{n:'Press de pecho con mancuernas en banco',mu:'Pectoral, tríceps, hombro frontal',m:'Banco plano + mancuernas',t:'Pies apoyados en el suelo. Baja hasta la altura del pecho.',r:'10'},
 pressmulti:{n:'Press de banca en multipower',mu:'Pectoral, tríceps, hombro frontal',m:'Multipower (máquina Smith) + banco',t:'Baja la barra al pecho controlando. Pon los topes de seguridad.',r:'10'},
 jalonv:{n:'Jalón con agarre estrecho',mu:'Dorsal ancho, bíceps',m:'Polea alta con triángulo',t:'Saca el pecho y lleva el triángulo al esternón.',r:'10'},
 remopolea:{n:'Remo en polea baja sentado',mu:'Espalda media, dorsal, bíceps',m:'Polea baja con triángulo',t:'Rodillas un poco flexionadas y quietas. Tira con la espalda, no con el cuerpo.',r:'10'},
 remoinc:{n:'Remo con mancuernas en banco inclinado',mu:'Espalda media, dorsal, bíceps',m:'Banco inclinado + mancuernas',t:'Pecho apoyado en el banco y pies en el suelo. Junta las escápulas.',r:'10'},
 hombromanc:{n:'Press de hombro con mancuernas sentado',mu:'Deltoides (hombro), tríceps',m:'Banco con respaldo + mancuernas',t:'Espalda pegada al respaldo. No bloquees los codos arriba.',r:'10'},
 laterales:{n:'Elevaciones laterales sentado',mu:'Deltoides lateral',m:'Mancuernas + banco',t:'Sube hasta la altura de los hombros, codos un poco flexionados.',r:'12'},
 cruce:{n:'Cruce de poleas',mu:'Pectoral',m:'Dos poleas altas',t:'Pies firmes, sin girar. Junta las manos delante del pecho.',r:'12'},
 apermanc:{n:'Aperturas con mancuernas en banco',mu:'Pectoral',m:'Banco plano + mancuernas',t:'Codos ligeramente flexionados. Baja sin pasarte del hombro.',r:'12'},
 curlmanc:{n:'Curl de bíceps con mancuernas sentado',mu:'Bíceps, antebrazo',m:'Mancuernas + banco',t:'Espalda apoyada, sin balancear.',r:'12'},
 curlmaq:{n:'Curl en máquina o banco Scott',mu:'Bíceps',m:'Máquina de bíceps / banco Scott',t:'Brazos bien apoyados. Baja despacio.',r:'12'},
 tribarra:{n:'Extensión de tríceps con barra en polea',mu:'Tríceps',m:'Polea alta con barra',t:'Codos pegados al cuerpo. Solo se mueve el antebrazo.',r:'12'},
 frances:{n:'Press francés con mancuerna tumbado',mu:'Tríceps',m:'Banco plano + mancuerna',t:'Codos apuntando al techo. Baja la mancuerna detrás de la cabeza despacio.',r:'12'},
 pajaro:{n:'Pájaros en pec deck inverso',mu:'Hombro posterior, trapecio',m:'Pec deck sentado mirando al respaldo',t:'Abre los brazos juntando las escápulas.',r:'15'},
 pajaromanc:{n:'Pájaros con mancuernas en banco inclinado',mu:'Hombro posterior, trapecio',m:'Banco inclinado + mancuernas ligeras',t:'Pecho apoyado. Abre los brazos en cruz, sin impulso.',r:'15'},
 deadbug:{n:'Dead bug',mu:'Abdomen, core',m:'Esterilla',t:'Tumbado boca arriba. Estira brazo y pierna contrarios sin despegar la zona lumbar.',r:'10'},
 crunchsuelo:{n:'Crunch en el suelo',mu:'Abdomen (recto abdominal)',m:'Esterilla',t:'Pies apoyados. Sube solo los hombros, sin tirar del cuello.',r:'15'},
 eliptica:{n:'Elíptica',mu:'Cardio: piernas, glúteo, corazón',m:'Elíptica',t:'Zancada corta y resistencia baja. Si notas la rodilla, cambia a bici.',r:''},
 ergobrazos:{n:'Ergómetro de brazos',mu:'Cardio: hombros, brazos, corazón',m:'Ergómetro de brazos (bici de manos)',t:'Sentado. Ritmo constante, cambia de sentido a mitad.',r:''}
});
const ALT={
 gluteo:['hipbanco','puente','pullthrough'],rdl:['pullthrough','hiper45'],abd:['abdbanda'],add:['addbalon'],gemelo:['gemprensa'],
 puente:['gluteo','hipbanco'],chest:['pressmanc','pressmulti'],jalon:['jalonv','remopolea'],remo:['remopolea','remoinc'],
 hombro:['hombromanc','laterales'],pec:['cruce','apermanc'],biceps:['curlmanc','curlmaq'],triceps:['tribarra','frances'],
 face:['pajaro','pajaromanc'],plancha:['deadbug','crunchsuelo'],crunch:['crunchsuelo','deadbug'],
 bici:['eliptica','ergobrazos'],cuerdas:['ergobrazos','circulos'],circulos:['ergobrazos','cuerdas']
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

// Fotos de las alternativas (abdbanda, addbalon y ergobrazos no tienen: se muestra la máquina a buscar)
Object.assign(PH,{hipbanco:'Barbell_Hip_Thrust',pullthrough:'Pull_Through',hiper45:'Hyperextensions_Back_Extensions',gemprensa:'Calf_Press_On_The_Leg_Press_Machine',pressmanc:'Dumbbell_Bench_Press',pressmulti:'Smith_Machine_Bench_Press',jalonv:'V-Bar_Pulldown',remopolea:'Seated_Cable_Rows',remoinc:'Dumbbell_Incline_Row',hombromanc:'Seated_Dumbbell_Press',laterales:'Seated_Side_Lateral_Raise',cruce:'Cable_Crossover',apermanc:'Dumbbell_Flyes',curlmanc:'Seated_Dumbbell_Curl',curlmaq:'Machine_Preacher_Curls',tribarra:'Triceps_Pushdown',frances:'Lying_Dumbbell_Tricep_Extension',pajaro:'Reverse_Machine_Flyes',pajaromanc:'Dumbbell_Lying_Rear_Lateral_Raise',deadbug:'Dead_Bug',crunchsuelo:'Crunches',eliptica:'Elliptical_Trainer'});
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
