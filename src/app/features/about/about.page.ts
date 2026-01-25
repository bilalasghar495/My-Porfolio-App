import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-about-page',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutPage {
  keyPoints = [
    {
      title: 'Clean Architecture Advocate',
      description: 'Building modular, testable code that stands the test of time'
    },
    {
      title: 'Performance Obsessed',
      description: 'Optimizing every byte for lightning-fast user experiences'
    },
    {
      title: 'Enterprise Ready',
      description: 'Delivering production-grade solutions for Fortune 500 companies'
    }
  ];

  journey = [
    {
      id: 1,
      year: '2016',
      title: 'The Beginning',
      description: 'Started with AngularJS, fell in love with the framework\'s structure. Migrated to Angular 2+ and never looked back. Built my first production app serving 10K+ users.'
    },
    {
      id: 2,
      year: '2018-2021',
      title: 'Enterprise Scale',
      description: 'Led Angular development for Fortune 500 companies. Architected systems handling millions of transactions. Mastered RxJS, NgRx, and advanced patterns.'
    },
    {
      id: 3,
      year: '2022-Present',
      title: 'Innovation',
      description: 'Creating reusable templates and contributing to open-source. Mentoring developers and sharing knowledge. Building the future of Angular applications.'
    }
  ];

  techStack = [
    { id: 1, name: 'Angular', level: 'Expert Level' },
    { id: 2, name: 'TypeScript', level: 'Advanced' },
    { id: 3, name: 'Tailwind CSS', level: 'Expert Level' },
    { id: 4, name: 'JavaScript', level: 'Advanced' }
  ];

  frontendSkills = [
    { name: 'Angular (v12-17)', rating: 5 },
    { name: 'TypeScript / JavaScript', rating: 5 },
    { name: 'RxJS / Reactive Programming', rating: 5 },
    { name: 'HTML5 / CSS3 / SCSS', rating: 5 }
  ];

  toolsSkills = [
    { name: 'NgRx / State Management', rating: 5 },
    { name: 'Jest / Jasmine / Karma', rating: 5 },
    { name: 'Git / CI/CD', rating: 5 },
    { name: 'Webpack / Build Tools', rating: 5 }
  ];
}
