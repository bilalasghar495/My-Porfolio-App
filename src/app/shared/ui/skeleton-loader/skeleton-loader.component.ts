import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * SkeletonLoaderComponent
 * 
 * A loading placeholder component that displays an animated shimmer effect.
 * Used to indicate content is loading while maintaining layout structure.
 * 
 * @example
 * ```html
 * <!-- Default skeleton (full width, 16px height) -->
 * <app-skeleton-loader></app-skeleton-loader>
 * 
 * <!-- Custom height -->
 * <app-skeleton-loader height="120px"></app-skeleton-loader>
 * 
 * <!-- Custom width and height for avatar -->
 * <app-skeleton-loader width="64px" height="64px"></app-skeleton-loader>
 * 
 * <!-- Multiple skeletons for content loading -->
 * <div class="space-y-3">
 *   <app-skeleton-loader height="24px" width="40%"></app-skeleton-loader>
 *   <app-skeleton-loader height="16px"></app-skeleton-loader>
 *   <app-skeleton-loader height="16px" width="80%"></app-skeleton-loader>
 * </div>
 * 
 * <!-- Card with skeleton content -->
 * <app-card>
 *   <div class="flex gap-4">
 *     <app-skeleton-loader width="48px" height="48px"></app-skeleton-loader>
 *     <div class="flex-1 space-y-2">
 *       <app-skeleton-loader height="20px" width="60%"></app-skeleton-loader>
 *       <app-skeleton-loader height="16px"></app-skeleton-loader>
 *     </div>
 *   </div>
 * </app-card>
 * ```
 */
@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton-loader.component.html',
  styleUrls: ['./skeleton-loader.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonLoaderComponent {
  /**
   * Width of the skeleton
   * Can be any valid CSS width value (px, %, rem, etc.)
   * Default: '100%' (full width of parent container)
   */
  width = input<string>('100%');

  /**
   * Height of the skeleton
   * Can be any valid CSS height value (px, %, rem, etc.)
   * Default: '16px' (matches body text line height)
   */
  height = input<string>('16px');

  /**
   * Returns inline styles for the skeleton dimensions
   */
  get skeletonStyles(): { [key: string]: string } {
    return {
      width: this.width(),
      height: this.height(),
    };
  }
}
