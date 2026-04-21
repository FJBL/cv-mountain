export interface ExperienceGroup {
  readonly title: string;
  readonly description?: string;
  readonly items?: readonly string[];
}

export interface SkillGroup {
  readonly category: string;
  readonly icon: string;
  readonly items: readonly string[];
}

export interface Certification {
  readonly name: string;
  readonly organization: string;
  readonly year: number;
  readonly icon: string;
}

export interface Expedition {
  readonly year: string;
  readonly title: string;
  readonly altitude: string;
  readonly description: string;
  readonly role: string;
  readonly badge: string;
}

export interface Testimonial {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly initials: string;
  readonly image?: string;
}

export interface ContactItem {
  readonly icon: string;
  readonly emoji: string;
  readonly value: string;
  readonly href: string;
}

export interface Language {
  readonly flag: string;
  readonly name: string;
}

export interface EquipmentItem {
  readonly emoji: string;
  readonly name: string;
}

export interface StatItem {
  readonly value: string;
  readonly label: string;
  readonly icon: string;
}
