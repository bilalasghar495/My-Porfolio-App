import { Routes } from '@angular/router';
import { AppLayoutComponent } from './shared/layout/app-layout/app-layout.component';

/**
 * Application Routes
 * 
 * Main routing configuration using standalone components with lazy loading.
 * All routes are wrapped in the AppLayoutComponent which provides the
 * navbar, footer, and main content area structure.
 */
export const routes: Routes = [
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home.page').then(m => m.HomePage)
      },
      {
        path: 'templates',
        loadComponent: () => import('./features/templates/templates.page').then(m => m.TemplatesPage)
      },
      {
        path: 'templates/:slug',
        loadComponent: () => import('./features/template-detail/template-detail.page').then(m => m.TemplateDetailPage)
      },
      {
        path: 'blog',
        loadComponent: () => import('./features/blog/blog.page').then(m => m.BlogPage)
      },
      {
        path: 'about',
        loadComponent: () => import('./features/about/about.page').then(m => m.AboutPage)
      },
      {
        path: 'project-request',
        loadComponent: () => import('./features/project-request/project-request.page').then(m => m.ProjectRequestPage)
      }
    ]
  }
];
