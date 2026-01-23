import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * ButtonComponent
 * 
 * A reusable, accessible button component with multiple variants and sizes.
 * Uses the global design system for consistent styling.
 * 
 * @example
 * ```html
 * <!-- Primary button (default) -->
 * <app-button>Click Me</app-button>
 * 
 * <!-- Secondary button with large size -->
 * <app-button variant="secondary" size="lg">
 *   Large Secondary
 * </app-button>
 * 
 * <!-- Ghost button with disabled state -->
 * <app-button variant="ghost" [disabled]="true">
 *   Disabled Ghost
 * </app-button>
 * 
 * <!-- Small primary button -->
 * <app-button size="sm">Small Button</app-button>
 * ```
 */
@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  /**
   * Visual variant of the button
   * - primary: Solid primary color background (default)
   * - secondary: Outlined style with transparent background
   * - ghost: Minimal style with no border, transparent background
   */
  variant = input<'primary' | 'secondary' | 'ghost'>('primary');

  /**
   * Size of the button
   * - sm: Small size (12px padding, 14px text)
   * - md: Medium size (16px padding, 16px text) - default
   * - lg: Large size (20px padding, 18px text)
   */
  size = input<'sm' | 'md' | 'lg'>('md');

  /**
   * Disabled state of the button
   * When true, button is not interactive and appears disabled
   */
  disabled = input<boolean>(false);

  /**
   * Returns the CSS classes for the button based on variant and size
   */
  get buttonClasses(): string {
    const baseClasses = [
      // Base button styles
      'inline-flex',
      'items-center',
      'justify-center',
      'font-medium',
      'transition-all',
      'cursor-pointer',
      'border',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'focus:ring-offset-[var(--color-background)]',
    ];

    // Size-specific styles
    const sizeClasses = {
      sm: ['px-3', 'py-1.5', 'text-sm', 'rounded-[var(--radius-sm)]'],
      md: ['px-4', 'py-2', 'text-base', 'rounded-[var(--radius-button)]'],
      lg: ['px-5', 'py-2.5', 'text-lg', 'rounded-[var(--radius-md)]'],
    };

    // Variant-specific styles
    const variantClasses = {
      primary: [
        'bg-[var(--color-primary)]',
        'text-[var(--color-text-primary)]',
        'border-[var(--color-primary)]',
        'hover:bg-[var(--color-primary-600)]',
        'hover:border-[var(--color-primary-600)]',
        'focus:ring-[var(--color-primary)]',
        'active:bg-[var(--color-primary-700)]',
      ],
      secondary: [
        'bg-transparent',
        'text-[var(--color-primary)]',
        'border-[var(--color-primary)]',
        'hover:bg-[var(--color-primary)]',
        'hover:text-[var(--color-text-primary)]',
        'focus:ring-[var(--color-primary)]',
      ],
      ghost: [
        'bg-transparent',
        'text-[var(--color-text-secondary)]',
        'border-transparent',
        'hover:bg-[var(--color-surface)]',
        'hover:text-[var(--color-text-primary)]',
        'focus:ring-[var(--color-surface-light)]',
      ],
    };

    // Disabled state styles (overrides variant styles)
    const disabledClasses = this.disabled()
      ? [
          'opacity-50',
          'cursor-not-allowed',
          '!bg-[var(--color-surface)]',
          '!text-[var(--color-text-disabled)]',
          '!border-[var(--color-surface-light)]',
          'pointer-events-none',
        ]
      : [];

    return [
      ...baseClasses,
      ...sizeClasses[this.size()],
      ...variantClasses[this.variant()],
      ...disabledClasses,
    ].join(' ');
  }
}
