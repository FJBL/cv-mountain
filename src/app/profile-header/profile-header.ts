import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-profile-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './profile-header.html',
  styleUrl: './profile-header.scss',
})
export class ProfileHeader {
  readonly slides: string[] = [
    'assets/header/DJI_0173.JPG',
    'assets/header/DJI_0186.JPG',
    'assets/header/DJI_0239.JPG',
    'assets/header/DJI_0251.JPG',
    'assets/header/DJI_0298.JPG',
  ];
}
