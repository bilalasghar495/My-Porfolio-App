import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeroSectionComponent } from './sections/hero-section/hero-section.component';
import { FeaturesSectionComponent } from './sections/features-section/features-section.component';
import { JourneySectionComponent } from './sections/journey-section/journey-section.component';
import { BenefitsSectionComponent } from './sections/benefits-section/benefits-section.component';
import { HowItWorksSectionComponent } from './sections/how-it-works-section/how-it-works-section.component';
import { TestimonialsSectionComponent } from './sections/testimonials-section/testimonials-section.component';
import { CallToActionSectionComponent } from './sections/call-to-action-section/call-to-action-section.component';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroSectionComponent,
    FeaturesSectionComponent,
    JourneySectionComponent,
    BenefitsSectionComponent,
    HowItWorksSectionComponent,
    TestimonialsSectionComponent,
    CallToActionSectionComponent
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomePage {}
