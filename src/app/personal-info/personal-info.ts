import { Component } from '@angular/core';

@Component({
  selector: 'app-personal-info',
  imports: [],
  templateUrl: './personal-info.html',
  styleUrl: './personal-info.scss',
})
export class PersonalInfo {
  birthDate = 'FJesus';
  age = 'Montañista y developer';

  about =
    'Amante de las alturas, buscando la libertad que solo se encuentra donde el aire escasea. No conquisto montañas, me conquisto a mí mismo y aprendo a respetar la inmensidad de la naturaleza. Cada paso es un aprendizaje, cada cumbre un tributo al esfuerzo, y el camino de regreso, mi verdadera victoria. Mi pasión es la montaña, mi lema es la perseverancia, y mi hogar, allá donde la vista roza el cielo.'

  preparation = [
    'Cumbres en México: Iztaccíhuatl, Pico de Orizaba, Malinche, Nevado de Colima, Cofre de Perote, Sierra Negra, Nevado de Toluca',
    'Cumbres arriba de los 5,000 m en Peru',
    'Cumbres en las montañas mas alta de Guatemala',
    'Cumbre en los volcanes mas altos de Costa Rica',
    'Senderismo en Colombia',
  ];

  languages = [
    { flag: '🇲🇽', name: 'Español — Nativo' },
   // { flag: '🤟', name: 'LSM (Lengua de Señas Mexicana)' },
  ];

  equipment = [
    { icon: '🪝', name: 'Arnés, casco y bastones de trekking' },
    { icon: '🧊', name: 'Crampones y piolet' },
    { icon: '🧭', name: 'GPS, altímetro y Barómetro' },
    { icon: '📻', name: 'Radio de comunicación' },
    { icon: '⛺', name: 'Equipo de bivac y emergencia' },
    { icon: '🩺', name: 'Botiquín de primeros auxilios' },
  ];

  contact = [
    { icon: 'cel', emoji: '📞', value: '5540460226' },
    { icon: 'email', emoji: '✉️', value: 'bautistalopezfj@gmail.com' },
  ];
}
