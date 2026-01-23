import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../../shared/ui';

/**
 * FeaturesSectionComponent
 * 
 * Showcases key product features in a responsive grid.
 * Each feature is displayed in a card with icon, title, and description.
 * Uses CardComponent for consistent styling.
 */
@Component({
  selector: 'app-features-section',
  standalone: true,
  imports: [CommonModule, CardComponent],
  template: `
    <section class="px-4 py-16 md:py-20 bg-[var(--color-surface)]">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
            Powerful Features
          </h2>
          <p class="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Everything you need to build modern web applications with confidence
          </p>
        </div>
        
        <!-- Features Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (feature of features; track feature.id) {
            <app-card [hoverable]="true">
              <!-- Icon Placeholder -->
              <div class="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-primary)] mb-4 flex items-center justify-center">
                <span class="text-2xl text-[var(--color-text-primary)]">{{ feature.icon }}</span>
              </div>
              
              <!-- Feature Title -->
              <h3 class="text-xl font-semibold text-[var(--color-text-primary)] mb-2">
                {{ feature.title }}
              </h3>
              
              <!-- Feature Description -->
              <p class="text-[var(--color-text-secondary)]">
                {{ feature.description }}
              </p>
            </app-card>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeaturesSectionComponent {
  // Static mock data for features
  protected readonly features = [
    {
      id: 1,
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized performance ensures your applications load instantly and run smoothly.'
    },
    {
      id: 2,
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Stunning UI components that follow modern design principles and best practices.'
    },
    {
      id: 3,
      icon: '📱',
      title: 'Fully Responsive',
      description: 'Perfect experience across all devices, from mobile phones to desktop screens.'
    },
    {
      id: 4,
      icon: '🔒',
      title: 'Secure by Default',
      description: 'Built-in security features protect your application and user data.'
    },
    {
      id: 5,
      icon: '🚀',
      title: 'Easy Deployment',
      description: 'Deploy to production with confidence using modern deployment workflows.'
    },
    {
      id: 6,
      icon: '🛠️',
      title: 'Developer Friendly',
      description: 'Clean APIs and excellent documentation make development a breeze.'
    }
  ];
}
