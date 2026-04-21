import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SkillGroup } from '../shared/models';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  readonly skillGroups: SkillGroup[] = [
    {
      category: 'Técnicas de montaña',
      icon: '🧗',
      items: ['Escalada en roca', 'Escalada en hielo', 'Rappel', 'Uso de crampones y piolet'],
    },
    {
      category: 'Seguridad y rescate',
      icon: '🩺',
      items: ['Wilderness First Aid', 'Primer respondiente', 'Rescate en altura', 'Evacuación en campo'],
    },
    {
      category: 'Navegación y tecnología',
      icon: '🧭',
      items: ['GPS y cartografía', 'Aplicaciones de navegación', 'Radiofrecuencia', 'Meteorología básica'],
    },
    {
      category: 'Liderazgo y grupos',
      icon: '👥',
      items: ['Manejo con menores', 'Toma de decisiones en campo','Manejo de grupos'],
    },
    {
      category: 'Comunicación y marketing',
      icon: '📱',
      items: ['Fotografía de montaña', 'Videos de montaña (Drone, cámara GoPro)','Redes sociales',  'Atención al cliente'],
    },
  ];
}
