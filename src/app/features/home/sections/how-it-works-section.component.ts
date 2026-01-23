import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BadgeComponent } from '../../../shared/ui';

/**
 * HowItWorksSectionComponent
 * 
 * Explains the product process in a step-by-step format.
 * Uses BadgeComponent for step numbers.
 * Guides users through the key workflow stages.
 */
@Component({
  selector: 'app-how-it-works-section',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  template: `
    <section class="px-4 py-16 md:py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
            How It Works
          </h2>
          <p class="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Get started in three simple steps
          </p>
        </div>
        
        <!-- Steps Layout -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          @for (step of steps; track step.id) {
            <div class="flex flex-col items-center text-center">
              <!-- Step Number Badge -->
              <app-badge variant="success">
                Step {{ step.id }}
              </app-badge>
              
              <!-- Step Title -->
              <h3 class="text-xl font-semibold text-[var(--color-text-primary)] mt-4 mb-2">
                {{ step.title }}
              </h3>
              
              <!-- Step Description -->
              <p class="text-[var(--color-text-secondary)]">
                {{ step.description }}
              </p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowItWorksSectionComponent {
  // Static mock data for steps
  protected readonly steps = [
    {
      id: 1,
      title: 'Sign Up',
      description: 'Create your account in seconds. No credit card required to get started.'
    },
    {
      id: 2,
      title: 'Customize',
      description: 'Configure your workspace and preferences to match your workflow perfectly.'
    },
    {
      id: 3,
      title: 'Launch',
      description: 'Deploy your project and share it with the world. It\'s that simple.'
    }
  ];
}
