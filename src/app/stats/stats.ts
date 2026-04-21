import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatItem } from '../shared/models';

@Component({
  selector: 'app-stats',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class Stats {
  readonly stats: StatItem[] = [
    { value: '4+', label: 'Años de experiencia', icon: '⛰️' },
    { value: '8+', label: 'Cumbres destacadas', icon: '🏔️' },
    { value: '5,636m', label: 'Altitud máxima', icon: '📍' },
    { value: '20+', label: 'Participantes guiados', icon: '👥' },
    { value: '4', label: 'Certificaciones', icon: '📋' },
    { value: '2', label: 'Idiomas', icon: '🗣️' },
  ];
}
