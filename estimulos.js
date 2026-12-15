// Estímulos del estudio sobre interpretación de situaciones sociales ambiguas (versión en español)
// Fuente: instrumento ad hoc de 48 escenarios del TFG de Óscar Domínguez Táboas (Anexo III), con tres bloques:
// referente (mala asignación de referente), derechos (no respeto de mis derechos) e intencion (intención dañosa).
// «hostil» y «benevola» son las dos interpretaciones en primera persona, equiparadas en longitud.
// Se presentan las dos interpretaciones en cada ítem, en orden aleatorio; condicion_lista_A ya no se usa (versiones anteriores, con listas).
const ESTIMULOS = [
 {
  "item": 1,
  "codigo": "SP1",
  "categoria": "referente",
  "contexto": "Llegas a una cafetería donde están tres amigas tuyas hablando en una mesa. Al entrar, dos de ellas dejan de hablar y miran hacia donde estás tú. Te acercas a ellas y te sientas a su lado. Durante unos segundos, las tres se miran entre sí, después te miran a ti y continúa la conversación.",
  "hostil": "Estaban hablando mal de mí a mis espaldas.",
  "benevola": "Me estaban esperando y hablaban de otra cosa.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 2,
  "codigo": "SP2",
  "categoria": "derechos",
  "contexto": "Estás en el supermercado, metes en el carro la última caja que quedaba de tus cereales favoritos y avanzas por el pasillo. Te detienes frente a una estantería y comparas precios. Cuando vuelves, tu carro ya no está donde lo habías dejado y, a unos metros, ves a una persona llevando un carro con productos similares que se aleja por el pasillo.",
  "hostil": "Me han robado el carro con mis cereales.",
  "benevola": "Se han llevado mi carro por equivocación.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 3,
  "codigo": "SP3",
  "categoria": "referente",
  "contexto": "Caminas por una calle con gente en ambos sentidos. A unos metros, una persona cambia de dirección y empieza a caminar en la misma dirección que tú, manteniendo una distancia parecida durante varios pasos. Al cruzar un semáforo, reduces la velocidad y esa persona también va más despacio detrás de ti.",
  "hostil": "Me está siguiendo para robarme algo.",
  "benevola": "Solo lleva el mismo camino que yo.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 4,
  "codigo": "SP4",
  "categoria": "referente",
  "contexto": "Caminas por un parque y te acercas a un banco donde un grupo de personas está reunido alrededor de una mesa jugando a las cartas. Justo cuando pasas a su altura, una de ellas levanta la voz y da un golpe en la mesa con la mano. Te detienes un momento y miras en su dirección.",
  "hostil": "Me está gritando a mí porque le molesto.",
  "benevola": "Grita por algo que ha pasado en la partida.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 5,
  "codigo": "SP5",
  "categoria": "intencion",
  "contexto": "Caminas por la playa y te acercas a la orilla donde varias personas están jugando con una pelota. Te detienes a unos metros mientras observas cómo se la pasan entre ellas. En el momento en que das unos pasos más por la arena, una de las personas lanza la pelota y casi te da.",
  "hostil": "Me han tirado la pelota para darme a mí.",
  "benevola": "Se les ha escapado la pelota sin querer.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 6,
  "codigo": "SP6",
  "categoria": "derechos",
  "contexto": "Llegas a la piscina y te diriges hacia una fila de tumbonas donde queda una libre entre varias ocupadas. Caminas hacia ella y cuando estás a punto de llegar, otra persona se sienta en la tumbona antes de que puedas alcanzarla.",
  "hostil": "Se ha sentado ahí para quitarme el sitio.",
  "benevola": "Ha llegado antes y no sabía que yo iba.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 7,
  "codigo": "SP7",
  "categoria": "referente",
  "contexto": "Subes a un autobús urbano (de plataforma baja) lleno de gente, colocándote junto a otras personas que van de pie. Cuando el vehículo arranca, el movimiento hace que varias personas se desplacen ligeramente. De la misma forma, tú das un paso hacia atrás. En ese momento, una señora cercana a ti dice en voz alta «siempre igual» mientras permanece de pie entre los pasajeros.",
  "hostil": "Lo dice por mí, cree que la he empujado.",
  "benevola": "Se queja del conductor, no lo dice por mí.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 8,
  "codigo": "SP8",
  "categoria": "derechos",
  "contexto": "Te acercas a una máquina de bebidas en la estación y te colocas frente a ella mientras otra persona espera cerca. Sacas unas monedas para introducirlas y una de ellas cae al suelo. En ese momento, la otra persona se agacha rápidamente hacia la moneda y la coge.",
  "hostil": "Coge la moneda para quedársela.",
  "benevola": "Coge la moneda para devolvérmela.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 9,
  "codigo": "SP9",
  "categoria": "derechos",
  "contexto": "Entras en una tienda de ropa y te detienes frente a una mesa con varias camisetas dobladas. Te diriges a coger una camiseta. Tomas una y la abres para verla entera. Otra persona se acerca y alarga la mano. Acabáis tocando la misma camiseta.",
  "hostil": "Quiere quitarme la camiseta que he cogido.",
  "benevola": "No ha visto que yo ya tenía la camiseta.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 10,
  "codigo": "SP10",
  "categoria": "referente",
  "contexto": "Esperas en un paso de peatones mientras llueve y varias personas se agrupan bajo sus paraguas. Cuando el semáforo cambia, comienzas a cruzar junto al resto. En el transcurso, una persona inclina su paraguas hacia tu lugar y, durante unos pasos, el agua que escurre por el borde cae sobre tu hombro y el lado de tu chaqueta.",
  "hostil": "Me echa el agua encima y no le importa nada.",
  "benevola": "No se ha dado cuenta de que me está mojando.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 11,
  "codigo": "SP11",
  "categoria": "derechos",
  "contexto": "Llegas a la biblioteca y te sientas en una mesa donde hay dos compañeros de clase. Dejas tu cuaderno abierto por una página con apuntes y te inclinas un momento hacia la mochila. En ese momento, uno de ellos gira el cuaderno hacia su lado y lee una parte. Después lo deja como estaba y sigue con sus apuntes.",
  "hostil": "Quiere copiarme los apuntes a escondidas.",
  "benevola": "Tiene curiosidad por saber qué estudio.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 12,
  "codigo": "SP12",
  "categoria": "referente",
  "contexto": "Llegas al vestuario del gimnasio y dejas tu mochila abierta sobre un banco mientras te cambias. A tu lado hay otra persona preparándose frente a la misma fila de taquillas. Cuando terminas, te giras hacia el banco y, en ese momento ves a la otra persona, que está a tu lado, guardando algo en su mochila y cerrando la cremallera.",
  "hostil": "Me ha quitado algo de mi mochila.",
  "benevola": "Está guardando sus cosas para irse.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 13,
  "codigo": "SP13",
  "categoria": "derechos",
  "contexto": "Llegas a la entrada del teatro donde hay varias personas esperando. Te colocas junto a la pantalla donde está el horario y miras el móvil durante unos segundos. A tu lado, otra persona está de pie mirando en la misma dirección que tú. Cuando levantas la vista, esa persona da un paso y se coloca justo delante de ti. En ese momento, abren el acceso a la sala.",
  "hostil": "Se ha puesto delante de mí para colarse.",
  "benevola": "Se ha movido porque acaban de abrir la sala.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 14,
  "codigo": "SP14",
  "categoria": "derechos",
  "contexto": "Estás en una sala de espera sentada/o en una fila de sillas y dejas el abrigo apoyado en el respaldo. Al poco, llega otra persona y se sienta en la silla de al lado. Al acomodarse, roza el respaldo y el abrigo cae al suelo. La persona se queda sentada mirando al frente mientras el abrigo queda en el suelo junto a la silla.",
  "hostil": "Me ha tirado el abrigo y no le importa.",
  "benevola": "No se ha dado cuenta de que el abrigo cayó.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 15,
  "codigo": "SP15",
  "categoria": "derechos",
  "contexto": "Estás en un ascensor con otra persona. Te colocas junto al panel de botones y miras al frente. Cuando el ascensor se detiene en un piso, das un paso hacia delante para salir. En ese momento, la otra persona también avanza, saliendo primero. Tú te detienes un instante para no chocar, antes de seguir avanzando.",
  "hostil": "Se ha adelantado para salir antes que yo.",
  "benevola": "Los dos hemos querido salir a la vez.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 16,
  "codigo": "SP16",
  "categoria": "derechos",
  "contexto": "Estás sentada/o en un banco en una estación. A tu lado hay espacio libre. Al poco, otra persona se sienta junto a ti y deja una mochila en el banco, apoyándola parcialmente sobre tu pierna. Permanece mirando al frente sin moverla mientras tú bajas la vista hacia la mochila.",
  "hostil": "Me ha puesto la mochila encima para molestarme.",
  "benevola": "No ha notado que su mochila me está tocando.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 17,
  "codigo": "SP17",
  "categoria": "referente",
  "contexto": "Estás en una sala de espera y dejas una revista abierta por una página sobre una mesa baja, junto a tu asiento. Te levantas un momento para estirar las piernas sin alejarte demasiado. Al poco, otra persona entra en la sala y se acerca, se sienta en la silla de al lado, coge la revista y empieza a ojearla.",
  "hostil": "Me ha quitado la revista que estaba leyendo.",
  "benevola": "Ha pensado que esa revista no era de nadie.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 18,
  "codigo": "SP18",
  "categoria": "derechos",
  "contexto": "Estás en una reunión sentada/o en una mesa con varias personas. Tienes delante una hoja con notas y un bolígrafo. Mientras escuchas, dejas el bolígrafo sobre la mesa. En ese momento, la persona sentada a tu lado lo coge y empieza a escribir en su propio cuaderno.",
  "hostil": "Me ha quitado el bolígrafo sin pedírmelo.",
  "benevola": "Necesitaba escribir y lo ha tomado prestado.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 19,
  "codigo": "SP19",
  "categoria": "derechos",
  "contexto": "Estás en un aparcamiento de pie junto al lateral de tu coche, con la puerta abierta mientras coges algo del interior. A tu lado hay otro coche estacionado. En ese momento, la persona del coche de al lado abre su puerta y esta roza la tuya. Te detienes y miras el punto de contacto. La otra persona empieza a sacar cosas del interior de su coche sin decir nada.",
  "hostil": "Me ha golpeado el coche y le da igual.",
  "benevola": "No ha notado que su puerta rozó la mía.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 20,
  "codigo": "SP20",
  "categoria": "intencion",
  "contexto": "Estás en un cajero automático sacando dinero. En ese momento, otra persona se coloca justo detrás de ti permaneciendo ahí, esperando. Puedes ver su reflejo en la pantalla sin que se mueva. Continúas con la operación mientras la persona sigue detrás.",
  "hostil": "Quiere ver mi clave para robarme el dinero.",
  "benevola": "Está esperando a que le llegue su turno.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 21,
  "codigo": "SP21",
  "categoria": "derechos",
  "contexto": "Estás en una galería de arte mirando un cuadro desde cierta distancia. A tu alrededor hay otras personas dispersas. En ese momento, una persona se coloca justo delante de ti, en la misma línea de visión, y permanece ahí observando el cuadro.",
  "hostil": "Se pone delante para no dejarme ver.",
  "benevola": "También quiere ver el cuadro de cerca.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 22,
  "codigo": "SP22",
  "categoria": "derechos",
  "contexto": "Estás en casa con varios amigos viendo la televisión desde el sofá. En la pantalla hay un programa en curso y el mando está sobre la mesa. Mientras ves el programa, una persona se inclina, coge el mando y cambia de canal. Después lo deja en la mesa y se recuesta de nuevo en el sofá mirando la televisión.",
  "hostil": "Cambia de canal porque no me respeta.",
  "benevola": "Cambia de canal porque se aburre.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 23,
  "codigo": "SP23",
  "categoria": "intencion",
  "contexto": "Estás en una pista de hielo, avanzando despacio, patinando cerca de la barandilla. Delante de ti, otra persona se desplaza hacia atrás y entra en contacto contigo. Tú intentas mantener el equilibrio, pero acabas cayendo al hielo.",
  "hostil": "Me ha tirado al suelo y no le importa nada.",
  "benevola": "Ha perdido el equilibrio y ha chocado conmigo.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 24,
  "codigo": "SP24",
  "categoria": "intencion",
  "contexto": "Estás subiendo por una rampa de acceso, caminando hacia la entrada de un edificio, mientras hablas por teléfono. Delante de ti, otra persona avanza en la misma dirección. A mitad de la rampa, esa persona reduce el paso de forma repentina y se queda en tu trayectoria. Tú intentas detenerte, pero acabas chocando y el móvil acaba cayendo al suelo y rompiéndose.",
  "hostil": "Se ha parado de golpe para que yo chocara.",
  "benevola": "Se ha parado sin saber que yo iba detrás.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 25,
  "codigo": "SP25",
  "categoria": "derechos",
  "contexto": "Estás en un restaurante junto a tres amigos esperando en la entrada a que os asignen mesa. Te colocas cerca del atril mientras miras hacia el interior, que está lleno de comensales. Detrás de vosotros se coloca otra persona. Cuando el personal del restaurante se acerca al atril, se dirige hacia esa persona para que entre primero.",
  "hostil": "Le dejan pasar antes solo para fastidiarnos.",
  "benevola": "Tienen libre una mesa pequeña para una persona.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 26,
  "codigo": "SP26",
  "categoria": "derechos",
  "contexto": "Estás en una panadería esperando frente al mostrador. Delante de ti hay otra persona mirando los productos sin pedir. La dependienta levanta la vista y dice «¿quién sigue?». En ese momento, esa persona da un paso al frente y comienza a pedir, mientras tú permaneces en tu sitio.",
  "hostil": "Se ha colado delante de mí con intención.",
  "benevola": "Ha creído de verdad que le tocaba a él.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 27,
  "codigo": "SP27",
  "categoria": "intencion",
  "contexto": "Caminas por una acera estrecha con una zona de obras vallada. Te acercas a un paso donde solo cabe una persona. Justo cuando vas a cruzar, alguien que viene de frente desplaza ligeramente la valla hacia tu lado y pasa primero, obligándote a detenerte.",
  "hostil": "Ha movido la valla para no dejarme pasar.",
  "benevola": "Ha movido la valla para poder pasar él.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 28,
  "codigo": "SP28",
  "categoria": "referente",
  "contexto": "Caminas por una calle y pasas junto a un grupo de personas que están conversando. Al acercarte, una de ellas baja la voz y otra gira la cabeza hacia ti. Continúas caminando mientras el grupo retoma la conversación a tu espalda.",
  "hostil": "Se han callado porque hablan de mí.",
  "benevola": "Hablan de algo privado entre ellos.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 29,
  "codigo": "SP29",
  "categoria": "intencion",
  "contexto": "Caminas por un pasillo estrecho en un edificio. Delante de ti hay una puerta entreabierta. Cuando te acercas, la puerta se cierra de golpe justo antes de que llegues.",
  "hostil": "Me han cerrado la puerta en las narices.",
  "benevola": "No sabían que yo venía por el pasillo.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 30,
  "codigo": "SP30",
  "categoria": "referente",
  "contexto": "Estás en una biblioteca leyendo en silencio. A unos metros, otra persona deja caer varios objetos al suelo produciendo un ruido. Tras recogerlos, levanta la vista en tu dirección durante unos segundos antes de volver a lo que estaba haciendo.",
  "hostil": "Ha hecho todo ese ruido para molestarme.",
  "benevola": "Se le han caído las cosas sin querer.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 31,
  "codigo": "SP31",
  "categoria": "referente",
  "contexto": "Te encuentras en una cafetería con varias mesas ocupadas. Te sientas en una libre y dejas tus cosas sobre ella. A los pocos segundos, una persona se acerca, se detiene mirando la mesa y después se da la vuelta sin decir nada.",
  "hostil": "Quería quitarme la mesa que he cogido.",
  "benevola": "Buscaba una mesa libre para sentarse.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 32,
  "codigo": "SP32",
  "categoria": "intencion",
  "contexto": "Caminas por una acera y pasas junto a un escaparate. Al mirar de reojo el reflejo, ves a una persona detrás de ti que levanta el brazo en tu dirección. Al girarte, esa persona baja el brazo y continúa caminando.",
  "hostil": "Iba a pegarme un golpe por la espalda.",
  "benevola": "Señalaba algo que había en el escaparate.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 33,
  "codigo": "SP33",
  "categoria": "intencion",
  "contexto": "Caminas por una zona tranquila y ves a una persona apoyada en una pared mirando en tu dirección. A medida que te acercas, esa persona mantiene la mirada fija durante varios segundos antes de apartarla.",
  "hostil": "Me está vigilando para poder hacerme algo.",
  "benevola": "Le ha parecido que yo era alguien conocido.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 34,
  "codigo": "SP34",
  "categoria": "referente",
  "contexto": "Caminas por una calle y pasas junto a dos personas que están conversando. Al cruzarte con ellas, una hace un gesto con la mano en tu dirección mientras la otra continúa hablando.",
  "hostil": "Se están riendo de mí al hacer ese gesto.",
  "benevola": "El gesto es parte de lo que están hablando.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 35,
  "codigo": "SP35",
  "categoria": "intencion",
  "contexto": "Caminas por un sendero y te cruzas con una persona que lleva un perro con correa. Al pasar a tu lado, la persona acorta la correa y el perro cambia de trayectoria durante unos segundos.",
  "hostil": "Ese perro es peligroso y me quiere atacar.",
  "benevola": "Sujeta al perro para que no moleste a nadie.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 36,
  "codigo": "SP36",
  "categoria": "intencion",
  "contexto": "Estás en la playa y ves cómo un grupo de personas se levanta para irse y sacuden sus toallas. La arena te llega a la cara.",
  "hostil": "Me han echado la arena a la cara a propósito.",
  "benevola": "No han visto que el viento la traía hacia mí.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 37,
  "codigo": "SP37",
  "categoria": "intencion",
  "contexto": "Vas paseando por la acera, en ese momento te cae agua encima. Arriba, una persona se ha puesto a regar las plantas de su balcón.",
  "hostil": "Me ha mojado aposta al ver que yo pasaba.",
  "benevola": "No ha visto que yo pasaba por debajo.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 38,
  "codigo": "SP38",
  "categoria": "derechos",
  "contexto": "Estás en un gimnasio colocando una esterilla en el suelo para hacer ejercicio. Suena una sirena y entra una persona en la sala y te pide que la recojas y abandones el espacio.",
  "hostil": "Me echa para quedarse con mi sitio.",
  "benevola": "Necesita la sala para dar una clase.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 39,
  "codigo": "SP39",
  "categoria": "referente",
  "contexto": "Estás en la mesa del comedor con varias personas. Una de ellas empieza a servir comida en los platos de quienes están a tu alrededor. Cuando termina con los demás, aunque tu plato sigue vacío, deja el utensilio en la mesa y empieza a comer.",
  "hostil": "No me sirve porque me quiere dejar de lado.",
  "benevola": "Cree que yo ya me había servido la comida.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 40,
  "codigo": "SP40",
  "categoria": "referente",
  "contexto": "Estás en una sala donde se proyecta una película. Varias personas la estáis mirando y disfrutando. En un momento, una persona se levanta y se acerca al proyector, apagándolo. La imagen desaparece mientras tú sigues en tu sitio.",
  "hostil": "Ha apagado la película para fastidiarnos.",
  "benevola": "Apaga el proyector porque terminó la sesión.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 41,
  "codigo": "SP41",
  "categoria": "referente",
  "contexto": "Estás en una actividad de escritura creativa en grupo. Cada persona coloca su texto en un corcho junto a los demás. Te apartas unos metros mientras observas el panel. En ese momento, otra persona se acerca, lee uno de los textos y se ríe brevemente antes de seguir mirando el resto.",
  "hostil": "Se está riendo de lo que he escrito.",
  "benevola": "Ha leído algo que le ha hecho gracia.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 42,
  "codigo": "SP42",
  "categoria": "referente",
  "contexto": "Estás en un taller de alfarería trabajando en tu pieza junto a otras personas. En un momento, una de ellas se detiene cerca, observa tu obra y hace un gesto de desacuerdo con la cara antes de continuar con la actividad. Al día siguiente, vuelves al taller y encuentras tu pieza ligeramente deformada respecto a cómo la habías dejado.",
  "hostil": "Me ha estropeado la pieza porque no le gusta.",
  "benevola": "La pieza se ha deformado al secarse sola.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 43,
  "codigo": "SP43",
  "categoria": "referente",
  "contexto": "Vas a una tienda para informarte sobre el precio de un producto del que quedan pocas unidades y que llevas tiempo deseando comprar. Haces algunas preguntas al personal y, después de unos minutos, sales del establecimiento. Al girarte, ves a un amigo tuyo dentro, hablando con el dependiente señalando ese mismo producto mientras conversan.",
  "hostil": "Quiere quitarme lo que yo quería comprar.",
  "benevola": "Pregunta por el producto para regalármelo.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 44,
  "codigo": "SP44",
  "categoria": "intencion",
  "contexto": "Estás en un concierto al aire libre entre bastante gente. Mientras esperas, alguien delante de ti enciende un cigarro. Después de unos segundos, gira ligeramente el cuerpo hacia tu lado y sacude las cenizas aún calientes, cayendo directamente sobre tu ropa.",
  "hostil": "Me tira la ceniza encima para hacerme daño.",
  "benevola": "No se ha dado cuenta de que estoy detrás.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 45,
  "codigo": "SP45",
  "categoria": "intencion",
  "contexto": "Estás en una bolera esperando tu turno, de pie cerca de la pista. Una persona se prepara para lanzar y, antes de hacerlo, balancea la bola hacia atrás. En ese movimiento, la bola pasa muy cerca y llega a golpear tu pierna.",
  "hostil": "Me ha golpeado con la bola con intención.",
  "benevola": "No me ha visto al coger impulso para tirar.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 46,
  "codigo": "SP46",
  "categoria": "intencion",
  "contexto": "Estás buceando cerca de la superficie en una zona de baño. A unos metros, varias personas están en el borde preparándose para saltar al agua. En un momento, una de ellas se lanza y acaba cayendo en tu misma zona, chocando contigo dentro del agua.",
  "hostil": "Se ha tirado encima de mí con intención.",
  "benevola": "No me ha visto porque estaba bajo el agua.",
  "condicion_lista_A": "benevola"
 },
 {
  "item": 47,
  "codigo": "SP47",
  "categoria": "intencion",
  "contexto": "Estás en una sesión de entrenamiento de boxeo, como todas las semanas, entrenando con otra persona. Ambas/os intercambiáis golpes siguiendo el ritmo habitual del ejercicio. En un momento, la otra persona lanza un golpe que impacta demasiado bajo y te hace daño, obligándote a detenerte.",
  "hostil": "Me ha pegado bajo para ganar jugando sucio.",
  "benevola": "Se le ha escapado el golpe bajo sin querer.",
  "condicion_lista_A": "hostil"
 },
 {
  "item": 48,
  "codigo": "SP48",
  "categoria": "intencion",
  "contexto": "Estás en una clase de pintura trabajando en tu lienzo junto a otras personas. En un momento, otra persona se acerca, limpia su pincel en un recipiente y, al sacudirlo para quitar el exceso de agua, varias gotas caen sobre tu lienzo, alterando la pintura que estabas haciendo.",
  "hostil": "Me ha manchado el cuadro para estropearlo.",
  "benevola": "Se le han escapado unas gotas sin querer.",
  "condicion_lista_A": "benevola"
 }
];

// Ítems de control de atención (no forman parte de los 48): se intercalan en el tercio y los dos tercios de la tarea.
// Se presentan los dos pensamientos en orden aleatorio; la respuesta correcta es «correcta».
const CONTROLES = [
 { "item": "c1", "contexto": "Estás en la cola del autobús con otras personas. Cuando llega el autobús, la gente empieza a subir por orden.",
   "correcta": "Para comprobar que lees con atención, elige este pensamiento.", "incorrecta": "La gente está subiendo al autobús por orden." },
 { "item": "c2", "contexto": "Estás en un parque sentada/o en un banco. A unos metros, unas personas pasean y charlan entre ellas.",
   "correcta": "Para comprobar que lees con atención, elige este pensamiento.", "incorrecta": "Esas personas están dando un paseo tranquilo." }
];
