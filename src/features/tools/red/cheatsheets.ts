/**
 * Printable command cheat sheets (Spanish only, like the rest of Syscall
 * Tools). `code` may span several lines: a block typed in order. Examples use
 * private or documentation addresses and example.com.
 */

export type CheatItem = { code: string; what: string };
export type CheatSection = { title: string; note?: string; items: CheatItem[] };
export type CheatSheet = {
  slug: string;
  title: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  sections: CheatSection[];
};

const cisco: CheatSheet = {
  slug: "cisco-ios",
  title: "Comandos Cisco IOS básicos",
  short: "Cisco IOS",
  metaTitle: "Comandos Cisco IOS básicos: chuleta imprimible (VLAN, trunk, rutas, ACL) · Syscall Tools",
  metaDescription:
    "Chuleta de comandos Cisco IOS en español para CCNA y ASIR: modos, interfaces, VLAN y trunk, rutas estáticas y OSPF, ACL, DHCP, NAT y diagnóstico. Imprímela o guárdala en PDF.",
  lead: "Los comandos de Cisco IOS que más se usan en CCNA y ASIR, con lo que hace cada uno: modos, interfaces, VLAN y trunk, rutas, ACL, DHCP, NAT y diagnóstico.",
  sections: [
    {
      title: "Modos y lo básico",
      items: [
        { code: "enable", what: "Pasa al modo privilegiado (R1#)." },
        { code: "configure terminal", what: "Entra en la configuración global (R1(config)#)." },
        { code: "exit\nend", what: "exit sube un nivel; end vuelve directamente al modo privilegiado." },
        { code: "hostname R1", what: "Cambia el nombre del equipo." },
        { code: "no ip domain-lookup", what: "Evita que un comando mal escrito se intente resolver como nombre DNS." },
        { code: "show running-config", what: "Configuración en uso, en memoria." },
        { code: "copy running-config startup-config", what: "Guarda la configuración para que sobreviva a un reinicio (también write memory)." },
        { code: "show version", what: "Modelo, versión de IOS y tiempo encendido." },
      ],
    },
    {
      title: "Seguridad básica y SSH",
      items: [
        { code: "enable secret Clave123", what: "Contraseña del modo privilegiado, guardada como hash." },
        { code: "line console 0\n password Clave123\n login", what: "Pide contraseña al conectarse por el puerto de consola." },
        { code: "service password-encryption", what: "Oculta las contraseñas en claro de la configuración (cifrado débil, tipo 7)." },
        { code: "banner motd #Solo personal autorizado#", what: "Mensaje que aparece al conectarse." },
        {
          code: "ip domain-name ejemplo.local\ncrypto key generate rsa modulus 2048\nusername admin secret Clave123\nip ssh version 2\nline vty 0 4\n transport input ssh\n login local",
          what: "Activa SSH versión 2 con usuario local y desactiva Telnet en las líneas remotas.",
        },
      ],
    },
    {
      title: "Interfaces",
      items: [
        { code: "interface g0/0\n description Enlace a SW1\n ip address 192.168.1.1 255.255.255.0\n no shutdown", what: "Configura la IP de una interfaz de router y la enciende (en los routers vienen apagadas)." },
        { code: "interface range f0/1 - 10", what: "Configura varias interfaces a la vez." },
        { code: "show ip interface brief", what: "Resumen de interfaces: IP, estado (up/down) y protocolo." },
        { code: "show interfaces g0/0", what: "Detalle de una interfaz: velocidad, dúplex, errores y colisiones." },
      ],
    },
    {
      title: "VLAN y trunk (switch)",
      note: "En switches que admiten ISL y 802.1Q (por ejemplo, un 3560), antes de switchport mode trunk hay que poner switchport trunk encapsulation dot1q.",
      items: [
        { code: "vlan 10\n name VENTAS", what: "Crea la VLAN 10 y le pone nombre." },
        { code: "interface f0/5\n switchport mode access\n switchport access vlan 10", what: "Pone un puerto de acceso en la VLAN 10." },
        {
          code: "interface g0/1\n switchport mode trunk\n switchport trunk native vlan 99\n switchport trunk allowed vlan 10,20,99",
          what: "Convierte el puerto en troncal 802.1Q, cambia la VLAN nativa y limita las VLAN permitidas.",
        },
        { code: "show vlan brief", what: "VLAN existentes y qué puertos de acceso tiene cada una." },
        { code: "show interfaces trunk", what: "Puertos troncales, VLAN nativa y VLAN permitidas." },
        { code: "interface vlan 1\n ip address 192.168.1.2 255.255.255.0\n no shutdown\nip default-gateway 192.168.1.1", what: "IP de gestión de un switch de capa 2 y su puerta de enlace." },
        { code: "interface g0/0.10\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0", what: "Router-on-a-stick: subinterfaz del router para la VLAN 10." },
      ],
    },
    {
      title: "Rutas",
      items: [
        { code: "ip route 10.0.0.0 255.255.255.0 192.168.1.2", what: "Ruta estática: para llegar a 10.0.0.0/24, envía a 192.168.1.2." },
        { code: "ip route 0.0.0.0 0.0.0.0 203.0.113.1", what: "Ruta por defecto: todo lo que no tenga otra ruta va al siguiente salto." },
        { code: "router ospf 1\n router-id 1.1.1.1\n network 192.168.1.0 0.0.0.255 area 0\n passive-interface g0/1", what: "OSPF: anuncia las interfaces de 192.168.1.0/24 en el área 0 y no envía saludos por g0/1." },
        { code: "show ip route", what: "Tabla de rutas (C conectada, L local, S estática, O OSPF)." },
        { code: "show ip ospf neighbor", what: "Vecinos OSPF y su estado (FULL es lo normal)." },
        { code: "ip routing", what: "Activa el enrutamiento en un switch de capa 3." },
      ],
    },
    {
      title: "ACL",
      note: "Toda ACL termina con un deny any implícito: si no pones ningún permit, lo bloquea todo. La estándar se coloca cerca del destino y la extendida, cerca del origen.",
      items: [
        { code: "access-list 10 permit 192.168.10.0 0.0.0.255", what: "ACL estándar (1–99): filtra solo por origen." },
        {
          code: "access-list 110 deny tcp 192.168.10.0 0.0.0.255 host 10.0.0.5 eq 23\naccess-list 110 permit ip any any",
          what: "ACL extendida (100–199): bloquea Telnet de esa red al servidor y deja pasar el resto.",
        },
        { code: "ip access-list extended NO-WEB\n deny tcp any any eq 80\n permit ip any any", what: "ACL extendida con nombre." },
        { code: "interface g0/0\n ip access-group 110 in", what: "Aplica la ACL al tráfico que entra por la interfaz." },
        { code: "line vty 0 4\n access-class 10 in", what: "Limita desde qué IP se puede acceder por SSH o Telnet." },
        { code: "show access-lists", what: "ACL con el número de coincidencias de cada línea." },
      ],
    },
    {
      title: "DHCP y NAT",
      items: [
        {
          code: "ip dhcp excluded-address 192.168.1.1 192.168.1.10\nip dhcp pool LAN\n network 192.168.1.0 255.255.255.0\n default-router 192.168.1.1\n dns-server 192.168.1.1",
          what: "Servidor DHCP en el router, sin repartir de la .1 a la .10.",
        },
        { code: "ip helper-address 10.0.0.5", what: "En la interfaz de la LAN: reenvía las peticiones DHCP a un servidor de otra red." },
        { code: "show ip dhcp binding", what: "IP repartidas y a qué MAC." },
        {
          code: "access-list 1 permit 192.168.1.0 0.0.0.255\ninterface g0/0\n ip nat inside\ninterface g0/1\n ip nat outside\nip nat inside source list 1 interface g0/1 overload",
          what: "NAT con sobrecarga (PAT): la LAN sale a Internet con la IP de g0/1.",
        },
        { code: "show ip nat translations", what: "Traducciones NAT activas." },
      ],
    },
    {
      title: "Diagnóstico",
      items: [
        { code: "ping 192.168.1.2", what: "Comprueba si responde. «!» es respuesta y «.» es tiempo agotado." },
        { code: "traceroute 10.0.0.5", what: "Saltos hasta el destino." },
        { code: "show cdp neighbors", what: "Equipos Cisco conectados directamente y por qué puerto." },
        { code: "show mac address-table", what: "Tabla de MAC del switch: qué MAC hay en cada puerto y VLAN." },
        { code: "show ip arp", what: "Tabla ARP del router: IP y su MAC." },
      ],
    },
  ],
};

const linux: CheatSheet = {
  slug: "redes-linux",
  title: "Comandos de red en Linux",
  short: "Linux",
  metaTitle: "Comandos de red en Linux: chuleta imprimible (ip, ss, dig, tcpdump) · Syscall Tools",
  metaDescription:
    "Chuleta de comandos de red en Linux en español: ver y cambiar IP con ip, rutas, puertos con ss, DNS con dig, ping, traceroute, tcpdump y NetworkManager. Imprímela o guárdala en PDF.",
  lead: "Los comandos de red de Linux que más se usan, con iproute2 (ip, ss) en lugar de los antiguos ifconfig y netstat: direcciones, rutas, puertos, DNS, conectividad y captura de tráfico.",
  sections: [
    {
      title: "Direcciones e interfaces",
      items: [
        { code: "ip -brief address", what: "Cada interfaz con su estado y sus direcciones (ip a para el detalle)." },
        { code: "ip -brief link", what: "Interfaces y sus MAC." },
        { code: "sudo ip address add 192.168.1.50/24 dev eth0", what: "Añade una IP a una interfaz. Se pierde al reiniciar." },
        { code: "sudo ip link set eth0 up", what: "Enciende una interfaz (down para apagarla)." },
        { code: "ip -s link show eth0", what: "Estadísticas de la interfaz: paquetes, errores y descartes." },
        { code: "hostname -I", what: "Solo las IP del equipo, en una línea." },
      ],
    },
    {
      title: "Rutas y vecinos",
      items: [
        { code: "ip route", what: "Tabla de rutas; la línea default es la puerta de enlace." },
        { code: "ip route get 8.8.8.8", what: "Por qué interfaz y puerta de enlace saldría un paquete a esa IP." },
        { code: "sudo ip route add 10.0.0.0/24 via 192.168.1.2", what: "Añade una ruta estática (temporal)." },
        { code: "ip neigh", what: "Tabla ARP (vecinos): IP y su MAC." },
      ],
    },
    {
      title: "Conectividad",
      items: [
        { code: "ping -c 4 192.168.1.1", what: "Cuatro pings y para (sin -c sigue hasta Ctrl+C)." },
        { code: "traceroute example.com", what: "Saltos hasta el destino (tracepath si traceroute no está instalado)." },
        { code: "mtr example.com", what: "Ping y traceroute a la vez, con pérdidas por salto." },
        { code: "nc -zv 192.168.1.10 22", what: "Comprueba si un puerto TCP acepta conexiones." },
        { code: "curl -I https://example.com", what: "Solo las cabeceras HTTP de la respuesta." },
      ],
    },
    {
      title: "Puertos y conexiones",
      items: [
        { code: "ss -tulpn", what: "Puertos TCP y UDP a la escucha, con el programa (con sudo, de todos los usuarios)." },
        { code: "ss -tn", what: "Conexiones TCP establecidas." },
        { code: "sudo tcpdump -i eth0 port 53", what: "Captura el tráfico DNS de eth0 (Ctrl+C para parar)." },
        { code: "sudo tcpdump -i eth0 -w captura.pcap", what: "Guarda la captura para abrirla en Wireshark." },
      ],
    },
    {
      title: "DNS",
      items: [
        { code: "dig example.com", what: "Consulta DNS completa (registro A)." },
        { code: "dig +short example.com MX", what: "Solo la respuesta, del tipo que pidas (A, AAAA, MX, TXT, NS…)." },
        { code: "dig @1.1.1.1 example.com", what: "Pregunta a un servidor DNS concreto." },
        { code: "dig -x 8.8.8.8", what: "Resolución inversa: el nombre de una IP." },
        { code: "resolvectl status", what: "Qué servidores DNS usa cada interfaz (con systemd-resolved)." },
      ],
    },
    {
      title: "NetworkManager y firewall",
      note: "nmcli es la herramienta de NetworkManager (escritorio y muchos servidores). Ubuntu Server usa netplan por defecto.",
      items: [
        { code: "nmcli device status", what: "Interfaces y su estado." },
        { code: "nmcli connection show", what: "Conexiones guardadas." },
        { code: "nmcli device wifi list", what: "Redes wifi cercanas." },
        { code: "sudo ufw status verbose", what: "Estado del firewall en Ubuntu." },
        { code: "sudo nft list ruleset", what: "Reglas de nftables, el firewall del núcleo." },
      ],
    },
  ],
};

const windows: CheatSheet = {
  slug: "redes-windows",
  title: "Comandos de red en Windows",
  short: "Windows",
  metaTitle: "Comandos de red en Windows: chuleta imprimible (ipconfig, netstat, PowerShell) · Syscall Tools",
  metaDescription:
    "Chuleta de comandos de red en Windows en español: ipconfig, ping, tracert, nslookup, netstat, route, arp, netsh y sus equivalentes en PowerShell. Imprímela o guárdala en PDF.",
  lead: "Los comandos de red de Windows que más se usan, en el símbolo del sistema (cmd) y en PowerShell: configuración IP, conectividad, DNS, puertos, rutas y wifi.",
  sections: [
    {
      title: "Configuración IP",
      items: [
        { code: "ipconfig /all", what: "Todo sobre cada adaptador: IP, MAC, puerta de enlace, DNS y DHCP." },
        { code: "ipconfig /release\nipconfig /renew", what: "Suelta la IP de DHCP y pide una nueva." },
        { code: "getmac /v", what: "MAC de cada adaptador." },
        { code: "Get-NetIPConfiguration", what: "PowerShell: resumen de IP, puerta de enlace y DNS por adaptador." },
        { code: "Get-NetAdapter", what: "PowerShell: adaptadores, estado y velocidad." },
      ],
    },
    {
      title: "Conectividad",
      items: [
        { code: "ping 192.168.1.1", what: "Cuatro pings (-n 10 para diez, -t sin parar hasta Ctrl+C)." },
        { code: "tracert example.com", what: "Saltos hasta el destino." },
        { code: "pathping example.com", what: "Saltos y pérdida de paquetes en cada uno (tarda unos minutos)." },
        { code: "Test-NetConnection example.com -Port 443", what: "PowerShell: comprueba si un puerto TCP acepta conexiones." },
      ],
    },
    {
      title: "DNS",
      items: [
        { code: "nslookup example.com", what: "Resuelve un nombre con el DNS configurado." },
        { code: "nslookup example.com 1.1.1.1", what: "Pregunta a un servidor DNS concreto." },
        { code: "ipconfig /flushdns", what: "Vacía la caché DNS del equipo." },
        { code: "ipconfig /displaydns", what: "Muestra la caché DNS." },
        { code: "Resolve-DnsName example.com -Type MX", what: "PowerShell: consulta DNS del tipo que pidas." },
      ],
    },
    {
      title: "Puertos, rutas y ARP",
      items: [
        { code: "netstat -ano", what: "Conexiones y puertos a la escucha con el PID del programa." },
        { code: "Get-NetTCPConnection -State Listen", what: "PowerShell: puertos TCP a la escucha." },
        { code: "route print", what: "Tabla de rutas." },
        { code: "route add 10.0.0.0 mask 255.255.255.0 192.168.1.2", what: "Añade una ruta estática; con route -p add queda permanente. Necesita una consola de administrador." },
        { code: "arp -a", what: "Tabla ARP: IP y su MAC." },
      ],
    },
    {
      title: "Wifi y reparación",
      items: [
        { code: "netsh wlan show interfaces", what: "Red wifi actual, señal, canal y velocidad." },
        { code: "netsh wlan show profiles", what: "Redes wifi guardadas." },
        { code: "netsh interface ip show config", what: "Configuración IP de cada interfaz." },
        { code: "netsh winsock reset", what: "Restablece la pila de red de Windows (consola de administrador; luego hay que reiniciar)." },
        { code: "Clear-DnsClientCache", what: "PowerShell: vacía la caché DNS." },
      ],
    },
  ],
};

export const cheatSheets: readonly CheatSheet[] = [cisco, linux, windows];

export function cheatSheetBySlug(slug: string): CheatSheet | undefined {
  return cheatSheets.find((sheet) => sheet.slug === slug);
}
