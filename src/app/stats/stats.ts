import { Component } from '@angular/core';

@Component({
  selector: 'app-stats',
  imports: [],
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class Stats {
  stats = [
    { value: '4+', label: 'Años de experiencia', icon: '⛰️' },
    { value: '8+', label: 'Cumbres destacadas', icon: '🏔️' },
    { value: '5,636m', label: 'Altitud máxima', icon: '📍' },
    { value: '20+', label: 'Participantes guiados', icon: '👥' },
    { value: '4', label: 'Certificaciones', icon: '📋' },
    { value: '2', label: 'Idiomas', icon: '🗣️' },
  ];
}
