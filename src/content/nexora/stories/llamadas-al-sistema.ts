import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-27), after the audit in docs/editorial/ of the same day.
 * Claims checked against online sources while
 * writing; pending items are in the editorialNote of each translation and source.
 */
export default defineContent(
  storySchema,
  {
    id: "llamadas-al-sistema",
    category: "sistemas-operativos",
    related: ["primer-computador", "quien-invento-internet", "coma-flotante"],
    sources: [
      {
        id: "man-syscalls",
        kind: "web",
        title: "syscalls(2) — Linux system calls",
        publisher: "Linux man-pages 6.19",
        url: "https://man7.org/linux/man-pages/man2/syscalls.2.html",
        accessed: "2026-10-27",
        note: {
          es: "Lista de las llamadas al sistema de Linux.",
          en: "List of Linux system calls.",
        },
        editorialNote:
          "Leído el 2026-10-27: «The system call is the fundamental interface between an application and the Linux kernel» y «System calls are generally not invoked directly, but rather via wrapper functions in glibc». No da un número total de llamadas, así que el texto no da ninguno.",
      },
      {
        id: "man-syscall",
        kind: "web",
        title: "syscall(2) — indirect system call",
        publisher: "Linux man-pages 6.19",
        url: "https://man7.org/linux/man-pages/man2/syscall.2.html",
        accessed: "2026-10-27",
        note: {
          es: "Incluye una tabla con la instrucción y los registros que usa cada arquitectura.",
          en: "Includes a table with the instruction and registers each architecture uses.",
        },
        editorialNote:
          "Leído el 2026-10-27: x86-64 usa la instrucción syscall, con el número en eax y el resultado en rax; arm64, svc #0; RISC-V, ecall.",
      },
      {
        id: "man-vdso",
        kind: "web",
        title: "vdso(7) — overview of the virtual ELF dynamic shared object",
        publisher: "Linux man-pages 6.19",
        url: "https://man7.org/linux/man-pages/man7/vdso.7.html",
        accessed: "2026-10-27",
        editorialNote:
          "Leído el 2026-10-27: «Making system calls can be slow», por el cambio de contexto al salir del espacio de usuario y entrar en el núcleo; con el vDSO, gettimeofday pasa a ser una llamada a función normal y unos pocos accesos a memoria.",
      },
      {
        id: "kernel-pti",
        kind: "web",
        title: "Page Table Isolation (PTI)",
        publisher: {
          es: "Documentación del núcleo Linux",
          en: "Linux kernel documentation",
        },
        url: "https://docs.kernel.org/arch/x86/pti.html",
        accessed: "2026-10-27",
        editorialNote:
          "Leído el 2026-10-27: contramedida frente a ataques al espacio de direcciones compartido entre usuario y núcleo, como Meltdown; el cambio de CR3 se hace en la entrada y la salida de interrupciones, llamadas al sistema y excepciones, y cuesta «on the order of a hundred cycles». No da un porcentaje del coste en las llamadas al sistema, así que el texto no da ninguno.",
      },
      {
        id: "corbato-1962",
        kind: "article",
        title: "An Experimental Time-Sharing System",
        author: "Fernando J. Corbató, Marjorie Merwin-Daggett, Robert C. Daley",
        publisher: {
          es: "Proceedings of the Spring Joint Computer Conference, AFIPS, vol. 21, pp. 335–344",
          en: "Proceedings of the Spring Joint Computer Conference, AFIPS, vol. 21, pp. 335–344",
        },
        year: 1962,
        url: "http://larch-www.lcs.mit.edu:8001/~corbato/sjcc62/",
        accessed: "2026-10-27",
        note: {
          es: "Presentado el 3 de mayo de 1962. Es la primera descripción publicada de CTSS. El enlace lleva a la transcripción del propio Corbató.",
          en: "Presented on 3 May 1962. It is the first published description of CTSS. The link leads to Corbató's own transcription.",
        },
        editorialNote:
          "Leído completo el 2026-10-27 en la transcripción de Corbató («Scanned and transcribed by F. J. Corbató from the original SJCC Paper of May 3, 1962»). Confirma la definición de tiempo compartido, las dos modificaciones de la 7090 y que el supervisor gestiona toda la entrada/salida. Además: el plan más directo es un «simple round-robin», con un turno al menos una vez por «approximate human reaction time (~.2 seconds)», y se propone un algoritmo de varios niveles para la saturación. La transcripción añade entre corchetes que no fue posible usar el sistema en la 7090 antes del 3 de mayo. DOI según Crossref: 10.1145/1460833.1460871.",
      },
      {
        id: "ieee-corbato",
        kind: "web",
        title: "Fernando Jose Corbató",
        publisher: "IEEE Computer Society, Computer Pioneers",
        url: "https://history.computer.org/pioneers/corbato.html",
        accessed: "2026-10-27",
        note: {
          es: "Biografía con extractos del artículo de 1962 sobre CTSS.",
          en: "Biography with excerpts from the 1962 paper on CTSS.",
        },
        editorialNote:
          "Confirma la demostración de noviembre de 1961 y que el artículo de 1962 daba por funcionando en la 7090 un sistema que no lo estuvo hasta el otoño, con la nota del editor sobre las fuentes primarias. La página da 1990 y 1991 para el premio Turing de Corbató: el texto no lo menciona.",
      },
      {
        id: "van-vleck-7094",
        kind: "web",
        title: "The IBM 7094 and CTSS",
        author: "Tom Van Vleck",
        publisher: "multicians.org",
        url: "https://www.multicians.org/thvv/7094.html",
        accessed: "2026-10-27",
        note: {
          es: "Historia de CTSS escrita por uno de sus usuarios y programadores.",
          en: "History of CTSS by one of its users and programmers.",
        },
        editorialNote:
          "Leído el 2026-10-27: trabajos por lotes con la máquina entera para cada uno; memorando de McCarthy del 1 de enero de 1959; demostración en la 709 en noviembre de 1961, con cuatro usuarios intercambiados en cinta; servicio limitado en la 7090 desde mayo de 1963.",
      },
      {
        id: "multics-history",
        kind: "web",
        title: "Multics History",
        publisher: "multicians.org",
        url: "https://www.multicians.org/history.html",
        accessed: "2026-10-27",
        editorialNote:
          "Leído el 2026-10-27: diseño iniciado en 1965 por el Project MAC del MIT, los Laboratorios Bell y General Electric; los Laboratorios Bell se retiran en 1969; servicio en el MIT desde el otoño de 1969.",
      },
      {
        id: "schroeder-saltzer-1972",
        kind: "article",
        title: "A Hardware Architecture for Implementing Protection Rings",
        author: "Michael D. Schroeder, Jerome H. Saltzer",
        publisher: {
          es: "Communications of the ACM, vol. 15, n.º 3, pp. 157–170",
          en: "Communications of the ACM, vol. 15, no. 3, pp. 157–170",
        },
        year: 1972,
        url: "https://www.multicians.org/protection.html",
        accessed: "2026-10-27",
        note: {
          es: "Marzo de 1972. El enlace lleva a una copia del texto en multicians.org.",
          en: "March 1972. The link leads to a copy of the text on multicians.org.",
        },
        editorialNote:
          "Leído el 2026-10-27: los anillos como generalización de los modos supervisor/usuario, el anillo 0 como el de más privilegios, ocho anillos en Multics y las «gates». Páginas y DOI (10.1145/361268.361275) comprobados en Crossref el 2026-10-27. Una versión anterior se presentó en el SOSP de 1971.",
      },
      {
        id: "ritchie-thompson-1974",
        kind: "article",
        title: "The UNIX Time-Sharing System",
        author: "Dennis M. Ritchie, Ken Thompson",
        publisher: {
          es: "Communications of the ACM, vol. 17, n.º 7, pp. 365–375",
          en: "Communications of the ACM, vol. 17, no. 7, pp. 365–375",
        },
        year: 1974,
        url: "https://pdos.csail.mit.edu/6.1810/2004/readings/ritchie74unix.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Julio de 1974. El enlace lleva a la reconstrucción electrónica de Eric A. Brewer.",
          en: "July 1974. The link leads to Eric A. Brewer's electronic recreation.",
        },
        editorialNote:
          "DOI según Crossref: 10.1145/361011.361061. Leído el 2026-10-27 en la versión de 1974 (no en la de 1978 del BSTJ, que cambia cifras): PDP-7 hacia 1969–70; PDP-11 en marcha desde febrero de 1971; unas 40 instalaciones; hardware desde 40 000 dólares y menos de dos años-persona; Multics sugirió la forma de las llamadas de E/S; fork, del sistema de Berkeley; los programas llaman al sistema directamente o con una pequeña biblioteca; «the success of UNIX is largely due to the fact that it was not designed to meet any predefined objectives».",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "llamadas-al-sistema",
        title: "¿Qué pasa cuando un programa le pide algo al sistema?",
        subtitle: "Ningún programa toca el disco ni la pantalla: se lo pide al núcleo.",
        description:
          "Qué es una llamada al sistema, por qué los programas no pueden hacerlo todo solos y cómo nació la idea al compartir un ordenador entre muchas personas, de CTSS a Unix.",
        editorialNote:
          "Publicada el 2026-10-27; las afirmaciones se verificaron con fuentes en línea al escribir la historia. Auditoría del 2026-10-27 (docs/editorial/2026-10-27-auditoria-historias-sin-publicar.md): leído completo el artículo de CTSS de 1962 en la transcripción de Corbató, lo que permite precisar el reparto por turnos y el aviso sobre la 7090; páginas de Schroeder y Saltzer comprobadas en Crossref. Sin pendientes que impidan publicar. La cita de Ritchie y Thompson es traducción propia.",
        chapters: [
          {
            id: "un-programa-que-no-puede-solo",
            kicker: "Introducción",
            title: "Un programa que no puede hacerlo solo",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Escribir «hola» en la pantalla parece lo más sencillo que puede hacer un programa. Y, sin embargo, el programa no lo hace: no tiene permiso para tocar la pantalla, ni el disco, ni la red. Lo que hace es pedírselo al núcleo del sistema operativo, el único que puede hacerlo.",
                  "Esa petición se llama llamada al sistema, o syscall en inglés, como el nombre de esta web. Cada vez que un programa abre un archivo, lee del teclado, envía algo por la red o crea otro programa, hace una.",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "En Python, os.write hace directamente la llamada al sistema write. El 1 es la salida estándar, y el 5 que devuelve es el número de bytes escritos.",
                code: ">>> import os\n>>> os.write(1, b\"hola\\n\")\nhola\n5",
              },
              {
                type: "callout",
                tone: "fact",
                text: "La documentación de Linux define la llamada al sistema como la interfaz fundamental entre una aplicación y el núcleo. Normalmente no se invoca directamente, sino a través de funciones de una biblioteca, como glibc, que la envuelven.",
                sourceIds: ["man-syscalls"],
              },
            ],
          },
          {
            id: "dos-modos",
            kicker: "Fundamentos",
            title: "Dos modos de trabajo",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "El procesador funciona en dos modos. En modo usuario, que es en el que corren los programas, hay instrucciones prohibidas: las que acceden directamente a los dispositivos o cambian la memoria que puede ver cada programa. En modo núcleo se puede todo. Si un programa intenta algo prohibido, el procesador lo detiene y avisa al núcleo.",
                  "Para pasar de un modo a otro hay una instrucción especial. El programa no salta a cualquier parte del núcleo: entra por la puerta que el núcleo ha preparado, y el núcleo decide qué hacer con la petición.",
                ],
              },
              {
                type: "list",
                ordered: true,
                items: [
                  "La biblioteca coloca en registros del procesador el número de la llamada (por ejemplo, el de write) y sus argumentos.",
                  "Ejecuta la instrucción de llamada al sistema. El procesador pasa a modo núcleo y salta al punto de entrada del núcleo.",
                  "El núcleo comprueba los argumentos y los permisos, y hace el trabajo; si tiene que esperar a un dispositivo, puede dar mientras tanto la CPU a otro programa.",
                  "Deja el resultado en un registro y devuelve el control al programa, de nuevo en modo usuario.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Una instrucción por arquitectura",
                text: "En x86-64 la instrucción se llama syscall, el número de la llamada va en el registro eax y el resultado vuelve en rax. En arm64 es svc #0 y en RISC-V, ecall. Cada arquitectura tiene sus propias reglas para pasar los argumentos.",
                sourceIds: ["man-syscall"],
              },
            ],
          },
          {
            id: "compartir-un-ordenador",
            kicker: "Historia",
            title: "Compartir un ordenador",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "A principios de los años sesenta, el IBM 7090 del Centro de Cálculo del MIT funcionaba por lotes: los trabajos se ejecutaban de uno en uno, y cada uno tenía la máquina entera para él, con toda su memoria y todos sus canales de entrada y salida. Quien programaba entregaba su trabajo y esperaba el resultado.",
                  "En 1959, John McCarthy había escrito un memorando sobre cómo compartir en el tiempo el IBM 709 del MIT. En 1961, Fernando Corbató, Marjorie Merwin-Daggett y Robert Daley empezaron a construir CTSS (Compatible Time-Sharing System), y en noviembre de ese año hicieron una demostración en el 709 con cuatro usuarios, cuyos programas se intercambiaban en cinta.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Qué significaba tiempo compartido",
                text: "El artículo de 1962 distingue dos sentidos: usar a la vez distintas partes del hardware para distintas tareas, que llama multiprogramación, o que varias personas usen el ordenador a la vez. El segundo, el suyo, busca sobre todo la eficiencia de las personas que intentan usar un ordenador.",
                sourceIds: ["corbato-1962", "ieee-corbato"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Para que varios programas compartieran la máquina sin estorbarse, la 7090 del MIT llevaba dos modificaciones: un reloj que interrumpía periódicamente el programa en marcha y un modo especial con protección de memoria, reubicación dinámica y captura de todos los intentos de un programa de usuario de iniciar una operación de entrada o salida. El supervisor, el antecesor del núcleo, se encargaba de toda la entrada y salida.",
                  "Ahí está la llamada al sistema: si un programa no puede tocar los dispositivos, tiene que pedírselo a quien sí puede.",
                ],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "Un artículo que se adelantó",
                text: "El artículo de 1962 describía CTSS en la 7090, porque sus autores contaban con que estaría listo al presentarlo. Al transcribirlo años después, Corbató añadió una nota: por problemas con el cambio de equipo, no había sido posible usarlo en la 7090 antes del 3 de mayo. Según su biografía de la IEEE Computer Society, no funcionó en esa máquina hasta el otoño, y el servicio limitado a usuarios del MIT empezó en mayo de 1963. Incluso una fuente primaria puede adelantarse a los hechos.",
                sourceIds: ["corbato-1962", "ieee-corbato", "van-vleck-7094"],
              },
              {
                type: "heading",
                text: "Multics: anillos de protección",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "En 1965, el Project MAC del MIT, los Laboratorios Bell y General Electric empezaron Multics, un sistema mucho más ambicioso. En lugar de dos modos, usó anillos de protección: niveles numerados en los que el anillo 0 tiene más privilegios y cada anillo exterior, menos. Para pasar a un anillo con más privilegios solo se puede entrar por puntos fijados de antemano, llamados puertas (gates).",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Schroeder y Saltzer explican que, cuando se desarrollaron, los anillos se vieron como una generalización natural de los modos supervisor y usuario que protegían muchos ordenadores. Multics usó ocho.",
                sourceIds: ["schroeder-saltzer-1972"],
              },
              {
                type: "heading",
                text: "Unix: pocas llamadas, muy generales",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Los Laboratorios Bell se retiraron de Multics en 1969. Ese mismo año, Ken Thompson, descontento con los ordenadores que tenía a mano, encontró un PDP-7 poco usado y empezó a escribir un sistema más acogedor. Con Dennis Ritchie, se convirtió en Unix, que funcionaba en un PDP-11 desde febrero de 1971.",
                  "Unix ofrecía pocas llamadas al sistema y muy generales. Las mismas llamadas, open, read y write, servían para archivos y para dispositivos, sin distinguir entre acceso directo y secuencial.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Lo que Unix tomó de otros",
                text: "Ritchie y Thompson reconocen que Multics sugirió la forma de sus llamadas de entrada y salida, y que la operación fork ya existía en el sistema de tiempo compartido de Berkeley. Los programas de Unix llamaban al sistema directamente o a través de una pequeña biblioteca, de solo decenas de instrucciones.",
                sourceIds: ["ritchie-thompson-1974"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "¿Por qué tuvo éxito Unix?",
                text: "Sus propios autores escribieron en 1974 que, «quizá paradójicamente», el éxito de Unix se debía en gran parte a que no se diseñó para cumplir ningún objetivo predefinido. Es su lectura, no la única posible: el artículo también destaca que funcionaba en hardware de unos 40 000 dólares y que el sistema principal costó menos de dos años-persona.",
                sourceIds: ["ritchie-thompson-1974"],
              },
            ],
          },
          {
            id: "comparte-la-cpu",
            kicker: "Explora",
            title: "Comparte la CPU",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Una llamada al sistema que lee del disco tarda muchísimo para un procesador. Mientras el programa espera, el núcleo puede dar la CPU a otro. Y para que un programa que solo calcula no la acapare, un reloj interrumpe cada cierto tiempo y el núcleo pasa el turno al siguiente.",
                  "En el simulador, tres programas comparten una CPU. Cálculo no hace más que calcular; Editor y Copia alternan cálculos con llamadas al sistema que leen del disco y los dejan esperando tres ticks. El reparto es por turnos (round robin), mucho más simple que el de un sistema actual.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "El turno de CTSS",
                text: "El artículo de 1962 presenta el reparto por turnos como el plan más directo: cada programa debía recibir un turno al menos una vez cada «tiempo aproximado de reacción humana», unas dos décimas de segundo, para que cada usuario viera un ordenador que respondía incluso a cada tecla. Para cuando la máquina se saturaba, proponía además un algoritmo con varios niveles de prioridad.",
                sourceIds: ["corbato-1962"],
              },
              {
                type: "scheduler",
                intro:
                  "Elige la duración del turno y avanza tick a tick para ver qué decide el núcleo en cada momento.",
                quanta: [2, 1, 8],
                ioTicks: 3,
                processes: [
                  { name: "Cálculo", program: "cccccccc" },
                  { name: "Editor", program: "cscscsc" },
                  { name: "Copia", program: "ccsccsc" },
                ],
              },
              {
                type: "list",
                items: [
                  "Con turnos de 2 ticks, los tres programas terminan en 24 ticks. Uno detrás de otro tardarían 37: mientras uno espera al disco, otro usa la CPU.",
                  "Con turnos de 8 ticks, Cálculo se queda la CPU hasta terminar y Editor no puede hacer nada hasta el tick 9. Es parecido a trabajar por lotes: la máquina se aprovecha bien, pero quien está delante del editor espera.",
                  "Con turnos de 1 tick, Editor responde enseguida, en el tick 2. En un sistema real, cada cambio de turno tiene un coste que este simulador no cuenta.",
                ],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "Del lote al núcleo",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "mccarthy",
                    date: "1959",
                    title: "El memorando de McCarthy",
                    text: "John McCarthy propone un programa de tiempo compartido para el IBM 709 del MIT.",
                    sourceIds: ["van-vleck-7094"],
                  },
                  {
                    id: "ctss-demo",
                    date: "1961",
                    title: "Primera demostración de CTSS",
                    text: "En noviembre, un prototipo de CTSS atiende a cuatro usuarios en el IBM 709 del MIT.",
                    sourceIds: ["van-vleck-7094", "ieee-corbato"],
                  },
                  {
                    id: "ctss-articulo",
                    date: "1962",
                    title: "Se presenta CTSS",
                    text: "Corbató, Merwin-Daggett y Daley lo describen en la Spring Joint Computer Conference, en mayo.",
                    sourceIds: ["corbato-1962"],
                  },
                  {
                    id: "ctss-servicio",
                    date: "1963",
                    title: "CTSS en servicio",
                    text: "En mayo empieza el servicio limitado a usuarios del MIT en la 7090.",
                    sourceIds: ["van-vleck-7094"],
                  },
                  {
                    id: "multics",
                    date: "1965",
                    title: "Empieza Multics",
                    text: "El MIT, los Laboratorios Bell y General Electric empiezan a diseñar Multics.",
                    sourceIds: ["multics-history"],
                  },
                  {
                    id: "unix-pdp7",
                    date: "1969",
                    title: "Unix en un PDP-7",
                    text: "Los Laboratorios Bell dejan Multics y Ken Thompson empieza Unix en un PDP-7.",
                    sourceIds: ["multics-history", "ritchie-thompson-1974"],
                  },
                  {
                    id: "unix-pdp11",
                    date: "1971",
                    title: "Unix en un PDP-11",
                    text: "En febrero, Unix ya funciona en un PDP-11.",
                    sourceIds: ["ritchie-thompson-1974"],
                  },
                  {
                    id: "anillos",
                    date: "1972",
                    title: "Los anillos en hardware",
                    text: "Schroeder y Saltzer describen cómo implementar en hardware los anillos de protección de Multics.",
                    sourceIds: ["schroeder-saltzer-1972"],
                  },
                  {
                    id: "unix-cacm",
                    date: "1974",
                    title: "«The UNIX Time-Sharing System»",
                    text: "Ritchie y Thompson describen Unix y sus llamadas al sistema en Communications of the ACM, en julio.",
                    sourceIds: ["ritchie-thompson-1974"],
                  },
                ],
              },
            ],
          },
          {
            id: "el-precio-de-cruzar",
            kicker: "Hoy",
            title: "El precio de cruzar la frontera",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Pasar de modo usuario a modo núcleo y volver no es gratis. Por eso los sistemas buscan formas de evitar llamadas al sistema cuando no hacen falta.",
                  "En Linux, el núcleo coloca en la memoria de cada programa una pequeña biblioteca, el vDSO, que resuelve sin entrar en el núcleo algunas peticiones muy frecuentes, como consultar la hora.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "La documentación de Linux reconoce que las llamadas al sistema pueden ser lentas, por el cambio de contexto al salir del espacio de usuario y entrar en el núcleo. Con el vDSO, gettimeofday deja de ser una llamada al sistema y pasa a ser una llamada a función normal y unos pocos accesos a memoria.",
                sourceIds: ["man-vdso"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "La seguridad empuja en sentido contrario. Tras el ataque Meltdown, que aprovechaba que el núcleo y los programas compartían el espacio de direcciones, Linux añadió el aislamiento de tablas de páginas (PTI): mientras corre un programa, el núcleo apenas está a la vista. A cambio, cada vez que se entra o se sale del núcleo hay que cambiar de tablas.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Según la documentación del núcleo, con PTI el cambio de tablas se hace en la entrada y la salida de cada interrupción, llamada al sistema y excepción, y cada cambio cuesta del orden de cien ciclos.",
                sourceIds: ["kernel-pti"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "El mismo equilibrio desde 1962",
                text: "La frontera entre el programa y el núcleo es lo que permite compartir una máquina sin que un programa estropee a los demás. Desde CTSS, cada sistema ha tenido que decidir cuánto cuesta cruzarla y cuánto protege.",
              },
            ],
          },
          {
            id: "lo-que-nos-llevamos",
            kicker: "Cierre",
            title: "Lo que nos llevamos",
            blocks: [
              {
                type: "list",
                items: [
                  "Los programas no tocan los dispositivos: se lo piden al núcleo con una llamada al sistema.",
                  "El procesador separa el modo usuario del modo núcleo, y una instrucción especial permite pasar de uno a otro por una entrada controlada.",
                  "La idea nació para compartir un ordenador entre muchas personas: CTSS impedía que los programas iniciaran la entrada y salida por su cuenta.",
                  "Multics generalizó los dos modos en anillos, y Unix redujo las llamadas a unas pocas muy generales, como open, read y write.",
                  "Cruzar la frontera tiene un coste, y los sistemas actuales siguen equilibrando velocidad y protección.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "system-calls",
        title: "What happens when a program asks the system for something?",
        subtitle: "No program touches the disk or the screen: it asks the kernel.",
        description:
          "What a system call is, why programs cannot do everything on their own and how the idea was born from sharing one computer among many people, from CTSS to Unix.",
        editorialNote:
          "Published on 2026-10-27; claims were checked against online sources while writing. Same pending checks as the Spanish version, except the translation: here Ritchie and Thompson are quoted in the original.",
        chapters: [
          {
            id: "a-program-that-cannot-do-it-alone",
            kicker: "Introduction",
            title: "A program that cannot do it alone",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Printing “hello” on the screen seems like the simplest thing a program can do. And yet the program does not do it: it is not allowed to touch the screen, the disk or the network. What it does is ask the operating system's kernel, the only one that can.",
                  "That request is called a system call, or syscall, like the name of this site. Every time a program opens a file, reads from the keyboard, sends something over the network or starts another program, it makes one.",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "In Python, os.write makes the write system call directly. The 1 is standard output, and the 5 it returns is the number of bytes written.",
                code: ">>> import os\n>>> os.write(1, b\"hola\\n\")\nhola\n5",
              },
              {
                type: "callout",
                tone: "fact",
                text: "Linux's documentation defines the system call as the fundamental interface between an application and the kernel. It is usually not invoked directly, but through wrapper functions in a library such as glibc.",
                sourceIds: ["man-syscalls"],
              },
            ],
          },
          {
            id: "two-modes",
            kicker: "Foundations",
            title: "Two modes of work",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "The processor works in two modes. In user mode, where programs run, some instructions are forbidden: those that access devices directly or change the memory each program can see. In kernel mode everything is allowed. If a program tries something forbidden, the processor stops it and tells the kernel.",
                  "There is a special instruction to go from one mode to the other. The program does not jump just anywhere in the kernel: it comes in through the door the kernel has prepared, and the kernel decides what to do with the request.",
                ],
              },
              {
                type: "list",
                ordered: true,
                items: [
                  "The library puts the call's number (for example, the one for write) and its arguments in processor registers.",
                  "It executes the system call instruction. The processor switches to kernel mode and jumps to the kernel's entry point.",
                  "The kernel checks the arguments and the permissions and does the work; if it has to wait for a device, it can give the CPU to another program in the meantime.",
                  "It leaves the result in a register and returns control to the program, back in user mode.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "One instruction per architecture",
                text: "On x86-64 the instruction is called syscall, the call number goes in the eax register and the result comes back in rax. On arm64 it is svc #0 and on RISC-V, ecall. Each architecture has its own rules for passing arguments.",
                sourceIds: ["man-syscall"],
              },
            ],
          },
          {
            id: "sharing-a-computer",
            kicker: "History",
            title: "Sharing a computer",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In the early 1960s, the IBM 7090 at the MIT Computation Center ran in batch mode: jobs ran one at a time, and each had the whole machine to itself, with all its memory and all its input/output channels. Programmers handed in their job and waited for the result.",
                  "In 1959, John McCarthy had written a memo on time-sharing MIT's IBM 709. In 1961, Fernando Corbató, Marjorie Merwin-Daggett and Robert Daley began building CTSS (the Compatible Time-Sharing System), and in November of that year they gave a demonstration on the 709 with four users, whose programs were swapped to tape.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "What time-sharing meant",
                text: "The 1962 paper distinguishes two meanings: using different parts of the hardware at the same time for different tasks, which it calls multiprogramming, or several people using the computer at the same time. The second, theirs, “is primarily concerned with the efficiency of persons trying to use a computer.”",
                sourceIds: ["corbato-1962", "ieee-corbato"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "So that several programs could share the machine without getting in each other's way, MIT's 7090 had two modifications: a clock that periodically interrupted the running program, and a special mode with memory protection, dynamic relocation and trapping of all user attempts to initiate input/output instructions. The supervisor, the kernel's ancestor, handled all input and output.",
                  "That is where the system call lies: if a program cannot touch the devices, it has to ask someone who can.",
                ],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "A paper ahead of itself",
                text: "The 1962 paper described CTSS on the 7090, because its authors expected it to be ready when they presented it. When transcribing it years later, Corbató added a note: due to equipment conversion difficulties, it had not been possible to use it on the 7090 by May 3. According to his IEEE Computer Society biography, it did not run on that machine until the autumn, and limited service for MIT users began in May 1963. Even a primary source can get ahead of the facts.",
                sourceIds: ["corbato-1962", "ieee-corbato", "van-vleck-7094"],
              },
              {
                type: "heading",
                text: "Multics: protection rings",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "In 1965, MIT's Project MAC, Bell Labs and General Electric started Multics, a far more ambitious system. Instead of two modes, it used protection rings: numbered levels in which ring 0 has the most privileges and each outer ring fewer. Moving to a more privileged ring is only possible through entry points set in advance, called gates.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Schroeder and Saltzer explain that, when they were developed, rings were viewed as a natural generalization of the supervisor/user modes that provided protection in many computers. Multics used eight.",
                sourceIds: ["schroeder-saltzer-1972"],
              },
              {
                type: "heading",
                text: "Unix: few calls, very general ones",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Bell Labs withdrew from Multics in 1969. That same year, Ken Thompson, dissatisfied with the computers available to him, found a little-used PDP-7 and began writing a more hospitable system. With Dennis Ritchie, it became Unix, which ran on a PDP-11 from February 1971.",
                  "Unix offered few system calls, and very general ones. The same calls, open, read and write, worked for files and for devices, with no distinction between direct and sequential access.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "What Unix took from others",
                text: "Ritchie and Thompson acknowledge that Multics suggested the particular form of their I/O system calls, and that the fork operation was already present in the Berkeley time-sharing system. Unix programs called the system directly or through a small library, only tens of instructions long.",
                sourceIds: ["ritchie-thompson-1974"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Why did Unix succeed?",
                text: "Its own authors wrote in 1974 that, “perhaps paradoxically, the success of UNIX is largely due to the fact that it was not designed to meet any predefined objectives.” That is their reading, not the only possible one: the paper also points out that it ran on hardware costing about $40,000 and that the main system took less than two man-years.",
                sourceIds: ["ritchie-thompson-1974"],
              },
            ],
          },
          {
            id: "share-the-cpu",
            kicker: "Explore",
            title: "Share the CPU",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "A system call that reads from the disk takes ages for a processor. While the program waits, the kernel can give the CPU to another one. And so that a program that only computes does not hog it, a clock interrupts every so often and the kernel passes the turn to the next.",
                  "In the simulator, three programs share one CPU. Compute does nothing but compute; Editor and Copy alternate computing with system calls that read from the disk and leave them waiting three ticks. Scheduling is in turns (round robin), much simpler than a modern system's.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "CTSS's turn",
                text: "The 1962 paper presents round robin as the most straightforward plan: each program should get a turn at least once during each “approximate human reaction time (~.2 seconds)”, so that each user would see a computer fully responsive to even single key strokes. For when the machine was saturated, it also proposed a multi-level scheduling algorithm.",
                sourceIds: ["corbato-1962"],
              },
              {
                type: "scheduler",
                intro: "Pick the length of the turn and step through tick by tick to see what the kernel decides at each moment.",
                quanta: [2, 1, 8],
                ioTicks: 3,
                processes: [
                  { name: "Compute", program: "cccccccc" },
                  { name: "Editor", program: "cscscsc" },
                  { name: "Copy", program: "ccsccsc" },
                ],
              },
              {
                type: "list",
                items: [
                  "With 2-tick turns, the three programs finish in 24 ticks. One after another they would take 37: while one waits for the disk, another uses the CPU.",
                  "With 8-tick turns, Compute keeps the CPU until it finishes and Editor cannot do anything until tick 9. It is rather like batch processing: the machine is used well, but the person at the editor waits.",
                  "With 1-tick turns, Editor responds straight away, in tick 2. In a real system, every change of turn has a cost that this simulator leaves out.",
                ],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "From batch to kernel",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "mccarthy",
                    date: "1959",
                    title: "McCarthy's memo",
                    text: "John McCarthy proposes a time-sharing program for MIT's IBM 709.",
                    sourceIds: ["van-vleck-7094"],
                  },
                  {
                    id: "ctss-demo",
                    date: "1961",
                    title: "First CTSS demonstration",
                    text: "In November, a CTSS prototype serves four users on MIT's IBM 709.",
                    sourceIds: ["van-vleck-7094", "ieee-corbato"],
                  },
                  {
                    id: "ctss-paper",
                    date: "1962",
                    title: "CTSS is presented",
                    text: "Corbató, Merwin-Daggett and Daley describe it at the Spring Joint Computer Conference, in May.",
                    sourceIds: ["corbato-1962"],
                  },
                  {
                    id: "ctss-service",
                    date: "1963",
                    title: "CTSS in service",
                    text: "In May, limited service for MIT users begins on the 7090.",
                    sourceIds: ["van-vleck-7094"],
                  },
                  {
                    id: "multics",
                    date: "1965",
                    title: "Multics begins",
                    text: "MIT, Bell Labs and General Electric begin designing Multics.",
                    sourceIds: ["multics-history"],
                  },
                  {
                    id: "unix-pdp7",
                    date: "1969",
                    title: "Unix on a PDP-7",
                    text: "Bell Labs leaves Multics and Ken Thompson starts Unix on a PDP-7.",
                    sourceIds: ["multics-history", "ritchie-thompson-1974"],
                  },
                  {
                    id: "unix-pdp11",
                    date: "1971",
                    title: "Unix on a PDP-11",
                    text: "In February, Unix is running on a PDP-11.",
                    sourceIds: ["ritchie-thompson-1974"],
                  },
                  {
                    id: "rings",
                    date: "1972",
                    title: "Rings in hardware",
                    text: "Schroeder and Saltzer describe how to implement Multics' protection rings in hardware.",
                    sourceIds: ["schroeder-saltzer-1972"],
                  },
                  {
                    id: "unix-cacm",
                    date: "1974",
                    title: "“The UNIX Time-Sharing System”",
                    text: "Ritchie and Thompson describe Unix and its system calls in Communications of the ACM, in July.",
                    sourceIds: ["ritchie-thompson-1974"],
                  },
                ],
              },
            ],
          },
          {
            id: "the-price-of-crossing",
            kicker: "Today",
            title: "The price of crossing the border",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Going from user mode to kernel mode and back is not free. That is why systems look for ways to avoid system calls when they are not needed.",
                  "On Linux, the kernel places a small library, the vDSO, in every program's memory, which handles some very frequent requests, such as asking for the time, without entering the kernel.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Linux's documentation acknowledges that making system calls can be slow, because of the context switch when leaving user space and entering the kernel. With the vDSO, gettimeofday stops being a system call and becomes a normal function call and a few memory accesses.",
                sourceIds: ["man-vdso"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Security pushes the other way. After the Meltdown attack, which exploited the fact that the kernel and programs shared the address space, Linux added page table isolation (PTI): while a program runs, the kernel is barely visible. In exchange, the page tables have to be switched every time the kernel is entered or left.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "According to the kernel documentation, with PTI the page tables are switched at the entry and exit of every interrupt, system call and exception, and each switch costs on the order of a hundred cycles.",
                sourceIds: ["kernel-pti"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "The same balance since 1962",
                text: "The border between program and kernel is what lets a machine be shared without one program spoiling the others. Since CTSS, every system has had to decide how much crossing it costs and how much it protects.",
              },
            ],
          },
          {
            id: "takeaways",
            kicker: "Closing",
            title: "What we take away",
            blocks: [
              {
                type: "list",
                items: [
                  "Programs do not touch devices: they ask the kernel with a system call.",
                  "The processor separates user mode from kernel mode, and a special instruction moves from one to the other through a controlled entrance.",
                  "The idea was born to share one computer among many people: CTSS prevented programs from starting input and output on their own.",
                  "Multics generalized the two modes into rings, and Unix reduced the calls to a few very general ones, such as open, read and write.",
                  "Crossing the border has a cost, and today's systems still balance speed and protection.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/llamadas-al-sistema",
);
