import { Component } from '@angular/core';

interface Certification {
  name: string;
  issuer: string;
  year: number;
  icon: string;
}

@Component({
  selector: 'app-certifications',
  imports: [],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  certs: Certification[] = [
    {
      name: 'Wilderness First Aid',
      issuer: 'Primeros auxilios en áreas agrestes',
      year: 2026,
      icon: '🩺',
    },
    {
      name: 'DC3',
      issuer: 'Primeros auxilios en zonas agrestes',
      year: 2026,
      icon: '🏥',
    },
    {
      name: 'Primer Respondiente',
      issuer: 'NAEMT',
      year: 2026,
      icon: '🚑',
    },
    {
      name: 'Actualización Primer Respondiente',
      issuer: 'NAEMT',
      year: 2026,
      icon: '🔄',
    },
   
  ];
}

/**
 {
      name: 'Escalada Deportiva y Multilargos',
      issuer: 'Constancia oficial',
      year: 2023,
      icon: '🧗',
    }, */