// Course content: 3 pillars x 3 lessons, plus a final 3-question quiz. EN / ES / ZH (Simplified).
var COURSE = {
 pillars: [
  {n:1, numeral:"I", lessons:["1-1","1-2","1-3"]},
  {n:2, numeral:"II", lessons:["2-1","2-2","2-3"]},
  {n:3, numeral:"III", lessons:["3-1","3-2","3-3"]}
 ],
 lessons: {
  "1-1": {min:4, pdf:null,
   en:{t:"What an autism diagnosis means",
    body:["Autism is a lifelong developmental difference in how a person communicates, relates to others, and experiences the world. It is called a spectrum because no two people with autism are alike: strengths, challenges and support needs vary widely.",
     "A diagnosis does not change who your child is. It describes how they learn and gives you access to services that can help. Autism is not caused by parenting, and children keep learning and growing throughout their lives.",
     "In the first weeks, it is normal to feel relief, grief, worry or all three. You do not need to have everything figured out. The goal of this course is to help you take the next step with confidence."],
    take:["Autism is a spectrum; your child's profile is their own.","A diagnosis is a door to support, not a limit on your child.","You are your child's most important teacher, and you can learn alongside the team."],
    try:"Write down three things your child loves or does well. Share them at your next appointment so the team builds on your child's strengths."},
   es:{t:"Qué significa un diagnóstico de autismo",
    body:["El autismo es una diferencia del desarrollo, para toda la vida, en la forma en que una persona se comunica, se relaciona con los demás y experimenta el mundo. Se le llama espectro porque no hay dos personas con autismo iguales: las fortalezas, los desafíos y las necesidades de apoyo varían mucho.",
     "Un diagnóstico no cambia quién es su hijo. Describe cómo aprende y le da acceso a servicios que pueden ayudar. El autismo no es causado por la crianza, y los niños siguen aprendiendo y creciendo durante toda su vida.",
     "En las primeras semanas es normal sentir alivio, tristeza, preocupación o las tres cosas. No necesita tenerlo todo resuelto. El objetivo de este curso es ayudarle a dar el siguiente paso con confianza."],
    take:["El autismo es un espectro; el perfil de su hijo es único.","Un diagnóstico abre la puerta al apoyo; no es un límite para su hijo.","Usted es el maestro más importante de su hijo y puede aprender junto con el equipo."],
    try:"Escriba tres cosas que a su hijo le encantan o que hace bien. Compártalas en su próxima cita para que el equipo aproveche las fortalezas de su hijo."},
   zh:{t:"自闭症诊断意味着什么",
    body:["自闭症是一种终身的发展差异，影响一个人如何沟通、如何与他人相处以及如何感受世界。它被称为“谱系”，是因为没有两个自闭症人士是完全相同的：每个人的优势、挑战和所需支持都各不相同。",
     "诊断并不会改变孩子是谁。它描述的是孩子的学习方式，并让您能够获得有帮助的服务。自闭症不是由养育方式造成的，孩子会在一生中不断学习和成长。",
     "在最初几周，感到释然、难过、担忧，或者三者兼有，都是正常的。您不需要一下子弄清楚所有事情。本课程的目标，是帮助您有信心地迈出下一步。"],
    take:["自闭症是一个谱系；您孩子的特点是独一无二的。","诊断是获得支持的大门，而不是对孩子的限制。","您是孩子最重要的老师，可以和团队一起学习。"],
    try:"写下孩子喜欢做或擅长的三件事。在下次就诊时分享，让团队以孩子的优势为基础开展工作。"}},
  "1-2": {min:5, pdf:"first-steps",
   en:{t:"Services in California and how to request them",
    body:["In California, support usually comes from three places, and you can contact all three at the same time.",
     "Your regional center coordinates state-funded developmental services. If your child is under 3, ask about Early Start. If your child is 3 or older, ask for an intake. You can call yourself; no referral is needed.",
     "Your school district is responsible for special education from age 3. Ask for a special education evaluation in writing, and keep a dated copy. The evaluation can lead to an IEP.",
     "Your health plan may cover Behavioral Health Treatment (BHT), which includes ABA. Many California plans are required to cover it, and Medi-Cal covers it for members under 21 when medically necessary. Ask what you need to start."],
    take:["Regional center, school district and health plan are three separate doors.","Requests to the school should be in writing and dated.","You can call the regional center yourself."],
    try:"This week, make one call or send one written request from this lesson. Note the date and who you spoke with."},
   es:{t:"Servicios en California y cómo solicitarlos",
    body:["En California, el apoyo suele venir de tres lugares, y puede contactar a los tres al mismo tiempo.",
     "Su centro regional coordina los servicios del desarrollo financiados por el estado. Si su hijo es menor de 3 años, pregunte por Early Start. Si tiene 3 años o más, pida una cita de admisión (intake). Puede llamar usted mismo; no necesita una referencia.",
     "Su distrito escolar es responsable de la educación especial a partir de los 3 años. Pida una evaluación de educación especial por escrito y guarde una copia con fecha. La evaluación puede llevar a un IEP.",
     "Su plan de salud puede cubrir el Tratamiento de Salud Conductual (BHT), que incluye ABA. Muchos planes de California están obligados a cubrirlo, y Medi-Cal lo cubre para miembros menores de 21 años cuando es médicamente necesario. Pregunte qué necesita para empezar."],
    take:["El centro regional, el distrito escolar y el plan de salud son tres puertas distintas.","Las solicitudes a la escuela deben ser por escrito y con fecha.","Puede llamar al centro regional usted mismo."],
    try:"Esta semana, haga una llamada o envíe una solicitud por escrito de esta lección. Anote la fecha y con quién habló."},
   zh:{t:"加州的服务以及如何申请",
    body:["在加州，支持通常来自三个渠道，您可以同时联系这三方。",
     "区域中心负责协调由州政府资助的发展障碍服务。如果孩子未满3岁，请询问“早期起步”（Early Start）；如果孩子已满3岁，请申请受理评估（intake）。您可以自己打电话，无需转介。",
     "从3岁起，学区负责提供特殊教育。请以书面形式申请特殊教育评估，并保留注明日期的副本。评估结果可能会促成一份IEP。",
     "您的医疗保险可能涵盖行为健康治疗（BHT），其中包括ABA。加州许多保险计划依法必须提供这项保障；对于21岁以下、经评估有医疗必要的成员，Medi-Cal也提供这项服务。请询问开始治疗需要哪些手续。"],
    take:["区域中心、学区和医疗保险是三个不同的渠道。","向学校提出的申请应采用书面形式并注明日期。","您可以自己打电话联系区域中心。"],
    try:"本周，完成本课提到的一个电话或一份书面申请。记下日期和与您交谈的人。"}},
  "1-3": {min:4, pdf:"first-steps",
   en:{t:"Reading the evaluation report and starting your folder",
    body:["An evaluation report can run many pages. Most follow the same order: background and history, the assessments used, results, the diagnosis, and recommendations.",
     "Start with the recommendations section. It is your to-do list: the services, therapies and next steps the clinician suggests. Agencies and schools will read it closely too.",
     "Then start a family folder, on paper or on your phone. Keep the report, insurance letters, regional center letters, school documents and a simple log of every call. A good folder saves hours and helps you speak up with confidence."],
    take:["Read the recommendations first; they are your next steps.","Ask the clinician to explain any term you don't understand.","Keep every document and call note in one family folder."],
    try:"Highlight each recommendation in your child's report and write who can provide it: regional center, school or health plan."},
   es:{t:"Cómo leer el informe de evaluación y empezar su carpeta",
    body:["Un informe de evaluación puede tener muchas páginas. La mayoría sigue el mismo orden: antecedentes e historia, las pruebas utilizadas, los resultados, el diagnóstico y las recomendaciones.",
     "Empiece por la sección de recomendaciones. Es su lista de tareas: los servicios, las terapias y los siguientes pasos que sugiere el profesional. Las agencias y las escuelas también la leerán con atención.",
     "Luego arme una carpeta familiar, en papel o en su teléfono. Guarde el informe, las cartas del seguro, las cartas del centro regional, los documentos escolares y un registro sencillo de cada llamada. Una buena carpeta le ahorra horas y le ayuda a abogar por su hijo con confianza."],
    take:["Lea primero las recomendaciones; son sus siguientes pasos.","Pida al profesional que le explique cualquier término que no entienda.","Guarde todos los documentos y notas de llamadas en una sola carpeta familiar."],
    try:"Resalte cada recomendación en el informe de su hijo y escriba quién puede proporcionarla: el centro regional, la escuela o el plan de salud."},
   zh:{t:"阅读评估报告，建立家庭资料夹",
    body:["评估报告可能有很多页。大多数报告的顺序相同：背景和病史、使用的评估工具、结果、诊断以及建议。",
     "先从“建议”部分读起。这就是您的待办清单：专业人员建议的服务、治疗和下一步行动。相关机构和学校也会仔细阅读这一部分。",
     "然后建立一个家庭资料夹，纸质或手机上均可。保存评估报告、保险信件、区域中心信件、学校文件，以及每次通话的简单记录。一个好的资料夹能为您节省大量时间，也能帮助您更有信心地为孩子发声。"],
    take:["先读建议部分；那就是您的下一步。","遇到不懂的术语，请专业人员解释。","把所有文件和通话记录集中保存在一个家庭资料夹里。"],
    try:"在孩子的报告中标出每一条建议，并写下可以提供该服务的机构：区域中心、学校或医疗保险。"}},
  "2-1": {min:5, pdf:"family-glossary",
   en:{t:"How ABA works",
    body:["Applied Behavior Analysis (ABA) teaches meaningful skills by breaking them into small steps and reinforcing progress. It usually follows a cycle.",
     "First, a BCBA assesses your child's strengths and needs. Next, the BCBA writes a treatment plan with measurable goals. Then an RBT works with your child in sessions while recording data. The BCBA reviews that data, supervises the RBT and updates the plan.",
     "Good ABA is individualized, focuses on skills that matter to your child and family, pays attention to your child's comfort and willingness to take part, and includes you as part of the team."],
    take:["Assessment, plan, sessions, data, review: then the cycle repeats.","Goals should be measurable and meaningful to your family.","Your child's comfort and your input are part of good ABA."],
    try:"Ask your BCBA to walk you through one current goal: why it was chosen and how progress is measured."},
   es:{t:"Cómo funciona ABA",
    body:["El Análisis Aplicado de la Conducta (ABA) enseña habilidades significativas dividiéndolas en pasos pequeños y reforzando el progreso. Por lo general sigue un ciclo.",
     "Primero, un BCBA evalúa las fortalezas y necesidades de su hijo. Después, el BCBA escribe un plan de tratamiento con metas medibles. Luego, un RBT trabaja con su hijo en las sesiones mientras registra datos. El BCBA revisa esos datos, supervisa al RBT y actualiza el plan.",
     "Un buen programa de ABA es individualizado, se enfoca en habilidades importantes para su hijo y su familia, presta atención a la comodidad y la disposición de su hijo para participar, y lo incluye a usted como parte del equipo."],
    take:["Evaluación, plan, sesiones, datos, revisión: y el ciclo se repite.","Las metas deben ser medibles y significativas para su familia.","La comodidad de su hijo y su opinión son parte de un buen ABA."],
    try:"Pida a su BCBA que le explique una meta actual: por qué se eligió y cómo se mide el progreso."},
   zh:{t:"ABA如何运作",
    body:["应用行为分析（ABA）把有意义的技能拆分成小步骤，并通过强化来巩固进步。它通常遵循一个循环。",
     "首先，BCBA评估孩子的优势和需求。接着，BCBA制定包含可衡量目标的治疗计划。然后，RBT在治疗中与孩子一起练习，同时记录数据。BCBA审阅这些数据，督导RBT，并更新计划。",
     "好的ABA是个别化的，关注对孩子和家庭真正重要的技能，留意孩子是否感到舒适、是否愿意参与，并把您视为团队的一员。"],
    take:["评估、计划、治疗、数据、复核，然后循环往复。","目标应当可衡量，并且对您的家庭有意义。","孩子的舒适感和您的意见，都是好的ABA的一部分。"],
    try:"请BCBA向您讲解孩子目前的一个目标：为什么选择它，以及如何衡量进展。"}},
  "2-2": {min:4, pdf:"questions-for-your-aba-team",
   en:{t:"Getting the most from parent training",
    body:["Parent training, also called caregiver training, is time with your child's BCBA to learn the strategies used in therapy so you can use them at home. Most plans include it, and many health plans expect it.",
     "The most effective sessions follow a simple pattern: the BCBA explains a strategy, shows you how it looks, watches you try it, and gives feedback. Then you practice at home and report back.",
     "Focus on one or two strategies at a time. Bring questions, and ask for examples from your real routines: mealtime, bath time, getting out the door."],
    take:["Learn by watching, trying and getting feedback.","Practice one or two strategies at a time.","Bring your real routines and questions to every session."],
    try:"Before your next parent training, write down the hardest part of your child's day and ask for one strategy for that moment."},
   es:{t:"Cómo aprovechar el entrenamiento para padres",
    body:["El entrenamiento para padres, también llamado capacitación para cuidadores, es tiempo con el BCBA de su hijo para aprender las estrategias que se usan en terapia y poder usarlas en casa. La mayoría de los planes lo incluyen, y muchos planes de salud lo esperan.",
     "Las sesiones más efectivas siguen un patrón sencillo: el BCBA explica una estrategia, le muestra cómo se ve, lo observa a usted intentarlo y le da sugerencias. Después usted practica en casa y comenta cómo le fue.",
     "Concéntrese en una o dos estrategias a la vez. Lleve preguntas y pida ejemplos de sus rutinas reales: la comida, el baño, la salida de casa."],
    take:["Aprenda observando, intentando y recibiendo sugerencias.","Practique una o dos estrategias a la vez.","Lleve sus rutinas reales y sus preguntas a cada sesión."],
    try:"Antes de su próximo entrenamiento para padres, escriba cuál es la parte más difícil del día de su hijo y pida una estrategia para ese momento."},
   zh:{t:"充分利用家长培训",
    body:["家长培训（也称照顾者培训）是与孩子的BCBA一起学习治疗中所用策略的时间，让您能够在家中使用这些策略。大多数治疗计划都包含家长培训，许多医疗保险也期望家长参与。",
     "最有效的培训遵循一个简单的模式：BCBA讲解一项策略，示范给您看，观察您尝试，并给出反馈。之后您在家练习，并在下次反馈效果。",
     "每次专注于一到两项策略。带上您的问题，并请BCBA结合您真实的日常生活举例：吃饭、洗澡、出门。"],
    take:["通过观察、尝试和获得反馈来学习。","每次练习一到两项策略。","每次培训都带上真实的日常情境和问题。"],
    try:"在下次家长培训之前，写下孩子一天中最困难的时刻，并请BCBA针对那个时刻提供一项策略。"}},
  "2-3": {min:4, pdf:null,
   en:{t:"Understanding goals and progress data",
    body:["Good goals are written so anyone can tell whether they were met. For example: “Will request help using words or a device in 4 out of 5 opportunities across two weeks.”",
     "Your team records data during sessions and usually shows it as a graph. Look at the direction of the line: rising means the skill is growing, flat means it may be time to change the approach, and falling is worth discussing right away.",
     "You can ask to see the data at any time. You can also ask for goals that reflect your family's priorities, culture and language."],
    take:["A clear goal says what, how often and over what period.","A flat line is a signal to adjust, not a failure.","You can ask to see the data and to add family priorities."],
    try:"At your next meeting, ask: “Which goal is going best, which is stuck, and what will we change?”"},
   es:{t:"Cómo entender las metas y los datos de progreso",
    body:["Las buenas metas se escriben de forma que cualquiera pueda saber si se cumplieron. Por ejemplo: «Pedirá ayuda usando palabras o un dispositivo en 4 de 5 oportunidades durante dos semanas».",
     "Su equipo registra datos durante las sesiones y suele mostrarlos en una gráfica. Fíjese en la dirección de la línea: si sube, la habilidad está creciendo; si se mantiene plana, puede ser momento de cambiar el enfoque; si baja, conviene hablarlo de inmediato.",
     "Puede pedir ver los datos en cualquier momento. También puede pedir metas que reflejen las prioridades, la cultura y el idioma de su familia."],
    take:["Una meta clara dice qué, con qué frecuencia y en qué periodo.","Una línea plana es una señal para ajustar, no un fracaso.","Puede pedir ver los datos y agregar las prioridades de su familia."],
    try:"En su próxima reunión, pregunte: «¿Qué meta va mejor, cuál está estancada y qué vamos a cambiar?»"},
   zh:{t:"理解目标和进展数据",
    body:["好的目标写得清清楚楚，任何人都能判断是否已经达成。例如：“在两周内，5次机会中有4次能用语言或设备请求帮助。”",
     "团队会在治疗中记录数据，通常以图表呈现。请留意曲线的走向：上升表示技能在进步；持平可能意味着需要调整方法；下降则应立即讨论。",
     "您可以随时要求查看数据，也可以要求设定能体现家庭优先事项、文化和语言的目标。"],
    take:["清晰的目标说明做什么、多频繁、在多长时间内。","曲线持平是需要调整的信号，而不是失败。","您可以要求查看数据，并加入家庭的优先事项。"],
    try:"在下次会议上问：“哪个目标进展最好？哪个停滞了？我们要做什么调整？”"}},
  "3-1": {min:4, pdf:"carrying-progress-home",
   en:{t:"Consistency: the same words and the same prompts",
    body:["Children learn fastest when the people around them respond in the same way. When home and therapy use the same words, signs and prompts, a skill learned in one place carries into the other. Behavior analysts call this generalization.",
     "Ask your child's team which phrases and prompts they use, and borrow them. If the team says “first shoes, then park,” say it the same way at home.",
     "Pair consistency with specific praise, given right away: “You asked for help with words. Great asking!” tells your child exactly what to do again."],
    take:["Matching the team's words helps skills carry over.","Specific, immediate praise teaches more than “good job.”","Small, daily repetition beats occasional long practice."],
    try:"Ask your team for the three phrases they use most, and use them at home this week."},
   es:{t:"Consistencia: las mismas palabras y las mismas ayudas",
    body:["Los niños aprenden más rápido cuando las personas a su alrededor responden de la misma manera. Cuando la casa y la terapia usan las mismas palabras, señas y ayudas, una habilidad aprendida en un lugar se traslada al otro. Los analistas de conducta llaman a esto generalización.",
     "Pregunte al equipo de su hijo qué frases y ayudas usan, y adóptelas. Si el equipo dice «primero zapatos, luego parque», dígalo de la misma manera en casa.",
     "Combine la consistencia con elogios específicos e inmediatos: «Pediste ayuda con palabras. ¡Muy bien pedido!» le dice a su hijo exactamente qué repetir."],
    take:["Usar las palabras del equipo ayuda a que las habilidades se transfieran.","Un elogio específico e inmediato enseña más que «bien hecho».","La repetición diaria y breve funciona mejor que la práctica larga y ocasional."],
    try:"Pida a su equipo las tres frases que más usan y úselas en casa esta semana."},
   zh:{t:"保持一致：相同的用语和提示",
    body:["当身边的人以相同的方式回应时，孩子学得最快。当家庭和治疗使用相同的词语、手势和提示时，在一个地方学到的技能就能迁移到另一个地方。行为分析师称之为“泛化”。",
     "询问孩子的团队使用哪些说法和提示，并在家里沿用。如果团队说“先穿鞋，再去公园”，在家也用同样的说法。",
     "在保持一致的同时，立即给予具体的表扬：“你用说话来请求帮助了，问得真好！”这样孩子就清楚地知道下次该怎么做。"],
    take:["沿用团队的用语，有助于技能迁移。","具体而及时的表扬，比“做得好”更有教育意义。","每天短时间的重复，比偶尔长时间的练习更有效。"],
    try:"请团队告诉您他们最常用的三个说法，并在本周在家使用。"}},
  "3-2": {min:4, pdf:"carrying-progress-home",
   en:{t:"Predictable days: visual schedules and real choices",
    body:["Many children with autism feel calmer when they know what is coming next. Visual schedules, a row of pictures or words showing the steps of a routine, make the day easier to follow.",
     "“First, then” statements do the same thing in one sentence: “First bath, then story.” Keep them short and follow through.",
     "Offering two clear choices gives your child a sense of control and a reason to communicate: “Apple or crackers?” while holding up both. Choices work best when you are happy with either answer."],
    take:["Pictures or words can show what comes next.","“First, then” makes transitions easier; always follow through.","Offer two choices you are happy with either way."],
    try:"Make a picture schedule for one routine that is hard right now, such as getting out the door in the morning."},
   es:{t:"Días predecibles: horarios visuales y opciones reales",
    body:["Muchos niños con autismo se sienten más tranquilos cuando saben qué viene después. Los horarios visuales, una fila de imágenes o palabras que muestran los pasos de una rutina, hacen que el día sea más fácil de seguir.",
     "Las frases de «primero... luego...» hacen lo mismo en una sola oración: «Primero el baño, luego el cuento». Manténgalas cortas y cumpla lo que dice.",
     "Ofrecer dos opciones claras le da a su hijo sensación de control y una razón para comunicarse: «¿Manzana o galletas?», mostrando ambas. Las opciones funcionan mejor cuando cualquiera de las dos respuestas le parece bien."],
    take:["Las imágenes o palabras pueden mostrar lo que viene después.","«Primero... luego...» facilita las transiciones; siempre cumpla.","Ofrezca dos opciones que le parezcan bien a usted."],
    try:"Haga un horario con imágenes para una rutina que hoy sea difícil, como salir de casa por la mañana."},
   zh:{t:"可预测的一天：视觉日程表和真正的选择",
    body:["许多自闭症孩子在知道接下来会发生什么时会更平静。视觉日程表（用一排图片或文字展示日常流程的各个步骤）能让一天更容易跟上。",
     "“先……再……”的说法用一句话就能达到同样的效果：“先洗澡，再讲故事。”句子要简短，并且说到做到。",
     "提供两个清楚的选项，能给孩子掌控感，也给孩子一个沟通的理由：同时拿出两样东西问“苹果还是饼干？”当两个答案您都能接受时，选择的效果最好。"],
    take:["图片或文字可以展示接下来会发生什么。","“先……再……”能让过渡更顺利；一定要说到做到。","提供两个您都能接受的选项。"],
    try:"为目前比较困难的一个日常流程制作图片日程表，例如早上出门。"}},
  "3-3": {min:4, pdf:"carrying-progress-home",
   en:{t:"Everyday reasons to communicate",
    body:["Children communicate more when they have a reason to. You can create small, friendly reasons throughout the day: put a favorite toy in sight but out of reach, give a snack container that is hard to open, or pause before the best part of a song.",
     "Then wait. A pause of a few seconds gives your child time to ask in whatever way works for them: words, signs, pointing, a picture or an AAC device. Every form of communication counts, so respond to all of them.",
     "Keep a simple log of what worked and when, and share it at your next parent training. Your notes help the team build on progress at home."],
    take:["Create small reasons to ask, then wait.","Words, signs, pictures and devices are all your child's voice.","A simple log turns home practice into information your team can use."],
    try:"Try one communication opportunity at each meal for a week, and note what your child did."},
   es:{t:"Razones diarias para comunicarse",
    body:["Los niños se comunican más cuando tienen una razón para hacerlo. Puede crear razones pequeñas y amables a lo largo del día: ponga un juguete favorito a la vista pero fuera de su alcance, ofrezca un recipiente de botana difícil de abrir o haga una pausa antes de la mejor parte de una canción.",
     "Después, espere. Una pausa de unos segundos le da a su hijo tiempo para pedir de la forma que le funcione: palabras, señas, señalar, una imagen o un dispositivo de CAA. Toda forma de comunicación cuenta, así que responda a todas.",
     "Lleve un registro sencillo de lo que funcionó y cuándo, y compártalo en su próximo entrenamiento para padres. Sus notas ayudan al equipo a aprovechar el progreso en casa."],
    take:["Cree pequeñas razones para pedir y luego espere.","Las palabras, las señas, las imágenes y los dispositivos son la voz de su hijo.","Un registro sencillo convierte la práctica en casa en información útil para el equipo."],
    try:"Durante una semana, cree una oportunidad de comunicación en cada comida y anote lo que hizo su hijo."},
   zh:{t:"在日常生活中创造沟通的理由",
    body:["当孩子有理由沟通时，他们会沟通得更多。您可以在一天中创造一些小而友善的理由：把喜欢的玩具放在看得见但够不着的地方，给一个不容易打开的零食盒，或者在歌曲最精彩的部分前停顿一下。",
     "然后等待。停顿几秒钟，给孩子时间用适合自己的方式提出请求：说话、手语、指向、图片或AAC设备。每一种沟通方式都很重要，请回应每一种。",
     "简单记录什么方法有效、在什么时候有效，并在下次家长培训时分享。您的记录能帮助团队在家庭进步的基础上继续推进。"],
    take:["创造提出请求的小理由，然后等待。","说话、手语、图片和设备，都是孩子的声音。","简单的记录能把在家的练习变成团队可用的信息。"],
    try:"连续一周，在每顿饭时创造一次沟通机会，并记录孩子的反应。"}}
 },
 quiz: [
  {ans:1,
   en:{q:"Your child is 2 years old and was just diagnosed. Which program should you ask your regional center about?", o:["An IEP","Early Start","An IPP","Medi-Cal"], why:"Early Start is California's early intervention program for children under 3, coordinated through regional centers. An IEP comes from the school district from age 3."},
   es:{q:"Su hijo tiene 2 años y acaba de recibir el diagnóstico. ¿Sobre qué programa debe preguntar en su centro regional?", o:["Un IEP","Early Start","Un IPP","Medi-Cal"], why:"Early Start es el programa de intervención temprana de California para niños menores de 3 años, coordinado por los centros regionales. El IEP lo ofrece el distrito escolar a partir de los 3 años."},
   zh:{q:"您的孩子2岁，刚刚确诊。您应该向区域中心询问哪个项目？", o:["IEP","早期起步（Early Start）","IPP","Medi-Cal"], why:"早期起步是加州为3岁以下儿童提供的早期干预项目，由区域中心负责协调。IEP则由学区从孩子3岁起提供。"}},
  {ans:2,
   en:{q:"What is the most effective way to learn a new strategy in parent training?", o:["Read about it on your own first","Wait until the RBT has mastered it","Have the BCBA show you, then try it while they give feedback","Practice several new strategies at once"], why:"Watching, trying and getting feedback is how most parents learn a strategy well. Focusing on one or two at a time helps it stick."},
   es:{q:"¿Cuál es la forma más eficaz de aprender una estrategia nueva en el entrenamiento para padres?", o:["Leer sobre ella por su cuenta primero","Esperar a que el RBT la domine","Que el BCBA le muestre cómo hacerlo y luego intentarlo mientras le da sugerencias","Practicar varias estrategias nuevas a la vez"], why:"Observar, intentar y recibir sugerencias es como la mayoría de los padres aprende bien una estrategia. Concentrarse en una o dos a la vez ayuda a que se quede."},
   zh:{q:"在家长培训中，学习一项新策略最有效的方式是什么？", o:["先自己阅读相关资料","等RBT熟练掌握之后再学","请BCBA示范，然后在BCBA给予反馈的同时自己尝试","同时练习好几项新策略"], why:"观察、尝试并获得反馈，是大多数家长掌握策略的方式。每次专注于一两项策略，更容易巩固。"}},
  {ans:1,
   en:{q:"Your child points to a picture of juice instead of saying the word. What should you do?", o:["Wait until they say the word","Respond and give the juice: every form of communication counts","Ignore the request so they try harder","Take the picture away"], why:"Pointing to a picture is communication. Responding teaches your child that communicating works, which builds the foundation for more."},
   es:{q:"Su hijo señala una imagen de jugo en lugar de decir la palabra. ¿Qué debe hacer?", o:["Esperar a que diga la palabra","Responder y darle el jugo: toda forma de comunicación cuenta","Ignorar la petición para que se esfuerce más","Quitarle la imagen"], why:"Señalar una imagen es comunicación. Responder le enseña a su hijo que comunicarse funciona, y eso construye la base para más."},
   zh:{q:"孩子指着果汁的图片，而不是说出这个词。您应该怎么做？", o:["等孩子说出这个词再说","回应并给孩子果汁：每一种沟通方式都很重要","不理会请求，让孩子更努力","把图片拿走"], why:"指向图片就是沟通。及时回应能让孩子明白沟通是有效的，从而为更多沟通打下基础。"}}
 ],
 passMark: 2
};

// ===== Accounts, progress and quiz =====
// When the site goes live, paste the Firebase web config here. While it is null the page runs in preview mode:
// accounts and progress are saved only in this browser.
var FIREBASE_CONFIG = {"apiKey": "AIzaSyAbsWktrZnpspnXXjblgQ1rVIWY0CuJKxo", "authDomain": "autismkinassociation.firebaseapp.com", "projectId": "autismkinassociation", "storageBucket": "autismkinassociation.firebasestorage.app", "messagingSenderId": "465613010185", "appId": "1:465613010185:web:03d4706d20b6425e514fd8"};

var LT = {
en:{
 nav_learn:"My learning", preview:"Preview mode: accounts and progress are saved only in this browser until the site goes live.",
 in_title:"Your learning, saved", in_lede:"Create a free account to work through the three pillars at your own pace. We'll remember where you left off.",
 in_b1:"Nine short lessons, about five minutes each", in_b2:"Progress saved for every pillar", in_b3:"A final three-question quiz to finish the course",
 tab_up:"Create account", tab_in:"Sign in", f_first:"First name", f_pass:"Password", f_pass_hint:"At least 8 characters", f_lang_pref:"Course language",
 show:"Show", hide:"Hide", btn_up:"Create free account", btn_in:"Sign in", forgot:"Forgot your password?", btn_reset:"Send reset link", back_in:"Back to sign in",
 reset_title:"Reset your password", reset_lede:"Enter the email you signed up with and we'll send a link to choose a new password.",
 reset_sent:"If an account exists for that email, a reset link is on its way. Check your inbox.", reset_preview:"Password reset emails will work once the site is live.",
 privacy:"We store your first name, email, course language and progress. We never sell your information, and you can ask us to delete your account at any time by emailing info@autismkin.com.",
 e_name:"Enter your first name.", e_email:"Enter an email address in the format name@example.com.", e_pass:"Use a password with at least 8 characters.",
 e_exists:"An account with this email already exists. Sign in instead.", e_wrong:"That email and password don't match. Try again or reset your password.",
 e_many:"Too many attempts. Wait a few minutes and try again.", e_net:"We couldn't reach the server. Check your connection and try again.", e_generic:"Something went wrong. Try again, or email info@autismkin.com.",
 hello:"Welcome, {name}", overall:"{d} of {t} lessons complete", continue:"Continue: {title}", start:"Start the course", all_done:"All lessons complete",
 lessons_of:"{d} of {t} lessons", minutes:"{m} min", completed:"Completed", not_started:"Not started", open:"Open",
 quiz_title:"Final quiz", quiz_locked:"Complete all nine lessons to unlock the final quiz.", quiz_ready:"Three questions on what you've learned.", quiz_take:"Take the quiz",
 quiz_passed:"Passed with {s} of 3", quiz_retake:"Retake", signed_in_as:"Signed in as {email}", sign_out:"Sign out",
 lesson_n:"Lesson {n} of 3", takeaways:"Key takeaways", try_home:"Try this at home", related:"Related guide", mark:"Mark complete and continue", mark_last:"Mark complete",
 done_next:"Next lesson", back_dash:"Back to My learning", is_done:"You completed this lesson.", need_sign:"Sign in to view lessons and save your progress.",
 q_intro:"Choose one answer for each question. You need {p} of 3 correct to finish the course.", q_submit:"Submit answers", q_answer_all:"Answer all three questions before submitting.",
 q_result:"You answered {s} of 3 correctly.", q_pass:"You've completed the Autism Kin caregiver course. Well done.", q_fail:"Review the lessons and try again whenever you're ready.",
 q_correct:"Correct.", q_wrong:"Not quite. The answer is: {a}", q_again:"Try again", q_locked_t:"The final quiz is locked",
 pdf_label:"Download the PDF", progress_label:"Course progress"
},
es:{
 nav_learn:"Mi aprendizaje", preview:"Modo de vista previa: las cuentas y el progreso se guardan solo en este navegador hasta que el sitio esté en línea.",
 in_title:"Su aprendizaje, guardado", in_lede:"Cree una cuenta gratuita para avanzar en los tres pilares a su propio ritmo. Recordaremos dónde se quedó.",
 in_b1:"Nueve lecciones cortas, de unos cinco minutos cada una", in_b2:"Progreso guardado en cada pilar", in_b3:"Una prueba final de tres preguntas para terminar el curso",
 tab_up:"Crear cuenta", tab_in:"Iniciar sesión", f_first:"Nombre", f_pass:"Contraseña", f_pass_hint:"Al menos 8 caracteres", f_lang_pref:"Idioma del curso",
 show:"Mostrar", hide:"Ocultar", btn_up:"Crear cuenta gratuita", btn_in:"Iniciar sesión", forgot:"¿Olvidó su contraseña?", btn_reset:"Enviar enlace", back_in:"Volver a iniciar sesión",
 reset_title:"Restablecer su contraseña", reset_lede:"Escriba el correo con el que se registró y le enviaremos un enlace para elegir una contraseña nueva.",
 reset_sent:"Si existe una cuenta con ese correo, el enlace va en camino. Revise su bandeja de entrada.", reset_preview:"Los correos para restablecer la contraseña funcionarán cuando el sitio esté en línea.",
 privacy:"Guardamos su nombre, correo, idioma del curso y progreso. Nunca vendemos su información, y puede pedirnos que eliminemos su cuenta en cualquier momento escribiendo a info@autismkin.com.",
 e_name:"Escriba su nombre.", e_email:"Escriba un correo con el formato nombre@ejemplo.com.", e_pass:"Use una contraseña de al menos 8 caracteres.",
 e_exists:"Ya existe una cuenta con este correo. Inicie sesión.", e_wrong:"El correo y la contraseña no coinciden. Intente de nuevo o restablezca su contraseña.",
 e_many:"Demasiados intentos. Espere unos minutos e intente de nuevo.", e_net:"No pudimos conectar con el servidor. Revise su conexión e intente de nuevo.", e_generic:"Algo salió mal. Intente de nuevo o escriba a info@autismkin.com.",
 hello:"Bienvenido, {name}", overall:"{d} de {t} lecciones completadas", continue:"Continuar: {title}", start:"Empezar el curso", all_done:"Todas las lecciones completadas",
 lessons_of:"{d} de {t} lecciones", minutes:"{m} min", completed:"Completada", not_started:"Sin empezar", open:"Abrir",
 quiz_title:"Prueba final", quiz_locked:"Complete las nueve lecciones para desbloquear la prueba final.", quiz_ready:"Tres preguntas sobre lo que aprendió.", quiz_take:"Hacer la prueba",
 quiz_passed:"Aprobada con {s} de 3", quiz_retake:"Repetir", signed_in_as:"Sesión iniciada como {email}", sign_out:"Cerrar sesión",
 lesson_n:"Lección {n} de 3", takeaways:"Ideas clave", try_home:"Pruébelo en casa", related:"Guía relacionada", mark:"Marcar como completada y continuar", mark_last:"Marcar como completada",
 done_next:"Siguiente lección", back_dash:"Volver a Mi aprendizaje", is_done:"Completó esta lección.", need_sign:"Inicie sesión para ver las lecciones y guardar su progreso.",
 q_intro:"Elija una respuesta para cada pregunta. Necesita {p} de 3 correctas para terminar el curso.", q_submit:"Enviar respuestas", q_answer_all:"Responda las tres preguntas antes de enviar.",
 q_result:"Respondió correctamente {s} de 3.", q_pass:"Completó el curso para cuidadores de Autism Kin. ¡Felicidades!", q_fail:"Repase las lecciones e intente de nuevo cuando quiera.",
 q_correct:"Correcto.", q_wrong:"No exactamente. La respuesta es: {a}", q_again:"Intentar de nuevo", q_locked_t:"La prueba final está bloqueada",
 pdf_label:"Descargar el PDF", progress_label:"Progreso del curso"
},
zh:{
 nav_learn:"我的学习", preview:"预览模式：在网站正式上线前，账户和学习进度仅保存在此浏览器中。",
 in_title:"您的学习进度，随时保存", in_lede:"创建免费账户，按照自己的节奏完成三大支柱课程。我们会记住您学到了哪里。",
 in_b1:"九节简短课程，每节约五分钟", in_b2:"每个支柱的进度都会保存", in_b3:"最后完成一个三道题的测验，即可结业",
 tab_up:"创建账户", tab_in:"登录", f_first:"名字", f_pass:"密码", f_pass_hint:"至少8个字符", f_lang_pref:"课程语言",
 show:"显示", hide:"隐藏", btn_up:"创建免费账户", btn_in:"登录", forgot:"忘记密码？", btn_reset:"发送重置链接", back_in:"返回登录",
 reset_title:"重置密码", reset_lede:"请输入您注册时使用的电子邮箱，我们会发送一个设置新密码的链接。",
 reset_sent:"如果该邮箱已注册，重置链接正在发送中。请查收邮件。", reset_preview:"网站正式上线后，即可发送重置密码邮件。",
 privacy:"我们保存您的名字、电子邮箱、课程语言和学习进度。我们绝不出售您的信息；您可以随时发送邮件至 info@autismkin.com，要求删除您的账户。",
 e_name:"请输入您的名字。", e_email:"请按 name@example.com 的格式输入电子邮箱。", e_pass:"请使用至少8个字符的密码。",
 e_exists:"该邮箱已注册账户，请直接登录。", e_wrong:"邮箱与密码不匹配。请重试或重置密码。",
 e_many:"尝试次数过多，请等几分钟再试。", e_net:"无法连接服务器。请检查网络后重试。", e_generic:"出现问题，请重试，或发送邮件至 info@autismkin.com。",
 hello:"欢迎，{name}", overall:"已完成 {d}/{t} 节课", continue:"继续学习：{title}", start:"开始课程", all_done:"所有课程已完成",
 lessons_of:"{d}/{t} 节课", minutes:"{m} 分钟", completed:"已完成", not_started:"未开始", open:"打开",
 quiz_title:"结业测验", quiz_locked:"完成全部九节课后即可解锁结业测验。", quiz_ready:"三道题，检验您学到的内容。", quiz_take:"开始测验",
 quiz_passed:"已通过，答对 {s}/3", quiz_retake:"重新测验", signed_in_as:"当前登录：{email}", sign_out:"退出登录",
 lesson_n:"第 {n} 课，共 3 课", takeaways:"要点", try_home:"在家试一试", related:"相关指南", mark:"标记为完成并继续", mark_last:"标记为完成",
 done_next:"下一课", back_dash:"返回我的学习", is_done:"您已完成本课。", need_sign:"请登录以查看课程并保存学习进度。",
 q_intro:"每道题选择一个答案。答对 {p}/3 即可完成课程。", q_submit:"提交答案", q_answer_all:"请回答全部三道题后再提交。",
 q_result:"您答对了 {s}/3 道题。", q_pass:"恭喜您完成 Autism Kin 家长课程！", q_fail:"请复习课程内容，准备好后再试一次。",
 q_correct:"回答正确。", q_wrong:"不太对。正确答案是：{a}", q_again:"再试一次", q_locked_t:"结业测验尚未解锁",
 pdf_label:"下载PDF", progress_label:"课程进度"
}};
function lt(k, vars){ var s = (LT[lang] && LT[lang][k]) || LT.en[k] || ""; if (vars) for (var v in vars) s = s.split("{" + v + "}").join(vars[v]); return s; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var ALL_LESSONS = COURSE.pillars.reduce(function(a, p){ return a.concat(p.lessons); }, []);
function L(id){ var x = COURSE.lessons[id]; return x[lang] || x.en; }
function pillarName(n){ return t(["pI_n","pII_n","pIII_n"][n-1]); }

// ---------- storage adapters ----------
var Store = (function(){
  var listeners = [], user = null, profile = null, mode = FIREBASE_CONFIG ? "firebase" : "preview";
  function emit(){ listeners.forEach(function(f){ f(user, profile); }); }
  function blank(name, lng){ return {name:name || "", lang:lng || "en", done:{}, quiz:null}; }

  // Preview: browser storage only
  var mem = {}, memSession = null;
  function lsGet(k){ try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; }catch(e){ return mem[k] || null; } }
  function lsSet(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ mem[k] = v; } }
  function hash(str){
    try{ return crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function(b){ return Array.from(new Uint8Array(b)).map(function(x){ return x.toString(16).padStart(2,"0"); }).join(""); }); }
    catch(e){ return Promise.resolve(btoa(unescape(encodeURIComponent(str)))); }
  }
  function err(code){ var e = new Error(code); e.code = code; return e; }
  var preview = {
    init:function(){ var s = lsGet("ak-session"); var accts = lsGet("ak-accounts") || {};
      if (s && accts[s]){ user = {email:s}; profile = accts[s].profile; } emit(); },
    signUp:function(name, email, pass, lng){ var accts = lsGet("ak-accounts") || {}; email = email.toLowerCase();
      if (accts[email]) return Promise.reject(err("exists"));
      return hash(email + ":" + pass).then(function(h){ accts[email] = {h:h, profile:blank(name, lng)}; lsSet("ak-accounts", accts); lsSet("ak-session", email); Track.hit("signup");
        user = {email:email}; profile = accts[email].profile; emit(); }); },
    signIn:function(email, pass){ var accts = lsGet("ak-accounts") || {}; email = email.toLowerCase();
      return hash(email + ":" + pass).then(function(h){ if (!accts[email] || accts[email].h !== h) throw err("wrong");
        lsSet("ak-session", email); user = {email:email}; profile = accts[email].profile; emit(); }); },
    reset:function(){ return Promise.resolve("preview"); },
    signOut:function(){ try{ localStorage.removeItem("ak-session"); }catch(e){} delete mem["ak-session"]; user = null; profile = null; emit(); return Promise.resolve(); },
    save:function(patch, quiet){ var accts = lsGet("ak-accounts") || {}; if (!user || !accts[user.email]) return Promise.resolve();
      Object.assign(profile, patch); accts[user.email].profile = profile; lsSet("ak-accounts", accts); if (!quiet) emit(); return Promise.resolve(); }
  };

  // Live: Firebase Authentication + Cloud Firestore (users/{uid})
  var fb = null, signingUp = false;
  function loadScript(src){ return new Promise(function(res, rej){ var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function mapErr(e){ var c = (e && e.code) || "";
    if (c.indexOf("email-already-in-use") > -1) return err("exists");
    if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return err("wrong");
    if (c.indexOf("too-many-requests") > -1) return err("many");
    if (c.indexOf("network") > -1) return err("net");
    if (c.indexOf("invalid-email") > -1) return err("email");
    if (c.indexOf("weak-password") > -1) return err("pass");
    return err("generic"); }
  var firebaseAdapter = {
    init:function(){ var v = "10.14.1", base = "https://cdn.jsdelivr.net/npm/firebase@" + v + "/";
      loadScript(base + "firebase-app-compat.js").then(function(){ return Promise.all([loadScript(base + "firebase-auth-compat.js"), loadScript(base + "firebase-firestore-compat.js")]); })
      .then(function(){ firebase.initializeApp(FIREBASE_CONFIG); fb = {auth:firebase.auth(), db:firebase.firestore()}; Track.ready(fb.db);
        fb.auth.onAuthStateChanged(function(u){
          if (signingUp) return;
          if (!u){ user = null; profile = null; emit(); return; }
          user = {email:u.email, uid:u.uid, verified:u.emailVerified};
          fb.db.collection("users").doc(u.uid).get().then(function(d){ profile = d.exists ? Object.assign(blank(), d.data()) : blank(); emit(); }, function(){ profile = blank(); emit(); });
        }); })
      .catch(function(){ emit(); }); },
    signUp:function(name, email, pass, lng){ signingUp = true; return fb.auth.createUserWithEmailAndPassword(email, pass).then(function(c){
        profile = blank(name, lng); user = {email:c.user.email, uid:c.user.uid, verified:c.user.emailVerified};
        return fb.db.collection("users").doc(c.user.uid).set(Object.assign({createdAt:firebase.firestore.FieldValue.serverTimestamp()}, profile)); }).then(function(){ signingUp = false; Track.hit("signup"); emit(); }).catch(function(e){ signingUp = false; throw mapErr(e); }); },
    signIn:function(email, pass){ return fb.auth.signInWithEmailAndPassword(email, pass).catch(function(e){ throw mapErr(e); }); },
    reset:function(email){ return fb.auth.sendPasswordResetEmail(email).then(function(){ return "sent"; }, function(e){ var m = mapErr(e); if (m.code === "wrong") return "sent"; throw m; }); },
    signOut:function(){ return fb.auth.signOut(); },
    save:function(patch, quiet){ if (!user) return Promise.resolve(); Object.assign(profile, patch); if (!quiet) emit();
      return fb.db.collection("users").doc(user.uid).set(patch, {merge:true}); },
    verify:function(){ return fb.auth.currentUser.sendEmailVerification(); },
    refresh:function(){ var u = fb.auth.currentUser; if (!u) return Promise.resolve(false);
      return u.reload().then(function(){ return u.getIdToken(true); }).then(function(){ var ok = fb.auth.currentUser.emailVerified; if (user) user.verified = ok; return ok; }); }
  };
  var impl = mode === "firebase" ? firebaseAdapter : preview;
  return {mode:mode, db:function(){ return fb && fb.db; }, verify:function(){ return impl.verify ? impl.verify() : Promise.resolve(); }, refresh:function(){ return impl.refresh ? impl.refresh() : Promise.resolve(true); },
          on:function(f){ listeners.push(f); }, init:impl.init, signUp:impl.signUp, signIn:impl.signIn, reset:impl.reset, signOut:impl.signOut, save:impl.save,
          user:function(){ return user; }, profile:function(){ return profile; }};
})();

// ---------- views ----------
var learnRoot = document.getElementById("learn-root"), authTab = "up", learnHash = "learn", ready = false;
function doneCount(p){ return ALL_LESSONS.filter(function(id){ return p && p.done && p.done[id]; }).length; }
function bar(d, total, label){ var pct = Math.round(d / total * 100);
  return '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + d + '" aria-label="' + esc(label) + '"><span style="width:' + pct + '%"></span></div>'; }
function banner(){ return Store.mode === "preview" ? '<p class="preview-note">' + esc(lt("preview")) + '</p>' : ""; }

function viewAuth(msg){
  var reset = authTab === "reset";
  var tabs = reset ? "" : '<div class="tabs" role="group" aria-label="' + esc(lt("tab_up") + " / " + lt("tab_in")) + '"><button type="button" id="tab-up" aria-pressed="' + (authTab === "up") + '" data-tab="up">' + esc(lt("tab_up")) + '</button><button type="button" id="tab-in" aria-pressed="' + (authTab === "in") + '" data-tab="in">' + esc(lt("tab_in")) + '</button></div>';
  var fields;
  if (reset){
    fields = '<h2>' + esc(lt("reset_title")) + '</h2><p class="muted">' + esc(lt("reset_lede")) + '</p>' +
      '<div class="field"><label for="au-email">' + esc(t("f_email")) + '</label><input id="au-email" type="email" autocomplete="email" required></div>' +
      '<p class="error" role="alert" hidden></p><button class="btn" type="submit">' + esc(lt("btn_reset")) + '</button><p class="notice" aria-live="polite" hidden></p>' +
      '<button type="button" class="linkish" data-tab="in">' + esc(lt("back_in")) + '</button>';
  } else {
    var up = authTab === "up";
    fields = (up ? '<div class="field"><label for="au-name">' + esc(lt("f_first")) + '</label><input id="au-name" autocomplete="given-name" required></div>' : "") +
      '<div class="field"><label for="au-email">' + esc(t("f_email")) + '</label><input id="au-email" type="email" autocomplete="email" required></div>' +
      '<div class="field"><label for="au-pass">' + esc(lt("f_pass")) + (up ? ' <span class="hint">' + esc(lt("f_pass_hint")) + '</span>' : "") + '</label>' +
      '<div class="pass"><input id="au-pass" type="password" autocomplete="' + (up ? "new-password" : "current-password") + '" minlength="8" required><button type="button" class="reveal" aria-controls="au-pass" aria-pressed="false">' + esc(lt("show")) + '</button></div></div>' +
      (up ? '<div class="field"><label for="au-lang">' + esc(lt("f_lang_pref")) + '</label><select id="au-lang"><option value="en">English</option><option value="es">Español</option><option value="zh">中文</option></select></div>' : "") +
      '<p class="error" role="alert" hidden></p><button class="btn" type="submit">' + esc(up ? lt("btn_up") : lt("btn_in")) + '</button>' +
      (up ? '<p class="small-note">' + esc(lt("privacy")) + ' <a class="text-link" href="#privacy" data-nav="privacy">' + esc(t("nav_privacy")) + '</a></p>' : '<button type="button" class="linkish" data-tab="reset">' + esc(lt("forgot")) + '</button>');
  }
  learnRoot.innerHTML = banner() + '<div class="auth">' +
    '<div class="auth-intro"><h1 tabindex="-1">' + esc(lt("in_title")) + '</h1><p class="lede-l">' + esc(msg || lt("in_lede")) + '</p>' +
    '<ul class="benefits"><li>' + esc(lt("in_b1")) + '</li><li>' + esc(lt("in_b2")) + '</li><li>' + esc(lt("in_b3")) + '</li></ul></div>' +
    '<form class="auth-card" novalidate id="auth-form" aria-label="' + esc(reset ? lt("reset_title") : (authTab === "up" ? lt("tab_up") : lt("tab_in"))) + '">' + tabs + fields + '</form></div>';
  var sel = document.getElementById("au-lang"); if (sel) sel.value = lang;
}

function viewDash(){
  var p = Store.profile(), d = doneCount(p), total = ALL_LESSONS.length;
  var next = ALL_LESSONS.filter(function(id){ return !p.done[id]; })[0];
  var cont = next ? '<a class="btn" href="#lesson-' + next + '">' + esc(d ? lt("continue", {title:L(next).t}) : lt("start")) + '</a>' : '<span class="pill ok">' + esc(lt("all_done")) + '</span>';
  var pillars = COURSE.pillars.map(function(pl){
    var pd = pl.lessons.filter(function(id){ return p.done[id]; }).length;
    var rows = pl.lessons.map(function(id, i){ var ok = !!p.done[id], les = COURSE.lessons[id];
      return '<li><a href="#lesson-' + id + '" class="lrow' + (ok ? " is-done" : "") + '"><span class="check" aria-hidden="true">' + (ok ? "✓" : (i + 1)) + '</span><span class="lt">' + esc(L(id).t) + '</span><span class="lm">' + esc(ok ? lt("completed") : lt("minutes", {m:les.min})) + '</span></a></li>'; }).join("");
    return '<section class="pcard"><div class="phead"><span class="numeral" aria-hidden="true">' + pl.numeral + '</span><div><h2>' + esc(pillarName(pl.n)) + '</h2><p class="muted">' + esc(lt("lessons_of", {d:pd, t:pl.lessons.length})) + '</p></div></div>' +
      bar(pd, pl.lessons.length, pillarName(pl.n)) + '<ol class="lessons">' + rows + '</ol></section>';
  }).join("");
  var q = p.quiz, unlocked = d === total, qhtml;
  if (!unlocked) qhtml = '<div class="quizcard locked"><span class="lock" aria-hidden="true"></span><div><h2>' + esc(lt("quiz_title")) + '</h2><p class="muted">' + esc(lt("quiz_locked")) + '</p></div></div>';
  else if (q && q.passed) qhtml = '<div class="quizcard passed"><span class="seal" aria-hidden="true">✓</span><div><h2>' + esc(lt("quiz_title")) + '</h2><p>' + esc(lt("quiz_passed", {s:q.score})) + '</p></div><a class="btn line" href="#quiz">' + esc(lt("quiz_retake")) + '</a></div>' + certBlock() + careBlock();
  else qhtml = '<div class="quizcard"><span class="seal" aria-hidden="true">?</span><div><h2>' + esc(lt("quiz_title")) + '</h2><p class="muted">' + esc(lt("quiz_ready")) + '</p></div><a class="btn" href="#quiz">' + esc(lt("quiz_take")) + '</a></div>';
  learnRoot.innerHTML = banner() + '<div class="dash-head"><div><h1 tabindex="-1">' + esc(lt("hello", {name:p.name || ""})) + '</h1><p class="muted">' + esc(lt("overall", {d:d, t:total})) + '</p>' + bar(d, total, lt("progress_label")) + '</div>' + cont + '</div>' +
    '<div class="pgrid">' + pillars + '</div>' + qhtml +
    '<div class="acct"><span>' + esc(lt("signed_in_as", {email:Store.user().email})) + '</span><button type="button" class="linkish" id="sign-out">' + esc(lt("sign_out")) + '</button></div>';
}

function viewLesson(id){
  var les = COURSE.lessons[id]; if (!les){ location.hash = "#learn"; return; }
  var c = L(id), p = Store.profile(), pl = COURSE.pillars[+id[0] - 1], idx = pl.lessons.indexOf(id);
  var gi = ALL_LESSONS.indexOf(id), nextId = ALL_LESSONS[gi + 1], done = !!p.done[id];
  var pdf = les.pdf ? '<p class="related"><b>' + esc(lt("related")) + ':</b> <a href="' + ROOT + 'pdfs/autismkin-' + les.pdf + '-' + lang + '.pdf" download data-file="autismkin-' + les.pdf + '-' + lang + '.pdf" class="text-link">' + esc(t("d_" + les.pdf.replace(/-/g,"_") + "_t")) + '</a> <span class="muted">(PDF)</span></p>' : "";
  var actions = done
    ? '<p class="pill ok">' + esc(lt("is_done")) + '</p>' + (nextId ? '<a class="btn" href="#lesson-' + nextId + '">' + esc(lt("done_next")) + '</a>' : '<a class="btn" href="#quiz">' + esc(lt("quiz_take")) + '</a>')
    : '<button class="btn" type="button" id="mark-done" data-id="' + id + '">' + esc(nextId ? lt("mark") : lt("mark_last")) + '</button>';
  learnRoot.innerHTML = banner() + '<article class="lesson">' +
    '<p class="crumb"><a href="#learn" class="text-link">' + esc(lt("back_dash")) + '</a></p>' +
    '<p class="meta-l"><span class="numeral-s">' + pl.numeral + '</span> ' + esc(pillarName(pl.n)) + ' &nbsp;|&nbsp; ' + esc(lt("lesson_n", {n:idx + 1})) + ' &nbsp;|&nbsp; ' + esc(lt("minutes", {m:les.min})) + '</p>' +
    '<h1 tabindex="-1">' + esc(c.t) + '</h1>' + c.body.map(function(b){ return '<p>' + esc(b) + '</p>'; }).join("") +
    '<aside class="take"><h2>' + esc(lt("takeaways")) + '</h2><ul>' + c.take.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></aside>' +
    '<aside class="tryit"><h2>' + esc(lt("try_home")) + '</h2><p>' + esc(c.try) + '</p></aside>' + pdf +
    '<div class="lesson-actions">' + actions + '</div></article>';
}

var quizAnswers = {};
function viewQuiz(result){
  var p = Store.profile(), total = ALL_LESSONS.length;
  if (doneCount(p) < total){ learnRoot.innerHTML = banner() + '<div class="lesson"><p class="crumb"><a href="#learn" class="text-link">' + esc(lt("back_dash")) + '</a></p><h1 tabindex="-1">' + esc(lt("q_locked_t")) + '</h1><p>' + esc(lt("quiz_locked")) + '</p></div>'; return; }
  var qs = COURSE.quiz.map(function(q, i){ var c = q[lang] || q.en;
    var opts = c.o.map(function(o, j){ var checked = quizAnswers[i] === j ? " checked" : "", cls = "";
      if (result){ if (j === q.ans) cls = " right"; else if (quizAnswers[i] === j) cls = " wrong"; }
      return '<label class="opt' + cls + '"><input type="radio" name="q' + i + '" value="' + j + '"' + checked + (result ? " disabled" : "") + '><span>' + esc(o) + '</span></label>'; }).join("");
    var fb = result ? '<p class="qfb ' + (quizAnswers[i] === q.ans ? "ok" : "no") + '">' + esc(quizAnswers[i] === q.ans ? lt("q_correct") : lt("q_wrong", {a:c.o[q.ans]})) + ' ' + esc(c.why) + '</p>' : "";
    return '<fieldset class="q"><legend><span class="qn">' + (i + 1) + '</span>' + esc(c.q) + '</legend>' + opts + fb + '</fieldset>'; }).join("");
  var res = "";
  if (result){ var pass = result.score >= COURSE.passMark;
    res = '<div class="qresult ' + (pass ? "pass" : "") + '" role="status"><h2>' + esc(lt("q_result", {s:result.score})) + '</h2><p>' + esc(pass ? lt("q_pass") : lt("q_fail")) + '</p>' +
      '<div class="actions">' + (pass ? '<a class="btn" href="#learn">' + esc(lt("back_dash")) + '</a>' : '<button class="btn" type="button" id="q-again">' + esc(lt("q_again")) + '</button><a class="btn line" href="#learn">' + esc(lt("back_dash")) + '</a>') + '</div></div>'; }
  learnRoot.innerHTML = banner() + '<form class="lesson quiz" id="quiz-form" novalidate><p class="crumb"><a href="#learn" class="text-link">' + esc(lt("back_dash")) + '</a></p>' +
    '<h1 tabindex="-1">' + esc(lt("quiz_title")) + '</h1><p class="muted">' + esc(lt("q_intro", {p:COURSE.passMark})) + '</p>' + (result ? res + (result.score >= COURSE.passMark ? certBlock() + careBlock() : "") : "") + qs +
    (result ? "" : '<p class="error" role="alert" hidden></p><button class="btn" type="submit">' + esc(lt("q_submit")) + '</button>') + '</form>';
  if (result){ var r = learnRoot.querySelector(".qresult h2"); if (r){ r.setAttribute("tabindex","-1"); r.focus(); } }
}

function renderLearn(h, focus){
  learnHash = h || learnHash;
  if (!ready){ learnRoot.innerHTML = '<p class="muted" style="padding-block:2rem">…</p>'; return; }
  var u = Store.user();
  if (!u || !Store.profile()){ viewAuth(learnHash !== "learn" ? lt("need_sign") : ""); }
  else if (learnHash.indexOf("lesson-") === 0) viewLesson(learnHash.slice(7));
  else if (learnHash === "quiz") viewQuiz(null);
  else viewDash();
  if (focus){ var h1 = learnRoot.querySelector("h1"); if (h1) h1.focus({preventScroll:true}); }
}

// ---------- events ----------
function showErr(form, key, field){ var e = form.querySelector(".error"); e.textContent = key; e.hidden = false; if (field){ field.setAttribute("aria-invalid","true"); field.focus(); } }
learnRoot.addEventListener("click", function(e){
  var tab = e.target.closest("[data-tab]"); if (tab){ authTab = tab.dataset.tab; viewAuth(); var f = learnRoot.querySelector("input"); if (f) f.focus(); return; }
  var rv = e.target.closest(".reveal"); if (rv){ var inp = document.getElementById("au-pass"), show = inp.type === "password"; inp.type = show ? "text" : "password"; rv.textContent = show ? lt("hide") : lt("show"); rv.setAttribute("aria-pressed", String(show)); return; }
  if (e.target.id === "sign-out"){ Store.signOut().then(function(){ authTab = "in"; location.hash = "#learn"; renderLearn("learn", true); }); return; }
  if (e.target.id === "mark-done"){ var id = e.target.dataset.id, done = Object.assign({}, Store.profile().done); var first = !done[id]; done[id] = Date.now();
    e.target.disabled = true; if (first) Track.hit("lesson_done"); Store.save({done:done}).then(function(){ var nx = ALL_LESSONS[ALL_LESSONS.indexOf(id) + 1]; location.hash = nx ? "#lesson-" + nx : "#learn"; }, function(){ e.target.disabled = false; }); return; }
  if (e.target.id === "care-notify"){ var btnN = e.target; btnN.disabled = true; Store.save({careInterest:true}, true).then(function(){ var sec = btnN.closest(".care"); sec.outerHTML = careBlock(); var st = learnRoot.querySelector(".care [role=status]"); if (st){ st.setAttribute("tabindex","-1"); st.focus(); } }); return; }
  if (e.target.id === "cert-make"){ var nm = (document.getElementById("cert-name").value || "").trim() || Store.profile().name || ""; makeCertificate(nm, document.getElementById("cert-status"), e.target); return; }
  if (e.target.id === "q-again"){ quizAnswers = {}; viewQuiz(null); learnRoot.querySelector("h1").focus(); }
});
learnRoot.addEventListener("submit", function(e){
  e.preventDefault(); var form = e.target;
  form.querySelectorAll("[aria-invalid]").forEach(function(f){ f.removeAttribute("aria-invalid"); });
  var err = form.querySelector(".error"); if (err) err.hidden = true;
  if (form.id === "care-form"){
    var f = function(id){ return document.getElementById(id); }, street = f("cr-street"), city = f("cr-city"), stt = f("cr-state"), zip = f("cr-zip");
    if (!street.value.trim() || !city.value.trim() || !stt.value.trim()) return showErr(form, cT("e_addr"), !street.value.trim() ? street : (!city.value.trim() ? city : stt));
    if (!/^\d{5}(-\d{4})?$/.test(zip.value.trim())) return showErr(form, cT("e_zip"), zip);
    if (!/^(ca|calif\.?|california)$/i.test(stt.value.trim())) return showErr(form, cT("e_ca"), stt);
    var b = form.querySelector("button[type=submit]"); b.disabled = true;
    Store.save({care:{status:"requested", at:Date.now(), street:street.value.trim(), city:city.value.trim(), state:"CA", zip:zip.value.trim(), age:f("cr-age").value, lang:f("cr-lang").value}}, true)
      .then(function(){ var sec = form.closest(".care"); sec.outerHTML = careBlock(); }, function(){ b.disabled = false; showErr(form, lt("e_generic")); });
    return;
  }
  if (form.id === "quiz-form"){
    quizAnswers = {}; COURSE.quiz.forEach(function(q, i){ var c = form.querySelector('input[name="q' + i + '"]:checked'); if (c) quizAnswers[i] = +c.value; });
    if (Object.keys(quizAnswers).length < COURSE.quiz.length) return showErr(form, lt("q_answer_all"));
    var score = COURSE.quiz.filter(function(q, i){ return quizAnswers[i] === q.ans; }).length, pass = score >= COURSE.passMark;
    var prev = Store.profile().quiz; Track.hit("quiz_attempt"); if (pass && !(prev && prev.passed)) Track.hit("quiz_pass");
    var save = (pass || !(prev && prev.passed)) ? Store.save({quiz:{score:score, passed:pass, at:Date.now()}}) : Promise.resolve();
    save.then(function(){ viewQuiz({score:score}); }); return;
  }
  var email = document.getElementById("au-email"), pass = document.getElementById("au-pass"), name = document.getElementById("au-name");
  var btn = form.querySelector("button[type=submit]");
  if (name && !name.value.trim()) return showErr(form, lt("e_name"), name);
  if (!EMAIL_RE.test(email.value.trim())) return showErr(form, lt("e_email"), email);
  if (authTab === "reset"){ btn.disabled = true;
    Store.reset(email.value.trim()).then(function(r){ var n = form.querySelector(".notice"); n.textContent = r === "preview" ? lt("reset_preview") : lt("reset_sent"); n.hidden = false; btn.disabled = false; },
      function(x){ btn.disabled = false; showErr(form, lt("e_" + (x.code || "generic"))); }); return; }
  if (pass.value.length < 8) return showErr(form, lt("e_pass"), pass);
  btn.disabled = true;
  var p = authTab === "up" ? Store.signUp(name.value.trim(), email.value.trim(), pass.value, document.getElementById("au-lang").value) : Store.signIn(email.value.trim(), pass.value);
  p.then(function(){ btn.disabled = false; if (authTab === "up"){ var pl = Store.profile().lang; if (pl && pl !== lang) applyLang(pl); } renderLearn(learnHash, true); if (authTab !== "up"){ pendingAdminChoice = true; maybeOfferAdmin(); } },
    function(x){ btn.disabled = false; var key = "e_" + ((x && x.code) || "generic"); showErr(form, LT.en[key] ? lt(key) : lt("e_generic")); });
});
learnRoot.addEventListener("change", function(e){ var o = e.target.closest(".opt"); if (!o) return; o.parentNode.querySelectorAll(".opt").forEach(function(x){ x.classList.toggle("sel", x.contains(e.target)); }); });

Store.on(function(){ ready = true; updateAccountLink(); maybeOfferAdmin(); if (currentPage === "learn") renderLearn(learnHash); if (currentPage === "admin" && window.renderAdmin) renderAdmin(); });
function updateAccountLink(){ var a = document.getElementById("acct-link"); if (!a) return; a.textContent = Store.user() ? lt("nav_learn") : t("nav_signin");
  var ad = document.getElementById("admin-link"); if (ad) ad.style.display = isAdminUser() ? "" : "none"; }
// Staff shortcut: admin accounts get an "Admin" menu link and, right after signing in, a choice of where to go.
// This only changes navigation. Access to the numbers is still enforced by the Firestore security rules.
var pendingAdminChoice = false;
function maybeOfferAdmin(){ if (!pendingAdminChoice || !Store.user() || !Store.profile()) return; pendingAdminChoice = false; offerAdminChoice(); }
function isAdminUser(){ var u = Store.user(); return !!(u && typeof ADMIN_EMAILS !== "undefined" && ADMIN_EMAILS.indexOf((u.email || "").toLowerCase()) > -1); }
function offerAdminChoice(){
  if (!isAdminUser() || document.querySelector(".ak-modal")) return;
  var p = Store.profile() || {}, first = (p.name || "").split(" ")[0];
  var m = document.createElement("div"); m.className = "ak-modal";
  m.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-labelledby="ak-m-title"><h2 id="ak-m-title" tabindex="-1">Welcome' + (first ? ", " + esc(first) : "") + '</h2>' +
    '<p>Where would you like to go?</p><div class="row"><a class="btn" href="#admin" data-ak="admin">Admin dashboard</a>' +
    '<a class="btn line" href="#learn" data-ak="learn">My learning</a></div></div>';
  function close(){ m.remove(); document.removeEventListener("keydown", onKey); }
  function onKey(e){ if (e.key === "Escape") close(); }
  m.addEventListener("click", function(e){ var b = e.target.closest("[data-ak]"); if (b){ e.preventDefault(); close(); if (b.dataset.ak === "admin"){ history.pushState(null, "", "#admin"); hasNavigated = true; showPage("admin"); renderAdmin(); updateBack(); } return; } if (e.target === m) close(); });
  document.addEventListener("keydown", onKey);
  document.body.appendChild(m); m.querySelector("h2").focus();
}
// The sign-in code is large, so it loads once the page has shown, or at once on the course and admin screens.
var startStore = (function(){ var started = false; return function(){ if (!started){ started = true; Store.init(); } }; })();
(function(){ var h = location.hash.slice(1);
  if (h === "learn" || h === "quiz" || h === "admin" || h.indexOf("lesson-") === 0 || document.readyState === "complete") startStore();
  else window.addEventListener("load", function(){ setTimeout(startStore, 0); }); })();
Track.visit();
// Preview only: a footer link to the admin dashboard (the live site has no visible link; go to autismkin.com/#admin).
if (Store.mode === "preview"){ var fpl = document.querySelector('footer a[data-nav="privacy"]'); if (fpl){ var al = document.createElement("a"); al.href = "#admin"; al.textContent = "Admin (preview)"; al.addEventListener("click", function(e){ e.preventDefault(); history.pushState(null, "", "#admin"); hasNavigated = true; showPage("admin"); renderAdmin(); }); fpl.parentNode.appendChild(al); } }

var FAQ = {
en:{title:"Frequently asked questions", lede:"Short answers to the questions parents ask us most.", more:"Still have a question?", more_link:"Send us a message", items:[
 ["Is Autism Kin really free?","Yes. During our first year, everything is free for families: the caregiver course, the resource library and, as they are released, the videos. There is no cost to create an account."],
 ["Who is the course for?","Parents and caregivers of children with autism, whether your child was just diagnosed or has been in services for years. Grandparents, other relatives and professionals are welcome too."],
 ["Does my child need to be in ABA?","No. Pillar I is for families before services start. Pillars II and III are most useful alongside ABA, but much of what you will learn also applies to speech therapy, occupational therapy and school services."],
 ["Do you provide therapy?","No. Autism Kin is an education nonprofit. We don't provide or sell therapy, and we don't refer families to particular providers. Our goal is to help you understand and take part in the services you choose."],
 ["Does the course replace parent training from my child's BCBA?","No. It is designed to help you get more out of parent training: you will know the vocabulary, the reasoning behind the methods and the questions to ask."],
 ["Which languages are available?","English, Spanish and Mandarin (Simplified Chinese). You can switch languages at any time with the buttons at the top of the page."],
 ["How long does the course take?","Nine lessons of about five minutes each, plus a three-question final quiz. Most parents finish in under an hour, but you can go at your own pace. Your progress is saved."],
 ["Do I get a certificate?","Yes. When you pass the final quiz with at least two of three correct, you can download a certificate of completion with your name. It recognizes an educational course and is not a professional credential."],
 ["Is my information private?","We collect only your first name, email, course language and progress. We never sell your information, and you can ask us to delete your account at any time. Our privacy policy has the details."],
 ["Will I receive a care package?","Care packages for families who finish the course are in production. When you pass the final quiz, choose \u201cNotify me\u201d on your dashboard and we will let you know when you can request one."],
 ["Can I share the resources?","Yes. All of our PDF guides are free to print and share with family, teachers and other parents."],
 ["Is Autism Kin a 501(c)(3)?","Not yet. Autism Kin Association is incorporated in California as a nonprofit public benefit corporation. We have not yet received federal tax-exempt status, so donations are not currently tax-deductible."],
 ["How can I help?","We are looking for parents, clinicians, translators and designers who want to help shape our resources. Send us a message on the contact page."]]},
es:{title:"Preguntas frecuentes", lede:"Respuestas breves a las preguntas que más nos hacen los padres.", more:"¿Tiene otra pregunta?", more_link:"Envíenos un mensaje", items:[
 ["¿Autism Kin es realmente gratuito?","Sí. Durante nuestro primer año, todo es gratuito para las familias: el curso para cuidadores, la biblioteca de recursos y, a medida que se publiquen, los videos. Crear una cuenta no tiene costo."],
 ["¿Para quién es el curso?","Para padres y cuidadores de niños con autismo, ya sea que su hijo acabe de recibir el diagnóstico o lleve años en servicios. Abuelos, otros familiares y profesionales también son bienvenidos."],
 ["¿Mi hijo necesita estar en ABA?","No. El Pilar I es para familias antes de que empiecen los servicios. Los Pilares II y III son más útiles junto con ABA, pero mucho de lo que aprenderá también se aplica a la terapia del habla, la terapia ocupacional y los servicios escolares."],
 ["¿Ustedes ofrecen terapia?","No. Autism Kin es una organización educativa sin fines de lucro. No ofrecemos ni vendemos terapia, y no referimos a las familias a proveedores específicos. Nuestro objetivo es ayudarle a entender y participar en los servicios que usted elija."],
 ["¿El curso reemplaza el entrenamiento para padres del BCBA de mi hijo?","No. Está diseñado para ayudarle a aprovechar más el entrenamiento para padres: conocerá el vocabulario, el razonamiento detrás de los métodos y las preguntas que conviene hacer."],
 ["¿En qué idiomas está disponible?","Inglés, español y mandarín (chino simplificado). Puede cambiar de idioma en cualquier momento con los botones en la parte superior de la página."],
 ["¿Cuánto dura el curso?","Nueve lecciones de unos cinco minutos cada una, más una prueba final de tres preguntas. La mayoría de los padres termina en menos de una hora, pero puede avanzar a su propio ritmo. Su progreso se guarda."],
 ["¿Recibo un certificado?","Sí. Cuando apruebe la prueba final con al menos dos de tres respuestas correctas, podrá descargar un certificado de finalización con su nombre. Reconoce un curso educativo y no es una credencial profesional."],
 ["¿Mi información es privada?","Solo recopilamos su nombre, correo, idioma del curso y progreso. Nunca vendemos su información, y puede pedirnos que eliminemos su cuenta en cualquier momento. Nuestra política de privacidad tiene los detalles."],
 ["¿Recibiré un paquete para familias?","Los paquetes para las familias que terminen el curso están en producción. Cuando apruebe la prueba final, elija \u00abAvisarme\u00bb en su panel y le avisaremos cuando pueda solicitar uno."],
 ["¿Puedo compartir los recursos?","Sí. Todas nuestras guías en PDF se pueden imprimir y compartir gratis con la familia, los maestros y otros padres."],
 ["¿Autism Kin es una 501(c)(3)?","Todavía no. Autism Kin Association está constituida en California como corporación sin fines de lucro de beneficio público. Aún no hemos recibido la exención de impuestos federales, por lo que las donaciones todavía no son deducibles."],
 ["¿Cómo puedo ayudar?","Buscamos padres, profesionales clínicos, traductores y diseñadores que quieran ayudar a crear nuestros recursos. Envíenos un mensaje desde la página de contacto."]]},
zh:{title:"常见问题", lede:"简要解答家长最常问的问题。", more:"还有其他问题？", more_link:"给我们留言", items:[
 ["Autism Kin 真的免费吗？","是的。在我们的第一年，所有内容对家庭完全免费：家长课程、资源库，以及陆续推出的视频。创建账户也不收取任何费用。"],
 ["课程适合哪些人？","适合自闭症孩子的家长和照顾者，无论孩子是刚刚确诊，还是已经接受服务多年。也欢迎祖父母、其他亲属和专业人士参加。"],
 ["孩子必须在接受ABA吗？","不必。支柱一适合尚未开始服务的家庭。支柱二和支柱三在配合ABA时最有用，但您学到的很多内容同样适用于言语治疗、职业治疗和学校服务。"],
 ["你们提供治疗服务吗？","不提供。Autism Kin 是一家教育类非营利组织。我们不提供也不销售治疗服务，也不会把家庭转介给特定的服务机构。我们的目标是帮助您理解并参与您所选择的服务。"],
 ["课程能代替孩子的BCBA提供的家长培训吗？","不能。本课程旨在帮助您从家长培训中获得更多收获：您会了解相关术语、方法背后的道理，以及应该提出的问题。"],
 ["提供哪些语言？","英文、西班牙文和中文（简体）。您可以随时使用页面顶部的按钮切换语言。"],
 ["课程需要多长时间？","共九节课，每节约五分钟，最后还有一个三道题的结业测验。大多数家长不到一小时就能完成，但您可以按自己的节奏学习，进度会自动保存。"],
 ["完成后有证书吗？","有。结业测验答对至少两道题即可通过，并可下载印有您姓名的结业证书。该证书表彰您完成了一门教育课程，并非专业资格证书。"],
 ["我的信息安全吗？","我们只收集您的名字、电子邮箱、课程语言和学习进度。我们绝不出售您的信息，您也可以随时要求删除账户。详情请参阅我们的隐私政策。"],
 ["我会收到关爱礼包吗？","为完成课程的家庭准备的关爱礼包正在筹备中。通过结业测验后，请在“我的学习”页面点击“通知我”，礼包可以申请时我们会通知您。"],
 ["我可以分享这些资源吗？","可以。我们所有的PDF指南都可以免费打印，并分享给家人、老师和其他家长。"],
 ["Autism Kin 是501(c)(3)组织吗？","还不是。Autism Kin Association 已在加州注册为公益非营利法人。我们尚未获得联邦免税资格，因此目前的捐款还不能抵税。"],
 ["我可以怎样帮忙？","我们正在寻找愿意参与制作资源的家长、临床人员、翻译和设计师。欢迎通过“联系我们”页面给我们留言。"]]}
};

var CERT = {
en:{btn:"Download your certificate", name_l:"Name on certificate", make:"Create certificate PDF", making:"Creating…", saved:"Certificate saved", fail:"The certificate couldn't be created. Try again, or email info@autismkin.com.",
 title:"Certificate of Completion", certifies:"This certifies that", completed:"has completed the", course:"Autism Kin Caregiver Course",
 pillars:"Pillar I: Getting started   |   Pillar II: Partnering in services   |   Pillar III: Growing at home", on:"Completed {date}", role:"Founder, Autism Kin Association",
 note:"An educational course for parents and caregivers. Not a professional credential.", file:"Autism Kin Certificate"},
es:{btn:"Descargar su certificado", name_l:"Nombre en el certificado", make:"Crear certificado en PDF", making:"Creando…", saved:"Certificado guardado", fail:"No se pudo crear el certificado. Intente de nuevo o escriba a info@autismkin.com.",
 title:"Certificado de Finalización", certifies:"Se certifica que", completed:"completó el", course:"Curso para Cuidadores de Autism Kin",
 pillars:"Pilar I: Primeros pasos   |   Pilar II: Colaborar en los servicios   |   Pilar III: Crecer en casa", on:"Completado el {date}", role:"Fundador, Autism Kin Association",
 note:"Un curso educativo para padres y cuidadores. No es una credencial profesional.", file:"Certificado Autism Kin"},
zh:{btn:"下载结业证书", name_l:"证书上的姓名", make:"生成PDF证书", making:"正在生成…", saved:"证书已保存", fail:"证书生成失败。请重试，或发送邮件至 info@autismkin.com。",
 title:"结业证书", certifies:"兹证明", completed:"已完成", course:"Autism Kin 家长课程",
 pillars:"支柱一：起步   |   支柱二：参与服务   |   支柱三：在家成长", on:"完成日期：{date}", role:"Autism Kin Association 创始人",
 note:"本课程为面向家长和照顾者的教育课程，并非专业资格证书。", file:"Autism Kin 结业证书"}
};

function renderFaq(){
  var c = FAQ[lang] || FAQ.en, root = document.getElementById("faq-root");
  root.innerHTML = '<div class="page-head"><h1 tabindex="-1"></h1><p></p></div><div class="faq-list"></div><p class="faq-more"><span></span> <a class="text-link" href="#contact" data-nav="contact"></a></p>';
  root.querySelector("h1").textContent = c.title; root.querySelector(".page-head p").textContent = c.lede;
  root.querySelector(".faq-more span").textContent = c.more; root.querySelector(".faq-more a").textContent = c.more_link;
  var list = root.querySelector(".faq-list");
  c.items.forEach(function(it){ var d = document.createElement("details"), s = document.createElement("summary"), p = document.createElement("p");
    s.textContent = it[0]; p.textContent = it[1]; d.appendChild(s); d.appendChild(p); list.appendChild(d); });
}

// ----- certificate -----
function ct(k, v){ var s = (CERT[lang] && CERT[lang][k]) || CERT.en[k]; if (v) for (var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
function loadJsPDF(){ if (window.jspdf) return Promise.resolve(window.jspdf);
  return new Promise(function(res, rej){ var s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"; s.onload = function(){ res(window.jspdf); }; s.onerror = rej; document.head.appendChild(s); }); }
function drawCertificate(name, dateStr){
  var W = 2200, H = 1700, cv = document.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d");
  var zh = lang === "zh", disp = zh ? '"Noto Serif SC", serif' : '"Cormorant Garamond", Georgia, serif', body = zh ? '"Noto Serif SC", serif' : '"Source Serif 4", Georgia, serif';
  var NAVY = "#1B2A4A", GOLD = "#D9A441", DEEP = "#7C5A14", MUTED = "#4E5A72";
  g.fillStyle = "#F9F7F1"; g.fillRect(0, 0, W, H);
  g.strokeStyle = NAVY; g.lineWidth = 14; g.strokeRect(60, 60, W - 120, H - 120);
  g.strokeStyle = GOLD; g.lineWidth = 4; g.strokeRect(96, 96, W - 192, H - 192);
  // mark
  g.save(); g.translate(W / 2 - 108, 170); g.scale(2.1, 2.1); g.translate(6, -27); g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
  g.strokeStyle = GOLD; g.stroke(new Path2D("M48 55 C60 77 96 79 96 55 C96 31 60 33 48 55"));
  g.strokeStyle = NAVY; g.stroke(new Path2D("M48 55 C36 33 0 31 0 55 C0 79 36 77 48 55")); g.restore();
  function text(s, y, font, color, maxW){ g.font = font; g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "alphabetic";
    var size = parseFloat(font.match(/(\d+)px/)[1]), f = font; while (g.measureText(s).width > (maxW || W - 400) && size > 20){ size -= 4; f = font.replace(/\d+px/, size + "px"); g.font = f; } g.fillText(s, W / 2, y); }
  text("Autism Kin Association", 400, '600 46px "Cormorant Garamond", Georgia, serif', DEEP);
  text(ct("title"), 540, "600 " + (zh ? 104 : 120) + "px " + disp, NAVY);
  text(ct("certifies"), 660, "400 40px " + body, MUTED);
  text(name, 820, (zh ? "600 " : "italic 600 ") + "130px " + disp, NAVY, W - 520);
  g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.moveTo(560, 868); g.lineTo(W - 560, 868); g.stroke();
  text(ct("completed"), 960, "400 40px " + body, MUTED);
  text(ct("course"), 1060, "600 " + (zh ? 72 : 80) + "px " + disp, NAVY);
  text(ct("pillars"), 1150, "400 32px " + body, DEEP, W - 360);
  text(ct("on", {date:dateStr}), 1250, "400 36px " + body, NAVY);
  // signature block
  g.strokeStyle = NAVY; g.lineWidth = 2; g.beginPath(); g.moveTo(W / 2 - 330, 1410); g.lineTo(W / 2 + 330, 1410); g.stroke();
  text("Peter Rodriguez, M.S., RBT", 1462, "600 40px " + body, NAVY);
  text(ct("role"), 1510, "400 32px " + body, MUTED);
  text(ct("note"), 1585, "400 26px " + body, MUTED);
  return cv;
}
function makeCertificate(name, statusEl, btn){
  var p = Store.profile(), at = (p.quiz && p.quiz.at) || Date.now();
  var dateStr; try{ dateStr = new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : lang, {year:"numeric", month:"long", day:"numeric"}).format(new Date(at)); }catch(e){ dateStr = new Date(at).toDateString(); }
  btn.disabled = true; btn.textContent = ct("making"); statusEl.hidden = true;
  var fontsReady = document.fonts ? Promise.all([document.fonts.load('600 80px "Cormorant Garamond"'), document.fonts.load('italic 600 80px "Cormorant Garamond"'), document.fonts.load('400 40px "Source Serif 4"'), lang === "zh" ? document.fonts.load('600 80px "Noto Serif SC"', name + "结业证书") : null]).catch(function(){}) : Promise.resolve();
  var fname = ct("file") + ".pdf";
  fontsReady.then(function(){ var cv = drawCertificate(name, dateStr);
    return loadJsPDF().then(function(js){ var doc = new js.jsPDF({orientation:"landscape", unit:"in", format:"letter"}); doc.addImage(cv.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 11, 8.5); return doc.output("blob"); }); })
  .then(function(blob){
    if (dlApi) return dlApi.save({filename:fname, data:blob});
    var url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
  })
  .then(function(){ statusEl.textContent = ct("saved"); statusEl.hidden = false; Track.hit("cert"); Store.save({certName:name}, true); },
        function(err){ if (err && (err.code === "declined" || err.code === "rate_limited")) return; statusEl.textContent = ct("fail"); statusEl.hidden = false; })
  .then(function(){ btn.disabled = false; btn.textContent = ct("make"); });
}
function certBlock(){
  var p = Store.profile();
  return '<div class="cert"><h3>' + esc(ct("btn")) + '</h3><div class="cert-row"><div class="field"><label for="cert-name">' + esc(ct("name_l")) + '</label><input id="cert-name" autocomplete="name" value="' + esc(p.certName || p.name || "") + '"></div>' +
    '<button class="btn" type="button" id="cert-make">' + esc(ct("make")) + '</button></div><p class="notice" id="cert-status" aria-live="polite" hidden></p></div>';
}


// ----- care packages -----
// Set CARE_OPEN to true when packages are ready to ship; until then, finishers can ask to be notified.
var CARE_OPEN = false;
var CARE_T = {
en:{title:"Family care package", tag:"In production", soon:"We're putting together a free care package for families who finish the course: printed guides, visual tools and a few things just for you.",
 notify:"Notify me when it's ready", noted:"You're on the list. We'll email you when you can request your care package.",
 open:"You've finished the course, so a free care package is waiting for you. Tell us where to send it.",
 street:"Street address", city:"City", state:"State", zip:"ZIP code", age:"Your child's age", a1:"Under 3", a2:"3 to 5", a3:"6 to 12", a4:"13 or older", plang:"Language for printed guides",
 req:"Request my care package", e_addr:"Fill in your full mailing address.", e_zip:"Enter a 5-digit ZIP code.", e_ca:"For now, care packages ship only to California addresses.",
 st_requested:"Requested. We'll email you when it ships.", st_packed:"Packed and ready to ship.", st_shipped:"Shipped. Tracking: {t}", st_delivered:"Delivered. We hope you enjoy it.",
 note:"One package per household, while supplies last. We delete your address after delivery."},
es:{title:"Paquete para familias", tag:"En producción", soon:"Estamos preparando un paquete gratuito para las familias que terminen el curso: guías impresas, herramientas visuales y algunos detalles para usted.",
 notify:"Avisarme cuando esté listo", noted:"Ya está en la lista. Le escribiremos cuando pueda solicitar su paquete.",
 open:"Terminó el curso, así que tiene un paquete gratuito esperándole. Díganos a dónde enviarlo.",
 street:"Dirección", city:"Ciudad", state:"Estado", zip:"Código postal", age:"Edad de su hijo", a1:"Menor de 3", a2:"De 3 a 5", a3:"De 6 a 12", a4:"13 o más", plang:"Idioma de las guías impresas",
 req:"Solicitar mi paquete", e_addr:"Escriba su dirección postal completa.", e_zip:"Escriba un código postal de 5 dígitos.", e_ca:"Por ahora, los paquetes solo se envían a direcciones de California.",
 st_requested:"Solicitado. Le escribiremos cuando se envíe.", st_packed:"Empacado y listo para enviar.", st_shipped:"Enviado. Rastreo: {t}", st_delivered:"Entregado. Esperamos que lo disfrute.",
 note:"Un paquete por hogar, hasta agotar existencias. Eliminamos su dirección después de la entrega."},
zh:{title:"家庭关爱礼包", tag:"筹备中", soon:"我们正在为完成课程的家庭准备一份免费的关爱礼包：打印版指南、视觉工具，以及一些专门送给您的小礼物。",
 notify:"准备好时通知我", noted:"您已在通知名单上。可以申请礼包时，我们会通过邮件通知您。",
 open:"您已完成课程，一份免费的关爱礼包正在等您。请告诉我们寄送地址。",
 street:"街道地址", city:"城市", state:"州", zip:"邮政编码", age:"孩子的年龄", a1:"3岁以下", a2:"3至5岁", a3:"6至12岁", a4:"13岁及以上", plang:"打印指南的语言",
 req:"申请我的关爱礼包", e_addr:"请填写完整的邮寄地址。", e_zip:"请输入5位数的邮政编码。", e_ca:"目前，关爱礼包仅寄送至加州地址。",
 st_requested:"已申请。寄出时我们会通过邮件通知您。", st_packed:"已打包，准备寄出。", st_shipped:"已寄出。快递单号：{t}", st_delivered:"已送达。希望您喜欢。",
 note:"每户限领一份，送完即止。礼包送达后，我们会删除您的地址。"}};
function cT(k, v){ var s = (CARE_T[lang] && CARE_T[lang][k]) || CARE_T.en[k]; if (v) for (var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
var CARE_ICON = '<span class="care-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3.5 8.5h17v12h-17z"/><path d="M2.5 5.5h19v3h-19zM12 5.5v15"/><path d="M12 5.5c-1.5-2.8-5-3-5-.8 0 1.2 2 .8 5 .8zm0 0c1.5-2.8 5-3 5-.8 0 1.2-2 .8-5 .8z"/></svg></span>';
function careBlock(){
  var p = Store.profile(), c = p.care || null, body;
  if (c && c.status){ body = '<p class="pill ok" role="status">' + esc(cT("st_" + c.status, {t:c.tracking || ""})) + '</p>'; }
  else if (!CARE_OPEN){
    body = '<p>' + esc(cT("soon")) + '</p>' + (p.careInterest ? '<p class="pill ok" role="status">' + esc(cT("noted")) + '</p>' : '<div><button class="btn line" type="button" id="care-notify">' + esc(cT("notify")) + '</button></div>');
  } else {
    body = '<p>' + esc(cT("open")) + '</p><form id="care-form" novalidate>' +
      '<div class="field"><label for="cr-street">' + esc(cT("street")) + '</label><input id="cr-street" autocomplete="street-address" required></div>' +
      '<div class="row2"><div class="field"><label for="cr-city">' + esc(cT("city")) + '</label><input id="cr-city" autocomplete="address-level2" required></div>' +
      '<div class="row2"><div class="field"><label for="cr-state">' + esc(cT("state")) + '</label><input id="cr-state" autocomplete="address-level1" value="CA" required></div>' +
      '<div class="field"><label for="cr-zip">' + esc(cT("zip")) + '</label><input id="cr-zip" autocomplete="postal-code" inputmode="numeric" maxlength="10" required></div></div></div>' +
      '<div class="row2"><div class="field"><label for="cr-age">' + esc(cT("age")) + '</label><select id="cr-age"><option value="0-2">' + esc(cT("a1")) + '</option><option value="3-5">' + esc(cT("a2")) + '</option><option value="6-12">' + esc(cT("a3")) + '</option><option value="13+">' + esc(cT("a4")) + '</option></select></div>' +
      '<div class="field"><label for="cr-lang">' + esc(cT("plang")) + '</label><select id="cr-lang"><option value="en">English</option><option value="es">Español</option><option value="zh">中文</option></select></div></div>' +
      '<p class="error" role="alert" hidden></p><div><button class="btn" type="submit">' + esc(cT("req")) + '</button></div><p class="small-note">' + esc(cT("note")) + '</p></form>';
  }
  return '<section class="care" aria-labelledby="care-title"><div class="care-head">' + CARE_ICON + '<div><span class="tagline-s">' + esc(c && c.status ? "" : (CARE_OPEN ? "" : cT("tag"))) + '</span><h3 id="care-title">' + esc(cT("title")) + '</h3></div></div>' + body + '</section>';
}

renderFaq();
// ===== Admin dashboard (#admin) =====
// Shows combined numbers only: no names, emails or addresses.
// Live: only signed-in accounts listed in ADMIN_EMAILS (with a verified email) can read the data; the Firestore rules enforce this.
var ADMIN_EMAILS = ["peter.rodriguez@autismkin.com"];
var adminRoot = document.getElementById("admin-root"), adminSample = false, adminData = null;

function monthKeys(n){ var out = [], d = new Date(); d.setDate(1);
  for (var i = 0; i < n; i++){ out.push(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0")); d.setMonth(d.getMonth() - 1); }
  return out; }
function monthLabel(k){ var p = k.split("-"); try{ return new Intl.DateTimeFormat("en", {month:"short", year:"numeric"}).format(new Date(+p[0], +p[1] - 1, 1)); }catch(e){ return k; } }
function num(n){ return (n || 0).toLocaleString("en-US"); }

function sampleData(){
  var months = monthKeys(6), stats = {all:{}}, users = [], seed = 7;
  function r(n){ seed = (seed * 9301 + 49297) % 233280; return Math.floor(seed / 233280 * n); }
  months.forEach(function(m, i){ var s = {}, f = 1 + (5 - i) * 0.35;
    s.visit = Math.round((420 + r(160)) * f); s.signup = Math.round((22 + r(10)) * f); s.lesson_done = Math.round((110 + r(40)) * f);
    s.quiz_attempt = Math.round((14 + r(6)) * f); s.quiz_pass = Math.round((11 + r(5)) * f); s.cert = Math.round((8 + r(4)) * f);
    ["home","about","course","resources","faq","contact","learn"].forEach(function(p){ s["pv_" + p] = Math.round((p === "home" ? 380 : 60 + r(140)) * f); });
    DOCS.forEach(function(d){ ["en","es","zh"].forEach(function(l){ s["dl_" + d.slug.replace(/-/g,"_") + "_" + l] = Math.round((l === "en" ? 18 : l === "es" ? 11 : 5) * f * (0.6 + r(80) / 100)); }); });
    stats[m] = s; Object.keys(s).forEach(function(k){ stats.all[k] = (stats.all[k] || 0) + s[k]; }); });
  for (var i = 0; i < stats.all.signup; i++){ var reach = r(100), done = {};
    var n = reach < 18 ? 0 : reach < 40 ? 1 + r(3) : reach < 62 ? 3 + r(4) : 9;
    ALL_LESSONS.slice(0, n).forEach(function(id){ done[id] = 1; });
    var passed = n === 9 && r(100) < 85;
    users.push({lang:["en","en","en","es","es","zh"][r(6)], done:done, quiz:passed ? {passed:true} : null, certName:passed && r(100) < 75 ? "x" : null, careInterest:passed && r(100) < 60}); }
  return {stats:stats, users:users};
}

function previewData(){
  var stats = Track.local(), accts = {}; try{ accts = JSON.parse(localStorage.getItem("ak-accounts") || "{}"); }catch(e){}
  return Promise.resolve({stats:stats, users:Object.keys(accts).map(function(k){ return accts[k].profile; })});
}
function liveData(){
  var db = Store.db(), months = monthKeys(6);
  function counters(qs){ var o = {}; qs.forEach(function(d){ o[d.id] = d.data().n || 0; }); return o; }
  return Promise.all([db.collection("stats").doc("all").collection("c").get()].concat(months.map(function(m){ return db.collection("stats").doc(m).collection("c").get(); })).concat([db.collection("users").get()]))
    .then(function(res){ var stats = {all:counters(res[0])};
      months.forEach(function(m, i){ stats[m] = counters(res[i + 1]); });
      return {stats:stats, users:res[res.length - 1].docs.map(function(d){ return d.data(); })}; });
}

function renderAdmin(){
  if (!adminRoot) return;
  var u = Store.user(), live = Store.mode === "firebase";
  if (live && !ready){ adminRoot.innerHTML = '<h1 tabindex="-1">Admin</h1><p class="muted">Loading…</p>'; return; }
  if (live && !u){ adminRoot.innerHTML = '<h1 tabindex="-1">Admin</h1><p class="lede-l">Please sign in with the Autism Kin admin account to see the dashboard.</p><a class="btn" href="#learn">Sign in</a>'; return; }
  if (live && ADMIN_EMAILS.indexOf((u.email || "").toLowerCase()) < 0){ adminRoot.innerHTML = '<h1 tabindex="-1">Admin</h1><p class="lede-l">This page is for Autism Kin staff.</p>'; return; }
  if (live && !u.verified){ adminRoot.innerHTML = '<h1 tabindex="-1">Admin</h1><p class="lede-l">For security, confirm your email address first. We will send a link to ' + esc(u.email) + '.</p>' +
      '<div class="admin-actions"><button class="btn" type="button" id="ad-verify">Send confirmation email</button><button class="btn line" type="button" id="ad-recheck">I have confirmed it</button></div><p class="notice" role="status" id="ad-note" hidden></p>'; return; }
  adminRoot.innerHTML = '<h1 tabindex="-1">Admin</h1><p class="muted">Loading…</p>';
  var get = adminSample ? Promise.resolve(sampleData()) : (live ? liveData() : previewData());
  get.then(function(d){ adminData = d; drawAdmin(d, live); }, function(e){
    adminRoot.innerHTML = '<h1 tabindex="-1">Admin</h1><p class="error" role="alert">Could not load the numbers' + (e && e.code === "permission-denied" ? ': this account does not have admin access.' : '. Check your connection and try again.') + '</p>'; });
}

function drawAdmin(d, live){
  var A = d.stats.all || {}, users = d.users || [], months = monthKeys(6);
  var started = users.filter(function(p){ return p && p.done && Object.keys(p.done).length; }).length;
  var finished = users.filter(function(p){ return p && p.done && ALL_LESSONS.every(function(id){ return p.done[id]; }); }).length;
  var passed = users.filter(function(p){ return p && p.quiz && p.quiz.passed; }).length;
  var certs = users.filter(function(p){ return p && p.certName; }).length;
  var careI = users.filter(function(p){ return p && p.careInterest; }).length;
  var careR = users.filter(function(p){ return p && p.care && p.care.status; }).length;
  var dlTotal = Object.keys(A).filter(function(k){ return k.indexOf("dl_") === 0; }).reduce(function(s, k){ return s + A[k]; }, 0);

  var note = adminSample ? '<p class="preview-note">Example numbers, made up to show how the dashboard will look. Nothing here is real.</p>'
    : (!live ? '<p class="preview-note">Preview mode: these numbers only include activity in this browser. Once the site is live, they will include every visitor.</p>' : "");
  var kpis = [["Site visits", A.visit], ["Guide downloads", dlTotal], ["Accounts", users.length], ["Completed the course", passed]].map(function(k){
    return '<div class="kpi"><span class="kv">' + num(k[1]) + '</span><span class="kl">' + k[0] + '</span></div>'; }).join("");

  // course funnel
  var steps = [["Created an account", users.length], ["Started a lesson", started]];
  ALL_LESSONS.forEach(function(id, i){ steps.push([(i + 1) + ". " + COURSE.lessons[id].en.t, users.filter(function(p){ return p && p.done && p.done[id]; }).length, true]); });
  steps.push(["Finished all 9 lessons", finished], ["Passed the final quiz", passed], ["Downloaded a certificate", certs]);
  var max = Math.max(1, users.length);
  var funnel = steps.map(function(s){ var pct = Math.round(s[1] / max * 100);
    return '<li class="frow' + (s[2] ? " sub" : "") + '"><span class="fl">' + esc(s[0]) + '</span><span class="fb" aria-hidden="true"><span style="width:' + pct + '%"></span></span><span class="fn">' + num(s[1]) + (s[2] ? "" : ' <small>' + pct + '%</small>') + '</span></li>'; }).join("");

  // downloads table
  var dlRows = DOCS.map(function(doc){ var k = "dl_" + doc.slug.replace(/-/g, "_") + "_", en = A[k + "en"] || 0, es = A[k + "es"] || 0, zh = A[k + "zh"] || 0;
    return {name:T.en["d_" + doc.slug.replace(/-/g, "_") + "_t"], en:en, es:es, zh:zh, tot:en + es + zh}; }).sort(function(a, b){ return b.tot - a.tot; });
  var dlt = {en:0, es:0, zh:0}; dlRows.forEach(function(r){ dlt.en += r.en; dlt.es += r.es; dlt.zh += r.zh; });
  var dlTable = '<div class="tscroll" tabindex="0" role="region" aria-label="Guide downloads by language"><table class="atable"><caption class="sr-only">Guide downloads by language</caption><thead><tr><th scope="col">Guide</th><th scope="col">English</th><th scope="col">Español</th><th scope="col">中文</th><th scope="col">Total</th></tr></thead><tbody>' +
    dlRows.map(function(r){ return '<tr><th scope="row">' + esc(r.name) + '</th><td>' + num(r.en) + '</td><td>' + num(r.es) + '</td><td>' + num(r.zh) + '</td><td><b>' + num(r.tot) + '</b></td></tr>'; }).join("") +
    '</tbody><tfoot><tr><th scope="row">All guides</th><td>' + num(dlt.en) + '</td><td>' + num(dlt.es) + '</td><td>' + num(dlt.zh) + '</td><td><b>' + num(dlTotal) + '</b></td></tr></tfoot></table></div>';

  // monthly
  var mrows = [["Site visits","visit"],["New accounts","signup"],["Lessons completed","lesson_done"],["Quiz attempts","quiz_attempt"],["Completed the course","quiz_pass"],["Certificates","cert"],["Guide downloads","dl"]];
  function mval(m, key){ var s = d.stats[m] || {}; if (key !== "dl") return s[key] || 0; return Object.keys(s).filter(function(k){ return k.indexOf("dl_") === 0; }).reduce(function(a, k){ return a + s[k]; }, 0); }
  var mon = months.slice().reverse();
  var monthly = '<div class="tscroll" tabindex="0" role="region" aria-label="Activity by month"><table class="atable"><caption class="sr-only">Activity by month</caption><thead><tr><th scope="col"><span class="sr-only">Measure</span></th>' + mon.map(function(m){ return '<th scope="col">' + monthLabel(m) + '</th>'; }).join("") + '</tr></thead><tbody>' +
    mrows.map(function(r){ return '<tr><th scope="row">' + r[0] + '</th>' + mon.map(function(m){ return '<td>' + num(mval(m, r[1])) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table></div>';

  // pages + languages
  var pages = ["home","about","course","resources","faq","contact","donate","learn","privacy"].map(function(p){ return [T.en["nav_" + p] || p, A["pv_" + p] || 0]; }).sort(function(a, b){ return b[1] - a[1]; });
  var pmax = Math.max(1, pages[0][1]);
  var pageList = pages.map(function(p){ return '<li class="frow"><span class="fl">' + esc(p[0]) + '</span><span class="fb" aria-hidden="true"><span style="width:' + Math.round(p[1] / pmax * 100) + '%"></span></span><span class="fn">' + num(p[1]) + '</span></li>'; }).join("");
  var langs = {en:0, es:0, zh:0}; users.forEach(function(p){ if (p && langs[p.lang] !== undefined) langs[p.lang]++; });
  var langList = [["English","en"],["Español","es"],["中文","zh"]].map(function(l){ var v = langs[l[1]]; return '<li class="frow"><span class="fl">' + l[0] + '</span><span class="fb" aria-hidden="true"><span style="width:' + Math.round(v / max * 100) + '%"></span></span><span class="fn">' + num(v) + ' <small>' + Math.round(v / max * 100) + '%</small></span></li>'; }).join("");

  adminRoot.innerHTML = '<div class="admin-head"><div><h1 tabindex="-1">Admin</h1><p class="muted">Combined numbers only. No names, emails or addresses are shown.</p></div>' +
    '<div class="admin-actions">' + (adminSample ? '<button class="btn line" type="button" id="ad-real">Show real numbers</button>' : '<button class="btn line" type="button" id="ad-sample">Show example numbers</button>') +
    '<button class="btn line" type="button" id="ad-refresh">Refresh</button><button class="btn" type="button" id="ad-csv">Download report (CSV)</button></div></div>' + note +
    '<div class="kpis">' + kpis + '</div>' +
    '<section class="asec"><h2>Caregiver Course</h2><p class="muted">How far families get, out of everyone who created an account.</p><ol class="funnel">' + funnel + '</ol></section>' +
    '<section class="asec"><h2>Guide downloads</h2>' + dlTable + '</section>' +
    '<section class="asec"><h2>By month</h2>' + monthly + '</section>' +
    '<div class="agrid"><section class="asec"><h2>Page views</h2><ol class="funnel">' + pageList + '</ol></section>' +
    '<section class="asec"><h2>Course language</h2><ol class="funnel">' + langList + '</ol><h2 class="mt">Family care packages</h2><ul class="alist"><li><b>' + num(careI) + '</b> asked to be notified</li><li><b>' + num(careR) + '</b> requested a package</li></ul></section></div>' +
    '<p class="small-note">Visits are counted once per browser session. Downloads are counted when a guide link is clicked. Totals include all time; monthly figures cover the last six months.</p>';
}

function adminCSV(){
  var d = adminData; if (!d) return;
  var A = d.stats.all || {}, rows = [["Autism Kin report", new Date().toISOString().slice(0, 10)], [], ["All-time totals", "Count"]];
  rows.push(["Site visits", A.visit || 0], ["Accounts", d.users.length], ["Lessons completed", A.lesson_done || 0], ["Completed the course", d.users.filter(function(p){ return p && p.quiz && p.quiz.passed; }).length], ["Certificates", A.cert || 0]);
  rows.push([], ["Guide", "English", "Spanish", "Chinese", "Total"]);
  DOCS.forEach(function(doc){ var k = "dl_" + doc.slug.replace(/-/g, "_") + "_", en = A[k + "en"] || 0, es = A[k + "es"] || 0, zh = A[k + "zh"] || 0; rows.push([T.en["d_" + doc.slug.replace(/-/g, "_") + "_t"], en, es, zh, en + es + zh]); });
  var months = monthKeys(6).reverse(); rows.push([], ["Month"].concat(months));
  [["Site visits","visit"],["New accounts","signup"],["Lessons completed","lesson_done"],["Completed the course","quiz_pass"],["Certificates","cert"]].forEach(function(r){ rows.push([r[0]].concat(months.map(function(m){ return (d.stats[m] || {})[r[1]] || 0; }))); });
  var csv = rows.map(function(r){ return r.map(function(c){ c = String(c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(","); }).join("\n");
  var blob = new Blob(["﻿" + csv], {type:"text/csv"}), fname = "autismkin-report-" + new Date().toISOString().slice(0, 10) + ".csv";
  if (dlApi){ dlApi.save({filename:fname, data:blob}).catch(function(){}); return; }
  var url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
}

if (adminRoot) adminRoot.addEventListener("click", function(e){
  var id = e.target.id;
  if (id === "ad-sample" || id === "ad-real"){ adminSample = id === "ad-sample"; renderAdmin(); var b = document.getElementById(adminSample ? "ad-real" : "ad-sample"); if (b) b.focus(); }
  else if (id === "ad-refresh"){ renderAdmin(); }
  else if (id === "ad-csv"){ adminCSV(); }
  else if (id === "ad-verify"){ e.target.disabled = true; Store.verify().then(function(){ var n = document.getElementById("ad-note"); n.textContent = "Sent. Open the link in the email, then come back and choose “I have confirmed it”."; n.hidden = false; }, function(){ e.target.disabled = false; }); }
  else if (id === "ad-recheck"){ Store.refresh().then(function(ok){ if (ok) renderAdmin(); else { var n = document.getElementById("ad-note"); n.textContent = "Not confirmed yet. Check your inbox (and spam folder) for the link."; n.hidden = false; } }); }
});

route();
