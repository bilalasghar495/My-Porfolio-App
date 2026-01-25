import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ButtonComponent } from '@app/shared/ui';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-call-to-action-section',
  imports: [ButtonComponent, ScrollRevealDirective],
  templateUrl: './call-to-action-section.component.html',
  styleUrls: ['./call-to-action-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CallToActionSectionComponent {}
