/**
 * UI Components Barrel Export
 * 
 * Central export point for all reusable UI components.
 * Import UI components from this file for cleaner imports throughout the app.
 * 
 * @example
 * ```typescript
 * // Instead of multiple imports:
 * // import { ButtonComponent } from './shared/ui/button/button.component';
 * // import { CardComponent } from './shared/ui/card/card.component';
 * 
 * // Use barrel export:
 * import { ButtonComponent, CardComponent } from './shared/ui';
 * ```
 */

export { ButtonComponent } from './button/button.component';
export { CardComponent } from './card/card.component';
export { BadgeComponent } from './badge/badge.component';
export { SkeletonLoaderComponent } from './skeleton-loader/skeleton-loader.component';
