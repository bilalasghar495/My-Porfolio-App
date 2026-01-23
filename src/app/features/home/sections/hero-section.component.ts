import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ButtonComponent } from '../../../shared/ui';

/**
 * HeroSectionComponent
 * 
 * Primary landing section with main value proposition.
 * Contains page heading, subheading, and primary CTA button.
 * First impression point for visitors.
 */
@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <section class="px-4 py-16 md:py-24 lg:py-32">
      <div class="max-w-6xl mx-auto text-center">
        <!-- Main Heading -->
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-primary)] mb-6">
          Build Amazing Web Experiences
        </h1>
        
        <!-- Subheading -->
        <p class="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-3xl mx-auto mb-8">
          Create stunning, performant applications with modern tools and best practices.
          Everything you need to bring your ideas to life.
        </p>
        
        <!-- Primary CTA -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <app-button variant="primary" size="lg">
            Get Started
          </app-button>
          <app-button variant="secondary" size="lg">
            Learn More
          </app-button>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSectionComponent {}
