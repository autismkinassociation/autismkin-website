// Set FORM_ENDPOINT to a form service URL (for example Formspree) when the site goes live.
var FORM_ENDPOINT = "https://formspree.io/f/xzedrjjb";

var DOCS = [
  {slug:"first-steps", pages:{en:1,es:2,zh:1}},
  {slug:"regional-center-call-script", pages:{en:1,es:1,zh:1}},
  {slug:"family-glossary", pages:{en:2,es:2,zh:2}},
  {slug:"questions-for-your-aba-team", pages:{en:1,es:1,zh:1}},
  {slug:"iep-meeting-prep", pages:{en:1,es:1,zh:1}},
  {slug:"carrying-progress-home", pages:{en:1,es:1,zh:1}},
  {slug:"visual-schedule-kit", pages:{en:2,es:2,zh:2}}
];

var T = {
en:{
 nav_home:"Home", nav_about:"About", nav_course:"Caregiver Course", nav_resources:"Resources", nav_contact:"Contact", menu:"Menu",
 h_status:"Serving families in Los Angeles", h_title:"Empowering every voice.",
 h_lede:"Free courses, short videos and take-home resources that help parents understand their child's autism services and carry progress into everyday life, in English, Spanish and Mandarin.",
 cta_waitlist:"Join the waitlist", h_cta2:"Browse free resources",
 b_title:"What we're building", b_lede:"Everything is free for families during our first year.",
 p1_tag:"Available now", p1_t:"Caregiver Course", p1_d:"Three self-paced pillars, from the first weeks after a diagnosis to building skills at home.",
 p2_tag:"In production", p2_t:"Video guide library", p2_d:"Short animated videos on the questions families ask most, ready whenever you need a refresher.",
 p3_tag:"Available now", p3_t:"Resource library", p3_d:"Printable guides in English, Spanish and Mandarin. Seven guides are ready to download today.",
 pil_title:"The Caregiver Course, in three pillars",
 pI_n:"Getting started", pI_d:"For new parents in the first months after a diagnosis.",
 pII_n:"Partnering in services", pII_d:"For parents whose child is receiving ABA or other services.",
 pIII_n:"Growing at home", pIII_d:"For carrying progress into everyday routines and communication.",
 pil_link:"See what each pillar covers",
 f_quote:"The science of behavior has already given us effective methods. What remains unsolved is distribution. I believe the next advance in autism care will come not from a new technique, but from placing what we already know in the hands of every family.", f_heading:"A note from our founder",
 f_role:"Founder", f_link:"Read why we started",
 w_title:"Start the free course today", w_lede:"Create a free account to work through the three pillars at your own pace, track your progress and finish with a short quiz.",
 f_email:"Email", f_name:"Name", f_msg:"Message", f_send:"Send message", f_role_l:"I am", f_lang:"Preferred language",
 o_new:"A parent of a newly diagnosed child", o_services:"A parent of a child in services", o_pro:"A clinician or educator", o_other:"Something else",
 err_email:"Enter your email address so we can reach you.", err_format:"Enter an email address in the format name@example.com.", err_msg:"Write a message before sending.",
 note_preview:"This form isn't connected yet, so nothing was sent. For now, please email info@autismkin.com.",
 note_ok_wait:"You're on the list. We'll email you when Pillar I opens.", note_ok_msg:"Message sent. We'll reply to the email you entered.", note_fail:"The message didn't go through. Please email info@autismkin.com instead.",
 a_title:"Why Autism Kin exists",
 a_p1:"Behavior analysis rests on a simple premise: what a child learns in one setting should carry into the next.",
 a_p2:"Over six years in applied behavior analysis, first as a behavior therapist and then through a Master of Science in Applied Behavior Analysis, I have watched that premise falter most often at home. Not for lack of love or effort, but for lack of access to the language, the methods and the reasoning behind them. Families are asked to sustain progress they were never fully taught to understand.",
 a_p3:"Autism Kin exists to close that gap. Every parent should be able to understand and communicate with their kin. That is what empowering every voice means.",
 a_role:"Founder. Pursuing BCBA certification, 2027.",
 m_title:"Our mission",
 m_text:"Autism Kin Association expands access to culturally responsive education and resources for families of children with autism, helping caregivers understand, take part in, and extend the benefits of behavioral and developmental services.",
 hw_title:"How we work",
 pr1_t:"Plain language", pr1_d:"We explain the jargon so you can take part in every meeting about your child, not just sit in on it.",
 pr2_t:"Culturally responsive", pr2_d:"Materials in English, Spanish and Mandarin, built around the real routines, languages and values of Los Angeles families.",
 pr3_t:"Independent", pr3_d:"We don't sell therapy services. Our guidance is neutral, so you can choose what is right for your family.",
 c_title:"Caregiver Course", c_lede:"Three pillars, each one self-paced and free. Start wherever your family is today.", c_learn:"What you'll learn",
 cI_who:"For parents in the first months after a diagnosis.",
 cI_1:"What autism is, and what it isn't", cI_2:"The services available in California and how to request them", cI_3:"How to read an evaluation report", cI_4:"Organizing your family folder",
 cII_who:"For parents whose child is receiving ABA or other services.",
 cII_1:"How ABA sessions and treatment plans work", cII_2:"What parent training is and how to get the most from it", cII_3:"Understanding your child's goals and progress data", cII_4:"Speaking up for your family's priorities, culture and language",
 cIII_who:"For families ready to build skills into everyday life.",
 cIII_1:"Using the same words and prompts as your child's team", cIII_2:"Visual schedules, real choices and predictable routines", cIII_3:"Creating everyday reasons to communicate", cIII_4:"Tracking what works and sharing it with your team",
 hc_title:"How the course works",
 fa1_t:"Self-paced", fa1_d:"Watch, read and practice on your own schedule.",
 fa2_t:"Free", fa2_d:"No cost for families during our first year.",
 fa3_t:"Three languages", fa3_d:"English, Spanish and Mandarin.",
 fa4_t:"Grounded in practice", fa4_d:"Written from years of work alongside families in ABA.",
 c_status:"The course is free. Create an account to save your progress across all three pillars.",
 r_title:"Free resources", r_lede:"Printable guides to keep on hand. Download them in English, Spanish or Mandarin, and share them with anyone who might need them.",
 dl_label:"Download PDF", pages_1:"1 page", pages_n:"{n} pages",
 d_first_steps_t:"First steps after an autism diagnosis", d_first_steps_m:"Pillar I", d_first_steps_d:"Six steps to get support moving in California, plus a checklist for your family folder.",
 d_family_glossary_t:"Words you'll hear: a family glossary", d_family_glossary_m:"Pillars I and II", d_family_glossary_d:"Seventeen terms you'll hear from therapists, schools and health plans, explained in plain language.",
 d_questions_for_your_aba_team_t:"Questions to ask your ABA team", d_questions_for_your_aba_team_m:"Pillar II", d_questions_for_your_aba_team_d:"Questions to bring to your next meeting, with boxes to tick off what you've covered.",
 d_carrying_progress_home_t:"Carrying progress home: everyday strategies", d_carrying_progress_home_m:"Pillar III", d_carrying_progress_home_d:"Six everyday strategies to practice at home, each with an example.",
 v_title:"Video guide library", v_d:"Short animated videos are in production and will be added to the course lessons as they are ready.",
 r_note:"These guides are educational information only, not medical, legal or clinical advice. Talk with your child's care team about your family's situation.",
 dl_fail:"The download didn't start. Try again, or email info@autismkin.com and we'll send it.",
 ct_title:"Get in touch", ct_lede:"Questions, ideas, or want to help? Send a message, or email us directly.", ct_email:"Email us", ct_follow:"Follow along", copy:"Copy", copied:"Copied", selected:"Selected",
 skip:"Skip to content", dl_preparing:"Preparing…", dl_saved:"Saved",
 nav_learn:"My learning", nav_signin:"Sign in", cta_course:"Start the free course", cta_account:"Create a free account",
 nav_privacy:"Privacy policy", nav_admin:"Admin",
 nav_faq:"FAQ",
 p4_tag:"In production", p4_t:"Family care packages", p4_d:"Families who finish the course will receive a free care package with printed guides, visual tools and a few things just for them.",
 cp_title:"A care package for every family who finishes", cp_lede:"We're putting together a free care package for families who complete all three pillars. It's in production now, and families who finish the course can ask to be notified when it's ready.",
 cp_inside:"What we're planning to include", cp_1:"Printed guides in your family's language and a folder to keep your documents", cp_2:"A first-then board, picture cards and a visual timer", cp_3:"Comfort and sensory items suited to your child's age", cp_4:"A certificate, a thank-you note and something just for you",
 d_regional_center_call_script_t:"Calling your regional center: a script", d_regional_center_call_script_m:"Pillar I", d_regional_center_call_script_d:"What to have ready, what to say and what to ask on your first call, with space for notes.",
 d_iep_meeting_prep_t:"Preparing for an IEP meeting", d_iep_meeting_prep_m:"Pillar II", d_iep_meeting_prep_d:"A before, during and after checklist so you can take part as an equal member of your child's school team.",
 d_visual_schedule_kit_t:"Visual schedule starter kit", d_visual_schedule_kit_m:"Pillar III", d_visual_schedule_kit_d:"Five steps to a visual schedule, plus printable first-then board and routine strip templates.",
 back:"Back",
 nav_donate:"Donate", dn_title:"Help a family take the next step.", dn_lede:"Your gift helps families of children with autism get free caregiver training and guides in English, Spanish and Mandarin, from diagnosis through the years after services end.", dn_btn:"Donate", dn_monthly:"Give once or monthly. It takes about a minute.", dn_where:"Where your gift goes", dn_a1:"Prints a set of guides for a family", dn_a2:"Helps a parent join a free workshop", dn_a3:"Adds a visual timer and first-then board to a care package", dn_a4:"Sends a full care package to a family", dn_note:"Donations are processed by Zeffy, a free platform for nonprofits, so all of your gift reaches Autism Kin. At checkout, Zeffy may suggest an optional tip to support its platform; you can change it to $0. Autism Kin Association is a California nonprofit, and our 501(c)(3) application is pending with the IRS. Questions? Email info@autismkin.com.",
 legal:"Autism Kin Association is a California nonprofit public benefit corporation based in Los Angeles. We have not yet received federal tax-exempt status."
},
es:{
 nav_home:"Inicio", nav_about:"Nosotros", nav_course:"Curso para Cuidadores", nav_resources:"Recursos", nav_contact:"Contacto", menu:"Menú",
 h_status:"Al servicio de las familias de Los Ángeles", h_title:"Dando voz a cada persona.",
 h_lede:"Cursos, videos cortos y recursos para llevar a casa, gratuitos, que ayudan a los padres a entender los servicios de autismo de su hijo y a llevar el progreso a la vida diaria, en inglés, español y mandarín.",
 cta_waitlist:"Unirse a la lista de espera", h_cta2:"Ver recursos gratuitos",
 b_title:"Lo que estamos construyendo", b_lede:"Todo es gratuito para las familias durante nuestro primer año.",
 p1_tag:"Disponible ahora", p1_t:"Curso para Cuidadores", p1_d:"Tres pilares a su propio ritmo, desde las primeras semanas después del diagnóstico hasta desarrollar habilidades en casa.",
 p2_tag:"En producción", p2_t:"Biblioteca de videos", p2_d:"Videos animados cortos sobre las preguntas más frecuentes de las familias, listos cuando necesite repasar.",
 p3_tag:"Disponible ahora", p3_t:"Biblioteca de recursos", p3_d:"Guías para imprimir en inglés, español y mandarín. Ya hay siete guías listas para descargar.",
 pil_title:"El Curso para Cuidadores, en tres pilares",
 pI_n:"Primeros pasos", pI_d:"Para padres en los primeros meses después de un diagnóstico.",
 pII_n:"Colaborar en los servicios", pII_d:"Para padres cuyo hijo recibe ABA u otros servicios.",
 pIII_n:"Crecer en casa", pIII_d:"Para llevar el progreso a las rutinas y la comunicación de cada día.",
 pil_link:"Vea lo que cubre cada pilar",
 f_quote:"La ciencia del comportamiento ya nos ha dado métodos eficaces. Lo que sigue sin resolverse es su distribución. Creo que el próximo avance en la atención del autismo no vendrá de una nueva técnica, sino de poner lo que ya sabemos en manos de cada familia.", f_heading:"Unas palabras de nuestro fundador",
 f_role:"Fundador", f_link:"Lea por qué empezamos",
 w_title:"Empiece hoy el curso gratuito", w_lede:"Cree una cuenta gratuita para avanzar en los tres pilares a su propio ritmo, seguir su progreso y terminar con una prueba corta.",
 f_email:"Correo electrónico", f_name:"Nombre", f_msg:"Mensaje", f_send:"Enviar mensaje", f_role_l:"Soy", f_lang:"Idioma preferido",
 o_new:"Padre o madre de un hijo recién diagnosticado", o_services:"Padre o madre de un hijo que recibe servicios", o_pro:"Profesional clínico o educador", o_other:"Otro",
 err_email:"Escriba su correo electrónico para que podamos contactarle.", err_format:"Escriba un correo con el formato nombre@ejemplo.com.", err_msg:"Escriba un mensaje antes de enviarlo.",
 note_preview:"Este formulario aún no está conectado, así que no se envió nada. Por ahora, escriba a info@autismkin.com.",
 note_ok_wait:"Ya está en la lista. Le escribiremos cuando abra el Pilar I.", note_ok_msg:"Mensaje enviado. Le responderemos al correo que escribió.", note_fail:"El mensaje no se pudo enviar. Por favor escriba a info@autismkin.com.",
 a_title:"Por qué existe Autism Kin",
 a_p1:"El análisis de la conducta parte de una premisa sencilla: lo que un niño aprende en un entorno debe trasladarse al siguiente.",
 a_p2:"En seis años en el análisis aplicado de la conducta, primero como terapeuta conductual y luego con una Maestría en Ciencias en Análisis Aplicado de la Conducta, he visto que esa premisa falla con más frecuencia en casa. No por falta de amor ni de esfuerzo, sino por falta de acceso al lenguaje, a los métodos y al razonamiento que los sustentan. A las familias se les pide mantener un progreso que nunca se les enseñó del todo a entender.",
 a_p3:"Autism Kin existe para cerrar esa brecha. Todo padre debería poder entender a su hijo y comunicarse con él. Eso es lo que significa dar voz a cada persona.",
 a_role:"Fundador. En camino a la certificación BCBA, 2027.",
 m_title:"Nuestra misión",
 m_text:"Autism Kin Association amplía el acceso a educación y recursos culturalmente pertinentes para las familias de niños con autismo, ayudando a los cuidadores a entender, participar y extender los beneficios de los servicios conductuales y del desarrollo.",
 hw_title:"Cómo trabajamos",
 pr1_t:"Lenguaje sencillo", pr1_d:"Explicamos la jerga para que usted participe en cada reunión sobre su hijo, no solo asista.",
 pr2_t:"Culturalmente pertinentes", pr2_d:"Materiales en inglés, español y mandarín, pensados para las rutinas, los idiomas y los valores reales de las familias de Los Ángeles.",
 pr3_t:"Independientes", pr3_d:"No vendemos servicios de terapia. Nuestra orientación es neutral, para que usted elija lo mejor para su familia.",
 c_title:"Curso para Cuidadores", c_lede:"Tres pilares, cada uno gratuito y a su propio ritmo. Empiece donde esté su familia hoy.", c_learn:"Lo que aprenderá",
 cI_who:"Para padres en los primeros meses después de un diagnóstico.",
 cI_1:"Qué es el autismo y qué no es", cI_2:"Los servicios disponibles en California y cómo solicitarlos", cI_3:"Cómo leer un informe de evaluación", cI_4:"Cómo organizar su carpeta familiar",
 cII_who:"Para padres cuyo hijo recibe ABA u otros servicios.",
 cII_1:"Cómo funcionan las sesiones y los planes de tratamiento de ABA", cII_2:"Qué es el entrenamiento para padres y cómo aprovecharlo", cII_3:"Cómo entender las metas y los datos de progreso de su hijo", cII_4:"Cómo defender las prioridades, la cultura y el idioma de su familia",
 cIII_who:"Para familias listas para integrar habilidades en la vida diaria.",
 cIII_1:"Usar las mismas palabras y ayudas que el equipo de su hijo", cIII_2:"Horarios visuales, opciones reales y rutinas predecibles", cIII_3:"Crear razones diarias para comunicarse", cIII_4:"Registrar lo que funciona y compartirlo con su equipo",
 hc_title:"Cómo funciona el curso",
 fa1_t:"A su propio ritmo", fa1_d:"Vea, lea y practique según su horario.",
 fa2_t:"Gratuito", fa2_d:"Sin costo para las familias durante nuestro primer año.",
 fa3_t:"Tres idiomas", fa3_d:"Inglés, español y mandarín.",
 fa4_t:"Basado en la práctica", fa4_d:"Escrito a partir de años de trabajo junto a familias en ABA.",
 c_status:"El curso es gratuito. Cree una cuenta para guardar su progreso en los tres pilares.",
 r_title:"Recursos gratuitos", r_lede:"Guías para imprimir y tener a mano. Descárguelas en inglés, español o mandarín, y compártalas con quien las necesite.",
 dl_label:"Descargar PDF", pages_1:"1 página", pages_n:"{n} páginas",
 d_first_steps_t:"Primeros pasos después de un diagnóstico de autismo", d_first_steps_m:"Pilar I", d_first_steps_d:"Seis pasos para poner en marcha el apoyo en California, más una lista para su carpeta familiar.",
 d_family_glossary_t:"Palabras que escuchará: glosario para la familia", d_family_glossary_m:"Pilares I y II", d_family_glossary_d:"Diecisiete términos que escuchará de terapeutas, escuelas y planes de salud, explicados con palabras sencillas.",
 d_questions_for_your_aba_team_t:"Preguntas para su equipo de ABA", d_questions_for_your_aba_team_m:"Pilar II", d_questions_for_your_aba_team_d:"Preguntas para llevar a su próxima reunión, con casillas para marcar lo que ya habló.",
 d_carrying_progress_home_t:"Llevar el progreso a casa: estrategias para el día a día", d_carrying_progress_home_m:"Pilar III", d_carrying_progress_home_d:"Seis estrategias para practicar en casa, cada una con un ejemplo.",
 v_title:"Biblioteca de videos", v_d:"Los videos animados cortos están en producción y se agregarán a las lecciones del curso a medida que estén listos.",
 r_note:"Estas guías son información educativa; no son asesoramiento médico, legal ni clínico. Hable con el equipo de atención de su hijo sobre la situación de su familia.",
 dl_fail:"La descarga no comenzó. Intente de nuevo o escriba a info@autismkin.com y se la enviaremos.",
 ct_title:"Contáctenos", ct_lede:"¿Preguntas, ideas o quiere ayudar? Envíe un mensaje o escríbanos directamente.", ct_email:"Escríbanos", ct_follow:"Síganos", copy:"Copiar", copied:"Copiado", selected:"Seleccionado",
 skip:"Ir al contenido", dl_preparing:"Preparando…", dl_saved:"Guardado",
 nav_learn:"Mi aprendizaje", nav_signin:"Iniciar sesión", cta_course:"Empezar el curso gratuito", cta_account:"Crear una cuenta gratuita",
 nav_privacy:"Política de privacidad", nav_admin:"Admin",
 nav_faq:"Preguntas frecuentes",
 p4_tag:"En producción", p4_t:"Paquetes para familias", p4_d:"Las familias que terminen el curso recibirán un paquete gratuito con guías impresas, herramientas visuales y algunos detalles para ellas.",
 cp_title:"Un paquete para cada familia que termine el curso", cp_lede:"Estamos preparando un paquete gratuito para las familias que completen los tres pilares. Está en producción, y las familias que terminen el curso pueden pedir que les avisemos cuando esté listo.",
 cp_inside:"Lo que planeamos incluir", cp_1:"Guías impresas en el idioma de su familia y una carpeta para guardar sus documentos", cp_2:"Un tablero de primero y luego, tarjetas con imágenes y un temporizador visual", cp_3:"Artículos sensoriales y de consuelo adecuados para la edad de su hijo", cp_4:"Un certificado, una nota de agradecimiento y algo solo para usted",
 d_regional_center_call_script_t:"Cómo llamar a su centro regional: un guion", d_regional_center_call_script_m:"Pilar I", d_regional_center_call_script_d:"Qué tener a mano, qué decir y qué preguntar en su primera llamada, con espacio para notas.",
 d_iep_meeting_prep_t:"Cómo prepararse para una reunión del IEP", d_iep_meeting_prep_m:"Pilar II", d_iep_meeting_prep_d:"Una lista para antes, durante y después, para participar como miembro igual del equipo escolar de su hijo.",
 d_visual_schedule_kit_t:"Kit para empezar un horario visual", d_visual_schedule_kit_m:"Pilar III", d_visual_schedule_kit_d:"Cinco pasos para un horario visual, más plantillas para imprimir de primero y luego y de tira de rutina.",
 back:"Atrás",
 nav_donate:"Donar", dn_title:"Ayude a una familia a dar el siguiente paso.", dn_lede:"Su donación ayuda a familias de niños con autismo a recibir capacitación gratuita para cuidadores y guías en inglés, español y mandarín, desde el diagnóstico hasta los años después de que terminan los servicios.", dn_btn:"Donar", dn_monthly:"Done una vez o cada mes. Toma alrededor de un minuto.", dn_where:"A dónde va su donación", dn_a1:"Imprime un juego de guías para una familia", dn_a2:"Ayuda a un padre o madre a asistir a un taller gratuito", dn_a3:"Agrega un temporizador visual y un tablero primero-después a un paquete", dn_a4:"Envía un paquete completo a una familia", dn_note:"Las donaciones se procesan a través de Zeffy, una plataforma gratuita para organizaciones sin fines de lucro, así que toda su donación llega a Autism Kin. Al pagar, Zeffy puede sugerir una propina opcional para su plataforma; puede cambiarla a $0. Autism Kin Association es una organización sin fines de lucro de California, y nuestra solicitud 501(c)(3) está pendiente ante el IRS. ¿Preguntas? Escriba a info@autismkin.com.",
 legal:"Autism Kin Association es una corporación sin fines de lucro de beneficio público de California con sede en Los Ángeles. Aún no hemos recibido la exención de impuestos federales."
},
zh:{
 nav_home:"首页", nav_about:"关于我们", nav_course:"家长课程", nav_resources:"资源", nav_contact:"联系我们", menu:"菜单",
 h_status:"服务洛杉矶的家庭", h_title:"让每一种声音都被听见。",
 h_lede:"我们提供免费的课程、简短视频和可带回家的资料，帮助家长了解孩子所接受的自闭症相关服务，并把进步带入日常生活。提供英文、西班牙文和中文版本。",
 cta_waitlist:"加入候补名单", h_cta2:"浏览免费资源",
 b_title:"我们正在打造的内容", b_lede:"在我们的第一年，所有内容对家庭完全免费。",
 p1_tag:"现已推出", p1_t:"家长课程", p1_d:"三大支柱课程，按自己的节奏学习，从确诊后的最初几周，到在家培养技能。",
 p2_tag:"制作中", p2_t:"视频指南库", p2_d:"简短的动画视频，解答家庭最常问的问题，随时可以回看复习。",
 p3_tag:"现已推出", p3_t:"资源库", p3_d:"提供英文、西班牙文和中文的可打印指南。七份指南现在即可下载。",
 pil_title:"家长课程的三大支柱",
 pI_n:"起步", pI_d:"适合孩子刚确诊、处于最初几个月的家长。",
 pII_n:"参与服务", pII_d:"适合孩子正在接受ABA或其他服务的家长。",
 pIII_n:"在家成长", pIII_d:"帮助家庭把进步带入日常作息与沟通。",
 pil_link:"查看每个支柱的内容",
 f_quote:"行为科学早已为我们提供了有效的方法。尚未解决的，是如何让它们触达每一个人。我相信，自闭症照护的下一次进步不会来自一项新技术，而是来自把我们已经掌握的知识交到每一个家庭手中。", f_heading:"创始人寄语",
 f_role:"创始人", f_link:"了解我们为何创办",
 w_title:"今天就开始免费课程", w_lede:"创建免费账户，按照自己的节奏完成三大支柱课程，跟踪学习进度，最后完成一个简短测验。",
 f_email:"电子邮箱", f_name:"姓名", f_msg:"留言", f_send:"发送留言", f_role_l:"我是", f_lang:"首选语言",
 o_new:"孩子刚确诊的家长", o_services:"孩子正在接受服务的家长", o_pro:"临床人员或教育工作者", o_other:"其他",
 err_email:"请输入您的电子邮箱，以便我们联系您。", err_format:"请按 name@example.com 的格式输入电子邮箱。", err_msg:"请先填写留言再发送。",
 note_preview:"此表单尚未连接，因此没有发送任何内容。目前请发送邮件至 info@autismkin.com。",
 note_ok_wait:"您已加入候补名单。支柱一开课时我们会通过邮件通知您。", note_ok_msg:"留言已发送。我们会回复到您填写的邮箱。", note_fail:"留言未能发送。请改为发送邮件至 info@autismkin.com。",
 a_title:"Autism Kin 为何存在",
 a_p1:"行为分析建立在一个简单的前提之上：孩子在一个环境中学到的东西，应当能够延续到下一个环境。",
 a_p2:"我在应用行为分析领域工作了六年，从行为治疗师做起，后来获得应用行为分析理学硕士学位。我看到，这个前提最常在家庭中落空。原因不是缺少爱或努力，而是家长难以接触到这些方法背后的语言、技巧和道理。家庭被要求维持他们从未被完整教会去理解的进步。",
 a_p3:"Autism Kin 的存在，就是为了弥合这道鸿沟。每位家长都应该能够理解自己的孩子，并与孩子沟通。这就是“让每一种声音都被听见”的意义。",
 a_role:"创始人。正在考取BCBA认证（2027年）。",
 m_title:"我们的使命",
 m_text:"Autism Kin Association 致力于让自闭症儿童的家庭更容易获得符合其文化背景的教育与资源，帮助照顾者理解、参与并延续行为与发展服务带来的益处。",
 hw_title:"我们的工作方式",
 pr1_t:"通俗易懂", pr1_d:"我们解释专业术语，让您在每一次关于孩子的会议中都能真正参与，而不只是旁听。",
 pr2_t:"尊重文化", pr2_d:"提供英文、西班牙文和中文资料，围绕洛杉矶家庭真实的作息、语言和价值观设计。",
 pr3_t:"保持独立", pr3_d:"我们不销售治疗服务。我们的指导保持中立，让您为家庭做出最合适的选择。",
 c_title:"家长课程", c_lede:"三大支柱，每一个都免费并可按自己的节奏学习。从您家庭目前所处的阶段开始。", c_learn:"您将学到",
 cI_who:"适合孩子刚确诊、处于最初几个月的家长。",
 cI_1:"什么是自闭症，什么不是", cI_2:"加州可提供的服务以及如何申请", cI_3:"如何阅读评估报告", cI_4:"如何整理家庭资料夹",
 cII_who:"适合孩子正在接受ABA或其他服务的家长。",
 cII_1:"ABA治疗课程和治疗计划如何运作", cII_2:"什么是家长培训，以及如何充分利用", cII_3:"理解孩子的目标和进展数据", cII_4:"表达您家庭的优先事项、文化和语言需求",
 cIII_who:"适合准备把技能融入日常生活的家庭。",
 cIII_1:"使用与孩子团队相同的用语和提示", cIII_2:"视觉日程表、真正的选择和可预测的作息", cIII_3:"在日常生活中创造沟通的理由", cIII_4:"记录有效的方法并与团队分享",
 hc_title:"课程如何进行",
 fa1_t:"按自己的节奏", fa1_d:"按照您的时间观看、阅读和练习。",
 fa2_t:"免费", fa2_d:"在我们的第一年，对家庭完全免费。",
 fa3_t:"三种语言", fa3_d:"英文、西班牙文和中文。",
 fa4_t:"源自实践", fa4_d:"基于多年在ABA领域与家庭合作的经验编写。",
 c_status:"课程完全免费。创建账户，即可保存您在三大支柱中的学习进度。",
 r_title:"免费资源", r_lede:"可打印的指南，方便随时查阅。可下载英文、西班牙文或中文版本，并分享给有需要的人。",
 dl_label:"下载PDF", pages_1:"1页", pages_n:"{n}页",
 d_first_steps_t:"确诊自闭症后的第一步", d_first_steps_m:"支柱一", d_first_steps_d:"在加州启动支持服务的六个步骤，并附家庭资料夹清单。",
 d_family_glossary_t:"您会听到的术语：家庭词汇表", d_family_glossary_m:"支柱一与支柱二", d_family_glossary_d:"用简单的语言解释您会从治疗师、学校和医疗保险那里听到的十七个术语。",
 d_questions_for_your_aba_team_t:"可以向ABA团队提出的问题", d_questions_for_your_aba_team_m:"支柱二", d_questions_for_your_aba_team_d:"带到下一次会议的问题清单，附有方框，可勾选已讨论的内容。",
 d_carrying_progress_home_t:"把进步带回家：日常生活策略", d_carrying_progress_home_m:"支柱三", d_carrying_progress_home_d:"六个可在家练习的日常策略，每个都附有示例。",
 v_title:"视频指南库", v_d:"简短的动画视频正在制作中，完成后会陆续加入课程内容。",
 r_note:"这些指南仅供教育参考，不构成医疗、法律或临床建议。请就您家庭的具体情况咨询孩子的医疗团队。",
 dl_fail:"下载未能开始。请重试，或发送邮件至 info@autismkin.com，我们会把文件发给您。",
 ct_title:"联系我们", ct_lede:"有问题、想法，或想参与帮助？请发送留言，或直接给我们发邮件。", ct_email:"给我们发邮件", ct_follow:"关注我们", copy:"复制", copied:"已复制", selected:"已选中",
 skip:"跳到主要内容", dl_preparing:"准备中…", dl_saved:"已保存",
 nav_learn:"我的学习", nav_signin:"登录", cta_course:"开始免费课程", cta_account:"创建免费账户",
 nav_privacy:"隐私政策", nav_admin:"Admin",
 nav_faq:"常见问题",
 p4_tag:"筹备中", p4_t:"家庭关爱礼包", p4_d:"完成课程的家庭将免费收到一份关爱礼包，内含打印版指南、视觉工具，以及一些专门送给家庭的小礼物。",
 cp_title:"每个完成课程的家庭，都有一份关爱礼包", cp_lede:"我们正在为完成全部三大支柱的家庭准备一份免费的关爱礼包。礼包目前正在筹备中，完成课程的家庭可以申请在礼包准备好时收到通知。",
 cp_inside:"我们计划放入的内容", cp_1:"您家庭所用语言的打印版指南，以及一个存放文件的资料夹", cp_2:"“先……再……”板、图片卡和视觉计时器", cp_3:"适合孩子年龄的安抚和感官用品", cp_4:"结业证书、一封感谢信，以及一份专门送给您的小礼物",
 d_regional_center_call_script_t:"致电区域中心：通话指南", d_regional_center_call_script_m:"支柱一", d_regional_center_call_script_d:"第一次通话前要准备什么、说什么、问什么，并附记录栏。",
 d_iep_meeting_prep_t:"IEP会议准备清单", d_iep_meeting_prep_m:"支柱二", d_iep_meeting_prep_d:"会议前、会议中和会议后的清单，帮助您作为平等的一员参与孩子的学校团队。",
 d_visual_schedule_kit_t:"视觉日程表入门工具包", d_visual_schedule_kit_m:"支柱三", d_visual_schedule_kit_d:"制作视觉日程表的五个步骤，并附可打印的“先……再……”板和日常流程条模板。",
 back:"返回",
 nav_donate:"捐款", dn_title:"帮助一个家庭迈出下一步。", dn_lede:"您的捐款帮助自闭症儿童的家庭获得免费的家长培训和英文、西班牙文、中文指南，从确诊开始，一直陪伴到服务结束之后。", dn_btn:"捐款", dn_monthly:"可以一次性捐款，也可以每月捐款，大约只需一分钟。", dn_where:"您的捐款用在哪里", dn_a1:"为一个家庭印制一套指南", dn_a2:"帮助一位家长参加免费讲座", dn_a3:"为关爱礼包添加视觉计时器和“先-后”板", dn_a4:"为一个家庭送出一份完整的关爱礼包", dn_note:"捐款由非营利组织免费平台 Zeffy 处理，您的捐款将全部用于 Autism Kin。结账时，Zeffy 可能会建议您向其平台支付一笔自愿小费，您可以将其改为 $0。Autism Kin Association 是一家加州非营利组织，我们的 501(c)(3) 申请正在美国国税局审核中。如有疑问，请发邮件至 info@autismkin.com。",
 legal:"Autism Kin Association 是一家总部位于洛杉矶的加州公益非营利法人。我们尚未获得联邦免税资格。"
}};

var currentPage = "home", lang = "en", PAGES = ["home","about","course","resources","faq","contact","donate","learn","privacy","admin"];
function t(k){ return (T[lang] && T[lang][k]) || T.en[k] || ""; }

var PRIVACY = {
en:{title:"Privacy policy", updated:"Last updated November 14, 2026",
 lede:"This policy explains what information Autism Kin Association collects through autismkin.com, how we use it, and the choices you have. We collect as little as we can.",
 s:[
 ["Who we are",["Autism Kin Association is a California nonprofit public benefit corporation based in Los Angeles. You can reach us about privacy at info@autismkin.com."]],
 ["What we collect",["When you create an account: your first name, email address, password, course language, the lessons you complete and your quiz results. Your password is stored securely by our sign-in provider; we cannot see it.",
   "When you send a message: your name, email address and what you write.",
   "If you sign up for our newsletter: your first name and email address, plus whether you open our emails and click their links, so we know what is helpful. You confirm your sign-up by email before you receive anything.",
   "If you request a care package: your mailing address and your child's age range, so we can send age-appropriate items. We delete your address after the package is delivered.",
   "When you visit: like most websites, our hosting provider records basic technical information such as your IP address, browser type and the pages you request, to keep the site secure and working. We also save your language choice and sign-in session on your device so the site remembers them. We also keep simple running totals, such as how many times each page is viewed and each guide is downloaded, that do not identify you."]],
 ["What we do not collect",["We do not ask for your child's name, diagnosis or health information. Please do not include it in messages. We do not use advertising cookies, we do not track you across other websites, and we never sell or rent your information."]],
 ["How we use it",["To create your account and save your progress; to reply to your messages; to send emails about your account, such as password resets; and to improve the course using combined statistics that do not identify you. We will only send other emails, such as news, if you choose to receive them."]],
 ["Who we share it with",["Only the service providers that run the site for us, such as Google (sign-in, database, email and web fonts), our form service, and MailerLite (our newsletter service). They may use your information only to provide their service to us. We may also disclose information if the law requires it."]],
 ["How long we keep it",["We keep your account information while your account is open. If you ask us to delete your account, we delete it within 30 days. We keep messages only as long as we need to respond and follow up."]],
 ["Your choices",["You can ask to see, correct, download or delete your information at any time by emailing info@autismkin.com. We will respond within 30 days. You can stop our newsletter at any time with the unsubscribe link at the bottom of every email."]],
 ["Children",["This site is for parents, caregivers and professionals. It is not directed to children under 13, and we do not knowingly collect information from them. If you believe a child has given us information, contact us and we will delete it."]],
 ["Security",["The site uses encrypted connections, access to information is limited to the people who need it, and passwords are handled by our sign-in provider. No system is perfectly secure, so please use a password you do not use anywhere else."]],
 ["Do Not Track",["We do not track visitors across other websites or allow others to do so on our site, so we treat every visitor the same way whether or not their browser sends a Do Not Track signal."]],
 ["Changes to this policy",["If we change this policy, we will update the date above. If the change is significant, we will also email account holders."]]]},
es:{title:"Política de privacidad", updated:"Última actualización: 14 de noviembre de 2026",
 lede:"Esta política explica qué información recopila Autism Kin Association a través de autismkin.com, cómo la usamos y qué opciones tiene usted. Recopilamos lo menos posible.",
 s:[
 ["Quiénes somos",["Autism Kin Association es una corporación sin fines de lucro de beneficio público de California con sede en Los Ángeles. Puede escribirnos sobre privacidad a info@autismkin.com."]],
 ["Qué recopilamos",["Cuando crea una cuenta: su nombre, correo electrónico, contraseña, idioma del curso, las lecciones que completa y los resultados de su prueba. Su contraseña la guarda de forma segura nuestro proveedor de inicio de sesión; nosotros no podemos verla.",
   "Cuando nos envía un mensaje: su nombre, su correo y lo que escribe.",
   "Si se suscribe a nuestro boletín: su nombre y su correo, y si abre nuestros correos y hace clic en sus enlaces, para saber qué le resulta útil. Usted confirma su suscripción por correo antes de recibir cualquier mensaje.",
   "Si solicita un paquete para familias: su dirección postal y el rango de edad de su hijo, para enviar artículos adecuados para su edad. Eliminamos su dirección después de entregar el paquete.",
   "Cuando visita el sitio: como la mayoría de los sitios web, nuestro proveedor de alojamiento registra información técnica básica, como su dirección IP, el tipo de navegador y las páginas que solicita, para mantener el sitio seguro y funcionando. También guardamos su idioma y su sesión en su dispositivo para que el sitio los recuerde. También llevamos totales sencillos, como cuántas veces se visita cada página y se descarga cada guía, que no lo identifican."]],
 ["Qué no recopilamos",["No pedimos el nombre, el diagnóstico ni información de salud de su hijo. Por favor, no los incluya en sus mensajes. No usamos cookies publicitarias, no le rastreamos en otros sitios web y nunca vendemos ni alquilamos su información."]],
 ["Cómo la usamos",["Para crear su cuenta y guardar su progreso; para responder a sus mensajes; para enviarle correos sobre su cuenta, como el restablecimiento de contraseña; y para mejorar el curso con estadísticas combinadas que no lo identifican. Solo le enviaremos otros correos, como noticias, si usted decide recibirlos."]],
 ["Con quién la compartimos",["Solo con los proveedores de servicios que operan el sitio para nosotros, como Google (inicio de sesión, base de datos, correo y fuentes web), nuestro servicio de formularios y MailerLite (nuestro servicio de boletines). Solo pueden usar su información para prestarnos su servicio. También podemos divulgar información si la ley lo exige."]],
 ["Cuánto tiempo la guardamos",["Guardamos la información de su cuenta mientras esté abierta. Si nos pide eliminar su cuenta, la eliminamos en un plazo de 30 días. Guardamos los mensajes solo el tiempo necesario para responder y dar seguimiento."]],
 ["Sus opciones",["Puede pedirnos ver, corregir, descargar o eliminar su información en cualquier momento escribiendo a info@autismkin.com. Le responderemos en un plazo de 30 días. Puede dejar de recibir nuestro boletín en cualquier momento con el enlace para cancelar la suscripción al final de cada correo."]],
 ["Niños",["Este sitio es para padres, cuidadores y profesionales. No está dirigido a menores de 13 años, y no recopilamos a sabiendas información de ellos. Si cree que un niño nos dio información, contáctenos y la eliminaremos."]],
 ["Seguridad",["El sitio usa conexiones cifradas, el acceso a la información se limita a las personas que lo necesitan y las contraseñas las maneja nuestro proveedor de inicio de sesión. Ningún sistema es totalmente seguro, así que use una contraseña que no use en ningún otro lugar."]],
 ["No rastrear (Do Not Track)",["No rastreamos a los visitantes en otros sitios web ni permitimos que otros lo hagan en nuestro sitio, por lo que tratamos igual a todos los visitantes, envíe o no su navegador una señal de No rastrear."]],
 ["Cambios a esta política",["Si cambiamos esta política, actualizaremos la fecha de arriba. Si el cambio es importante, también enviaremos un correo a los titulares de cuentas."]]]},
zh:{title:"隐私政策", updated:"最后更新：2026年11月14日",
 lede:"本政策说明 Autism Kin Association 通过 autismkin.com 收集哪些信息、如何使用这些信息，以及您拥有的选择。我们只收集尽可能少的信息。",
 s:[
 ["关于我们",["Autism Kin Association 是一家总部位于洛杉矶的加州公益非营利法人。如有隐私方面的问题，请发送邮件至 info@autismkin.com。"]],
 ["我们收集的信息",["创建账户时：您的名字、电子邮箱、密码、课程语言、已完成的课程以及测验成绩。您的密码由我们的登录服务提供商安全保存，我们无法查看。",
   "发送留言时：您的姓名、电子邮箱以及留言内容。",
   "订阅我们的电子通讯时：您的名字和电子邮箱，以及您是否打开我们的邮件和点击其中的链接，以便我们了解哪些内容对您有帮助。在收到任何邮件之前，您需要通过邮件确认订阅。",
   "申请关爱礼包时：您的邮寄地址和孩子的年龄段，以便我们寄送适龄物品。礼包送达后，我们会删除您的地址。",
   "访问网站时：与大多数网站一样，我们的托管服务商会记录基本的技术信息，例如IP地址、浏览器类型和您访问的页面，以保障网站安全和正常运行。我们还会在您的设备上保存您选择的语言和登录状态，以便网站记住这些设置。我们还会记录简单的累计数字，例如每个页面的浏览次数和每份指南的下载次数，这些数字无法识别您的身份。"]],
 ["我们不收集的信息",["我们不会询问您孩子的姓名、诊断或健康信息，请不要在留言中填写。我们不使用广告Cookie，不会在其他网站上追踪您，也绝不出售或出租您的信息。"]],
 ["我们如何使用信息",["用于创建您的账户并保存学习进度；回复您的留言；发送与账户有关的邮件，例如重置密码；以及利用无法识别个人身份的汇总统计来改进课程。只有在您选择接收时，我们才会发送其他邮件，例如新闻动态。"]],
 ["我们与谁共享信息",["仅与为我们运营网站的服务提供商共享，例如 Google（登录、数据库、电子邮件和网页字体）、我们的表单服务以及 MailerLite（我们的电子通讯服务）。他们只能为向我们提供服务而使用您的信息。如法律要求，我们也可能披露相关信息。"]],
 ["信息保存多久",["在您的账户保持开通期间，我们会保存账户信息。如果您要求删除账户，我们会在30天内删除。留言仅在回复和跟进所需的时间内保存。"]],
 ["您的选择",["您可以随时发送邮件至 info@autismkin.com，要求查看、更正、下载或删除您的信息。我们会在30天内回复。您可以随时点击每封邮件底部的退订链接，停止接收我们的电子通讯。"]],
 ["儿童",["本网站面向家长、照顾者和专业人士，并非针对13岁以下儿童，我们也不会在知情的情况下收集儿童的信息。如果您认为有儿童向我们提供了信息，请联系我们，我们会将其删除。"]],
 ["信息安全",["本网站使用加密连接，信息仅限需要的人员访问，密码由我们的登录服务提供商处理。没有任何系统是绝对安全的，因此请使用一个不在其他地方使用的密码。"]],
 ["“请勿追踪”信号",["我们不会在其他网站上追踪访客，也不允许他人在我们的网站上这样做。因此，无论您的浏览器是否发送“请勿追踪”信号，我们都以相同方式对待所有访客。"]],
 ["政策变更",["如果我们修改本政策，会更新上方的日期。如有重大变更，我们还会通过电子邮件通知账户持有人。"]]]}
};

function renderPolicy(){
  var c = PRIVACY[lang] || PRIVACY.en, root = document.getElementById("policy-root");
  var h = '<h1 tabindex="-1"></h1><p class="updated"></p><p class="lede-p"></p>';
  c.s.forEach(function(){ h += '<section><h2></h2></section>'; });
  root.innerHTML = h;
  root.querySelector("h1").textContent = c.title; root.querySelector(".updated").textContent = c.updated; root.querySelector(".lede-p").textContent = c.lede;
  root.querySelectorAll("section").forEach(function(sec, i){ sec.querySelector("h2").textContent = c.s[i][0];
    c.s[i][1].forEach(function(para){ var pEl = document.createElement("p"); pEl.textContent = para; sec.appendChild(pEl); }); });
}
function renderShelf(){
  var names = {en:"English", es:"Español", zh:"中文"};
  var shelf = document.getElementById("shelf"); shelf.innerHTML = "";
  DOCS.forEach(function(d){
    var key = "d_" + d.slug.replace(/-/g,"_");
    var row = document.createElement("article"); row.className = "doc";
    var icon = '<div class="doc-icon" aria-hidden="true"><img src="' + ROOT + 'img/thumbs/autismkin-' + d.slug + '-' + lang + '.jpg" alt="" loading="lazy" width="340" height="440"></div>';
    var links = ["en","es","zh"].map(function(l){
      var n = d.pages[l], p = n === 1 ? t("pages_1") : t("pages_n").replace("{n}", n);
      return '<a href="' + ROOT + 'pdfs/autismkin-' + d.slug + '-' + l + '.pdf" download data-file="autismkin-' + d.slug + '-' + l + '.pdf" lang="' + l + '"><span>' + names[l] + '</span><small>' + p + '</small></a>';
    }).join("");
    row.innerHTML = icon + '<div><p class="meta"></p><h2></h2><p class="desc"></p></div><div class="dl"><span>' + t("dl_label") + '</span>' + links + '</div>';
    row.querySelector(".meta").textContent = t(key + "_m");
    row.querySelector("h2").textContent = t(key + "_t");
    row.querySelector(".desc").textContent = t(key + "_d");
    shelf.appendChild(row);
  });
}

// Addresses. On autismkin.com each public page has its own address that search engines can list:
// /about/, /es/about/, /zh/faq/ ... (English has no prefix). The course and admin screens keep
// #learn, #lesson-..., #quiz and #admin. Old #about-style links still work and are swapped for the new address.
// Opened any other way (a preview, or the file on its own), the site falls back to #page addresses.
var PUBLIC = ["home","about","course","resources","faq","contact","donate","privacy"];
var PATH_RE = /^\/(?:(es|zh)\/)?(?:(about|course|resources|faq|contact|donate|privacy)\/)?(?:index\.html)?$/;
var pathMode = /^https?:$/.test(location.protocol) && PATH_RE.test(location.pathname);
var ROOT = pathMode ? "/" : "";
function urlFor(id, l){
  if (!pathMode || PUBLIC.indexOf(id) < 0) return (pathMode ? urlFor("home", l) : "") + "#" + id;
  l = l || lang;
  return "/" + (l === "en" ? "" : l + "/") + (id === "home" ? "" : id + "/");
}
function pathInfo(){ var m = pathMode && location.pathname.match(PATH_RE); return m ? {lang:m[1] || "", page:m[2] || "home"} : null; }
function setLinks(){ if (!pathMode) return; document.querySelectorAll("a[data-nav]").forEach(function(a){ if (PUBLIC.indexOf(a.dataset.nav) > -1) a.setAttribute("href", urlFor(a.dataset.nav)); }); }
// The Chinese font is large, so it is fetched only when Chinese is shown.
function loadZhFont(){ var f = document.getElementById("font-zh"); if (lang === "zh" && f && !f.getAttribute("href")) f.setAttribute("href", f.dataset.href); }

function applyLang(l){
  lang = T[l] ? l : "en";
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
  loadZhFont();
  document.querySelectorAll("[data-t]").forEach(function(el){ el.textContent = t(el.getAttribute("data-t")); });
  document.querySelectorAll(".lang button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
  renderShelf();
  renderPolicy();
  if (window.renderFaq) renderFaq();
  setLinks();
  document.querySelectorAll("form .error, form .notice").forEach(function(n){ n.hidden = true; });
  try{ localStorage.setItem("ak-lang", lang); }catch(e){}
  if (window.updateAccountLink) updateAccountLink();
  if (currentPage === "learn" && window.renderLearn) renderLearn();
  document.title = currentPage === "home" ? "Autism Kin" : t("nav_" + currentPage) + " | Autism Kin";
  if (pathMode){ var u = location.hash ? urlFor("home") + location.hash : urlFor(currentPage); if (u !== location.pathname + location.hash) history.replaceState(null, "", u); }
}

var firstRoute = true, hasNavigated = false;
function updateBack(){
  var h = (location.hash || "#home").slice(1), hide = currentPage === "home" || h === "quiz" || h.indexOf("lesson-") === 0;
  document.getElementById("backbar").hidden = hide; document.body.classList.toggle("has-back", !hide);
}
function showPage(id, anchor){
  if (PAGES.indexOf(id) < 0) id = "home";
  var prevPage = firstRoute ? "" : currentPage;
  currentPage = id;
  setTimeout(updateBack, 0);
  document.title = id === "home" ? "Autism Kin" : t("nav_" + id) + " | Autism Kin";
  if (id !== "admin" && id !== prevPage) Track.hit("pv_" + id);
  document.querySelectorAll("[data-page]").forEach(function(p){ p.hidden = p.dataset.page !== id; });
  document.querySelectorAll(".nav a").forEach(function(a){ if (a.dataset.nav === id) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  document.getElementById("nav").classList.remove("open");
  document.getElementById("menu-btn").setAttribute("aria-expanded","false");
  if (anchor){ var el = document.getElementById(anchor); if (el){ el.scrollIntoView(); var f = el.querySelector("input"); if (f && !firstRoute) f.focus({preventScroll:true}); firstRoute = false; return; } }
  window.scrollTo(0, 0);
  if (!firstRoute && id !== "learn"){ var h = document.querySelector('[data-page="' + id + '"] h1'); if (h) h.focus({preventScroll:true}); }
  firstRoute = false;
}
function route(){
  var h = location.hash.slice(1), pi = pathInfo();
  if (h === "home-waitlist") showPage("home", "home-waitlist");
  else if (h === "learn" || h === "quiz" || h.indexOf("lesson-") === 0){ if (window.startStore) startStore(); showPage("learn"); if (window.renderLearn) renderLearn(h, true); }
  else if (h === "admin"){ if (window.startStore) startStore(); showPage("admin"); if (window.renderAdmin) renderAdmin(); }
  else if (PUBLIC.indexOf(h) > -1){ if (pathMode) history.replaceState(null, "", urlFor(h)); showPage(h); }
  else if (pi) showPage(pi.page);
  else if (!h || !document.getElementById(h)) showPage(h || "home");
}
window.addEventListener("hashchange", function(){ hasNavigated = true; route(); updateBack(); });
document.addEventListener("click", function(e){
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var a = e.target.closest("a[data-nav], a[href^='#']"); if (!a) return;
  var target = a.dataset.nav || a.getAttribute("href").slice(1);
  if (target === "home-waitlist"){ e.preventDefault(); showPage("home", "home-waitlist"); return; }
  if (PAGES.indexOf(target) > -1){ e.preventDefault();
    var u = urlFor(target), cur = pathMode ? location.pathname + location.hash : location.hash;
    if (cur !== u){ history.pushState(null, "", u); hasNavigated = true; }
    if ((target === "learn" || target === "admin") && window.startStore) startStore();
    showPage(target); if (target === "learn" && window.renderLearn) renderLearn("learn", true); }
});
window.addEventListener("popstate", route);
document.getElementById("back-btn").addEventListener("click", function(){
  if (hasNavigated && history.length > 1) history.back();
  else { history.pushState(null, "", urlFor("home")); showPage("home"); }
});
// Skip link: jump to the heading of the page being shown, without leaving it.
document.querySelector(".skip").addEventListener("click", function(e){
  var h = document.querySelector('[data-page="' + currentPage + '"] h1'); if (!h) return;
  e.preventDefault(); if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1"); h.focus();
});

document.querySelectorAll(".lang button").forEach(function(b){ b.addEventListener("click", function(){ applyLang(b.dataset.lang); }); });
var menuBtn = document.getElementById("menu-btn"), navEl = document.getElementById("nav");
function setMenu(open){ navEl.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", String(open)); if (open){ var a = navEl.querySelector("a"); if (a) a.focus(); } }
menuBtn.addEventListener("click", function(){ setMenu(!navEl.classList.contains("open")); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && navEl.classList.contains("open")){ setMenu(false); menuBtn.focus(); } });
document.addEventListener("click", function(e){ if (navEl.classList.contains("open") && !e.target.closest("#nav, #menu-btn")) setMenu(false); });

// Usage counts: anonymous totals only (visits, page views, downloads, course milestones).
// Live: each event adds 1 to a counter in Firestore stats/all and stats/YYYY-MM. Preview: counted in this browser.
var Track = (function(){
  var q = [], db = null;
  function month(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); }
  function live(){ return !!window.FIREBASE_CONFIG; }
  function local(){ try{ return JSON.parse(localStorage.getItem("ak-stats") || "{}"); }catch(e){ return {}; } }
  function send(k){
    if (!/^[a-z0-9_]{1,60}$/.test(k)) return;
    if (!live()){ var s = local(); [ "all", month() ].forEach(function(id){ s[id] = s[id] || {}; s[id][k] = (s[id][k] || 0) + 1; }); try{ localStorage.setItem("ak-stats", JSON.stringify(s)); }catch(e){} return; }
    if (!db){ q.push(k); return; }
    // one small document per counter: stats/{all|YYYY-MM}/c/{name} = {n}
    ["all", month()].forEach(function(id){ db.collection("stats").doc(id).collection("c").doc(k).set({n:firebase.firestore.FieldValue.increment(1)}, {merge:true}).catch(function(){}); });
  }
  return {
    hit:send,
    visit:function(){ var seen = false; try{ seen = sessionStorage.getItem("ak-visit"); sessionStorage.setItem("ak-visit", "1"); }catch(e){} if (!seen) send("visit"); },
    ready:function(d){ db = d; var x = q; q = []; x.forEach(send); },
    local:function(){ var s = local(); s.all = s.all || {}; return s; }
  };
})();
document.addEventListener("click", function(e){
  var a = e.target.closest("a[data-file]"); if (!a) return;
  Track.hit("dl_" + a.dataset.file.replace(/^autismkin-/, "").replace(/\.pdf$/, "").replace(/-/g, "_"));
}, true);

// Downloads: inside the Claude preview, hand the PDF over through the downloads capability; on the live site the plain link works.
var dlApi = null;
if (window.claude && typeof window.claude.use === "function"){ window.claude.use("downloads").then(function(d){ dlApi = d; }, function(){}); }
document.addEventListener("click", function(e){
  var a = e.target.closest("a[data-file]"); if (!a || !dlApi) return;
  e.preventDefault();
  var small = a.querySelector("small") || document.createElement("small"), orig = small.textContent;
  a.classList.add("busy"); small.textContent = t("dl_preparing");
  fetch(a.getAttribute("href")).then(function(r){ if (!r.ok) throw new Error("fetch"); return r.blob(); })
    .then(function(blob){ return dlApi.save({filename: a.dataset.file, data: blob}); })
    .then(function(){ a.classList.remove("busy"); a.classList.add("done"); small.textContent = t("dl_saved"); setTimeout(function(){ a.classList.remove("done"); small.textContent = orig; }, 2600); })
    .catch(function(err){ a.classList.remove("busy"); small.textContent = orig; if (err && (err.code === "declined" || err.code === "rate_limited")) return; var st = document.getElementById("dl-status"); st.textContent = t("dl_fail"); st.hidden = false; });
});

// Forms
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
document.querySelectorAll("form[data-form]").forEach(function(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var err = form.querySelector(".error"), note = form.querySelector(".notice");
    err.hidden = true; note.hidden = true;
    form.querySelectorAll("[aria-invalid]").forEach(function(f){ f.removeAttribute("aria-invalid"); });
    var email = form.querySelector("input[type=email]"), msg = form.querySelector("textarea");
    var problem = !email.value.trim() ? "err_email" : !EMAIL_RE.test(email.value.trim()) ? "err_format" : (msg && !msg.value.trim()) ? "err_msg" : "";
    if (problem){ err.textContent = t(problem); err.hidden = false; var bad = problem === "err_msg" ? msg : email; bad.setAttribute("aria-invalid","true"); bad.focus(); return; }
    var kind = form.dataset.form;
    if (!FORM_ENDPOINT){ note.textContent = t("note_preview"); note.hidden = false; return; }
    var data = new FormData(form); data.append("form", kind); data.append("site_language", lang); data.append("_subject", "New message from autismkin.com");
    fetch(FORM_ENDPOINT, {method:"POST", body:data, headers:{Accept:"application/json"}})
      .then(function(r){ if (!r.ok) throw new Error("send"); note.textContent = t(kind === "waitlist" ? "note_ok_wait" : "note_ok_msg"); note.hidden = false; form.reset(); })
      .catch(function(){ note.textContent = t("note_fail"); note.hidden = false; });
  });
});

document.getElementById("copy").addEventListener("click", function(){
  var btn = this, text = document.getElementById("email").textContent;
  function reset(){ setTimeout(function(){ btn.textContent = t("copy"); }, 1800); }
  function fallback(){ var r = document.createRange(); r.selectNodeContents(document.getElementById("email")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = t("selected"); reset(); }
  try{ navigator.clipboard.writeText(text).then(function(){ btn.textContent = t("copied"); reset(); }, fallback); }catch(e){ fallback(); }
});

var head = document.getElementById("site-head");
function onScroll(){ head.classList.toggle("scrolled", window.scrollY > 8); }
window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
var saved = null; try{ saved = localStorage.getItem("ak-lang"); }catch(e){}
var nav0 = (navigator.language || "en").slice(0,2);
// A /es/ or /zh/ address picks its language; otherwise the visitor's last choice, then their browser's.
var here = pathInfo(); if (here) currentPage = here.page;
applyLang(here && here.lang ? here.lang : saved || (nav0 === "es" || nav0 === "zh" ? nav0 : "en"));
