import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Testimonial } from '../shared/models';

@Component({
  selector: 'app-testimonials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  readonly testimonials: Testimonial[] = [
    {
      quote:
        'Demostró un dominio excepcional del terreno y una comunicación clara en todo momento. Gracias a el llegamos a la cumbre con confianza y seguridad.',
      author: 'Carlos M.',
      role: 'Participante — Nevado de Colima 2024',
      initials: 'CM',
      image: 'assets/testimonio1.jpeg',
    },
    {
      quote:
        'Una guía increíble. Supo manejar el grupo con paciencia y profesionalismo, incluso ante condiciones climáticas adversas. La volvería a contratar sin dudar.',
      author: 'Sofía R.',
      role: 'Participante — Iztaccíhuatl 2025',
      initials: 'SR',
      image: 'assets/testimonio1.jpeg',
    },
    {
      quote:
        'Su conocimiento en primeros auxilios y su calma en situaciones de tensión me dieron mucha tranquilidad. Es de las mejores guías con las que he salido.',
      author: 'Rodrigo T.',
      role: 'Expedición — Sierra Negra 2023',
      initials: 'RT',
      image: 'assets/testimonio2.jpeg',
    },
  ];
}
