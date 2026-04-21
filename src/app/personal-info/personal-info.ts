import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactItem, EquipmentItem, Language } from '../shared/models';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-personal-info',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './personal-info.html',
  styleUrl: './personal-info.scss',
})
export class PersonalInfo {
  readonly name: string = 'FJesus';
  readonly title: string = 'Montañista y developer';

  readonly about: string =
    'Amante de las alturas, buscando la libertad que solo se encuentra donde el aire escasea. No conquisto montañas, me conquisto a mí mismo y aprendo a respetar la inmensidad de la naturaleza. Cada paso es un aprendizaje, cada cumbre un tributo al esfuerzo, y el camino de regreso, mi verdadera victoria. Mi pasión es la montaña, mi lema es la perseverancia, y mi hogar, allá donde la vista roza el cielo.'

  readonly preparation: string[] = [
    '🏃🏃🏃Medio maraton y maraton en CDMX',
    'Cumbres en México: Iztaccíhuatl, Pico de Orizaba, Malinche, Nevado de Colima, Cofre de Perote, Sierra Negra, Nevado de Toluca',
    'Cumbres arriba de los 5,000 m en Peru',
    'Cumbres en las montañas mas alta de Guatemala',
    'Cumbre en los volcanes mas altos de Costa Rica',
    'Senderismo en Colombia',
  ];

  readonly languages: Language[] = [
    { flag: '🇲🇽', name: 'Español — Nativo' },
  ];

  readonly equipment: EquipmentItem[] = [
    { emoji: '🪝', name: 'Arnés, casco y bastones de trekking' },
    { emoji: '🧊', name: 'Crampones y piolet' },
    { emoji: '🧭', name: 'GPS, altímetro y Barómetro' },
    { emoji: '📻', name: 'Radio de comunicación' },
    { emoji: '⛺', name: 'Equipo de bivac y emergencia' },
    { emoji: '🩺', name: 'Botiquín de primeros auxilios' },
  ];

  readonly contact: ContactItem[] = [
    { icon: 'call', emoji: '📞', value: environment.contact.phone, href: `tel:${environment.contact.phone}` },
    { icon: 'email', emoji: '✉️', value: environment.contact.email, href: `mailto:${environment.contact.email}` },
  ];
}
