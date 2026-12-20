import type { ImageMetadata } from 'astro';
import explorer from '../assets/shots/explorer.png';
import gastos from '../assets/shots/gastos.png';
import iconpack from '../assets/shots/iconpack.png';
import lectio from '../assets/shots/lectio.png';
import type { GlyphName } from './glyphs';
import releases from './releases.json';

export interface App {
  id: GlyphName;
  name: string;
  summary: string;
  features: string[];
  shot: ImageMetadata;
  alt: string;
  /** Se instala desde el ordenador (ver la sección «Gastos por ADB»). */
  adb?: boolean;
  note?: string;
}

export const apps: App[] = [
  {
    id: 'explorer',
    name: 'Explorer',
    summary: 'Los archivos del móvil, de la tarjeta y de otros equipos de tu red.',
    features: [
      'Papelera y deshacer',
      'ZIP, RAR y 7z sin extraerlos',
      'Servidores SMB, SFTP y FTP',
      'Duplicados, espacio y limpieza',
    ],
    shot: explorer,
    alt: 'Inicio de Explorer: espacio libre en la memoria y accesos a descargas, imágenes y música.',
  },
  {
    id: 'lectio',
    name: 'Lectio',
    summary: 'Lector de EPUB, FB2, PDF y TXT que guarda la biblioteca en el móvil.',
    features: [
      'Tipografía, márgenes y temas a tu gusto',
      'Lectura en voz alta',
      'Subrayados, notas y colecciones',
      'Objetivo diario y estadísticas',
    ],
    shot: lectio,
    alt: 'Biblioteca de Lectio con cinco libros y la tarjeta para continuar leyendo.',
  },
  {
    id: 'gastos',
    name: 'Gastos',
    summary: 'Lo que gastas cada mes, cifrado y sincronizado con tu propio proyecto de Supabase.',
    features: [
      'Detecta los pagos de Google Wallet',
      'Importa el Excel del banco',
      'Gastos fijos y categorías',
      'Widgets y bloqueo con huella',
    ],
    shot: gastos,
    alt: 'Resumen de Gastos: total de diciembre, últimos meses y reparto por categorías.',
    adb: true,
    note: 'Al abrirla pide la URL y la clave publicable de un proyecto de Supabase. Sin eso no funciona.',
  },
  {
    id: 'iconpack',
    name: 'Rojo Nothing',
    summary: 'Paquete de iconos en negro, blanco y rojo para launchers de Android.',
    features: [
      'Dibujos propios, sin logotipos',
      'Círculo de fondo para el resto',
      'Se aplica desde la propia app',
      'Lista de las apps sin icono',
    ],
    shot: iconpack,
    alt: 'Rojo Nothing con los iconos de las apps de MyNothing y de comunicación.',
    note: 'Esta versión lleva 57 iconos genéricos. La que cubre todas tus apps se genera desde el ordenador con el móvil conectado.',
  },
];

export const release = (id: GlyphName) => releases[id];

export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

export const megabytes = (bytes: number) =>
  `${(bytes / 1_000_000).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;
