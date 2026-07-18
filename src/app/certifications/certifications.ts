import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Certification } from '../shared/models';

@Component({
  selector: 'app-certifications',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  readonly certs: Certification[] = [
    {
      name: 'Wilderness First Aid',
      organization: 'Primeros auxilios en áreas agrestes',
      year: 2025,
      icon: '🩺',
    },
    {
      name: 'DC3',
      organization: 'Primeros auxilios en zonas agrestes',
      year: 2026,
      icon: '🏥',
    },
    {
      name: 'Primer Respondiente (proceso)',
      organization: 'NAEMT',
      year: 2026,
      icon: '🚑',
    },
    {
      name: 'Actualización Primer Respondiente (proceso)',
      organization: 'NAEMT',
      year: 2026,
      icon: '🔄',
    },
  ];
}