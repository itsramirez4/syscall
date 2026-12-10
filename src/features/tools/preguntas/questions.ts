/**
 * Question bank for networking exams (CCNA, ASIR, SMR). Spanish only.
 *
 * In `options`, the FIRST one is the correct answer: the options are shuffled
 * when shown, so an answer index can never go stale. Distractors must be
 * clearly wrong for the question as written (no "all of the above").
 * Calculated answers are checked in tests/unit/preguntas.test.ts.
 */

export type Question = { id: string; q: string; options: [string, string, string, string]; explanation: string };
export type Topic = { slug: string; title: string; short: string; lead: string; questions: Question[] };

const osi: Topic = {
  slug: "modelo-osi",
  title: "Modelos OSI y TCP/IP",
  short: "OSI y TCP/IP",
  lead: "Capas, PDU, encapsulación y qué dispositivo trabaja en cada capa.",
  questions: [
    {
      id: "osi-router",
      q: "¿En qué capa del modelo OSI trabaja un router?",
      options: ["Red (capa 3)", "Enlace de datos (capa 2)", "Transporte (capa 4)", "Física (capa 1)"],
      explanation: "El router decide por dónde enviar cada paquete según la dirección IP de destino, que es información de la capa de red.",
    },
    {
      id: "osi-pdu-transporte",
      q: "¿Cómo se llama la unidad de datos (PDU) de la capa de transporte cuando se usa TCP?",
      options: ["Segmento", "Trama", "Paquete", "Bit"],
      explanation: "En transporte se habla de segmentos (con UDP, de datagramas). El paquete es de la capa de red, la trama de la de enlace y los bits, de la física.",
    },
    {
      id: "osi-switch",
      q: "¿Qué información usa un switch de capa 2 para decidir por qué puerto reenviar una trama?",
      options: ["La dirección MAC de destino", "La dirección IP de destino", "El puerto TCP de destino", "El nombre DNS del destino"],
      explanation: "El switch consulta su tabla de direcciones MAC, que relaciona cada MAC con el puerto por el que se ha visto.",
    },
    {
      id: "osi-capas",
      q: "¿Cuántas capas tiene el modelo OSI?",
      options: ["7", "4", "5", "6"],
      explanation: "Física, enlace de datos, red, transporte, sesión, presentación y aplicación. El modelo TCP/IP se suele describir con 4 capas.",
    },
    {
      id: "osi-presentacion",
      q: "Según el modelo OSI, ¿qué capa se encarga del formato, el cifrado y la compresión de los datos?",
      options: ["Presentación", "Sesión", "Aplicación", "Transporte"],
      explanation: "La capa 6, presentación, define cómo se representan los datos. En la práctica, protocolos como TLS no encajan exactamente en una sola capa.",
    },
    {
      id: "osi-tcpip-aplicacion",
      q: "En el modelo TCP/IP, ¿qué capa reúne las capas de aplicación, presentación y sesión del modelo OSI?",
      options: ["Aplicación", "Transporte", "Internet", "Acceso a la red"],
      explanation: "TCP/IP junta las tres capas superiores del OSI en una sola capa de aplicación.",
    },
    {
      id: "osi-encapsulacion",
      q: "¿Qué es la encapsulación?",
      options: [
        "Que cada capa añade su cabecera a los datos al bajar por la pila",
        "Que cada capa quita su cabecera al subir por la pila",
        "Cifrar los datos antes de enviarlos",
        "Partir los datos en tramas del mismo tamaño",
      ],
      explanation: "Al enviar, cada capa envuelve lo que recibe de la de arriba con su propia cabecera. Al recibir se hace lo contrario: desencapsulación.",
    },
    {
      id: "osi-hub",
      q: "¿Qué dispositivo trabaja solo en la capa física?",
      options: ["Un hub", "Un switch", "Un router", "Un firewall"],
      explanation: "Un hub (o un repetidor) se limita a regenerar la señal y repetirla por todos sus puertos, sin mirar direcciones.",
    },
    {
      id: "osi-fcs",
      q: "¿Qué campo de una trama Ethernet sirve para detectar errores en la transmisión?",
      options: ["FCS", "TTL", "Preámbulo", "EtherType"],
      explanation: "El FCS lleva un CRC calculado sobre la trama. Si el receptor calcula otro distinto, descarta la trama: detecta errores, no los corrige.",
    },
    {
      id: "osi-arp",
      q: "¿Qué protocolo averigua la dirección MAC que corresponde a una IPv4 de la misma red?",
      options: ["ARP", "DNS", "DHCP", "ICMP"],
      explanation: "ARP pregunta por broadcast «¿quién tiene esta IP?» y el equipo que la tiene responde con su MAC. En IPv6 lo hace NDP.",
    },
  ],
};

const ipv4: Topic = {
  slug: "ipv4-subredes",
  title: "IPv4 y subredes",
  short: "IPv4 y subredes",
  lead: "Máscaras, prefijos, direcciones de red y broadcast, hosts útiles y rangos especiales.",
  questions: [
    {
      id: "ipv4-hosts-27",
      q: "¿Cuántos hosts útiles tiene una subred /27?",
      options: ["30", "32", "62", "14"],
      explanation: "Quedan 5 bits de host: 2⁵ = 32 direcciones, menos la de red y la de broadcast, 30 hosts.",
    },
    {
      id: "ipv4-mascara-20",
      q: "¿Qué máscara corresponde al prefijo /20?",
      options: ["255.255.240.0", "255.255.248.0", "255.255.224.0", "255.255.255.240"],
      explanation: "16 bits en los dos primeros octetos y 4 más en el tercero: 11110000 = 240.",
    },
    {
      id: "ipv4-red-21",
      q: "¿Cuál es la dirección de red de 172.16.45.200/21?",
      options: ["172.16.40.0", "172.16.44.0", "172.16.45.0", "172.16.32.0"],
      explanation: "Con /21, el salto es 8 en el tercer octeto: las redes empiezan en 32, 40, 48… y 45 cae en la que empieza en 40.",
    },
    {
      id: "ipv4-broadcast-26",
      q: "¿Cuál es la dirección de broadcast de 192.168.5.77/26?",
      options: ["192.168.5.127", "192.168.5.63", "192.168.5.79", "192.168.5.255"],
      explanation: "Con /26 los bloques son de 64: .0, .64, .128, .192. El .77 está en el bloque .64–.127, y la última dirección es el broadcast.",
    },
    {
      id: "ipv4-privada",
      q: "¿Cuál de estos rangos es privado según la RFC 1918?",
      options: ["172.16.0.0 – 172.31.255.255", "169.254.0.0 – 169.254.255.255", "100.64.0.0 – 100.127.255.255", "192.0.2.0 – 192.0.2.255"],
      explanation: "Las privadas son 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16. Las otras son de enlace local (APIPA), CGNAT y documentación.",
    },
    {
      id: "ipv4-apipa",
      q: "Un PC con Windows tiene la IP 169.254.12.5. ¿Qué es lo más probable?",
      options: [
        "No ha recibido IP de ningún servidor DHCP",
        "Tiene una IP pública asignada por el operador",
        "Está usando una VPN",
        "Tiene una IP fija mal escrita",
      ],
      explanation: "Si no obtiene respuesta de DHCP, el sistema se autoasigna una dirección de 169.254.0.0/16 (APIPA), que solo sirve dentro del enlace.",
    },
    {
      id: "ipv4-wildcard",
      q: "¿Qué wildcard corresponde a la máscara 255.255.255.224?",
      options: ["0.0.0.31", "0.0.0.32", "0.0.0.224", "255.255.255.31"],
      explanation: "La wildcard es la máscara invertida: 255 menos cada octeto. 255 − 224 = 31.",
    },
    {
      id: "ipv4-prefijo-500",
      q: "¿Cuál es el prefijo más largo (la subred más pequeña) que admite 500 hosts?",
      options: ["/23", "/24", "/22", "/25"],
      explanation: "Hacen falta 502 direcciones (500 + red + broadcast). Un /24 da 254 hosts y un /23, 510: el /23 es el más pequeño que llega.",
    },
    {
      id: "ipv4-dividir-26",
      q: "Si divides 10.0.0.0/24 en subredes /26, ¿cuántas subredes obtienes?",
      options: ["4", "2", "8", "64"],
      explanation: "Pasar de /24 a /26 añade 2 bits de red: 2² = 4 subredes de 64 direcciones.",
    },
    {
      id: "ipv4-misma-red",
      q: "¿Están 192.168.1.100/25 y 192.168.1.130/25 en la misma subred?",
      options: [
        "No: una está en 192.168.1.0/25 y la otra en 192.168.1.128/25",
        "Sí: las dos están en 192.168.1.0/24",
        "Sí: las dos están en 192.168.1.0/25",
        "No: una de las dos es una dirección de broadcast",
      ],
      explanation: "Con /25 hay dos bloques de 128: .0–.127 y .128–.255. El .100 está en el primero y el .130 en el segundo, así que necesitan un router para hablar.",
    },
    {
      id: "ipv4-loopback",
      q: "¿A qué rango pertenece la dirección de loopback de IPv4?",
      options: ["127.0.0.0/8", "10.0.0.0/8", "169.254.0.0/16", "0.0.0.0/8"],
      explanation: "Todo 127.0.0.0/8 es loopback, aunque casi siempre se usa 127.0.0.1. Los paquetes no salen del propio equipo.",
    },
  ],
};

const ipv6: Topic = {
  slug: "ipv6",
  title: "IPv6",
  short: "IPv6",
  lead: "Formato y abreviatura, tipos de dirección, prefijos y autoconfiguración.",
  questions: [
    {
      id: "ipv6-bits",
      q: "¿Cuántos bits tiene una dirección IPv6?",
      options: ["128", "64", "32", "256"],
      explanation: "128 bits, escritos como 8 grupos de 4 dígitos hexadecimales (16 bits cada grupo).",
    },
    {
      id: "ipv6-abreviatura",
      q: "¿Cuál es la forma corta correcta de 2001:0db8:0000:0000:0000:0000:0000:0001?",
      options: ["2001:db8::1", "2001:db8:::1", "2001:db8:0:0:1", "2001:db8::0::1"],
      explanation: "Se quitan los ceros a la izquierda de cada grupo y la secuencia más larga de grupos a cero se cambia por «::», una sola vez.",
    },
    {
      id: "ipv6-link-local",
      q: "¿Con qué prefijo empiezan las direcciones IPv6 de enlace local?",
      options: ["fe80::/10", "fc00::/7", "ff00::/8", "2000::/3"],
      explanation: "fe80::/10 es enlace local, fc00::/7 son las locales únicas (ULA), ff00::/8 multicast y 2000::/3 unicast global.",
    },
    {
      id: "ipv6-ndp",
      q: "¿Qué sustituye a ARP en IPv6?",
      options: ["NDP (Neighbor Discovery), sobre ICMPv6", "DHCPv6", "ARPv6", "IGMP"],
      explanation: "NDP usa mensajes ICMPv6 de solicitud y anuncio de vecino para averiguar la MAC de otro equipo del enlace.",
    },
    {
      id: "ipv6-lan",
      q: "¿Qué tamaño de prefijo se usa normalmente para una red local IPv6?",
      options: ["/64", "/48", "/56", "/128"],
      explanation: "La autoconfiguración (SLAAC) necesita 64 bits para el identificador de interfaz. /48 y /56 son lo que suele recibir un cliente, y /128 es una sola dirección.",
    },
    {
      id: "ipv6-broadcast",
      q: "¿Qué tipo de dirección NO existe en IPv6?",
      options: ["Broadcast", "Unicast", "Multicast", "Anycast"],
      explanation: "IPv6 no tiene broadcast: lo que en IPv4 se hacía por broadcast se hace con direcciones multicast.",
    },
    {
      id: "ipv6-ula",
      q: "¿Qué direcciones IPv6 cumplen el papel de las IP privadas de IPv4?",
      options: ["Las locales únicas (ULA), de fc00::/7", "Las de enlace local, de fe80::/10", "Las de documentación, de 2001:db8::/32", "Las multicast, de ff00::/8"],
      explanation: "Las ULA (en la práctica, fd00::/8) se usan dentro de una organización y no se enrutan en Internet.",
    },
    {
      id: "ipv6-slaac",
      q: "¿Cómo se llama el mecanismo con el que un equipo se configura su propia IPv6 global a partir del prefijo que anuncia el router?",
      options: ["SLAAC", "DHCPv6 con estado", "NAT64", "APIPA"],
      explanation: "Con SLAAC, el router anuncia el prefijo (Router Advertisement) y el equipo completa los 64 bits del identificador de interfaz.",
    },
    {
      id: "ipv6-loopback",
      q: "¿Cuál es la dirección de loopback en IPv6?",
      options: ["::1", "::", "fe80::1", "127.0.0.1"],
      explanation: "::1 es el loopback. :: (todo ceros) es la dirección sin especificar.",
    },
    {
      id: "ipv6-ff02-1",
      q: "¿A quién va dirigido un paquete enviado a ff02::1?",
      options: ["A todos los nodos del enlace local", "A todos los routers del enlace local", "Al servidor DHCPv6", "A la puerta de enlace por defecto"],
      explanation: "ff02::1 es el grupo multicast de todos los nodos del enlace; ff02::2, el de todos los routers.",
    },
  ],
};

const switching: Topic = {
  slug: "switching-vlan",
  title: "Switching y VLAN",
  short: "Switching y VLAN",
  lead: "VLAN, enlaces troncales, tabla MAC, STP, EtherChannel y seguridad de puertos.",
  questions: [
    {
      id: "sw-8021q",
      q: "¿Qué estándar se usa para etiquetar las tramas de cada VLAN en un enlace troncal?",
      options: ["IEEE 802.1Q", "IEEE 802.3", "IEEE 802.11", "IEEE 802.1X"],
      explanation: "802.1Q añade una etiqueta de 4 bytes con el número de VLAN. 802.3 es Ethernet, 802.11 Wi-Fi y 802.1X autenticación de puertos.",
    },
    {
      id: "sw-vlan1",
      q: "En un switch Cisco sin configurar, ¿a qué VLAN pertenecen todos los puertos?",
      options: ["VLAN 1", "VLAN 0", "VLAN 99", "A ninguna"],
      explanation: "La VLAN 1 es la VLAN por defecto. Por seguridad se recomienda no usarla para datos ni gestión.",
    },
    {
      id: "sw-nativa",
      q: "En un troncal 802.1Q, ¿cómo viajan las tramas de la VLAN nativa?",
      options: ["Sin etiqueta", "Con la etiqueta de la VLAN 1 siempre", "Cifradas", "No se pueden enviar por un troncal"],
      explanation: "La VLAN nativa es la única que viaja sin etiquetar. Debe coincidir en los dos extremos del troncal.",
    },
    {
      id: "sw-inundacion",
      q: "Un switch recibe una trama unicast cuya MAC de destino no está en su tabla. ¿Qué hace?",
      options: [
        "La envía por todos los puertos de esa VLAN menos por el que llegó",
        "La descarta",
        "La devuelve al origen",
        "Pregunta por ARP a qué puerto pertenece",
      ],
      explanation: "Es la inundación de unicast desconocido. Cuando el destino responda, el switch aprenderá su MAC y la próxima vez la enviará solo por su puerto.",
    },
    {
      id: "sw-stp",
      q: "¿Qué protocolo evita los bucles de capa 2 cuando hay enlaces redundantes entre switches?",
      options: ["STP (Spanning Tree)", "VTP", "CDP", "OSPF"],
      explanation: "STP bloquea los puertos necesarios para que solo quede un camino activo entre cada par de switches.",
    },
    {
      id: "sw-port-security",
      q: "¿Para qué sirve port security en un switch Cisco?",
      options: [
        "Para limitar qué direcciones MAC pueden conectarse a un puerto",
        "Para cifrar el tráfico del puerto",
        "Para asignar la VLAN según el usuario",
        "Para limitar la velocidad del puerto",
      ],
      explanation: "Permite fijar cuántas MAC (o cuáles) se aceptan en un puerto y qué hacer si aparece otra: proteger, restringir o apagar el puerto.",
    },
    {
      id: "sw-intervlan",
      q: "¿Qué hace falta para que dos equipos de VLAN distintas se comuniquen?",
      options: ["Un dispositivo de capa 3, como un router o un switch multicapa", "Ponerlos en el mismo switch", "Un enlace troncal entre sus puertos", "Que tengan la misma máscara"],
      explanation: "Cada VLAN es una red distinta, así que el tráfico entre ellas debe enrutarse (router-on-a-stick o SVI en un switch de capa 3).",
    },
    {
      id: "sw-root-bridge",
      q: "En STP, ¿cómo se elige el puente raíz (root bridge)?",
      options: ["Gana el de menor Bridge ID (prioridad y MAC)", "Gana el que más puertos tiene", "Gana el que se encendió primero", "Lo elige el administrador obligatoriamente"],
      explanation: "Se compara la prioridad y, si empata (por defecto 32768), la MAC más baja. Por eso conviene bajar la prioridad del switch que quieres de raíz.",
    },
    {
      id: "sw-etherchannel",
      q: "¿Qué tecnología agrupa varios enlaces físicos entre dos switches en un solo enlace lógico?",
      options: ["EtherChannel (con LACP o PAgP)", "STP", "VTP", "Un troncal 802.1Q"],
      explanation: "EtherChannel suma el ancho de banda de los enlaces y STP lo ve como uno solo, así que no bloquea ninguno.",
    },
    {
      id: "sw-access",
      q: "¿En qué modo se configura el puerto de un switch donde se conecta un PC?",
      options: ["Access", "Trunk", "Dynamic desirable", "Routed"],
      explanation: "Un puerto de acceso pertenece a una sola VLAN y envía las tramas sin etiquetar, que es lo que espera un PC.",
    },
    {
      id: "sw-show-trunk",
      q: "¿Qué comando muestra los puertos troncales de un switch Cisco y sus VLAN permitidas?",
      options: ["show interfaces trunk", "show vlan brief", "show ip interface brief", "show mac address-table"],
      explanation: "show vlan brief solo lista los puertos de acceso de cada VLAN; los troncales se ven con show interfaces trunk.",
    },
  ],
};

const routing: Topic = {
  slug: "enrutamiento",
  title: "Enrutamiento",
  short: "Enrutamiento",
  lead: "Rutas estáticas, distancia administrativa, OSPF y cómo elige un router la ruta.",
  questions: [
    {
      id: "rt-ad-estatica",
      q: "¿Cuál es la distancia administrativa por defecto de una ruta estática en Cisco?",
      options: ["1", "0", "90", "110"],
      explanation: "Conectada 0, estática 1, EIGRP 90, OSPF 110 y RIP 120. Cuanto menor, más confianza.",
    },
    {
      id: "rt-ad-ospf",
      q: "¿Cuál es la distancia administrativa de OSPF en Cisco?",
      options: ["110", "90", "120", "1"],
      explanation: "OSPF usa 110. Si una red se aprende por OSPF y por RIP (120), el router se queda con la de OSPF.",
    },
    {
      id: "rt-default",
      q: "¿Cómo se escribe la ruta por defecto en IPv4?",
      options: ["0.0.0.0/0", "255.255.255.255/32", "127.0.0.0/8", "0.0.0.0/32"],
      explanation: "0.0.0.0/0 coincide con cualquier destino, pero al ser el prefijo más corto solo se usa si no hay otra ruta mejor.",
    },
    {
      id: "rt-longest-match",
      q: "Un router tiene rutas hacia 10.0.0.0/8, 10.1.0.0/16 y 10.1.1.0/24. ¿Cuál usa para un paquete a 10.1.1.5?",
      options: ["10.1.1.0/24", "10.0.0.0/8", "10.1.0.0/16", "La que tenga menor distancia administrativa"],
      explanation: "Siempre gana la coincidencia más larga (el prefijo más específico). La distancia administrativa solo desempata rutas al mismo prefijo.",
    },
    {
      id: "rt-ospf-tipo",
      q: "¿De qué tipo es el protocolo OSPF?",
      options: ["Estado de enlace", "Vector distancia", "Vector ruta", "Estático"],
      explanation: "Cada router OSPF conoce el mapa completo de su área y calcula los mejores caminos con el algoritmo de Dijkstra.",
    },
    {
      id: "rt-rip",
      q: "¿Qué métrica usa RIP?",
      options: ["El número de saltos", "El ancho de banda", "El retardo", "El coste según la velocidad del enlace"],
      explanation: "RIP cuenta saltos, con un máximo de 15: 16 significa inalcanzable.",
    },
    {
      id: "rt-codigo-c",
      q: "En la salida de show ip route, ¿qué significa una ruta marcada con «C»?",
      options: ["Una red conectada directamente a una interfaz", "Una ruta configurada a mano", "Una ruta de Cisco propietaria", "Una ruta candidata por defecto"],
      explanation: "C es conectada, L la dirección local de la interfaz (/32), S estática y O aprendida por OSPF.",
    },
    {
      id: "rt-area0",
      q: "En OSPF, ¿cuál es el área troncal a la que deben conectarse las demás?",
      options: ["El área 0", "El área 1", "La de número más alto", "La que configures como backbone, sea cual sea"],
      explanation: "El área 0 es el backbone: en un diseño multiárea, todas las áreas deben estar conectadas a ella.",
    },
    {
      id: "rt-ttl",
      q: "¿Qué hace un router cuando el TTL de un paquete llega a 0?",
      options: ["Lo descarta y avisa al origen con un ICMP «Time Exceeded»", "Lo reenvía igualmente", "Le vuelve a poner TTL 64", "Lo devuelve al origen tal cual"],
      explanation: "El TTL evita que un paquete dé vueltas para siempre. traceroute aprovecha esos avisos para descubrir cada salto.",
    },
    {
      id: "rt-bgp",
      q: "¿Qué protocolo de enrutamiento se usa entre los proveedores que forman Internet?",
      options: ["BGP", "OSPF", "RIP", "EIGRP"],
      explanation: "BGP intercambia rutas entre sistemas autónomos. OSPF, RIP y EIGRP son protocolos de enrutamiento interior.",
    },
  ],
};

const services: Topic = {
  slug: "servicios",
  title: "DHCP, DNS y NAT",
  short: "DHCP, DNS y NAT",
  lead: "Cómo se reparte una IP, cómo se resuelve un nombre y cómo sale una red privada a Internet.",
  questions: [
    {
      id: "srv-dora",
      q: "¿En qué orden se intercambian los mensajes cuando un cliente pide IP por DHCP?",
      options: ["Discover, Offer, Request, Acknowledge", "Request, Offer, Discover, Acknowledge", "Discover, Request, Offer, Acknowledge", "Offer, Discover, Acknowledge, Request"],
      explanation: "Se suele recordar como DORA: el cliente busca, el servidor ofrece, el cliente la pide y el servidor la confirma.",
    },
    {
      id: "srv-dhcp-puertos",
      q: "¿Qué puertos usa DHCP en IPv4?",
      options: ["UDP 67 el servidor y UDP 68 el cliente", "TCP 67 y TCP 68", "UDP 53", "TCP 80"],
      explanation: "DHCP va sobre UDP porque el cliente todavía no tiene IP y empieza con un broadcast.",
    },
    {
      id: "srv-dns-a",
      q: "¿Qué registro DNS relaciona un nombre con una dirección IPv4?",
      options: ["A", "AAAA", "MX", "PTR"],
      explanation: "A es para IPv4 y AAAA para IPv6. MX indica los servidores de correo y PTR sirve para la resolución inversa.",
    },
    {
      id: "srv-dns-mx",
      q: "¿Qué registro DNS indica qué servidores reciben el correo de un dominio?",
      options: ["MX", "CNAME", "TXT", "NS"],
      explanation: "Los registros MX apuntan a los servidores de correo, cada uno con una prioridad.",
    },
    {
      id: "srv-helper",
      q: "¿Para qué sirve el comando ip helper-address en la interfaz de un router?",
      options: [
        "Para reenviar las peticiones DHCP a un servidor que está en otra red",
        "Para dar a la interfaz una segunda dirección IP",
        "Para indicar el servidor DNS de la red",
        "Para activar NAT en la interfaz",
      ],
      explanation: "Los broadcast de DHCP no atraviesan routers. ip helper-address los convierte en unicast hacia el servidor (relay DHCP).",
    },
    {
      id: "srv-pat",
      q: "¿Qué hace el NAT con sobrecarga (PAT)?",
      options: [
        "Permite que muchas IP privadas salgan con una sola IP pública, distinguiéndolas por el puerto",
        "Asigna siempre la misma IP pública a cada IP privada",
        "Reparte IP privadas a los equipos de la red",
        "Cifra el tráfico que sale a Internet",
      ],
      explanation: "Es lo que hace cualquier router doméstico: cada conexión se identifica por la IP pública y un puerto distinto.",
    },
    {
      id: "srv-dns-puerto",
      q: "¿Qué puerto usa DNS?",
      options: ["53, por UDP y también por TCP", "53, solo por TCP", "25, por UDP", "67, por UDP"],
      explanation: "Las consultas normales van por UDP 53. TCP 53 se usa para respuestas grandes y para las transferencias de zona.",
    },
    {
      id: "srv-ptr",
      q: "¿Para qué sirve un registro PTR?",
      options: ["Para obtener el nombre que corresponde a una IP (resolución inversa)", "Para crear un alias de otro nombre", "Para indicar los servidores DNS del dominio", "Para verificar la propiedad de un dominio"],
      explanation: "Los PTR viven en las zonas in-addr.arpa (IPv4) e ip6.arpa (IPv6). Los alias son CNAME y los servidores de la zona, NS.",
    },
    {
      id: "srv-nat-estatico",
      q: "¿Qué es el NAT estático?",
      options: [
        "Traducir siempre una IP privada concreta a la misma IP pública",
        "Traducir muchas IP privadas a una pública usando puertos",
        "Asignar IP públicas al azar de un grupo",
        "Desactivar NAT en una interfaz",
      ],
      explanation: "Es una traducción 1 a 1, útil para que un servidor interno sea accesible desde fuera con una IP fija.",
    },
    {
      id: "srv-ntp",
      q: "¿Qué protocolo se usa para sincronizar la hora de los equipos de una red?",
      options: ["NTP", "SNMP", "Syslog", "TFTP"],
      explanation: "NTP usa UDP 123. La hora correcta es clave para que cuadren los logs y para los certificados.",
    },
  ],
};

const security: Topic = {
  slug: "seguridad",
  title: "Seguridad de red",
  short: "Seguridad",
  lead: "ACL, acceso remoto seguro y protección de los puertos del switch.",
  questions: [
    {
      id: "sec-acl-estandar",
      q: "¿Por qué campo filtra una ACL estándar de Cisco?",
      options: ["Solo por la IP de origen", "Por IP de origen y de destino", "Por puerto TCP o UDP", "Por dirección MAC"],
      explanation: "Las estándar (1–99) solo miran el origen. Para filtrar por destino, protocolo o puerto hace falta una extendida (100–199).",
    },
    {
      id: "sec-deny-implicito",
      q: "¿Qué hay al final de toda ACL de Cisco, aunque no se vea?",
      options: ["Un deny any implícito", "Un permit any implícito", "Un registro de todo el tráfico", "Nada: lo que no coincide pasa"],
      explanation: "Lo que no coincide con ninguna línea se descarta. Por eso una ACL con solo líneas deny lo bloquea todo.",
    },
    {
      id: "sec-acl-ubicacion",
      q: "Como regla general, ¿dónde se coloca una ACL extendida?",
      options: ["Lo más cerca posible del origen del tráfico", "Lo más cerca posible del destino", "Siempre en el router de Internet", "Da igual dónde"],
      explanation: "Al filtrar por origen y destino, se puede descartar el tráfico pronto sin afectar a otros. La estándar va cerca del destino.",
    },
    {
      id: "sec-ssh-telnet",
      q: "¿Por qué se usa SSH en lugar de Telnet para administrar equipos?",
      options: ["Porque SSH cifra la sesión, incluida la contraseña", "Porque SSH es más rápido", "Porque Telnet no funciona en switches", "Porque SSH no necesita usuario"],
      explanation: "Telnet envía todo en texto claro: cualquiera que capture el tráfico ve la contraseña.",
    },
    {
      id: "sec-ssh-puerto",
      q: "¿Qué puerto usa SSH por defecto?",
      options: ["22", "23", "443", "3389"],
      explanation: "SSH usa TCP 22. El 23 es Telnet, el 443 HTTPS y el 3389 el escritorio remoto de Windows.",
    },
    {
      id: "sec-8021x",
      q: "¿Qué estándar exige que un dispositivo se autentique antes de dejarle usar un puerto del switch?",
      options: ["IEEE 802.1X", "IEEE 802.1Q", "IEEE 802.3af", "IEEE 802.11i"],
      explanation: "Con 802.1X, el switch pide credenciales y las valida contra un servidor, normalmente RADIUS.",
    },
    {
      id: "sec-mac-flooding",
      q: "¿Qué ataque consiste en enviar miles de tramas con MAC de origen falsas para llenar la tabla del switch?",
      options: ["MAC flooding", "ARP spoofing", "DNS spoofing", "VLAN hopping"],
      explanation: "Con la tabla llena, el switch inunda las tramas por todos los puertos y el atacante puede capturarlas. Port security lo evita.",
    },
    {
      id: "sec-dhcp-snooping",
      q: "¿Qué hace DHCP snooping?",
      options: [
        "Solo deja responder a servidores DHCP conectados a puertos de confianza",
        "Cifra las peticiones DHCP",
        "Reparte IP más rápido",
        "Bloquea todas las peticiones DHCP",
      ],
      explanation: "Evita que un servidor DHCP falso (o un router doméstico conectado por error) reparta direcciones en la red.",
    },
    {
      id: "sec-host",
      q: "En una ACL de Cisco, ¿a qué equivale host 10.0.0.5?",
      options: ["10.0.0.5 0.0.0.0", "10.0.0.5 255.255.255.255", "10.0.0.0 0.0.0.255", "any"],
      explanation: "La wildcard 0.0.0.0 obliga a que coincidan todos los bits: solo esa dirección.",
    },
    {
      id: "sec-enable-secret",
      q: "¿Qué diferencia hay entre enable secret y enable password?",
      options: [
        "enable secret guarda la contraseña como hash; enable password, en claro o con cifrado débil",
        "enable password es la recomendada",
        "Son exactamente iguales",
        "enable secret solo sirve para SSH",
      ],
      explanation: "Si están las dos, manda enable secret. enable password solo queda oculta con service password-encryption, que es reversible.",
    },
  ],
};

const wifi: Topic = {
  slug: "wifi",
  title: "Redes inalámbricas",
  short: "Wi-Fi",
  lead: "Estándares, bandas y canales, seguridad y arquitectura de las redes Wi-Fi.",
  questions: [
    {
      id: "wifi-6",
      q: "¿Qué estándar del IEEE corresponde a Wi-Fi 6?",
      options: ["802.11ax", "802.11ac", "802.11n", "802.11g"],
      explanation: "Wi-Fi 4 es 802.11n, Wi-Fi 5 es 802.11ac y Wi-Fi 6 es 802.11ax (Wi-Fi 6E es el mismo estándar en la banda de 6 GHz).",
    },
    {
      id: "wifi-canales",
      q: "En la banda de 2,4 GHz, ¿qué canales de 20 MHz no se solapan entre sí?",
      options: ["1, 6 y 11", "1, 2 y 3", "2, 4 y 6", "Todos los canales"],
      explanation: "Los canales están separados 5 MHz y cada uno ocupa unos 20, así que 1, 6 y 11 no se solapan. En Europa, con el canal 13 disponible, también se usa el plan 1, 5, 9 y 13.",
    },
    {
      id: "wifi-seguridad",
      q: "¿Qué seguridad es la recomendada hoy para una red Wi-Fi?",
      options: ["WPA3", "WEP", "WPA con TKIP", "Red abierta con SSID oculto"],
      explanation: "WPA3 es lo actual; WPA2 con AES sigue siendo aceptable. WEP y TKIP están rotos.",
    },
    {
      id: "wifi-ssid",
      q: "¿Qué es el SSID?",
      options: ["El nombre de la red inalámbrica", "La contraseña de la red", "La MAC del punto de acceso", "El canal que usa la red"],
      explanation: "La MAC de la radio del punto de acceso se llama BSSID.",
    },
    {
      id: "wifi-csma",
      q: "¿Qué método de acceso al medio usa Wi-Fi?",
      options: ["CSMA/CA", "CSMA/CD", "Token passing", "TDMA"],
      explanation: "En radio no se pueden detectar colisiones mientras se transmite, así que Wi-Fi intenta evitarlas (CA). CSMA/CD es de Ethernet half-duplex.",
    },
    {
      id: "wifi-5ghz",
      q: "Frente a 2,4 GHz, ¿qué ofrece normalmente la banda de 5 GHz?",
      options: ["Más canales y más velocidad, pero menos alcance", "Más alcance y menos velocidad", "Lo mismo, solo cambia el nombre", "Atraviesa mejor las paredes"],
      explanation: "Las frecuencias altas se atenúan más con la distancia y las paredes, pero hay más espectro libre.",
    },
    {
      id: "wifi-enterprise",
      q: "¿Cómo autentica a los usuarios WPA2-Enterprise o WPA3-Enterprise?",
      options: ["Con 802.1X y un servidor RADIUS, con credenciales de cada usuario", "Con una contraseña común para todos", "Con la MAC de cada equipo", "Sin autenticación"],
      explanation: "Cada usuario entra con sus credenciales, así que se puede dar de baja a uno sin cambiar la contraseña de todos.",
    },
    {
      id: "wifi-wlc",
      q: "¿Qué es un WLC?",
      options: ["Un controlador que gestiona de forma centralizada muchos puntos de acceso", "Un tipo de antena", "Un estándar de cifrado", "Un repetidor Wi-Fi"],
      explanation: "El WLC configura los AP ligeros, reparte canales y potencias y gestiona el roaming entre ellos.",
    },
    {
      id: "wifi-6e",
      q: "¿Qué banda añade Wi-Fi 6E?",
      options: ["6 GHz", "60 GHz", "900 MHz", "3,5 GHz"],
      explanation: "Wi-Fi 6E lleva 802.11ax a la banda de 6 GHz, con muchos más canales libres.",
    },
    {
      id: "wifi-ssid-oculto",
      q: "¿Ocultar el SSID protege una red Wi-Fi?",
      options: [
        "No de verdad: el nombre se puede ver en las tramas de los clientes que se conectan",
        "Sí, hace la red invisible para cualquier atacante",
        "Sí, porque cifra el tráfico",
        "Sí, sustituye a la contraseña",
      ],
      explanation: "Es como mucho una molestia. La protección real viene del cifrado (WPA2 o WPA3) y de una buena contraseña.",
    },
  ],
};

const ports: Topic = {
  slug: "puertos-protocolos",
  title: "Puertos y protocolos",
  short: "Puertos y protocolos",
  lead: "TCP y UDP, el saludo de tres vías y los puertos que hay que saberse.",
  questions: [
    {
      id: "pp-https",
      q: "¿Qué puerto usa HTTPS?",
      options: ["443", "80", "8080", "22"],
      explanation: "HTTPS es HTTP sobre TLS en el puerto 443. HTTP sin cifrar usa el 80.",
    },
    {
      id: "pp-rdp",
      q: "¿Qué puerto usa el escritorio remoto de Windows (RDP)?",
      options: ["3389", "5900", "22", "445"],
      explanation: "RDP usa el 3389. El 5900 es VNC, el 22 SSH y el 445 SMB.",
    },
    {
      id: "pp-tcp-udp",
      q: "¿Qué diferencia principal hay entre TCP y UDP?",
      options: [
        "TCP establece una conexión y garantiza la entrega en orden; UDP no",
        "UDP es más seguro porque cifra los datos",
        "TCP solo se usa en redes locales",
        "UDP necesita el saludo de tres vías",
      ],
      explanation: "TCP confirma, reordena y retransmite. UDP envía sin más, con menos retardo, y lo usan DNS, VoIP o los juegos.",
    },
    {
      id: "pp-handshake",
      q: "¿Qué mensajes forman el saludo de tres vías de TCP?",
      options: ["SYN, SYN-ACK, ACK", "SYN, ACK, FIN", "HELLO, ACK, READY", "SYN, FIN, ACK"],
      explanation: "El cliente envía SYN, el servidor responde SYN-ACK y el cliente confirma con ACK. FIN se usa para cerrar la conexión.",
    },
    {
      id: "pp-smtp",
      q: "¿Qué puerto usa SMTP para enviar correo entre servidores?",
      options: ["25", "110", "143", "993"],
      explanation: "Entre servidores, SMTP usa el 25 (los clientes suelen enviar por 587). 110 es POP3, 143 IMAP y 993 IMAP con TLS.",
    },
    {
      id: "pp-tftp",
      q: "¿Qué protocolo y puerto usa TFTP?",
      options: ["UDP 69", "TCP 21", "TCP 69", "UDP 20"],
      explanation: "TFTP es un FTP mínimo sobre UDP 69, sin autenticación. Se usa para copiar configuraciones o imágenes de IOS.",
    },
    {
      id: "pp-bien-conocidos",
      q: "¿Qué rango ocupan los puertos bien conocidos (de sistema)?",
      options: ["0 – 1023", "1024 – 49151", "49152 – 65535", "0 – 65535"],
      explanation: "Los registrados van de 1024 a 49151 y los dinámicos o efímeros, de 49152 a 65535.",
    },
    {
      id: "pp-ping",
      q: "¿Qué protocolo usa el comando ping?",
      options: ["ICMP", "TCP", "UDP", "ARP"],
      explanation: "ping envía ICMP Echo Request y espera Echo Reply. ICMP no usa puertos.",
    },
    {
      id: "pp-snmp",
      q: "¿Qué puerto usa SNMP para las consultas a los equipos?",
      options: ["UDP 161", "UDP 162", "TCP 161", "UDP 514"],
      explanation: "Las consultas van a UDP 161; los avisos (traps) que envía el equipo, a UDP 162. El 514 es syslog.",
    },
    {
      id: "pp-conexion",
      q: "¿Qué identifica de forma única una conexión TCP?",
      options: [
        "Las IP y los puertos de origen y de destino",
        "Solo la IP de destino",
        "La dirección MAC de origen",
        "El número de secuencia inicial",
      ],
      explanation: "Por eso un servidor puede atender a miles de clientes en el mismo puerto 443: cada conexión tiene otra IP o puerto de origen.",
    },
  ],
};

const commands: Topic = {
  slug: "comandos",
  title: "Comandos de red",
  short: "Comandos",
  lead: "Los comandos de diagnóstico de Windows, Linux y Cisco IOS que más se preguntan.",
  questions: [
    {
      id: "cmd-ipconfig-all",
      q: "En Windows, ¿qué comando muestra la MAC, los DNS y el servidor DHCP de cada adaptador?",
      options: ["ipconfig /all", "ipconfig", "netstat -r", "arp -a"],
      explanation: "ipconfig sin opciones solo enseña la IP, la máscara y la puerta de enlace.",
    },
    {
      id: "cmd-ss",
      q: "En Linux, ¿qué comando lista los puertos TCP y UDP a la escucha con el programa que los usa?",
      options: ["ss -tulpn", "ip route", "ping -l", "dig -x"],
      explanation: "ss sustituye al antiguo netstat. Con sudo muestra también los procesos de otros usuarios.",
    },
    {
      id: "cmd-tracert",
      q: "¿Qué comando de Windows muestra los saltos hasta un destino?",
      options: ["tracert", "traceroute", "pathfind", "route print"],
      explanation: "En Windows es tracert; en Linux y en Cisco, traceroute.",
    },
    {
      id: "cmd-flushdns",
      q: "¿Qué comando vacía la caché DNS en Windows?",
      options: ["ipconfig /flushdns", "ipconfig /release", "nslookup -flush", "netsh dns reset"],
      explanation: "ipconfig /release suelta la IP de DHCP, que es otra cosa.",
    },
    {
      id: "cmd-ip-route",
      q: "En Linux, ¿qué comando muestra la tabla de rutas?",
      options: ["ip route", "ip neigh", "ip link", "hostname -I"],
      explanation: "ip neigh muestra la tabla ARP, ip link las interfaces y hostname -I las IP del equipo.",
    },
    {
      id: "cmd-copy-run",
      q: "En Cisco IOS, ¿cómo se guarda la configuración para que no se pierda al reiniciar?",
      options: ["copy running-config startup-config", "copy startup-config running-config", "save config", "write erase"],
      explanation: "running-config está en RAM. Copiarla a startup-config la guarda en la NVRAM. write erase borra la configuración guardada.",
    },
    {
      id: "cmd-show-ip-int",
      q: "En Cisco IOS, ¿qué comando da un resumen de las interfaces con su IP y su estado?",
      options: ["show ip interface brief", "show running-config", "show version", "show ip route"],
      explanation: "Es el primer comando para diagnosticar: muestra cada interfaz, su IP y si está up o down.",
    },
    {
      id: "cmd-dig-mx",
      q: "En Linux, ¿cómo consultas los servidores de correo de un dominio?",
      options: ["dig example.com MX", "dig -x example.com", "ping example.com MX", "ip mx example.com"],
      explanation: "dig acepta el tipo de registro al final. dig -x hace una resolución inversa a partir de una IP.",
    },
    {
      id: "cmd-netstat-ano",
      q: "En Windows, ¿qué comando muestra las conexiones y los puertos a la escucha con el PID de cada programa?",
      options: ["netstat -ano", "ipconfig /all", "tasklist /net", "arp -a"],
      explanation: "Con el PID puedes buscar el programa en el Administrador de tareas o con tasklist.",
    },
    {
      id: "cmd-cdp",
      q: "En Cisco IOS, ¿qué comando muestra los equipos Cisco conectados directamente y por qué puerto?",
      options: ["show cdp neighbors", "show ip route", "show mac address-table", "show arp"],
      explanation: "CDP es un protocolo de Cisco que anuncia cada equipo a sus vecinos directos. El estándar equivalente es LLDP.",
    },
  ],
};

export const topics: readonly Topic[] = [osi, ipv4, ipv6, switching, routing, services, security, wifi, ports, commands];

export function topicBySlug(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug);
}

export const allQuestions: ReadonlyArray<Question & { topic: string }> = topics.flatMap((topic) =>
  topic.questions.map((question) => ({ ...question, topic: topic.slug })),
);
