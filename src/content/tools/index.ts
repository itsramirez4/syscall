import { defineContent, toolListSchema } from "@/lib/content/schema";

/**
 * Syscall Tools: free tools for learning networking and systems. Free to use,
 * with no sign-up and no paywall. Listed in /tools in this order, grouped by
 * availability (available, beta, upcoming).
 *
 * To publish a tool: build its page under `src/app/[locale]/tools/<slug>`,
 * then set `availability: "disponible"` (or "beta") and `url` here.
 */
export const tools = defineContent(
  toolListSchema,
  [
    {
      id: "entrenador-subnetting",
      status: "published",
      availability: "beta",
      url: "/tools/subnetting",
      type: "practica",
      category: "redes",
      audience: "estudiantes",
      glyph: "/24",
      title: { es: "Entrenador de subnetting" },
      description: {
        es: "Ejercicios infinitos de subredes, máscaras, wildcards y VLSM, con la solución explicada paso a paso, estadísticas de tus fallos y modo examen.",
      },
    },
    {
      id: "navaja-suiza-red",
      status: "published",
      availability: "beta",
      url: "/tools/navaja-suiza",
      type: "utilidad",
      category: "redes",
      audience: "todos",
      glyph: "NET",
      title: { es: "Navaja suiza de red" },
      description: {
        es: "Calculadoras de subredes IPv4 e IPv6, fabricante de una MAC, puertos explicados y conversores entre decimal, binario y hexadecimal, todo en una sola página.",
      },
    },
    {
      id: "explicador-comandos",
      status: "published",
      availability: "proximamente",
      type: "referencia",
      category: "sistemas-operativos",
      audience: "todos",
      glyph: "$_",
      title: { es: "Explicador de comandos" },
      description: {
        es: "Pega un comando de Linux, PowerShell o Cisco IOS y descubre qué hace cada parte, explicado en español.",
      },
    },
    {
      id: "labs-packet-tracer",
      status: "published",
      availability: "proximamente",
      type: "practica",
      category: "redes",
      audience: "estudiantes",
      glyph: "LAB",
      title: { es: "Labs de Packet Tracer autocorregibles" },
      description: {
        es: "Prácticas por temas (VLAN, OSPF, NAT, ACL, troubleshooting) que se puntúan solas, con un vídeo de la solución en Syscall.",
      },
    },
    {
      id: "banco-preguntas-ccna",
      status: "published",
      availability: "proximamente",
      type: "practica",
      category: "redes",
      audience: "estudiantes",
      glyph: "Q&A",
      title: { es: "Banco de preguntas de redes" },
      description: {
        es: "Preguntas tipo examen para CCNA y ASIR, por temas o en modo simulacro, con la explicación de cada respuesta.",
      },
    },
    {
      id: "que-pasa-google",
      status: "published",
      availability: "proximamente",
      type: "simulador",
      category: "redes",
      audience: "estudiantes",
      glyph: "www",
      title: { es: "¿Qué pasa cuando escribes google.com?" },
      description: {
        es: "Sigue paso a paso, y con los paquetes a la vista, lo que hacen ARP, DNS, TCP, TLS y HTTP desde que pulsas Intro.",
      },
    },
    {
      id: "roadmap-sysadmin",
      status: "published",
      availability: "proximamente",
      type: "referencia",
      category: "sistemas-operativos",
      audience: "estudiantes",
      glyph: "MAP",
      title: { es: "Roadmap de sysadmin y redes" },
      description: {
        es: "Qué aprender y en qué orden para trabajar en sistemas y redes, con tu progreso guardado y enlaces a los vídeos de Syscall.",
      },
    },
    {
      id: "generador-configuraciones",
      status: "published",
      availability: "proximamente",
      type: "utilidad",
      category: "redes",
      audience: "sysadmins",
      glyph: "CFG",
      title: { es: "Generador de configuraciones" },
      description: {
        es: "Un asistente que crea la configuración base de un switch o un router, reglas de firewall o el docker-compose de un homelab.",
      },
    },
    {
      id: "simulador-ios",
      status: "published",
      availability: "proximamente",
      type: "simulador",
      category: "redes",
      audience: "estudiantes",
      glyph: "IOS",
      title: { es: "Terminal Cisco IOS en el navegador" },
      description: {
        es: "Practica los modos, las VLAN y los comandos show de un switch o un router sin instalar nada, también desde el móvil.",
      },
    },
    {
      id: "escape-room-troubleshooting",
      status: "published",
      availability: "proximamente",
      type: "simulador",
      category: "redes",
      audience: "todos",
      glyph: "SOS",
      title: { es: "Escape room de troubleshooting" },
      description: {
        es: "Una red rota y un reloj en marcha: investiga con comandos simulados hasta encontrar el fallo, y compara tu puntuación.",
      },
    },
  ],
  "tools",
);
