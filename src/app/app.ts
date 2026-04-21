import { ChangeDetectionStrategy, Component } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Experience, Skills, PersonalInfo, ProfileHeader, Stats, Certifications, Expeditions, Testimonials],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
