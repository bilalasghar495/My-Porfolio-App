import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * BadgeComponent
 * 
 * A small label component for displaying status, categories, or tags.
 * Compact and readable with semantic color variants.
 * 
 * @example
 * ```html
 * <!-- Default badge -->
 * <app-badge>New</app-badge>
 * 
 * <!-- Success badge -->
 * <app-badge variant="success">Active</app-badge>
 * 
 * <!-- Warning badge -->
 * <app-badge variant="warning">Pending</app-badge>
 * 
 * <!-- Multiple badges in a row -->
 * <div class="flex gap-2">
 *   <app-badge>Angular</app-badge>
 *   <app-badge variant="success">TypeScript</app-badge>
 *   <app-badge variant="warning">In Progress</app-badge>
 * </div>
 * ```
 */
@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  /**
   * Visual variant of the badge
   * - default: Neutral gray color for general labels
   * - success: Green color for positive states (active, completed, verified)
   * - warning: Orange color for attention states (pending, in-progress, caution)
   */
  variant = input<'default' | 'success' | 'warning'>('default');

  /**
   * Returns the CSS classes for the badge based on variant
   */
  get badgeClasses(): string {
    const baseClasses = [
      // Base badge structure
      'inline-flex',
      'items-center',
      'justify-center',
      
      // Size and spacing (from design system)
      'px-2.5',
      'py-1',
      
      // Typography (from design system)
      'text-xs',
      'font-medium',
      'leading-none',
      
      // Border radius (from design system)
      'rounded-[var(--radius-sm)]',
      
      // Smooth transitions
      'transition-colors',
      'duration-[var(--transition-quick)]',
    ];

    // Variant-specific styles (using semantic colors from design system)
    const variantClasses = {
      default: [
        'bg-[var(--color-surface)]',
        'text-[var(--color-text-secondary)]',
        'border',
        'border-[var(--color-surface-light)]',
      ],
      success: [
        // Success color with reduced opacity for background
        'bg-[color-mix(in_srgb,var(--color-success)_15%,transparent)]',
        'text-[var(--color-success)]',
        'border',
        'border-[color-mix(in_srgb,var(--color-success)_30%,transparent)]',
      ],
      warning: [
        // Warning color with reduced opacity for background
        'bg-[color-mix(in_srgb,var(--color-warning)_15%,transparent)]',
        'text-[var(--color-warning)]',
        'border',
        'border-[color-mix(in_srgb,var(--color-warning)_30%,transparent)]',
      ],
    };

    return [...baseClasses, ...variantClasses[this.variant()]].join(' ');
  }
}
