// Datos: lesiones, ejercicios, rutina semanal y fotos
const INJ={
  menisco:{n:'Menisco',d:'Dolor al girar o agacharte'},
  lca:{n:'Ligamento cruzado (LCA)',d:'Rodilla inestable o operada'},
  rotula:{n:'Dolor de rótula',d:'Duele al subir escaleras o estar sentado mucho'},
  tendon:{n:'Tendinitis rotuliana',d:'Dolor justo debajo de la rótula'},
  artrosis:{n:'Artrosis / desgaste',d:'Rigidez y dolor con el uso'},
  general:{n:'No lo sé / dolor general',d:'Plan seguro para cualquier rodilla'}
};
// Todos los ejercicios: 0 impacto en la rodilla. x = lesiones a las que NO se recomienda.
const EX={
 prensa:{n:'Prensa de piernas (rango corto)',m:'Máquina de prensa inclinada',t:'Pies altos en la plataforma. No bajes de 90°. Pon los topes de seguridad.',r:'12',x:[]},
 curl:{n:'Curl femoral sentado',m:'Máquina de curl femoral',t:'Ajusta el respaldo para que la rodilla quede alineada con el eje de la máquina.',r:'12',x:[]},
 gluteo:{n:'Hip thrust en máquina',m:'Máquina de hip thrust o barra apoyado en un banco',t:'Empuja con los talones y aprieta el glúteo arriba 1 segundo.',r:'12',x:[]},
 abd:{n:'Abductor',m:'Máquina de abductores (abrir piernas)',t:'Movimiento lento, sin rebotes.',r:'15',x:[]},
 add:{n:'Aductor',m:'Máquina de aductores (cerrar piernas)',t:'Rango cómodo, no fuerces la apertura.',r:'15',x:['menisco']},
 ext:{n:'Extensión de cuádriceps (rango parcial)',m:'Máquina de extensión de piernas',t:'Peso ligero. Solo la mitad final del movimiento.',r:'12',x:['lca','rotula']},
 isoExt:{n:'Isométrico en extensión de cuádriceps',m:'Máquina de extensión de piernas',t:'Rodilla a 60°, empuja y aguanta 30-45 s. Suele calmar el tendón.',r:'4×40 s',x:['lca','rotula','menisco','artrosis','general']},
 rdl:{n:'Peso muerto rumano con mancuernas',m:'Mancuernas',t:'Rodillas un poco flexionadas y quietas. Baja con la espalda recta.',r:'10',x:[]},
 gemelo:{n:'Gemelo sentado',m:'Máquina de gemelos sentado',t:'Sube y baja despacio solo con el tobillo.',r:'15',x:[]},
 puente:{n:'Puente de glúteo en el suelo',m:'Esterilla',t:'Pies cerca del culo, sube la cadera sin arquear la espalda.',r:'15',x:[]},
 chest:{n:'Press de pecho en máquina',m:'Chest press',t:'Agarres a la altura del pecho. Espalda pegada al respaldo.',r:'10',x:[]},
 jalon:{n:'Jalón al pecho',m:'Máquina de jalón / polea alta',t:'Lleva la barra al pecho, no detrás de la nuca.',r:'10',x:[]},
 remo:{n:'Remo sentado en máquina',m:'Máquina de remo con apoyo en el pecho',t:'Saca el pecho y junta las escápulas.',r:'10',x:[]},
 hombro:{n:'Press de hombro en máquina',m:'Shoulder press (sentado)',t:'Siempre sentado: así no cargas las rodillas.',r:'10',x:[]},
 pec:{n:'Aperturas en pec deck',m:'Pec deck / butterfly',t:'Codos ligeramente flexionados.',r:'12',x:[]},
 biceps:{n:'Curl de bíceps en polea',m:'Polea baja',t:'Codos pegados al cuerpo.',r:'12',x:[]},
 triceps:{n:'Extensión de tríceps en polea',m:'Polea alta con cuerda',t:'Solo se mueve el antebrazo.',r:'12',x:[]},
 face:{n:'Face pull',m:'Polea alta con cuerda',t:'Tira hacia la cara abriendo los codos. Bueno para la postura.',r:'15',x:[]},
 plancha:{n:'Plancha',m:'Esterilla',t:'Cuerpo recto, aprieta abdomen y glúteo.',r:'30 s',x:[]},
 crunch:{n:'Crunch en máquina abdominal',m:'Máquina de abdominales',t:'Exhala al subir, sin tirar del cuello.',r:'15',x:[]},
 bici:{n:'Bicicleta estática',m:'Bici estática o reclinada',t:'Sillín alto: la rodilla casi estirada abajo. Resistencia baja-media.',r:'',x:[]},
 cuerdas:{n:'Cuerdas de batalla (sentado)',m:'Cuerdas de batalla (zona funcional)',t:'Siéntate en un banco para no cargar las rodillas. 30 s a tope y 30 s de descanso.',r:'10 × 30 s',x:[]},
 circulos:{n:'Círculos de brazos rápidos',m:'Sin material (de pie o sentado)',t:'Brazos estirados, círculos pequeños y rápidos. Cambia de sentido a mitad.',r:'4 × 45 s',x:[]},
 eliptica:{n:'Elíptica',m:'Elíptica',t:'Ritmo suave, sin resistencia alta.',r:'',x:['rotula']}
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
const PH={prensa:'Leg_Press',curl:'Seated_Leg_Curl',gluteo:'Barbell_Hip_Thrust',abd:'Thigh_Abductor',add:'Thigh_Adductor',ext:'Leg_Extensions',isoExt:'Leg_Extensions',rdl:'Stiff-Legged_Dumbbell_Deadlift',gemelo:'Seated_Calf_Raise',puente:'Butt_Lift_Bridge',chest:'Leverage_Chest_Press',jalon:'Wide-Grip_Lat_Pulldown',remo:'Seated_Cable_Rows',hombro:'Leverage_Shoulder_Press',pec:'Butterfly',biceps:'Standing_Biceps_Cable_Curl',triceps:'Triceps_Pushdown_-_Rope_Attachment',face:'Face_Pull',plancha:'Plank',crunch:'Ab_Crunch_Machine',bici:'Bicycling_Stationary',eliptica:'Elliptical_Trainer',cuerdas:'Battling_Ropes',circulos:'Arm_Circles'};
