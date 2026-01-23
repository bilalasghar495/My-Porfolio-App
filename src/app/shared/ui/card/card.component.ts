import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * CardComponent
 * 
 * A container component for grouping content with a consistent card style.
 * Uses the global design system for shadows, borders, and spacing.
 * 
 * @example
 * ```html
 * <!-- Basic card -->
 * <app-card>
 *   <h3>Card Title</h3>
 *   <p>Card content goes here.</p>
 * </app-card>
 * 
 * <!-- Hoverable card (interactive) -->
 * <app-card [hoverable]="true">
 *   <h3>Interactive Card</h3>
 *   <p>This card has hover effects.</p>
 * </app-card>
 * 
 * <!-- Card with custom content -->
 * <app-card>
 *   <div class="flex items-center gap-4">
 *     <img src="..." alt="..." class="w-12 h-12 rounded-full" />
 *     <div>
 *       <h4>Title</h4>
 *       <p>Description</p>
 *     </div>
 *   </div>
 * </app-card>
 * ```
 */
@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  /**
   * When true, card has interactive hover effects
   * - Elevates shadow on hover
   * - Subtle scale transform
   * - Cursor pointer
   * 
   * Use this for cards that are clickable or represent interactive items
   */
  hoverable = input<boolean>(false);

  /**
   * Returns the CSS classes for the card based on hoverable state
   */
  get cardClasses(): string {
    const baseClasses = [
      // Base card structure
      'block',
      'w-full',
      
      // Background and surface styling (from design system)
      'bg-[var(--color-background-elevated)]',
      
      // Border styling
      'border',
      'border-[var(--color-surface-light)]',
      
      // Border radius (from design system)
      'rounded-[var(--radius-card)]',
      
      // Shadow (from design system)
      'shadow-[var(--shadow-card)]',
      
      // Padding (from design system spacing scale)
      'p-6',
      
      // Smooth transitions
      'transition-all',
      'duration-[var(--transition-quick)]',
    ];

    // Hoverable-specific styles
    const hoverableClasses = this.hoverable()
      ? [
          'cursor-pointer',
          'hover:shadow-[var(--shadow-elevated)]',
          'hover:border-[var(--color-surface-lighter)]',
          'hover:scale-[1.02]',
          'hover:-translate-y-0.5',
        ]
      : [];

    return [...baseClasses, ...hoverableClasses].join(' ');
  }
}
