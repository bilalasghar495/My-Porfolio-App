import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * PageWrapperComponent
 * 
 * Reusable wrapper component for page content.
 * Provides consistent padding, max-width, and vertical spacing
 * across all pages in the application.
 * 
 * Purpose:
 * - Centralizes page layout logic
 * - Ensures consistent spacing and width constraints
 * - Reduces layout code duplication
 * 
 * Usage:
 * <app-page-wrapper>
 *   <h1>Page Title</h1>
 *   <p>Page content goes here</p>
 * </app-page-wrapper>
 * 
 * The component uses <ng-content> to project any content passed to it
 */
@Component({
  selector: 'app-page-wrapper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-wrapper.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PageWrapperComponent {}
