import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-benefits-section',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './benefits-section.component.html',
  styleUrls: ['./benefits-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BenefitsSectionComponent {
  benefits = [
    {
      id: 1,
      title: 'Standalone Components',
      description: 'Modern Angular architecture with standalone components for better tree-shaking and performance.'
    },
    {
      id: 2,
      title: 'Clean Architecture',
      description: 'Well-organized folder structure, separation of concerns, and best practices baked in.'
    },
    {
      id: 3,
      title: 'No Overengineering',
      description: 'Simple, straightforward code without unnecessary abstractions or complexity.'
    },
    {
      id: 4,
      title: 'Easy Customization',
      description: 'Tailwind CSS for rapid styling, clear documentation, and modular component design.'
    }
  ];

  stats = [
    { value: '100%', label: 'TypeScript' },
    { value: '50+', label: 'Components' },
    { value: 'A+', label: 'Lighthouse Score' },
    { value: '24/7', label: 'Support' }
  ];
}
