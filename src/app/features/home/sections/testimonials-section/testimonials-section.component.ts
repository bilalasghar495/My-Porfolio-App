import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '@app/shared/ui';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-testimonials-section',
  imports: [CommonModule, CardComponent, ScrollRevealDirective],
  templateUrl: './testimonials-section.component.html',
  styleUrls: ['./testimonials-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TestimonialsSectionComponent {
  testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Senior Frontend Developer',
      feedback: 'These Angular templates are incredible! Clean code, excellent performance, and beautiful design. Saved me weeks of development time.'
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      role: 'Full Stack Engineer',
      feedback: 'The standalone components architecture is exactly what I needed. Easy to customize and integrate into existing projects.'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Tech Lead',
      feedback: 'Best Angular templates I have worked with. Professional quality, well-documented, and the support is outstanding.'
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Startup Founder',
      feedback: 'Used these templates for our SaaS dashboard. The modern design and performance optimization are top-notch!'
    },
    {
      id: 5,
      name: 'Aisha Patel',
      role: 'UI/UX Developer',
      feedback: 'Perfect blend of aesthetics and functionality. The Tailwind CSS integration makes customization a breeze.'
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Angular Consultant',
      feedback: 'I recommend these templates to all my clients. Production-ready, scalable, and beautifully crafted.'
    }
  ];
}
