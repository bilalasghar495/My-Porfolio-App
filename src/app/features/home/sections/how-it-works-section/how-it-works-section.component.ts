import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-how-it-works-section',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './how-it-works-section.component.html',
  styleUrls: ['./how-it-works-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HowItWorksSectionComponent {
  featuredTemplates = [
    {
      id: 1,
      title: 'DashPro Angular',
      description: 'Complete admin dashboard with 50+ components, charts, and data visualization',
      gradient: 'from-gray-800 to-gray-900',
      badge: 'Bestseller',
      badgeColor: 'bg-red-500',
      price: '$79',
      tags: ['Admin', 'Dashboard', 'Analytics']
    },
    {
      id: 2,
      title: 'SaaSify Angular',
      description: 'Modern SaaS landing page with pricing tables, testimonials, and CTAs',
      gradient: 'from-blue-400 to-purple-500',
      badge: 'New',
      badgeColor: 'bg-green-500',
      price: '$49',
      tags: ['Landing', 'SaaS', 'Marketing']
    },
    {
      id: 3,
      title: 'ShopFlow Angular',
      description: 'Full-featured e-commerce template with cart, checkout, and product management',
      gradient: 'from-pink-500 to-purple-600',
      price: '$99',
      tags: ['E-commerce', 'Shop', 'Payment']
    }
  ];
}
