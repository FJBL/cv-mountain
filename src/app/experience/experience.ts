import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ExperienceGroup } from '../shared/models';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  readonly groups: ExperienceGroup[] = [
    {
      title: 'Cumbres de Alta y Media Montaña',
      items: [
        'Monte Tláloc',
        'Iztaccihuatl',
        'Malinche',
        'Pico del Águila Ajusco',
        'Cruz del Marquez',
        'Nevado de Colima',
        'Cofre de Perote',
        'Sierra Negra',
        'Nevado de Toluca',
        'Pico de Orizaba',
        'Refugio 19','Refugio Otis McAllister',
        'Refugio Piedra Grande'
        ,'Refugio Teyotl',
      ],
    },
    {
      title: 'Coordinador de experiencia y guía de apoyo',
      description:
        'Experiencia manajando grupos de hasta 12 participantes, incluyendo menores. Coordinación de logística, seguridad y bienestar de los participantes durante las expediciones.',
    },
  ];
}
