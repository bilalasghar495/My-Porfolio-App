import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './badge.component.html',
  styleUrls: ['./badge.component.scss']
})
export class BadgeComponent {
  @Input() variant: 'default' | 'success' | 'warning' = 'default';

  get badgeClasses(): string {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'px-3',
      'py-1',
      'text-xs',
      'font-semibold',
      'rounded-tag',
      'whitespace-nowrap'
    ];

    // Variant-specific classes
    const variantClasses = this.getVariantClasses();

    return [...baseClasses, ...variantClasses].join(' ');
  }

  /**
   * Returns CSS classes for the selected variant
   */
  private getVariantClasses(): string[] {
    switch (this.variant) {
      case 'default':
        return [
          'bg-surface',
          'text-text-secondary',
          'border',
          'border-border'
        ];
      case 'success':
        return [
          'bg-accent/10',
          'text-accent-light',
          'border',
          'border-accent/30'
        ];
      case 'warning':
        return [
          'bg-primary/10',
          'text-primary-light',
          'border',
          'border-primary/30'
        ];
      default:
        return [];
    }
  }
}
