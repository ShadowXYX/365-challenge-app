/**
 * CHALLENGES DATABASE
 * ===================
 * Pool de 100 retos diversos que rotan cíclicamente
 * El reto del día se selecciona con: dayNumber % CHALLENGES.length
 */

export const CHALLENGES = [
  {
    id: 1,
    type: 'logic',
    difficulty: 'easy',
    question: '¿Cuántas veces puedes restar 10 de 100?',
    hint: 'Piensa literalmente en la pregunta...',
    answer: '1',
    explanation: 'Solo una vez. Después de restar 10, tienes 90, no 100.'
  },
  {
    id: 2,
    type: 'math',
    difficulty: 'easy',
    question: 'Si tienes 3 manzanas y quitas 2, ¿cuántas manzanas TIENES?',
    answer: '2',
    explanation: 'Tienes las 2 que quitaste. La pregunta no es cuántas quedan, sino cuántas tienes.'
  },
  {
    id: 3,
    type: 'riddle',
    difficulty: 'medium',
    question: '¿Qué tiene cuatro patas por la mañana, dos al mediodía y tres por la noche?',
    hint: 'Es el enigma de la Esfinge...',
    answer: 'el hombre',
    explanation: 'El ser humano: gatea (4 patas) de bebé, camina (2 patas) de adulto, y usa bastón (3 patas) de anciano.'
  },
  {
    id: 4,
    type: 'pattern',
    difficulty: 'easy',
    question: '2, 4, 8, 16, 32, ¿?',
    answer: '64',
    explanation: 'Cada número es el doble del anterior (potencias de 2).'
  },
  {
    id: 5,
    type: 'logic',
    difficulty: 'hard',
    question: 'Un padre y un hijo tienen un accidente. El padre muere. El niño es llevado al hospital y el cirujano dice: "No puedo operarlo, es mi hijo". ¿Cómo es posible?',
    hint: 'No asumas género...',
    answer: 'es su madre',
    explanation: 'El cirujano es su madre. Este acertijo desafía estereotipos de género.'
  },
  {
    id: 6,
    type: 'wordplay',
    difficulty: 'easy',
    question: '¿Qué palabra se escribe incorrectamente en todos los diccionarios?',
    answer: 'incorrectamente',
    explanation: 'La palabra "incorrectamente" se escribe incorrectamente en todos los diccionarios... porque así es como se escribe.'
  },
  {
    id: 7,
    type: 'math',
    difficulty: 'medium',
    question: 'Si un ladrillo pesa 1 kg más medio ladrillo, ¿cuánto pesa un ladrillo completo?',
    answer: '2',
    explanation: 'Si x = 1 + x/2, entonces x/2 = 1, por lo tanto x = 2 kg.'
  },
  {
    id: 8,
    type: 'logic',
    difficulty: 'easy',
    question: '¿Qué es tan frágil que con solo decir su nombre lo rompes?',
    answer: 'silencio',
    explanation: 'El silencio. Al pronunciar la palabra "silencio", rompes el silencio.'
  },
  {
    id: 9,
    type: 'pattern',
    difficulty: 'medium',
    question: '1, 1, 2, 3, 5, 8, 13, ¿?',
    answer: '21',
    explanation: 'Secuencia de Fibonacci: cada número es la suma de los dos anteriores.'
  },
  {
    id: 10,
    type: 'riddle',
    difficulty: 'medium',
    question: 'Tiene llaves pero no abre puertas. Tiene espacio pero no hay habitación. Puedes entrar pero no puedes salir. ¿Qué es?',
    answer: 'teclado',
    explanation: 'Un teclado de computadora tiene teclas (llaves), barra espaciadora (espacio) y tecla Enter.'
  },
  {
    id: 11,
    type: 'logic',
    difficulty: 'hard',
    question: 'Tres interruptores fuera de una habitación controlan tres bombillas dentro. No puedes ver las bombillas desde fuera. ¿Cómo determinas qué interruptor controla qué bombilla con solo una visita a la habitación?',
    hint: 'Las bombillas generan calor...',
    answer: 'encender primer interruptor',
    explanation: 'Enciende el primer interruptor por 5 minutos, apágalo, enciende el segundo y entra. La bombilla encendida es del segundo interruptor, la caliente es del primero, la fría del tercero.'
  },
  {
    id: 12,
    type: 'math',
    difficulty: 'easy',
    question: '¿Cuántos meses del año tienen 28 días?',
    answer: '12',
    explanation: 'Todos los meses tienen 28 días (o más). La pregunta no es cuántos tienen SOLO 28 días.'
  },
  {
    id: 13,
    type: 'wordplay',
    difficulty: 'medium',
    question: 'Soy un número impar. Si me quitas una letra, me vuelvo par. ¿Qué número soy?',
    answer: 'siete',
    explanation: 'SIETE → Si quitas la "S", queda "iete" que no tiene sentido, pero en inglés: SEVEN → EVEN (par).'
  },
  {
    id: 14,
    type: 'logic',
    difficulty: 'easy',
    question: 'Si el tío de tu tío no es tu tío, ¿qué es de ti?',
    answer: 'padre',
    explanation: 'Es tu padre. El tío de tu tío podría ser tu abuelo o tu padre.'
  },
  {
    id: 15,
    type: 'riddle',
    difficulty: 'hard',
    question: 'Cuanto más de mí hay, menos ves. ¿Qué soy?',
    answer: 'oscuridad',
    explanation: 'La oscuridad. Cuanta más oscuridad, menos visibilidad tienes.'
  },
  {
    id: 16,
    type: 'math',
    difficulty: 'medium',
    question: 'Si 5 gatos atrapan 5 ratones en 5 minutos, ¿cuántos gatos necesitas para atrapar 100 ratones en 100 minutos?',
    answer: '5',
    explanation: 'La tasa es 1 ratón por gato cada 5 minutos. En 100 minutos, 5 gatos atrapan 100 ratones.'
  },
  {
    id: 17,
    type: 'pattern',
    difficulty: 'easy',
    question: 'L, M, M, J, V, S, ¿?',
    answer: 'd',
    explanation: 'Días de la semana: Lunes, Martes, Miércoles, Jueves, Viernes, Sábado, Domingo.'
  },
  {
    id: 18,
    type: 'logic',
    difficulty: 'medium',
    question: 'Tienes una vela de 1 hora y otra de 2 horas. ¿Cómo mides exactamente 45 minutos?',
    hint: 'Puedes encender desde ambos extremos...',
    answer: 'encender dos extremos',
    explanation: 'Enciende la vela de 1h por ambos extremos (30 min) y la de 2h por un extremo. Cuando se apague la primera, enciende el otro extremo de la segunda (15 min). Total: 45 min.'
  },
  {
    id: 19,
    type: 'riddle',
    difficulty: 'easy',
    question: '¿Qué tiene ojo pero no puede ver?',
    answer: 'aguja',
    explanation: 'Una aguja tiene ojo (donde pasa el hilo) pero no puede ver.'
  },
  {
    id: 20,
    type: 'wordplay',
    difficulty: 'hard',
    question: '¿Qué palabra contiene todas las vocales en orden?',
    answer: 'ayuntamiento',
    explanation: 'Ayuntamiento: a-y-u-n-t-a-m-i-e-n-t-o (tiene A, E, I, O, U).'
  },
  {
    id: 21,
    type: 'math',
    difficulty: 'easy',
    question: 'Divide 30 por 1/2 y súmale 10. ¿Cuánto es?',
    answer: '70',
    explanation: '30 dividido por 1/2 es 30 × 2 = 60. Más 10 = 70. (No es 25!)'
  },
  {
    id: 22,
    type: 'logic',
    difficulty: 'hard',
    question: 'Tres cajas: una con solo manzanas, una con solo naranjas, una mixta. Todas las etiquetas están mal. ¿Cuántas frutas mínimo debes sacar para etiquetar correctamente todas las cajas?',
    answer: '1',
    explanation: 'Saca una fruta de la caja "mixta" (que está mal etiquetada). Si es manzana, esa caja tiene solo manzanas. Las otras dos puedes deducirlas.'
  },
  {
    id: 23,
    type: 'pattern',
    difficulty: 'medium',
    question: 'E, F, M, A, M, J, J, ¿?',
    answer: 'a',
    explanation: 'Primeras letras de los meses: Enero, Febrero, Marzo, Abril, Mayo, Junio, Julio, Agosto.'
  },
  {
    id: 24,
    type: 'riddle',
    difficulty: 'medium',
    question: 'Vuelo sin alas, lloro sin ojos. Donde quiera que voy, la oscuridad huye. ¿Qué soy?',
    answer: 'nube',
    explanation: 'Una nube: vuela sin alas, llora (lluvia) sin ojos, y trae sombra que huye cuando se mueve.'
  },
  {
    id: 25,
    type: 'logic',
    difficulty: 'easy',
    question: 'Si hay 3 manzanas y tomas 2, ¿cuántas manzanas tienes?',
    answer: '2',
    explanation: 'Tienes 2 manzanas, las que tomaste. Esta es una variante del reto #2.'
  },
  {
    id: 26,
    type: 'math',
    difficulty: 'medium',
    question: 'Un tren eléctrico va de norte a sur. El viento sopla de este a oeste. ¿Hacia dónde va el humo?',
    answer: 'no hay humo',
    explanation: 'Es un tren ELÉCTRICO, no produce humo.'
  },
  {
    id: 27,
    type: 'wordplay',
    difficulty: 'easy',
    question: '¿Qué empieza con E, termina con E, y contiene solo una letra?',
    answer: 'sobre',
    explanation: 'Un sobre (envelope en inglés). Empieza y termina con E y contiene una letra (carta).'
  },
  {
    id: 28,
    type: 'logic',
    difficulty: 'hard',
    question: 'Un hombre vive en el piso 20. Cada día toma el ascensor hasta planta baja. Al volver, toma el ascensor al piso 15 y sube caminando el resto. ¿Por qué?',
    hint: 'Tiene que ver con su estatura...',
    answer: 'es bajo',
    explanation: 'Es de baja estatura y solo alcanza el botón del piso 15. (A menos que haya alguien más o llueva y use paraguas).'
  },
  {
    id: 29,
    type: 'riddle',
    difficulty: 'medium',
    question: '¿Qué objeto tiene cabeza y cola, pero no tiene cuerpo?',
    answer: 'moneda',
    explanation: 'Una moneda tiene cara (cabeza) y cruz (cola), pero no tiene cuerpo.'
  },
  {
    id: 30,
    type: 'pattern',
    difficulty: 'hard',
    question: '2, 3, 5, 7, 11, 13, ¿?',
    answer: '17',
    explanation: 'Números primos en secuencia.'
  },
  {
    id: 31,
    type: 'math',
    difficulty: 'easy',
    question: 'Dos padres y dos hijos van de pesca. Cada uno pesca un pez. En total pescaron 3 peces. ¿Cómo es posible?',
    answer: 'abuelo padre hijo',
    explanation: 'Eran tres personas: abuelo, padre e hijo. El padre es hijo del abuelo y padre del niño.'
  },
  {
    id: 32,
    type: 'logic',
    difficulty: 'medium',
    question: 'Si un doctor te da 3 pastillas y dice que tomes una cada media hora, ¿cuánto tiempo durarán las pastillas?',
    answer: '1',
    explanation: '1 hora. Tomas la primera ahora (0:00), la segunda a los 30 min, la tercera a los 60 min.'
  },
  {
    id: 33,
    type: 'wordplay',
    difficulty: 'medium',
    question: '¿Qué palabra de 5 letras se vuelve más larga cuando le quitas dos letras?',
    answer: 'largo',
    explanation: 'LARGO → LARGA (paradójicamente). Aunque en realidad "larga" como sustantivo significa "más larga".'
  },
  {
    id: 34,
    type: 'riddle',
    difficulty: 'easy',
    question: '¿Qué se moja mientras seca?',
    answer: 'toalla',
    explanation: 'Una toalla. Se moja mientras seca algo.'
  },
  {
    id: 35,
    type: 'logic',
    difficulty: 'hard',
    question: 'En una carrera adelantas al segundo lugar. ¿En qué posición quedas?',
    answer: 'segundo',
    explanation: 'Segundo lugar. Si adelantas al segundo, tomas su posición.'
  },
  {
    id: 36,
    type: 'math',
    difficulty: 'medium',
    question: 'Si 1=3, 2=3, 3=5, 4=4, 5=4, entonces 6=¿?',
    hint: 'Cuenta las letras...',
    answer: '4',
    explanation: 'Es la cantidad de letras del número escrito: UNO=3, DOS=3, TRES=4, CUATRO=6... espera, recalculando: SEIS=4.'
  },
  {
    id: 37,
    type: 'pattern',
    difficulty: 'easy',
    question: '10, 20, 30, 40, ¿?',
    answer: '50',
    explanation: 'Múltiplos de 10.'
  },
  {
    id: 38,
    type: 'riddle',
    difficulty: 'medium',
    question: 'Cuanto más quitas, más grande se vuelve. ¿Qué es?',
    answer: 'agujero',
    explanation: 'Un agujero. Cuanto más tierra quitas, más grande es el agujero.'
  },
  {
    id: 39,
    type: 'logic',
    difficulty: 'easy',
    question: '¿Qué sube pero nunca baja?',
    answer: 'edad',
    explanation: 'La edad. Solo aumenta con el tiempo.'
  },
  {
    id: 40,
    type: 'wordplay',
    difficulty: 'hard',
    question: '¿Qué palabra en español tiene 5 letras pero se pronuncia como si tuviera solo una?',
    answer: 'cola',
    explanation: 'COLA se puede pronunciar como la letra "Q" (cu-o-la).'
  },
  {
    id: 41,
    type: 'math',
    difficulty: 'easy',
    question: 'Si tienes una caja de fósforos y entras en una habitación fría con una vela, lámpara de aceite y estufa de leña, ¿qué enciendes primero?',
    answer: 'fosforo',
    explanation: 'Enciendes el fósforo primero. Sin él, no puedes encender nada más.'
  },
  {
    id: 42,
    type: 'logic',
    difficulty: 'medium',
    question: 'Una niña tiene tantos hermanos como hermanas. Cada hermano tiene el doble de hermanas que hermanos. ¿Cuántos hermanos y hermanas hay?',
    answer: '4 hermanas 3 hermanos',
    explanation: '4 hermanas y 3 hermanos. Cada hermana tiene 3 hermanas y 3 hermanos. Cada hermano tiene 4 hermanas y 2 hermanos.'
  },
  {
    id: 43,
    type: 'riddle',
    difficulty: 'easy',
    question: '¿Qué tiene manos pero no puede aplaudir?',
    answer: 'reloj',
    explanation: 'Un reloj tiene manecillas (manos) pero no puede aplaudir.'
  },
  {
    id: 44,
    type: 'pattern',
    difficulty: 'medium',
    question: 'O, D, T, C, C, S, S, O, ¿?',
    answer: 'n',
    explanation: 'Uno, Dos, Tres, Cuatro, Cinco, Seis, Siete, Ocho, Nueve.'
  },
  {
    id: 45,
    type: 'logic',
    difficulty: 'hard',
    question: 'Tienes dos relojes de arena: uno de 7 minutos y otro de 4 minutos. ¿Cómo mides exactamente 9 minutos?',
    hint: 'Puedes usar ambos simultáneamente...',
    answer: 'usar ambos relojes',
    explanation: 'Pon ambos a la vez. Cuando el de 4 min se acabe (4 min), voltéalo. Cuando el de 7 se acabe (7 min), voltea el de 4 (tiene 3 min de arena). Cuando se acabe = 9 min total.'
  },
  {
    id: 46,
    type: 'math',
    difficulty: 'easy',
    question: '¿Cuántas veces aparece el número 9 del 1 al 100?',
    answer: '20',
    explanation: '20 veces: 9, 19, 29, 39, 49, 59, 69, 79, 89, 90-99 (11 veces en los 90s). Total: 20.'
  },
  {
    id: 47,
    type: 'wordplay',
    difficulty: 'medium',
    question: '¿Qué palabra pierde su significado cuando la dices en voz alta?',
    answer: 'secreto',
    explanation: 'Secreto. Si lo dices en voz alta, deja de ser secreto.'
  },
  {
    id: 48,
    type: 'riddle',
    difficulty: 'hard',
    question: 'Un hombre construye una casa rectangular. Todas las paredes miran al sur. Un oso pasa caminando. ¿De qué color es el oso?',
    hint: 'Piensa en geografía...',
    answer: 'blanco',
    explanation: 'Blanco. La casa está en el Polo Norte, por eso todas las paredes miran al sur. Los osos polares son blancos.'
  },
  {
    id: 49,
    type: 'logic',
    difficulty: 'medium',
    question: 'Si 5 máquinas hacen 5 artículos en 5 minutos, ¿cuánto tardan 100 máquinas en hacer 100 artículos?',
    answer: '5',
    explanation: '5 minutos. Cada máquina hace 1 artículo en 5 minutos, independiente del número de máquinas.'
  },
  {
    id: 50,
    type: 'pattern',
    difficulty: 'easy',
    question: '100, 90, 80, 70, ¿?',
    answer: '60',
    explanation: 'Se resta 10 cada vez.'
  },
  {
    id: 51,
    type: 'math',
    difficulty: 'hard',
    question: 'Un estanque tiene nenúfares que duplican su área cada día. Si tarda 48 días en cubrir todo el estanque, ¿cuándo cubre la mitad?',
    answer: '47',
    explanation: 'El día 47. Si se duplica cada día, el penúltimo día cubre exactamente la mitad.'
  },
  {
    id: 52,
    type: 'riddle',
    difficulty: 'easy',
    question: '¿Qué tiene cuello pero no cabeza?',
    answer: 'botella',
    explanation: 'Una botella tiene cuello pero no cabeza.'
  },
  {
    id: 53,
    type: 'logic',
    difficulty: 'medium',
    question: 'Dos hombres juegan 5 partidas de ajedrez. Cada uno gana el mismo número de partidas. ¿Cómo es posible si no hubo empates?',
    answer: 'no jugaban entre ellos',
    explanation: 'No jugaban entre ellos, sino contra otros oponentes.'
  },
  {
    id: 54,
    type: 'wordplay',
    difficulty: 'easy',
    question: '¿Qué aparece una vez en un minuto, dos veces en un momento, pero nunca en cien años?',
    answer: 'm',
    explanation: 'La letra M. minuto (1), momento (2), cien años (0).'
  },
  {
    id: 55,
    type: 'pattern',
    difficulty: 'hard',
    question: '1, 4, 9, 16, 25, ¿?',
    answer: '36',
    explanation: 'Cuadrados perfectos: 1², 2², 3², 4², 5², 6².'
  },
  {
    id: 56,
    type: 'logic',
    difficulty: 'easy',
    question: '¿Qué pesa más: un kilo de plumas o un kilo de hierro?',
    answer: 'igual',
    explanation: 'Pesan lo mismo: ambos pesan un kilo.'
  },
  {
    id: 57,
    type: 'riddle',
    difficulty: 'medium',
    question: 'Siempre corro, nunca camino. Tengo boca pero no hablo. Tengo cama pero no duermo. ¿Qué soy?',
    answer: 'rio',
    explanation: 'Un río: corre, tiene boca (desembocadura) y lecho (cama).'
  },
  {
    id: 58,
    type: 'math',
    difficulty: 'medium',
    question: 'Si 2 + 2 = pez y 3 + 3 = ocho, ¿cuánto es 7 + 7?',
    hint: 'Piensa visualmente en los números...',
    answer: 'triangulo',
    explanation: 'Visualmente, dos "2" juntos forman un pez, dos "3" forman un 8, dos "7" forman un triángulo.'
  },
  {
    id: 59,
    type: 'logic',
    difficulty: 'hard',
    question: 'Un prisionero puede elegir entre dos puertas: una lleva a la libertad, otra a la muerte. Hay dos guardias: uno siempre miente, otro siempre dice verdad. Solo puedes hacer UNA pregunta a UN guardia. ¿Qué preguntas?',
    hint: 'Pregunta sobre lo que el OTRO diría...',
    answer: 'que diria el otro',
    explanation: 'Pregunta: "¿Qué puerta me diría el otro guardia que lleva a la libertad?" Luego elige la puerta contraria a la respuesta.'
  },
  {
    id: 60,
    type: 'wordplay',
    difficulty: 'medium',
    question: '¿Qué palabra de 7 letras tiene miles de letras en ella?',
    answer: 'buzon',
    explanation: 'BUZÓN. Tiene miles de cartas (letras) dentro.'
  },
  {
    id: 61,
    type: 'pattern',
    difficulty: 'easy',
    question: '5, 10, 15, 20, ¿?',
    answer: '25',
    explanation: 'Múltiplos de 5.'
  },
  {
    id: 62,
    type: 'riddle',
    difficulty: 'hard',
    question: 'Tres doctores dicen que Bill es su hermano. Bill dice que no tiene hermanos. ¿Quién miente?',
    answer: 'nadie',
    explanation: 'Nadie miente. Los tres doctores son sus hermanas (mujeres).'
  },
  {
    id: 63,
    type: 'math',
    difficulty: 'easy',
    question: 'Si hay 12 meses y cada mes tiene 30 o 31 días excepto febrero, ¿cuántos meses tienen 30 días?',
    answer: '11',
    explanation: '11 meses. Todos los meses TIENEN 30 días (o más). Solo febrero tiene menos.'
  },
  {
    id: 64,
    type: 'logic',
    difficulty: 'medium',
    question: 'María tiene cuatro hijas. Cada hija tiene un hermano. ¿Cuántos hijos tiene María en total?',
    answer: '5',
    explanation: '5 hijos: 4 hijas y 1 hijo (el hermano de todas).'
  },
  {
    id: 65,
    type: 'wordplay',
    difficulty: 'easy',
    question: '¿Qué edificio tiene más pisos?',
    answer: 'biblioteca',
    explanation: 'Una biblioteca tiene más pisos (plantas/suelos) porque tiene muchos libros con páginas.'
  },
  {
    id: 66,
    type: 'pattern',
    difficulty: 'medium',
    question: '3, 6, 12, 24, ¿?',
    answer: '48',
    explanation: 'Cada número es el doble del anterior.'
  },
  {
    id: 67,
    type: 'riddle',
    difficulty: 'easy',
    question: '¿Qué atraviesa ciudades y montañas pero nunca se mueve?',
    answer: 'carretera',
    explanation: 'Una carretera o camino.'
  },
  {
    id: 68,
    type: 'logic',
    difficulty: 'hard',
    question: 'Hay 100 asesinos en una habitación. Matas a uno. ¿Cuántos asesinos quedan en la habitación?',
    answer: '100',
    explanation: '100. Al matar a uno, TÚ te conviertes en asesino también.'
  },
  {
    id: 69,
    type: 'math',
    difficulty: 'medium',
    question: 'Si un avión se estrella exactamente en la frontera entre España y Francia, ¿dónde entierran a los sobrevivientes?',
    answer: 'no se entierran',
    explanation: 'No se entierra a los sobrevivientes. Están vivos.'
  },
  {
    id: 70,
    type: 'wordplay',
    difficulty: 'hard',
    question: '¿Qué palabra tiene tres letras consecutivas del alfabeto?',
    answer: 'estudiar',
    explanation: 'eSTUdiar (S-T-U son consecutivas en el alfabeto).'
  },
  {
    id: 71,
    type: 'logic',
    difficulty: 'easy',
    question: 'Si 2 es compañía y 3 es multitud, ¿qué son 4 y 5?',
    answer: '9',
    explanation: '9. Es una suma simple: 4 + 5 = 9.'
  },
  {
    id: 72,
    type: 'pattern',
    difficulty: 'easy',
    question: 'Z, Y, X, W, ¿?',
    answer: 'v',
    explanation: 'Alfabeto inverso.'
  },
  {
    id: 73,
    type: 'riddle',
    difficulty: 'medium',
    question: '¿Qué es tuyo pero otros lo usan más que tú?',
    answer: 'nombre',
    explanation: 'Tu nombre. Otros lo dicen más que tú.'
  },
  {
    id: 74,
    type: 'math',
    difficulty: 'hard',
    question: 'Si compras un gallo por $5, lo vendes por $6, lo recompras por $7 y lo vendes por $8, ¿cuánta ganancia obtuviste?',
    answer: '2',
    explanation: '$2. Primera venta: +$1. Segunda venta: +$1. Total: $2.'
  },
  {
    id: 75,
    type: 'logic',
    difficulty: 'medium',
    question: 'Antes del Monte Everest, ¿cuál era la montaña más alta del mundo?',
    answer: 'everest',
    explanation: 'El Monte Everest. Solo que no se había descubierto aún.'
  },
  {
    id: 76,
    type: 'wordplay',
    difficulty: 'easy',
    question: '¿Qué tiene dientes pero no puede morder?',
    answer: 'peine',
    explanation: 'Un peine tiene dientes pero no puede morder.'
  },
  {
    id: 77,
    type: 'pattern',
    difficulty: 'hard',
    question: '1, 3, 6, 10, 15, ¿?',
    answer: '21',
    explanation: 'Números triangulares: suma acumulativa (1, 1+2, 1+2+3, etc.).'
  },
  {
    id: 78,
    type: 'riddle',
    difficulty: 'easy',
    question: '¿Qué tiene patas pero no puede caminar?',
    answer: 'mesa',
    explanation: 'Una mesa (o silla) tiene patas pero no puede caminar.'
  },
  {
    id: 79,
    type: 'logic',
    difficulty: 'medium',
    question: 'Un barco eléctrico viaja de A a B. ¿De qué lado del barco está la escalera?',
    answer: 'no hay escalera',
    explanation: 'Los barcos no tienen escaleras a los lados, tienen pasarelas o cubiertas.'
  },
  {
    id: 80,
    type: 'math',
    difficulty: 'easy',
    question: '¿Cuántos animales de cada especie llevó Moisés en el arca?',
    answer: '0',
    explanation: 'Cero. Fue NOÉ quien construyó el arca, no Moisés.'
  },
  {
    id: 81,
    type: 'wordplay',
    difficulty: 'medium',
    question: '¿Qué palabra comienza con "e", termina con "e" y contiene una sola letra?',
    answer: 'envelope',
    explanation: 'Envelope (sobre en inglés). Contiene una carta/letra.'
  },
  {
    id: 82,
    type: 'logic',
    difficulty: 'hard',
    question: 'En un edificio de 100 pisos, hay 100 bombillas apagadas. 100 personas pasan: la 1ª enciende todas, la 2ª cambia estado de las pares, la 3ª de las múltiplos de 3... ¿Cuántas quedan encendidas?',
    hint: 'Solo las que tienen número impar de divisores...',
    answer: '10',
    explanation: '10 bombillas (los cuadrados perfectos: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100) porque tienen número impar de divisores.'
  },
  {
    id: 83,
    type: 'pattern',
    difficulty: 'easy',
    question: 'A, C, E, G, ¿?',
    answer: 'i',
    explanation: 'Letras saltando una: A, (B), C, (D), E, (F), G, (H), I.'
  },
  {
    id: 84,
    type: 'riddle',
    difficulty: 'medium',
    question: '¿Qué puede viajar alrededor del mundo permaneciendo en una esquina?',
    answer: 'sello',
    explanation: 'Un sello postal. Se queda en la esquina del sobre pero viaja por el mundo.'
  },
  {
    id: 85,
    type: 'math',
    difficulty: 'medium',
    question: 'Un pastor tiene 17 ovejas. Se le mueren todas menos 9. ¿Cuántas le quedan?',
    answer: '9',
    explanation: '9 ovejas. Le quedan las que no murieron.'
  },
  {
    id: 86,
    type: 'logic',
    difficulty: 'easy',
    question: '¿Qué se rompe sin que lo toques?',
    answer: 'promesa',
    explanation: 'Una promesa (o el silencio, el hielo al sol, etc.).'
  },
  {
    id: 87,
    type: 'wordplay',
    difficulty: 'hard',
    question: '¿Qué palabra de 4 letras se puede escribir hacia adelante, atrás o al revés y aún se lee de la misma manera?',
    answer: 'noon',
    explanation: 'NOON (mediodía en inglés) es un palíndromo perfecto.'
  },
  {
    id: 88,
    type: 'pattern',
    difficulty: 'medium',
    question: '4, 9, 16, 25, 36, ¿?',
    answer: '49',
    explanation: 'Cuadrados de números consecutivos: 2², 3², 4², 5², 6², 7².'
  },
  {
    id: 89,
    type: 'riddle',
    difficulty: 'hard',
    question: 'Un hombre empuja su coche hasta un hotel y grita "¡Estoy en bancarrota!" ¿Por qué?',
    hint: 'Es un juego...',
    answer: 'monopoly',
    explanation: 'Está jugando Monopoly. Su ficha (coche) cayó en un hotel y no puede pagar.'
  },
  {
    id: 90,
    type: 'logic',
    difficulty: 'medium',
    question: 'Si tienes una caja de cerillas con solo una cerilla, y entras en una habitación con una lámpara de aceite, una vela de cera y una chimenea, ¿qué enciendes primero?',
    answer: 'cerilla',
    explanation: 'La cerilla. Sin ella no puedes encender nada más.'
  },
  {
    id: 91,
    type: 'math',
    difficulty: 'easy',
    question: '¿Cuántos lados tiene un círculo?',
    answer: '2',
    explanation: '2 lados: el lado de adentro y el lado de afuera.'
  },
  {
    id: 92,
    type: 'wordplay',
    difficulty: 'medium',
    question: '¿Qué tiene ciudades pero no casas, bosques pero no árboles, y agua pero no peces?',
    answer: 'mapa',
    explanation: 'Un mapa. Tiene representaciones de ciudades, bosques y agua, pero no los elementos reales.'
  },
  {
    id: 93,
    type: 'logic',
    difficulty: 'hard',
    question: 'Tres personas pagan $30 por una habitación ($10 c/u). El gerente devuelve $5. El botones se queda $2 y da $1 a cada uno. Cada uno pagó $9 (27 total) + $2 del botones = $29. ¿Dónde está el dólar perdido?',
    answer: 'no falta dinero',
    explanation: 'No falta dinero. El error es sumar los $2 del botones. El cálculo correcto: $27 pagados = $25 (hotel) + $2 (botones).'
  },
  {
    id: 94,
    type: 'pattern',
    difficulty: 'easy',
    question: '1, 4, 7, 10, ¿?',
    answer: '13',
    explanation: 'Se suma 3 cada vez.'
  },
  {
    id: 95,
    type: 'riddle',
    difficulty: 'medium',
    question: '¿Qué es blanco cuando está sucio y negro cuando está limpio?',
    answer: 'pizarra',
    explanation: 'Una pizarra/tablero. Cuando está limpia es negra, cuando escribes con tiza blanca está "sucia".'
  },
  {
    id: 96,
    type: 'math',
    difficulty: 'hard',
    question: 'Si 1/2 de 5 es 3, ¿cuánto es 1/3 de 10?',
    hint: 'No es matemática convencional...',
    answer: '4',
    explanation: 'Si la mitad (1/2) de CINCO (5 letras) es 3 (CIN), entonces 1/3 de DIEZ (4 letras) sería... interpretación libre.'
  },
  {
    id: 97,
    type: 'logic',
    difficulty: 'easy',
    question: '¿Qué puedes sostener sin tocarlo?',
    answer: 'respiracion',
    explanation: 'Tu respiración (o una conversación, una promesa, etc.).'
  },
  {
    id: 98,
    type: 'wordplay',
    difficulty: 'easy',
    question: '¿Qué palabra es siempre pronunciada incorrectamente?',
    answer: 'incorrectamente',
    explanation: 'La palabra "incorrectamente". Es un juego de palabras.'
  },
  {
    id: 99,
    type: 'pattern',
    difficulty: 'hard',
    question: '1, 1, 2, 6, 24, ¿?',
    answer: '120',
    explanation: 'Factoriales: 1!, 1!, 2!, 3!, 4!, 5! = 120.'
  },
  {
    id: 100,
    type: 'riddle',
    difficulty: 'medium',
    question: 'Tengo raíces que nadie ve. Soy más alto que los árboles. Arriba, arriba, arriba voy, pero nunca crezco. ¿Qué soy?',
    answer: 'montaña',
    explanation: 'Una montaña. Tiene raíces bajo tierra, es más alta que árboles, pero no crece.'
  }
];

/**
 * Obtiene el reto del día basado en el dayNumber
 * @param {number} dayNumber - Número de día desde epoch
 * @returns {object} Reto del día
 */
export function getTodayChallenge(dayNumber) {
  const index = dayNumber % CHALLENGES.length;
  return { ...CHALLENGES[index] };
}

/**
 * Normaliza una respuesta para comparación
 * @param {string} answer - Respuesta del usuario
 * @returns {string} Respuesta normalizada
 */
export function normalizeAnswer(answer) {
  return answer
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Quitar acentos
    .replace(/[^a-z0-9\s]/g, '') // Quitar puntuación
    .replace(/\s+/g, ' '); // Normalizar espacios
}

/**
 * Verifica si una respuesta es correcta
 * @param {string} userAnswer - Respuesta del usuario
 * @param {string} correctAnswer - Respuesta correcta
 * @returns {boolean} true si es correcta
 */
export function checkAnswer(userAnswer, correctAnswer) {
  const normalizedUser = normalizeAnswer(userAnswer);
  const normalizedCorrect = normalizeAnswer(correctAnswer);
  
  // Verificar coincidencia exacta
  if (normalizedUser === normalizedCorrect) return true;
  
  // Verificar si la respuesta correcta está contenida en la respuesta del usuario
  // (para respuestas como "es su madre" donde el usuario puede escribir "su madre" o "la madre")
  if (normalizedUser.includes(normalizedCorrect) || normalizedCorrect.includes(normalizedUser)) {
    return true;
  }
  
  return false;
}
