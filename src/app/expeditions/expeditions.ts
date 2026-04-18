import { Component } from '@angular/core';

interface Expedition {
  year: string;
  title: string;
  altitude: string;
  description: string;
  role: string;
  badge: string;
}

@Component({
  selector: 'app-expeditions',
  imports: [],
  templateUrl: './expeditions.html',
  styleUrl: './expeditions.scss',
})
export class Expeditions {
  expeditions: Expedition[] = [
     {
      year: '2025',
      title: 'La Malinche',
      altitude: '4,461 m',
      description: 'Senderismo, media montaña, ascenso técnico con pasajeros.',
      role: 'Guía principal',
      badge: '🌄',
    },
    {
      year: '2024-2026',
      title: 'Cumbre Iztaccíhuatl (Volcán Izta)',
      altitude: '5,230 m',
      description: 'Ascenso al refugio Otis Mcallister, por Teyotl. Condiciones de nieve y hielo. Mas de 7 cumbres.',
      role: 'Guía principal',
      badge: '🏔️',
    },
    {
      year: '2025',
      title: 'Nevado de Colima',
      altitude: '4,339 m',
      description: 'Cumbre completada con grupo de 12 participantes. Ascenso técnico por cara sur.',
      role: 'Guía de apoyo',
      badge: '🌋',
    },
    {
      year: '2024',
      title: 'Cumbre Pico de Orizaba',
      altitude: '5,636 m',
      description: 'Cumbre completada con grupo de 8 participantes. Ascenso por ruta normal, condiciones de nieve y hielo.',
     role: 'Guía de apoyo',
      badge: '🧗',
    },
    {
      year: '2026',
      title: 'Sierra Negra (Volcán Tliltépetl)',
      altitude: '4,640 m',
      description: 'Parte de la cadena volcánica de México. Ascenso en grupo.',
      role: 'Guía de apoyo',
      badge: '⛰️',
    },
    {
      year: '2023',
      title: 'Nevado de Toluca',
      altitude: '4,680 m',
      description: 'Ruta Valle-Cumbre. Senderismo y ascenso técnico con pasajeros.',
      role: 'Guía principal',
      badge: '🌄',
    },
    {
      year: '2022',
      title: 'Cofre de Perote',
      altitude: '4,282 m',
      description: 'Ascenso con grupo de 15 participantes, incluyendo menores.',
      role: 'Guía de apoyo',
      badge: '🗻',
    },
     {
      year: '2026',
      title: 'Cumbre Teyotl (Iztaccíhuatl por la cabeza)',
      altitude: '4,660 m',
      description: 'Ascenso con grupo de 10 participantes, condiciones de nieve y hielo.',
      role: 'Guía de apoyo',
      badge: '⛰️',
    },
  ];
}
