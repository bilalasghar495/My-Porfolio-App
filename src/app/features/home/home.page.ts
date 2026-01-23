import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeroSectionComponent } from './sections/hero-section.component';
import { FeaturesSectionComponent } from './sections/features-section.component';
import { HowItWorksSectionComponent } from './sections/how-it-works-section.component';
import { TestimonialsSectionComponent } from './sections/testimonials-section.component';
import { CallToActionSectionComponent } from './sections/call-to-action-section.component';

/**
 * HomePage
 * 
 * Main container for the Home screen.
 * Assembles all home sections in the correct order.
 * Acts as a composition layer - no business logic.
 */
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    FeaturesSectionComponent,
    HowItWorksSectionComponent,
    TestimonialsSectionComponent,
    CallToActionSectionComponent,
  ],
  template: `
    <div class="min-h-screen bg-[var(--color-background)]">
      <!-- Hero Section: Primary landing content with main CTA -->
      <app-hero-section />
      
      <!-- Features Section: Showcase key features in a grid layout -->
      <app-features-section />
      
      <!-- How It Works Section: Step-by-step process explanation -->
      <app-how-it-works-section />
      
      <!-- Testimonials Section: Social proof and user feedback -->
      <app-testimonials-section />
      
      <!-- Call To Action Section: Final conversion point -->
      <app-call-to-action-section />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {}
