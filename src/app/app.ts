import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Experience } from './experience/experience';
import { Skills } from './skills/skills';
import { PersonalInfo } from './personal-info/personal-info';
import { ProfileHeader } from './profile-header/profile-header';
import { Stats } from './stats/stats';
import { Certifications } from './certifications/certifications';
import { Expeditions } from './expeditions/expeditions';
import { Testimonials } from './testimonials/testimonials';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Experience, Skills, PersonalInfo, ProfileHeader, Stats, Certifications, Expeditions, Testimonials],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('cv-mountain');
}
