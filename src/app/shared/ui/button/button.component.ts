import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'ghost' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  get buttonClasses(): string {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-semibold',
      'rounded-button',
      'transition-all',
      'duration-fast',
      'focus-visible:outline-none',
      'focus-visible:ring-2',
      'focus-visible:ring-primary',
      'focus-visible:ring-offset-2',
      'focus-visible:ring-offset-background'
    ];

    const variantClasses = this.getVariantClasses();
    const sizeClasses = this.getSizeClasses();
    const disabledClasses = this.disabled
      ? ['opacity-50', 'cursor-not-allowed', 'pointer-events-none']
      : ['cursor-pointer', 'active:scale-95'];

    return [...baseClasses, ...variantClasses, ...sizeClasses, ...disabledClasses].join(' ');
  }

  private getVariantClasses(): string[] {
    switch (this.variant) {
      case 'primary':
        return [
          'bg-primary',
          'text-white',
          'shadow-button',
          'hover:bg-primary-light',
          'hover:shadow-lg'
        ];
      case 'secondary':
        return [
          'bg-surface',
          'text-text-primary',
          'border',
          'border-border',
          'hover:bg-surface-light',
          'hover:border-border-light'
        ];
      case 'ghost':
        return [
          'bg-transparent',
          'text-text-primary',
          'hover:bg-surface',
          'hover:text-primary'
        ];
      default:
        return [];
    }
  }

  private getSizeClasses(): string[] {
    switch (this.size) {
      case 'sm':
        return ['px-4', 'py-2', 'text-sm'];
      case 'md':
        return ['px-6', 'py-3', 'text-base'];
      case 'lg':
        return ['px-8', 'py-4', 'text-lg'];
      default:
        return [];
    }
  }
}
