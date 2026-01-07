export interface LifePathData {
  number: number
  title: string
  subtitle: string
  color: string
  mask: string
  internal: string
  cost: string
  connectionTemplate: string
  forerValidation: string
  teaserText: string
  testimonials: {
    text: string
    name: string
  }[]
}

export const LIFE_PATH_DB: Record<number, LifePathData> = {
  1: {
    number: 1,
    title: "El Guerrero Solitario",
    subtitle: "Liderazgo | Soledad | Autoexigencia",
    color: "#FF4444",
    mask: "Para el mundo sos una roca. Te ven como 'la persona que resuelve', la que no pide permiso, la que se banca los trapos cuando las papas queman. Tu entorno descansa en vos porque saben que, pase lo que pase, vos lo sacás adelante.",
    internal:
      "Pero posta... ¿quién te sostiene a vos? Por dentro sentís un cansancio que no se te va durmiendo. Te cuesta un huevo pedir ayuda porque sentís que 'nadie lo va a hacer tan bien como yo'. Esa armadura de acero te protege, pero también te aísla.",
    cost: "Sentís que estás para más, pero hay algo que te frena el despegue. Es como tener un motor Ferrari andando con el freno de mano puesto. Te da bronca ver que no avanzás a la velocidad que tu cabeza pide. O soltás el control, o el estrés te va a pasar la factura.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 1 tiene una tendencia natural a cargar todo solo, y cuando eso se bloquea, se manifiesta exactamente como lo que describiste: '{pattern}'. La soledad del liderazgo pesa, pero no tiene que ser así.",
    forerValidation:
      "Hay algo que probablemente no le contaste a nadie: a veces sentís que no importa cuánto logres, nunca es suficiente. Como si siempre estuvieras compitiendo contra una versión de vos mismo que todavía no existe. Esa autoexigencia no es paranoia —es tu número 1 pidiendo que te permitas ser humano.",
    teaserText:
      "El origen de este bloqueo está conectado con un momento de tu infancia donde sentiste que tenías que ser fuerte para que todo no se cayera. Probablemente entre los 5 y 12 años, hubo una situación donde asumiste un rol de adulto antes de tiempo...",
    testimonials: [
      {
        text: "Siempre cargué todo solo. Cuando leí mi expediente entendí por qué me costaba tanto delegar. El protocolo de activación me ayudó a soltar sin culpa.",
        name: "Martín D., Córdoba",
      },
      {
        text: "Me describió exactamente. Esa parte de 'competir contra vos mismo' me pegó fuerte. Ahora entiendo por qué nunca me alcanzaba nada.",
        name: "Luciana P., CABA",
      },
    ],
  },
  2: {
    number: 2,
    title: "El Corazón Invisible",
    subtitle: "Empatía | Silencios | Dar de más",
    color: "#FF9500",
    mask: "Sos la paz en persona. La gente te busca porque sos un refugio: escuchás, aconsejás y siempre tenés la palabra justa. Sos el pegamento de tu familia o grupo, esa persona que cede para que no haya lío.",
    internal:
      "La verdad es que te tragás demasiados sapos. Sentís que das, das y das, pero cuando vos necesitás, cri cri... no hay nadie a la altura. Te callás cosas para 'no molestar' y eso te está enfermando. Te duele la indiferencia ajena más de lo que admitís.",
    cost: "Estás emocionalmente drenado/a. Hay vínculos que te están chupando la energía y ya no sabés cómo poner límites sin sentirte mala persona. Necesitás dejar de ser la sombra de los demás para empezar a brillar vos, sin culpa.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 2 tiene una tendencia natural a priorizar a los demás, y cuando eso se desbalancea, se manifiesta exactamente como lo que describiste: '{pattern}'. Dar está bien, pero no hasta desaparecer.",
    forerValidation:
      "Hay algo que probablemente no admitís ni a vos mismo/a: a veces te preguntás si alguien realmente te conoce de verdad, o si solo ven lo que vos querés mostrar. Esa soledad disfrazada de compañía es tu número 2 pidiendo que te elijas a vos por una vez.",
    teaserText:
      "El origen de este bloqueo está conectado con una dinámica familiar donde aprendiste que tu valor dependía de cuánto dabas o ayudabas. Probablemente uno de tus padres te necesitaba emocionalmente de formas que no eran apropiadas para tu edad...",
    testimonials: [
      {
        text: "Siempre fui la que escuchaba a todos pero nadie me escuchaba a mí. El expediente me mostró por qué atraía gente que solo tomaba. Ahora pongo límites.",
        name: "Carolina M., Rosario",
      },
      {
        text: "Esa parte de 'tragarte los sapos' me hizo llorar. Es exactamente lo que hago. El protocolo de activación me está ayudando a expresar lo que siento.",
        name: "Diego F., Mendoza",
      },
    ],
  },
  3: {
    number: 3,
    title: "El Talento Disperso",
    subtitle: "Creatividad | Caos | Dudas",
    color: "#FFDD00",
    mask: "Todos te ven como la chispa. Sos rápido/a, creativo/a, caés bien en todos lados. La gente admira tu energía y parece que la vida te resulta fácil porque siempre tenés una salida o un chiste a mano.",
    internal:
      "Pero puertas adentro, a veces te sentís un fraude. Empezás mil cosas y te cuesta terminarlas. Te da terror ser un 'vende humo' o quedarte en la promesa. Te preocupa la plata porque entra y sale. Te preguntás: ¿Realmente soy bueno/a en algo o solo toco de oído?",
    cost: "Sentís que el tiempo pasa y no estás materializando todo ese potencial. Tenés mil ideas en la cabeza pero poca concreción en el bolsillo. Necesitás enfocarte urgente, porque si no bajás a tierra, tu talento se va a volver pura frustración.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 3 tiene una tendencia natural a dispersarse en mil direcciones, y cuando eso no se canaliza, se manifiesta exactamente como lo que describiste: '{pattern}'. El talento sin foco se vuelve ruido.",
    forerValidation:
      "Hay algo que probablemente no le contaste a nadie: a veces te da miedo que descubran que no sos tan brillante como aparentás. Esa sensación de 'fraude' no es real —es tu número 3 pidiendo que dejes de compararte y empieces a crear sin juicio.",
    teaserText:
      "El origen de este bloqueo está conectado con una etapa donde tu expresión fue invalidada. Alguien importante te hizo sentir que tus ideas no valían o que 'soñabas demasiado'. Esa crítica temprana se instaló en tu sistema y desde entonces...",
    testimonials: [
      {
        text: "Mil proyectos empezados, ninguno terminado. El expediente me mostró por qué me dispersaba. El calendario de acción me ayudó a enfocarme de verdad.",
        name: "Tomás R., La Plata",
      },
      {
        text: "Esa parte del 'síndrome del impostor' me describió perfecto. Ahora entiendo que era mi número 3 desbalanceado, no yo siendo mediocre.",
        name: "Valentina S., CABA",
      },
    ],
  },
  4: {
    number: 4,
    title: "El Pilar de la Familia",
    subtitle: "Esfuerzo | Estructura | Peso",
    color: "#22C55E",
    mask: "Sos la definición de confianza. Si vos das tu palabra, es ley. El mundo te ve como alguien laburante, ordenado/a, la estructura que no falla. Todos saben que si te encargan algo, está hecho.",
    internal:
      "La verdad es que vivís contracturado/a. Te cuesta horrores relajarte y disfrutar porque siempre estás pensando en 'lo que falta'. Te da una bronca bárbara ver a gente más improvisada que le va mejor que a vos, mientras vos te rompés el lomo.",
    cost: "Llegaste a un punto de saturación. Trabajás el doble para conseguir la mitad. Sentís que estás para dar un salto económico pero tenés miedo de soltar lo seguro. El esfuerzo bruto ya no te está alcanzando, necesitás trabajar inteligente.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 4 tiene una tendencia natural a sobre-estructurarse, y cuando eso se rigidiza, se manifiesta exactamente como lo que describiste: '{pattern}'. La seguridad es importante, pero no puede ser una jaula.",
    forerValidation:
      "Hay algo que probablemente no admitís: a veces sentís resentimiento hacia los que 'la tienen fácil' mientras vos te rompés laburando. Esa bronca silenciosa no es envidia —es tu número 4 pidiendo que te permitas recibir sin tanto sacrificio.",
    teaserText:
      "El origen de este bloqueo está conectado con un modelo familiar donde el esfuerzo era la única forma válida de conseguir cosas. Probablemente viste a tus padres trabajar sin parar y aprendiste que descansar era de 'vagos'...",
    testimonials: [
      {
        text: "Siempre fui el que más laburaba y el que menos disfrutaba. El expediente me mostró cómo mi número 4 me tenía atrapado en el esfuerzo. Ahora trabajo menos y gano más.",
        name: "Federico L., Tucumán",
      },
      {
        text: "Esa parte de 'la bronca hacia los que la tienen fácil' me pegó. No sabía que eso me estaba bloqueando la abundancia.",
        name: "María José G., Córdoba",
      },
    ],
  },
  5: {
    number: 5,
    title: "El Buscador Eterno",
    subtitle: "Libertad | Ansiedad | Vacío",
    color: "#3B82F6",
    mask: "Te ven como un espíritu libre, alguien que se adapta a todo, aventurero/a. La gente envidia tu desapego y esa capacidad de reinventarte cuando las cosas se ponen feas.",
    internal:
      "Pero en el fondo, esa búsqueda constante esconde un vacío. Te cuesta echar raíces y construir algo sólido que dure. A veces te sentís re solo/a en medio de la multitud, como si no encajaras en ningún lado. Te aburrís rápido y eso te angustia.",
    cost: "Estás en una etapa de mucha confusión mental. Sentís que tenés que tomar decisiones importantes pero te paraliza el miedo a equivocarte y perder tu libertad. Hay una ansiedad eléctrica que no te deja dormir tranquilo/a.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 5 tiene una tendencia natural a huir del compromiso, y cuando eso se exagera, se manifiesta exactamente como lo que describiste: '{pattern}'. La libertad real incluye poder quedarse.",
    forerValidation:
      "Hay algo que probablemente no le contaste a nadie: a veces te da miedo que si te quedás quieto/a, te vas a dar cuenta de lo vacío/a que te sentís. Ese movimiento constante no es curiosidad —es tu número 5 tratando de escapar de algo que solo podés resolver parándote.",
    teaserText:
      "El origen de este bloqueo está conectado con una infancia donde quedarte quieto/a era peligroso o doloroso. Probablemente hubo inestabilidad temprana —mudanzas, separaciones, o un hogar donde el caos era la norma...",
    testimonials: [
      {
        text: "Siempre escapando, nunca construyendo. El expediente me mostró que mi miedo al compromiso era miedo al vacío. Ahora puedo quedarme sin angustia.",
        name: "Agustín P., Mar del Plata",
      },
      {
        text: "Esa ansiedad de 'tengo que moverme' me tenía agotada. Entender mi número 5 me ayudó a encontrar paz en la quietud.",
        name: "Sofía T., Salta",
      },
    ],
  },
  6: {
    number: 6,
    title: "El Salvador Cansado",
    subtitle: "Familia | Culpa | Postergarse",
    color: "#06B6D4",
    mask: "Sos la madre o el padre del grupo, sin importar tu edad. Te ven como alguien responsable, amoroso/a, que se preocupa por todos. Tu casa es el centro de operaciones. La gente siente que sos puro corazón.",
    internal:
      "Pero te postergás siempre. Vivís cargando mochilas ajenas y te olvidás de vos. Sentís culpa si gastás plata en vos o si te tomás un tiempo libre. Y lo que más duele: sentís que nadie te cuida a vos como vos cuidás a los demás.",
    cost: "Tu cuerpo te está pasando factura. Estás agotado/a de sostener a todos. Sentís que si soltás, todo se cae, pero si no soltás, te caés vos. Necesitás equilibrar la balanza urgente antes de colapsar.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 6 tiene una tendencia natural a sobre-cuidar, y cuando eso no tiene límites, se manifiesta exactamente como lo que describiste: '{pattern}'. El amor propio no es egoísmo.",
    forerValidation:
      "Hay algo que probablemente no admitís: a veces te da bronca tener que ser siempre el/la fuerte, el/la que cuida, el/la que sostiene. Esa bronca no te hace mala persona —es tu número 6 pidiendo que alguien te cuide a vos por una vez.",
    teaserText:
      "El origen de este bloqueo está conectado con un rol que asumiste muy temprano. Probablemente fuiste 'el/la grande' que tenía que cuidar hermanos, o el/la confidente emocional de uno de tus padres. Ese peso no te correspondía...",
    testimonials: [
      {
        text: "Siempre cuidando a todos menos a mí. El expediente me mostró cómo mi número 6 me había convertido en mártir. Ahora cuido sin destruirme.",
        name: "Andrea C., Neuquén",
      },
      {
        text: "La culpa de 'hacer algo para mí' era terrible. Entender mi número me liberó de esa carga. Ahora me elijo sin culpa.",
        name: "Roberto M., Mendoza",
      },
    ],
  },
  7: {
    number: 7,
    title: "El Lobo Estepario",
    subtitle: "Análisis | Distancia | Intuición",
    color: "#8B5CF6",
    mask: "Te ven como alguien misterioso/a, inteligente, selectivo/a. No hablás por hablar. Cuando decís algo, todos escuchan. Tenés un aire de distinción y una mente brillante que a veces intimida.",
    internal:
      "La verdad es que tu cabeza no para nunca y eso es una tortura. Analizás todo tanto que te paralizás. Te cuesta conectar emocionalmente porque levantás muros para que no te lastimen. A veces te sentís incomprendido/a incluso por tu gente.",
    cost: "Estás buscando respuestas profundas porque lo superficial ya no te llena. Podés tener éxito, pero sentís un vacío existencial. Estás en un momento bisagra: o conectás con tu misión espiritual, o te vas a volver cada vez más cínico/a y solitario/a.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 7 tiene una tendencia natural a aislarse en la mente, y cuando eso se extrema, se manifiesta exactamente como lo que describiste: '{pattern}'. La sabiduría real incluye sentir.",
    forerValidation:
      "Hay algo que probablemente no le contaste a nadie: a veces te sentís un extraterrestre, como si hablaras un idioma que nadie más entiende. Esa soledad intelectual no es arrogancia —es tu número 7 pidiendo encontrar a tu tribu.",
    teaserText:
      "El origen de este bloqueo está conectado con una traición temprana de confianza. Probablemente alguien cercano te falló profundamente y decidiste que era más seguro no confiar en nadie. Ese muro te protegió, pero también te aisló...",
    testimonials: [
      {
        text: "Mi cabeza era mi peor enemiga. El expediente me mostró cómo mi número 7 me había desconectado del corazón. Ahora pienso Y siento.",
        name: "Nicolás B., CABA",
      },
      {
        text: "Siempre me sentí 'rara'. Entender mi número 7 me ayudó a valorar mi profundidad en vez de sentirme inadecuada.",
        name: "Camila V., Bahía Blanca",
      },
    ],
  },
  8: {
    number: 8,
    title: "El Dueño del Juego",
    subtitle: "Ambición | Exigencia | Control",
    color: "#F59E0B",
    mask: "Te ven como una persona exitosa, ambiciosa, con don de mando. Transmitís autoridad. La gente asume que tenés la vida resuelta, que la plata no es un problema y que nada te afecta.",
    internal:
      "Pero vivís bajo una presión autoimpuesta brutal. Si no producís, sentís que no valés nada. Tenés terror a perder lo que conseguiste. A veces sentís que la gente solo te quiere por lo que tenés, no por quién sos.",
    cost: "Estás en un ciclo de desafío material fuerte. Puede que sientas que la plata entra y sale, o que estás trabajando muchísimo y el resultado no llega. Sentís que tenés que hacer un movimiento audaz, pero necesitás precisión para no pifiarla.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 8 tiene una tendencia natural a medir su valor por logros externos, y cuando eso falla, se manifiesta exactamente como lo que describiste: '{pattern}'. El poder real viene de adentro.",
    forerValidation:
      "Hay algo que probablemente no admitís: a veces te da miedo que si dejás de producir, la gente va a dejar de valorarte. Esa necesidad de demostrar no es ambición —es tu número 8 pidiendo que te valores por lo que sos, no por lo que lográs.",
    teaserText:
      "El origen de este bloqueo está conectado con una carencia temprana. Probablemente creciste en un contexto donde el dinero era un tema, o donde tu valor se medía por tus logros. Esa programación de 'nunca es suficiente' sigue activa...",
    testimonials: [
      {
        text: "Éxito afuera, vacío adentro. El expediente me mostró por qué nunca me alcanzaba nada. Ahora el dinero fluye sin que yo me destruya.",
        name: "Santiago R., Córdoba",
      },
      {
        text: "Ese miedo a perder todo era paralizante. Entender mi número 8 me ayudó a relacionarme con el dinero de forma sana.",
        name: "Paula L., Rosario",
      },
    ],
  },
  9: {
    number: 9,
    title: "El Alma Vieja",
    subtitle: "Finales | Nostalgia | Idealismo",
    color: "#EC4899",
    mask: "Todos te ven como alguien noble, generoso/a, con una sabiduría que parece venir de otra época. Sos empático/a y siempre querés ayudar. Inspirás respeto y cariño en quienes te rodean.",
    internal:
      "Pero te cuesta horrores soltar. Te quedás enganchado/a con cosas del pasado. Te duele la realidad del mundo y a veces te decepcionás de la gente porque esperás que sean tan derechos como vos. Llevás una melancolía que nadie ve.",
    cost: "Estás en un final de ciclo clarísimo. Sentís que una etapa de tu vida se terminó, pero te da miedo el vacío de lo nuevo. Necesitás hacer el duelo, limpiar y soltar para poder renacer. Si no cerrás esa puerta hoy, lo nuevo no entra.",
    connectionTemplate:
      "no es casualidad que te sientas {emotion} y que tu área más trabada sea {area}. Tu número 9 tiene una tendencia natural a aferrarse al pasado, y cuando eso no fluye, se manifiesta exactamente como lo que describiste: '{pattern}'. Soltar no es perder, es hacer espacio.",
    forerValidation:
      "Hay algo que probablemente no le contaste a nadie: a veces sentís una tristeza que no tiene explicación lógica, como si extrañaras algo que ni siquiera sabés qué es. Esa melancolía no es depresión —es tu número 9 procesando finales kármicos.",
    teaserText:
      "El origen de este bloqueo está conectado con pérdidas que no pudiste procesar completamente. Probablemente hubo muertes, separaciones, o finales abruptos en tu historia que dejaron heridas abiertas. Tu alma carga con duelos incompletos...",
    testimonials: [
      {
        text: "Siempre mirando para atrás. El expediente me mostró que mi número 9 necesitaba cerrar ciclos para avanzar. Ahora fluyo con los cambios.",
        name: "Florencia D., CABA",
      },
      {
        text: "Esa melancolía 'sin explicación' me acompaña desde chica. Entender mi número 9 me ayudó a darle sentido y transformarla.",
        name: "Joaquín A., La Plata",
      },
    ],
  },
}

export const calculateLifePath = (day: number, month: number, year: number): number => {
  const dateStr = `${day}${month}${year}`
  let sum = dateStr.split("").reduce((acc, digit) => acc + Number.parseInt(digit), 0)

  while (sum > 9) {
    sum = sum
      .toString()
      .split("")
      .reduce((acc, digit) => acc + Number.parseInt(digit), 0)
  }

  return sum === 0 ? 9 : sum
}

export type LifePathNumber = keyof typeof LIFE_PATH_DB
