import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ButtonComponent } from '@app/shared/ui';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-hero-section',
  imports: [ButtonComponent, ScrollRevealDirective],
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSectionComponent {}
