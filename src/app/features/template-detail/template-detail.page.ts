import { Component, ChangeDetectionStrategy, computed, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PageWrapperComponent } from '../../shared/layout/page-wrapper/page-wrapper.component';
import { ButtonComponent } from '../../shared/ui';

@Component({
  selector: 'app-template-detail-page',
  imports: [
    CommonModule,
    RouterLink,
    PageWrapperComponent,
    ButtonComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './template-detail.page.html',
  styleUrls: ['./template-detail.page.scss']
})
export class TemplateDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private templateSlug = signal<string | null>(null);
  selectedPreviewIndex = signal<number>(0);

  private readonly allTemplates = [
    {
      id: '1',
      slug: 'modern-admin-dashboard',
      name: 'Modern Admin Dashboard',
      type: 'Dashboard',
      label: 'PREMIUM TEMPLATE',
      description: 'Production-ready Angular admin dashboard with 50+ components, dark mode, and enterprise features',
      price: '$149',
      priceLabel: 'Lifetime',
      version: '17.0.2',
      lastUpdated: 'Jan 2024',
      downloads: '2,847',
      tags: ['Angular 17', 'TypeScript', 'Tailwind CSS', 'Charts'],
      features: [
        'Responsive layout with sidebar navigation',
        'Interactive charts and data visualization',
        'User management interface',
        'Dark mode support',
        'Role-based access control UI',
        'Advanced table components with sorting and filtering'
      ],
      keyFeatures: [
        { title: '50+ Premium Components', description: 'Ready-to-use Angular components with full customization' },
        { title: 'Dark Mode Native', description: 'Built with dark-first approach, light mode included' },
        { title: 'Fully Responsive', description: 'Perfect on desktop, tablet, and mobile devices' },
        { title: 'Clean Code', description: 'Well-structured, commented, and maintainable codebase' },
        { title: 'Performance Optimized', description: 'Lazy loading, AOT compilation, and best practices' },
        { title: 'Authentication Ready', description: 'JWT auth, guards, and role-based access control' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'SCSS', icon: '💅' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'Chart.js', icon: '📊' },
        { name: 'RxJS', icon: '🔄' }
      ],
      perfectFor: [
        'SaaS applications',
        'Enterprise dashboards',
        'Admin panels',
        'Data analytics platforms'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'core/', type: 'folder', indent: 2 },
        { name: 'auth.service.ts', type: 'file', indent: 3 },
        { name: 'api.service.ts', type: 'file', indent: 3 },
        { name: 'shared/', type: 'folder', indent: 2 },
        { name: 'components/', type: 'folder', indent: 3 },
        { name: 'directives/', type: 'folder', indent: 3 },
        { name: 'features/', type: 'folder', indent: 2 },
        { name: 'dashboard/', type: 'folder', indent: 3 },
        { name: 'analytics/', type: 'folder', indent: 3 },
        { name: 'users/', type: 'folder', indent: 3 },
        { name: 'assets/', type: 'folder', indent: 2 },
        { name: 'environments/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '6 months premium support',
        'Commercial license',
        'Complete documentation'
      ]
    },
    {
      id: '2',
      slug: 'saas-landing-page',
      name: 'SaaS Landing Page',
      type: 'Landing',
      label: 'BEST SELLER',
      description: 'High-converting landing page template designed for SaaS products with modern animations',
      price: '$79',
      priceLabel: 'Lifetime',
      version: '2.1.0',
      lastUpdated: 'Jan 2024',
      downloads: '4,192',
      tags: ['Angular 17', 'Animations', 'Tailwind CSS', 'SEO'],
      features: [
        'Hero section with animated CTAs',
        'Features showcase with icons',
        'Pricing tables with comparison',
        'Testimonials carousel',
        'FAQ accordion section',
        'Contact form integration ready'
      ],
      keyFeatures: [
        { title: 'High Conversion Focus', description: 'Optimized for maximum user engagement and conversions' },
        { title: 'Modern Animations', description: 'Smooth, performant animations that delight users' },
        { title: 'SEO Optimized', description: 'Meta tags, structured data, and best SEO practices' },
        { title: 'Mobile First', description: 'Designed for mobile, enhanced for desktop' },
        { title: 'Fast Loading', description: 'Optimized assets and code splitting for speed' },
        { title: 'Easy Customization', description: 'Well-organized code with clear documentation' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'Animations', icon: '✨' }
      ],
      perfectFor: [
        'SaaS product launches',
        'Startup websites',
        'Product landing pages',
        'Marketing campaigns'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'sections/', type: 'folder', indent: 2 },
        { name: 'hero/', type: 'folder', indent: 3 },
        { name: 'features/', type: 'folder', indent: 3 },
        { name: 'pricing/', type: 'folder', indent: 3 },
        { name: 'testimonials/', type: 'folder', indent: 3 },
        { name: 'shared/', type: 'folder', indent: 2 },
        { name: 'assets/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '6 months premium support',
        'Commercial license',
        'Complete documentation'
      ]
    },
    {
      id: '3',
      slug: 'analytics-dashboard',
      name: 'Analytics Dashboard',
      type: 'Dashboard',
      label: 'POPULAR',
      description: 'Data-rich analytics dashboard with real-time updates and customizable widgets',
      price: '$119',
      priceLabel: 'Lifetime',
      version: '3.2.1',
      lastUpdated: 'Dec 2023',
      downloads: '1,853',
      tags: ['Angular 17', 'Real-time', 'Charts', 'Widgets'],
      features: [
        'Customizable dashboard widgets',
        'Real-time data updates',
        'Multiple chart types and visualizations',
        'Export data functionality UI',
        'Date range filters',
        'Responsive design for all devices'
      ],
      keyFeatures: [
        { title: 'Real-time Updates', description: 'Live data synchronization with WebSocket support' },
        { title: 'Customizable Widgets', description: 'Drag-and-drop dashboard builder included' },
        { title: 'Advanced Charts', description: 'D3.js powered interactive visualizations' },
        { title: 'Data Export', description: 'Export to CSV, Excel, and PDF formats' },
        { title: 'Responsive Layout', description: 'Perfect display on any screen size' },
        { title: 'RxJS Integration', description: 'Reactive data streams for smooth updates' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'D3.js', icon: '📊' },
        { name: 'RxJS', icon: '🔄' }
      ],
      perfectFor: [
        'Analytics platforms',
        'Business intelligence tools',
        'Real-time monitoring',
        'Data visualization apps'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'dashboard/', type: 'folder', indent: 2 },
        { name: 'widgets/', type: 'folder', indent: 2 },
        { name: 'charts/', type: 'folder', indent: 2 },
        { name: 'shared/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '6 months premium support',
        'Commercial license',
        'Complete documentation'
      ]
    },
    {
      id: '4',
      slug: 'business-portfolio',
      name: 'Business Portfolio',
      type: 'Business',
      label: 'NEW RELEASE',
      description: 'Professional portfolio template for agencies and freelancers with elegant design',
      price: '$89',
      priceLabel: 'Lifetime',
      version: '1.5.0',
      lastUpdated: 'Jan 2024',
      downloads: '982',
      tags: ['Angular 17', 'Portfolio', 'Responsive', 'Blog'],
      features: [
        'Project showcase with filterable gallery',
        'About page with team section',
        'Services overview',
        'Blog with category filtering',
        'Contact form with validation',
        'Smooth scroll navigation'
      ],
      keyFeatures: [
        { title: 'Portfolio Gallery', description: 'Filterable project showcase with lightbox' },
        { title: 'Blog System', description: 'Built-in blog with categories and search' },
        { title: 'Team Profiles', description: 'Showcase your team with detailed profiles' },
        { title: 'Service Pages', description: 'Highlight your services professionally' },
        { title: 'Contact Forms', description: 'Integrated contact forms with validation' },
        { title: 'SEO Ready', description: 'Optimized for search engines' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'Router', icon: '🔀' }
      ],
      perfectFor: [
        'Creative agencies',
        'Freelance portfolios',
        'Design studios',
        'Consulting firms'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'portfolio/', type: 'folder', indent: 2 },
        { name: 'blog/', type: 'folder', indent: 2 },
        { name: 'team/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '3 months support',
        'Commercial license',
        'Documentation'
      ]
    },
    {
      id: '5',
      slug: 'ecommerce-dashboard',
      name: 'E-commerce Dashboard',
      type: 'Dashboard',
      label: 'ENTERPRISE',
      description: 'Comprehensive e-commerce admin panel with order management and analytics',
      price: '$149',
      priceLabel: 'Lifetime',
      version: '4.1.0',
      lastUpdated: 'Jan 2024',
      downloads: '2,341',
      tags: ['Angular 17', 'E-commerce', 'Admin', 'Analytics'],
      features: [
        'Product inventory management',
        'Order processing interface',
        'Sales analytics and reports',
        'Customer management',
        'Multi-currency support UI',
        'Invoice generation templates'
      ],
      keyFeatures: [
        { title: 'Inventory Management', description: 'Complete product and stock management' },
        { title: 'Order Processing', description: 'Streamlined order workflow management' },
        { title: 'Sales Analytics', description: 'Detailed reports and insights' },
        { title: 'Customer Portal', description: 'Manage customer data and orders' },
        { title: 'Multi-currency', description: 'Support for multiple currencies' },
        { title: 'Invoice System', description: 'Professional invoice generation' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'NgRx', icon: '🗄️' },
        { name: 'Chart.js', icon: '📊' }
      ],
      perfectFor: [
        'Online stores',
        'E-commerce platforms',
        'Marketplace admins',
        'Retail management'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'products/', type: 'folder', indent: 2 },
        { name: 'orders/', type: 'folder', indent: 2 },
        { name: 'customers/', type: 'folder', indent: 2 },
        { name: 'analytics/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '12 months premium support',
        'Commercial license',
        'Complete documentation'
      ]
    },
    {
      id: '6',
      slug: 'startup-landing',
      name: 'Startup Landing',
      type: 'Landing',
      label: 'TRENDING',
      description: 'Eye-catching landing page for startups with bold design and conversion focus',
      price: '$69',
      priceLabel: 'Lifetime',
      version: '2.0.5',
      lastUpdated: 'Dec 2023',
      downloads: '3,521',
      tags: ['Angular 17', 'Startup', 'Modern', 'Mobile-first'],
      features: [
        'Bold hero section with video background support',
        'Product features with illustrations',
        'Team showcase',
        'Newsletter signup integration',
        'Social proof section',
        'Mobile-optimized design'
      ],
      keyFeatures: [
        { title: 'Hero Videos', description: 'Support for background video in hero section' },
        { title: 'Social Proof', description: 'Testimonials and trust badges included' },
        { title: 'Team Section', description: 'Showcase your founding team' },
        { title: 'Newsletter Form', description: 'Email capture with validation' },
        { title: 'Mobile First', description: 'Optimized for mobile devices' },
        { title: 'Fast Loading', description: 'Performance optimized assets' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'Forms', icon: '📝' }
      ],
      perfectFor: [
        'Tech startups',
        'Product launches',
        'App marketing',
        'Campaign pages'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'sections/', type: 'folder', indent: 2 },
        { name: 'components/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '3 months support',
        'Commercial license',
        'Documentation'
      ]
    },
    {
      id: '7',
      slug: 'corporate-website',
      name: 'Corporate Website',
      type: 'Business',
      label: 'PROFESSIONAL',
      description: 'Full-featured corporate website with multiple pages and professional design',
      price: '$129',
      priceLabel: 'Lifetime',
      version: '3.0.0',
      lastUpdated: 'Jan 2024',
      downloads: '1,653',
      tags: ['Angular 17', 'Corporate', 'Multi-page', 'Professional'],
      features: [
        'Home, About, Services, and Contact pages',
        'News and blog section',
        'Career opportunities page',
        'Team and leadership profiles',
        'Case studies showcase',
        'Multi-level navigation'
      ],
      keyFeatures: [
        { title: 'Multi-page Layout', description: 'Complete website with all essential pages' },
        { title: 'Blog System', description: 'News and blog with categories' },
        { title: 'Career Portal', description: 'Job listings and application forms' },
        { title: 'Case Studies', description: 'Showcase your success stories' },
        { title: 'Team Pages', description: 'Leadership and team profiles' },
        { title: 'Advanced Nav', description: 'Multi-level navigation menu' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'Router', icon: '🔀' },
        { name: 'Forms', icon: '📝' }
      ],
      perfectFor: [
        'Corporations',
        'Enterprise companies',
        'Business websites',
        'Professional services'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'pages/', type: 'folder', indent: 2 },
        { name: 'blog/', type: 'folder', indent: 2 },
        { name: 'careers/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '6 months support',
        'Commercial license',
        'Complete documentation'
      ]
    },
    {
      id: '8',
      slug: 'app-landing-page',
      name: 'App Landing Page',
      type: 'Landing',
      label: 'POPULAR',
      description: 'Mobile app showcase landing page with app store buttons and feature highlights',
      price: '$75',
      priceLabel: 'Lifetime',
      version: '1.8.2',
      lastUpdated: 'Dec 2023',
      downloads: '2,756',
      tags: ['Angular 17', 'Mobile App', 'Showcase', 'Download'],
      features: [
        'App screenshots carousel',
        'Feature highlights with icons',
        'App store download buttons',
        'Device mockups',
        'User testimonials',
        'Video demo section'
      ],
      keyFeatures: [
        { title: 'Screenshot Gallery', description: 'Carousel for app screenshots' },
        { title: 'Device Mockups', description: 'Beautiful phone and tablet mockups' },
        { title: 'Store Buttons', description: 'iOS and Android download buttons' },
        { title: 'Video Demo', description: 'Embed demo videos seamlessly' },
        { title: 'Feature Icons', description: 'Icon set for key features' },
        { title: 'Testimonials', description: 'User reviews and ratings' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'Animations', icon: '✨' }
      ],
      perfectFor: [
        'Mobile apps',
        'iOS apps',
        'Android apps',
        'App marketing'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'sections/', type: 'folder', indent: 2 },
        { name: 'components/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '3 months support',
        'Commercial license',
        'Documentation'
      ]
    },
    {
      id: '9',
      slug: 'restaurant-website',
      name: 'Restaurant Website',
      type: 'Business',
      label: 'NEW',
      description: 'Beautiful restaurant website with menu display and reservation system UI',
      price: '$95',
      priceLabel: 'Lifetime',
      version: '2.3.1',
      lastUpdated: 'Jan 2024',
      downloads: '1,234',
      tags: ['Angular 17', 'Restaurant', 'Menu', 'Reservations'],
      features: [
        'Digital menu with categories',
        'Photo gallery with lightbox',
        'Reservation form UI',
        'Location and hours information',
        'Special events section',
        'Chef and story pages'
      ],
      keyFeatures: [
        { title: 'Digital Menu', description: 'Categorized menu with prices and images' },
        { title: 'Photo Gallery', description: 'Lightbox gallery for food photos' },
        { title: 'Reservations', description: 'Table booking form interface' },
        { title: 'Location Maps', description: 'Integrated Google Maps' },
        { title: 'Events Section', description: 'Promote special events' },
        { title: 'Story Pages', description: 'Share your restaurant story' }
      ],
      techStack: [
        { name: 'Angular 17', icon: '🅰️' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '🎨' },
        { name: 'Forms', icon: '📝' }
      ],
      perfectFor: [
        'Restaurants',
        'Cafes',
        'Food services',
        'Hospitality business'
      ],
      folderStructure: [
        { name: 'src/', type: 'folder' },
        { name: 'app/', type: 'folder', indent: 1 },
        { name: 'menu/', type: 'folder', indent: 2 },
        { name: 'gallery/', type: 'folder', indent: 2 },
        { name: 'reservations/', type: 'folder', indent: 2 }
      ],
      whatsIncluded: [
        'Lifetime updates',
        '3 months support',
        'Commercial license',
        'Documentation'
      ]
    }
  ];

  template = computed(() => {
    const slug = this.templateSlug();
    if (!slug) return null;
    return this.allTemplates.find(t => t.slug === slug) || null;
  });

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.templateSlug.set(slug);
  }
}
