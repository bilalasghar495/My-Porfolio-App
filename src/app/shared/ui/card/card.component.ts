import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
  @Input() hoverable = false;

  get cardClasses(): string {
    const baseClasses = [
      'bg-background-card',
      'rounded-card',
      'p-6',
      'shadow-card',
      'border',
      'border-border'
    ];

    // Add hover effects if hoverable is enabled
    const hoverClasses = this.hoverable
      ? [
          'transition-all',
          'duration-smooth',
          'hover:shadow-elevated',
          'hover:border-border-light',
          'hover:-translate-y-1',
          'cursor-pointer'
        ]
      : [];

    return [...baseClasses, ...hoverClasses].join(' ');
  }
}
