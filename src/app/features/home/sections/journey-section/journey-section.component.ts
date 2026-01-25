import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-journey-section',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './journey-section.component.html',
  styleUrls: ['./journey-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class JourneySectionComponent {
  milestones = [
    {
      id: 1,
      date: '2022',
      title: 'First Enterprise Dashboard',
      description: 'Built a comprehensive admin panel for a fintech startup. Converted into a reusable Angular template with 50+ components.'
    },
    {
      id: 2,
      date: '2023',
      title: 'SaaS Landing Pages',
      description: 'Developed 10+ high-converting landing pages. Integrated Angular Signals for reactive UI patterns.'
    },
    {
      id: 3,
      date: '2024',
      title: 'Template Marketplace Launch',
      description: 'Released premium Angular template collection. Focused on clean architecture and developer experience.'
    }
  ];
}
