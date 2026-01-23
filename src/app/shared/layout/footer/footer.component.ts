import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * FooterComponent
 * 
 * Simple, minimal footer component for the application.
 * Provides a consistent bottom section with copyright and link placeholders.
 * 
 * Structure:
 * - Centered content area
 * - Copyright text
 * - Placeholder for social/footer links
 * 
 * Usage:
 * <app-footer />
 * 
 * Note: Actual footer content and links should be added later
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  /**
   * Current year for copyright notice
   * Dynamically calculated to always show current year
   */
  readonly currentYear = new Date().getFullYear();
}
