import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-filter',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './template-filter.component.html',
  styleUrls: ['./template-filter.component.scss']
})
export class TemplateFilterComponent {
  @Input() selectedCategory: string = 'All';
  @Output() categorySelected = new EventEmitter<string>();

  readonly categories: string[] = ['All', 'Dashboard', 'Landing', 'Business'];

  /**
   * Handles category selection and emits event
   */
  onCategorySelect(category: string): void {
    this.categorySelected.emit(category);
  }

  /**
   * Returns dynamic CSS classes based on selection state
   */
  getButtonClasses(category: string): string {
    const baseClasses = [
      'px-6',
      'py-3',
      'text-base',
      'font-semibold',
      'rounded-button',
      'transition-all',
      'duration-fast',
      'cursor-pointer',
      'active:scale-95'
    ];

    // Active state styling
    const activeClasses = this.selectedCategory === category
      ? [
          'bg-primary',
          'text-white',
          'shadow-button',
          'hover:bg-primary-light'
        ]
      : [
          'bg-surface',
          'text-text-primary',
          'border',
          'border-border',
          'hover:bg-surface-light',
          'hover:border-border-light'
        ];

    return [...baseClasses, ...activeClasses].join(' ');
  }
}
