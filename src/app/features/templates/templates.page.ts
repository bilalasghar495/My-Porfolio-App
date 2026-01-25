import { Component, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageWrapperComponent } from '../../shared/layout/page-wrapper/page-wrapper.component';
import { TemplateCardComponent } from './components/template-card/template-card.component';
import { TemplateFilterComponent } from './components/template-filter/template-filter.component';

@Component({
  selector: 'app-templates-page',
  imports: [
    CommonModule,
    PageWrapperComponent,
    TemplateCardComponent,
    TemplateFilterComponent
  ],
  templateUrl: './templates.page.html',
  styleUrls: ['./templates.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TemplatesPage {
  selectedCategory = signal<string>('All');

  private readonly allTemplates = [
    {
      id: '1',
      slug: 'modern-admin-dashboard',
      name: 'Modern Admin Dashboard',
      type: 'Dashboard',
      description: 'Complete admin dashboard with charts, tables, and user management. Perfect for SaaS applications.',
      price: '$99',
      tags: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Charts'],
      features: [
        'Responsive layout with sidebar navigation',
        'Interactive charts and data visualization',
        'User management interface',
        'Dark mode support',
        'Role-based access control UI',
        'Advanced table components with sorting and filtering'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'Angular Material']
    },
    {
      id: '2',
      slug: 'saas-landing-page',
      name: 'SaaS Landing Page',
      type: 'Landing',
      description: 'High-converting landing page template designed for SaaS products with modern animations.',
      price: '$79',
      tags: ['Angular 17', 'Animations', 'Tailwind CSS', 'SEO'],
      features: [
        'Hero section with animated CTAs',
        'Features showcase with icons',
        'Pricing tables with comparison',
        'Testimonials carousel',
        'FAQ accordion section',
        'Contact form integration ready'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Angular Animations']
    },
    {
      id: '3',
      slug: 'analytics-dashboard',
      name: 'Analytics Dashboard',
      type: 'Dashboard',
      description: 'Data-rich analytics dashboard with real-time updates and customizable widgets.',
      price: '$119',
      tags: ['Angular 17', 'Real-time', 'Charts', 'Widgets'],
      features: [
        'Customizable dashboard widgets',
        'Real-time data updates',
        'Multiple chart types and visualizations',
        'Export data functionality UI',
        'Date range filters',
        'Responsive design for all devices'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'D3.js', 'RxJS']
    },
    {
      id: '4',
      slug: 'business-portfolio',
      name: 'Business Portfolio',
      type: 'Business',
      description: 'Professional portfolio template for agencies and freelancers showcasing projects and services.',
      price: '$89',
      tags: ['Angular 17', 'Portfolio', 'Responsive', 'Blog'],
      features: [
        'Project showcase with filterable gallery',
        'About page with team section',
        'Services overview',
        'Blog with category filtering',
        'Contact form with validation',
        'Smooth scroll navigation'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Angular Router']
    },
    {
      id: '5',
      slug: 'ecommerce-dashboard',
      name: 'E-commerce Dashboard',
      type: 'Dashboard',
      description: 'Comprehensive e-commerce admin panel with order management, inventory, and sales analytics.',
      price: '$149',
      tags: ['Angular 17', 'E-commerce', 'Admin', 'Analytics'],
      features: [
        'Product inventory management',
        'Order processing interface',
        'Sales analytics and reports',
        'Customer management',
        'Multi-currency support UI',
        'Invoice generation templates'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'NgRx', 'Chart.js']
    },
    {
      id: '6',
      slug: 'startup-landing',
      name: 'Startup Landing',
      type: 'Landing',
      description: 'Eye-catching landing page for startups with bold design and conversion-focused layout.',
      price: '$69',
      tags: ['Angular 17', 'Startup', 'Modern', 'Mobile-first'],
      features: [
        'Bold hero section with video background support',
        'Product features with illustrations',
        'Team showcase',
        'Newsletter signup integration',
        'Social proof section',
        'Mobile-optimized design'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Angular Forms']
    },
    {
      id: '7',
      slug: 'corporate-website',
      name: 'Corporate Website',
      type: 'Business',
      description: 'Full-featured corporate website with multiple pages and professional design.',
      price: '$129',
      tags: ['Angular 17', 'Corporate', 'Multi-page', 'Professional'],
      features: [
        'Home, About, Services, and Contact pages',
        'News and blog section',
        'Career opportunities page',
        'Team and leadership profiles',
        'Case studies showcase',
        'Multi-level navigation'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Angular Router', 'Angular Forms']
    },
    {
      id: '8',
      slug: 'app-landing-page',
      name: 'App Landing Page',
      type: 'Landing',
      description: 'Mobile app showcase landing page with app store buttons and feature highlights.',
      price: '$75',
      tags: ['Angular 17', 'Mobile App', 'Showcase', 'Download'],
      features: [
        'App screenshots carousel',
        'Feature highlights with icons',
        'App store download buttons',
        'Device mockups',
        'User testimonials',
        'Video demo section'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Angular Animations']
    },
    {
      id: '9',
      slug: 'restaurant-website',
      name: 'Restaurant Website',
      type: 'Business',
      description: 'Beautiful restaurant website with menu display, reservation system UI, and gallery.',
      price: '$95',
      tags: ['Angular 17', 'Restaurant', 'Menu', 'Reservations'],
      features: [
        'Digital menu with categories',
        'Photo gallery with lightbox',
        'Reservation form UI',
        'Location and hours information',
        'Special events section',
        'Chef and story pages'
      ],
      techStack: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Angular Forms']
    }
  ];

  filteredTemplates = computed(() => {
    const category = this.selectedCategory();
    if (category === 'All') {
      return this.allTemplates;
    }
    return this.allTemplates.filter(template => template.type === category);
  });

  onCategorySelected(category: string): void {
    this.selectedCategory.set(category);
  }
}
