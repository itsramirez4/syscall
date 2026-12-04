/**
 * Ports a networking or systems student should know. Numbers and transports
 * follow the IANA registry (or the de facto default of a well-known program,
 * marked `default`). The Spanish descriptions are in portDescriptions.ts
 * (Syscall Tools is a Spanish-only section).
 */

export type Transport = "TCP" | "UDP" | "TCP/UDP";
export type Port = {
  id: string;
  port: number;
  /** Second port of a pair (20–21, 989–990…). */
  to?: number;
  /** For a range, the number people search for, which gets the port's own page (default: `port`). */
  main?: number;
  transport: Transport;
  name: string;
  /** Not an IANA assignment: the default port of a popular program. */
  default?: boolean;
  /** Plain text, or commonly exposed by mistake: deserves a warning. */
  risky?: boolean;
  tags: Array<"web" | "correo" | "remoto" | "archivos" | "red" | "seguridad" | "bbdd" | "windows" | "voz" | "monitorizacion" | "contenedores">;
};

export const ports: Port[] = [
  { id: "ftp", port: 20, to: 21, main: 21, transport: "TCP", name: "FTP", risky: true, tags: ["archivos"] },
  { id: "ssh", port: 22, transport: "TCP", name: "SSH / SFTP / SCP", tags: ["remoto", "archivos", "seguridad"] },
  { id: "telnet", port: 23, transport: "TCP", name: "Telnet", risky: true, tags: ["remoto"] },
  { id: "smtp", port: 25, transport: "TCP", name: "SMTP", tags: ["correo"] },
  { id: "dns", port: 53, transport: "TCP/UDP", name: "DNS", tags: ["red"] },
  { id: "dhcp", port: 67, to: 68, transport: "UDP", name: "DHCP (BOOTP)", tags: ["red"] },
  { id: "tftp", port: 69, transport: "UDP", name: "TFTP", risky: true, tags: ["archivos", "red"] },
  { id: "http", port: 80, transport: "TCP", name: "HTTP", tags: ["web"] },
  { id: "kerberos", port: 88, transport: "TCP/UDP", name: "Kerberos", tags: ["seguridad", "windows"] },
  { id: "pop3", port: 110, transport: "TCP", name: "POP3", tags: ["correo"] },
  { id: "ntp", port: 123, transport: "UDP", name: "NTP", tags: ["red"] },
  { id: "msrpc", port: 135, transport: "TCP", name: "Microsoft RPC", tags: ["windows"] },
  { id: "netbios", port: 137, to: 139, main: 139, transport: "TCP/UDP", name: "NetBIOS", risky: true, tags: ["windows", "archivos"] },
  { id: "imap", port: 143, transport: "TCP", name: "IMAP", tags: ["correo"] },
  { id: "snmp", port: 161, to: 162, transport: "UDP", name: "SNMP / SNMP Trap", tags: ["monitorizacion", "red"] },
  { id: "bgp", port: 179, transport: "TCP", name: "BGP", tags: ["red"] },
  { id: "ldap", port: 389, transport: "TCP/UDP", name: "LDAP", tags: ["seguridad", "windows"] },
  { id: "https", port: 443, transport: "TCP/UDP", name: "HTTPS (HTTP/3 en UDP)", tags: ["web", "seguridad"] },
  { id: "smb", port: 445, transport: "TCP", name: "SMB", risky: true, tags: ["windows", "archivos"] },
  { id: "smtps", port: 465, transport: "TCP", name: "SMTPS (envío con TLS)", tags: ["correo", "seguridad"] },
  { id: "ike", port: 500, transport: "UDP", name: "IKE (IPsec)", tags: ["seguridad", "red"] },
  { id: "syslog", port: 514, transport: "UDP", name: "Syslog", tags: ["monitorizacion"] },
  { id: "lpd", port: 515, transport: "TCP", name: "LPD (impresión)", tags: ["red"] },
  { id: "rip", port: 520, transport: "UDP", name: "RIP", tags: ["red"] },
  { id: "dhcpv6", port: 546, to: 547, transport: "UDP", name: "DHCPv6", tags: ["red"] },
  { id: "submission", port: 587, transport: "TCP", name: "SMTP Submission", tags: ["correo"] },
  { id: "ldaps", port: 636, transport: "TCP", name: "LDAPS", tags: ["seguridad", "windows"] },
  { id: "dot", port: 853, transport: "TCP", name: "DNS sobre TLS", tags: ["red", "seguridad"] },
  { id: "rsync", port: 873, transport: "TCP", name: "rsync", tags: ["archivos"] },
  { id: "ftps", port: 989, to: 990, transport: "TCP", name: "FTPS", tags: ["archivos", "seguridad"] },
  { id: "imaps", port: 993, transport: "TCP", name: "IMAPS", tags: ["correo", "seguridad"] },
  { id: "pop3s", port: 995, transport: "TCP", name: "POP3S", tags: ["correo", "seguridad"] },
  { id: "openvpn", port: 1194, transport: "UDP", name: "OpenVPN", tags: ["seguridad", "remoto"] },
  { id: "mssql", port: 1433, transport: "TCP", name: "Microsoft SQL Server", tags: ["bbdd"] },
  { id: "oracle", port: 1521, transport: "TCP", name: "Oracle Database", default: true, tags: ["bbdd"] },
  { id: "l2tp", port: 1701, transport: "UDP", name: "L2TP", tags: ["seguridad", "remoto"] },
  { id: "pptp", port: 1723, transport: "TCP", name: "PPTP", risky: true, tags: ["remoto"] },
  { id: "radius", port: 1812, to: 1813, transport: "UDP", name: "RADIUS", tags: ["seguridad"] },
  { id: "mqtt", port: 1883, transport: "TCP", name: "MQTT", risky: true, tags: ["red"] },
  { id: "ssdp", port: 1900, transport: "UDP", name: "SSDP (UPnP)", tags: ["red"] },
  { id: "nfs", port: 2049, transport: "TCP/UDP", name: "NFS", tags: ["archivos"] },
  { id: "docker", port: 2375, to: 2376, transport: "TCP", name: "API de Docker", risky: true, tags: ["contenedores"] },
  { id: "grafana", port: 3000, transport: "TCP", name: "Grafana", default: true, tags: ["monitorizacion"] },
  { id: "gc", port: 3268, transport: "TCP", name: "Catálogo global de Active Directory", tags: ["windows"] },
  { id: "mysql", port: 3306, transport: "TCP", name: "MySQL / MariaDB", tags: ["bbdd"] },
  { id: "rdp", port: 3389, transport: "TCP/UDP", name: "RDP (Escritorio remoto)", risky: true, tags: ["remoto", "windows"] },
  { id: "stun", port: 3478, transport: "TCP/UDP", name: "STUN / TURN", tags: ["voz", "red"] },
  { id: "natt", port: 4500, transport: "UDP", name: "IPsec NAT-T", tags: ["seguridad"] },
  { id: "sip", port: 5060, to: 5061, transport: "TCP/UDP", name: "SIP / SIP sobre TLS", tags: ["voz"] },
  { id: "mdns", port: 5353, transport: "UDP", name: "mDNS", tags: ["red"] },
  { id: "llmnr", port: 5355, transport: "TCP/UDP", name: "LLMNR", risky: true, tags: ["windows", "red"] },
  { id: "postgresql", port: 5432, transport: "TCP", name: "PostgreSQL", tags: ["bbdd"] },
  { id: "vnc", port: 5900, transport: "TCP", name: "VNC", risky: true, tags: ["remoto"] },
  { id: "winrm", port: 5985, to: 5986, transport: "TCP", name: "WinRM (HTTP / HTTPS)", tags: ["remoto", "windows"] },
  { id: "redis", port: 6379, transport: "TCP", name: "Redis", risky: true, tags: ["bbdd"] },
  { id: "kubernetes", port: 6443, transport: "TCP", name: "API de Kubernetes", default: true, tags: ["contenedores"] },
  { id: "proxmox", port: 8006, transport: "TCP", name: "Proxmox VE (web)", default: true, tags: ["remoto"] },
  { id: "httpalt", port: 8080, transport: "TCP", name: "HTTP alternativo / proxy", tags: ["web"] },
  { id: "httpsalt", port: 8443, transport: "TCP", name: "HTTPS alternativo", tags: ["web"] },
  { id: "mqtts", port: 8883, transport: "TCP", name: "MQTT sobre TLS", tags: ["red", "seguridad"] },
  { id: "prometheus", port: 9090, transport: "TCP", name: "Prometheus", default: true, tags: ["monitorizacion"] },
  { id: "jetdirect", port: 9100, transport: "TCP", name: "Impresión RAW (JetDirect)", tags: ["red"] },
  { id: "elasticsearch", port: 9200, transport: "TCP", name: "Elasticsearch", default: true, risky: true, tags: ["bbdd"] },
  { id: "zabbix", port: 10050, to: 10051, transport: "TCP", name: "Zabbix (agente / servidor)", tags: ["monitorizacion"] },
  { id: "mongodb", port: 27017, transport: "TCP", name: "MongoDB", default: true, risky: true, tags: ["bbdd"] },
  { id: "wireguard", port: 51820, transport: "UDP", name: "WireGuard", default: true, tags: ["seguridad", "remoto"] },
];

export const portTags = ["web", "correo", "remoto", "archivos", "red", "seguridad", "bbdd", "windows", "voz", "monitorizacion", "contenedores"] as const;

/** IANA ranges: system (well-known) 0–1023, user (registered) 1024–49151, dynamic (ephemeral) 49152–65535. */
export function portRange(port: number): "system" | "user" | "dynamic" | null {
  if (!Number.isInteger(port) || port < 0 || port > 65535) return null;
  if (port <= 1023) return "system";
  if (port <= 49151) return "user";
  return "dynamic";
}

/** Case- and accent-insensitive text. */
export function fold(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

/**
 * Ports matching a search: a number matches its port (or a pair that contains
 * it); text matches the name, the id, the tags or the description.
 */
export function searchPorts(query: string, descriptions: Record<string, string>, tag?: string): Port[] {
  const q = fold(query.trim());
  return ports.filter((port) => {
    if (tag && !port.tags.includes(tag as Port["tags"][number])) return false;
    if (!q) return true;
    if (/^\d+$/.test(q)) {
      const n = Number(q);
      return port.port === n || (port.to !== undefined && n >= port.port && n <= port.to);
    }
    return [port.name, port.id, ...port.tags, descriptions[port.id] ?? ""].some((field) => fold(field).includes(q));
  });
}
