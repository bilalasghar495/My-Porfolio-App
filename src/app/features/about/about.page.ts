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
      title: 'Front-End Specialist',
      description: 'Expert in Angular, HTML, CSS, Bootstrap, and API integration for modern web applications'
    },
    {
      title: 'Full-Stack Solutions',
      description: 'Building comprehensive systems from ERP to POS, Inventory Management, and E-commerce platforms'
    },
    {
      title: 'Team Contributor',
      description: 'Thriving in challenging environments, utilizing and enhancing skills while supporting organizational growth'
    }
  ];

  journey = [
    {
      id: 1,
      year: '2015-2021',
      title: 'Educational Foundation',
      description: 'Master\'s in Information Technology (2019–2021) from Government College University Faisalabad. Developed strong expertise in software development, problem-solving, and building practical IT solutions with a professional and analytical approach.'
    },
    {
      id: 2,
      year: '2022-2023',
      title: 'Professional Growth',
      description: 'Started my professional career as an IT Intern at Fauji Fertilizer Company Limited, where I gained practical experience with enterprise IT systems. I later joined AIMS Software as an Angular Developer, contributing to the development of scalable and high-quality web applications.'
    },
    {
      id: 3,
      year: '2024-Present',
      title: 'Current Excellence',
      description: 'As an Angular Developer at ViableLogics, I specialize in building enterprise-grade applications. My expertise includes developing ERP systems for schools, POS systems, and inventory management solutions for Shopify stores, ensuring seamless user experiences and business growth.'
    }
  ];

  // Duplicate array for seamless infinite scroll (CSS-only approach)
  get duplicatedTechStack() {
    return [...this.techStack, ...this.techStack];
  }

  techStack = [
    { id: 1, name: 'Angular', level: 'Expert Level', icon: 'angular' },
    { id: 2, name: 'TypeScript', level: 'Advanced', icon: 'typescript' },
    { id: 3, name: 'Bootstrap', level: 'Expert Level', icon: 'bootstrap' },
    { id: 4, name: 'JavaScript', level: 'Advanced', icon: 'javascript' },
    { id: 5, name: 'Angular Material', level: 'Expert Level', icon: 'material' },
    { id: 6, name: 'NgRx', level: 'Advanced', icon: 'ngrx' },
    { id: 7, name: 'Tailwind CSS', level: 'Expert Level', icon: 'tailwind' },
    { id: 8, name: 'SCSS', level: 'Advanced', icon: 'scss' },
    { id: 9, name: 'GitHub', level: 'Expert Level', icon: 'github' },
    { id: 10, name: 'SQL Server', level: 'Advanced', icon: 'sql' },
    { id: 11, name: 'Postman', level: 'Advanced', icon: 'postman' },
    { id: 12, name: 'JIRA', level: 'Advanced', icon: 'jira' }
  ];

  frontendSkills = [
    { name: 'Angular', rating: 5 },
    { name: 'Angular Material', rating: 5 },
    { name: 'TypeScript / JavaScript', rating: 5 },
    { name: 'HTML5 / CSS3 / SCSS', rating: 5 },
    { name: 'Bootstrap / Bootstrap 5', rating: 5 },
    { name: 'Tailwind CSS', rating: 5 },
    { name: 'Material UI', rating: 4 }
  ];

  toolsSkills = [
    { name: 'NgRx / State Management', rating: 4 },
    { name: 'GitHub / Version Control', rating: 5 },
    { name: 'Microsoft SQL Server / SQL', rating: 4 },
    { name: 'NPM / Package Management', rating: 5 },
    { name: 'JIRA / Project Management', rating: 4 },
    { name: 'Postman / API Testing', rating: 4 },
    { name: 'Visual Studio Code', rating: 5 }
  ];
}
