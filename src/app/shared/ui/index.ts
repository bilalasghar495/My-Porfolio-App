/**
 * UI Components - Shared presentational components
 * 
 * This barrel file exports all reusable UI components from the shared/ui directory.
 * These components are purely presentational with no business logic.
 * 
 * Usage:
 * import { ButtonComponent, CardComponent } from '@app/shared/ui';
 */

// Button component - Interactive buttons with variants and sizes
export { ButtonComponent } from './button/button.component';

// Card component - Container for displaying content
export { CardComponent } from './card/card.component';

// Badge component - Small labels for tags and status indicators
export { BadgeComponent } from './badge/badge.component';

// Skeleton Loader component - Loading placeholders with shimmer effect
export { SkeletonLoaderComponent } from './skeleton-loader/skeleton-loader.component';
