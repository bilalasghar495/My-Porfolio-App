import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-features-section',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './features-section.component.html',
  styleUrls: ['./features-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeaturesSectionComponent {
  templates = [
    {
      id: 1,
      name: 'Admin Dashboard',
      title: 'Admin Dashboard',
      description: 'A comprehensive dashboard panel for robust data visualization and powerful management tools.',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      tags: ['Angular', 'Dashboard', 'Charts']
    },
    {
      id: 2,
      name: 'Landing Page',
      title: 'Landing Page',
      description: 'Eye-catching and modern landing pages crafted for high conversion rates and user engagement.',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      tags: ['Landing', 'Marketing', 'Responsive']
    },
    {
      id: 3,
      name: 'Business Website',
      title: 'Business Website',
      description: 'Professional and sleek websites designed to showcase your business with style and efficiency.',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      tags: ['Corporate', 'Business', 'Modern']
    }
  ];
}
