import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ButtonComponent } from '../../../shared/ui';

/**
 * CallToActionSectionComponent
 * 
 * Final conversion section at the bottom of the home page.
 * Strong closing message with primary and secondary action buttons.
 * Encourages users to take the next step.
 */
@Component({
  selector: 'app-call-to-action-section',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <section class="px-4 py-16 md:py-20">
      <div class="max-w-4xl mx-auto text-center">
        <!-- CTA Heading -->
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-text-primary)] mb-6">
          Ready to Get Started?
        </h2>
        
        <!-- CTA Subheading -->
        <p class="text-lg md:text-xl text-[var(--color-text-secondary)] mb-8 max-w-2xl mx-auto">
          Join thousands of developers building amazing applications.
          Start your journey today and see the difference.
        </p>
        
        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <app-button variant="primary" size="lg">
            Start Building Now
          </app-button>
          <app-button variant="ghost" size="lg">
            View Documentation
          </app-button>
        </div>
        
        <!-- Trust Badge / Additional Info -->
        <p class="text-sm text-[var(--color-text-secondary)] mt-8">
          No credit card required • Free 14-day trial • Cancel anytime
        </p>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CallToActionSectionComponent {}
