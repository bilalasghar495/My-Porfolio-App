# Scroll Reveal Directive

A powerful and performant scroll animation directive that uses the Intersection Observer API to animate elements when they enter the viewport.

## Features

- ✅ Performance-optimized using Intersection Observer API
- ✅ Multiple animation types
- ✅ Customizable delays and thresholds
- ✅ Respects `prefers-reduced-motion` for accessibility
- ✅ Can animate once or repeat
- ✅ GPU-accelerated animations (transform, opacity)

## Usage

### Basic Usage

```typescript
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  // ...
  imports: [ScrollRevealDirective]
})
```

```html
<div appScrollReveal>
  Content that fades up when scrolling into view
</div>
```

### With Custom Animation

```html
<div appScrollReveal [animation]="'fade-right'">
  Slides in from the right
</div>
```

### With Delay

```html
<div appScrollReveal [animation]="'zoom-in'" [delay]="200">
  Zooms in with 200ms delay
</div>
```

### Staggered Animations in Lists

```html
@for (item of items; track item.id; let i = $index) {
  <div appScrollReveal [animation]="'fade-up'" [delay]="i * 100">
    {{ item.name }}
  </div>
}
```

## Animation Types

| Animation | Description |
|-----------|-------------|
| `fade-up` | Fades in while moving up (default) |
| `fade-down` | Fades in while moving down |
| `fade-left` | Fades in while moving from right to left |
| `fade-right` | Fades in while moving from left to right |
| `fade-in` | Simple fade in without movement |
| `zoom-in` | Scales up while fading in |
| `flip-up` | 3D flip effect from bottom |

## Options

### `animation` (string)
- **Type**: `'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'fade-in' | 'zoom-in' | 'flip-up'`
- **Default**: `'fade-up'`
- **Description**: The type of animation to apply

### `delay` (number)
- **Type**: `number` (milliseconds)
- **Default**: `0`
- **Description**: Delay before animation starts after element becomes visible

### `threshold` (number)
- **Type**: `number` (0-1)
- **Default**: `0.15`
- **Description**: Percentage of element that must be visible before triggering animation (0 = any pixel, 1 = entire element)

### `once` (boolean)
- **Type**: `boolean`
- **Default**: `true`
- **Description**: If true, animation only plays once. If false, animation plays every time element enters/leaves viewport

## Examples

### Hero Section with Staggered Elements

```html
<section>
  <h1 appScrollReveal [animation]="'fade-up'" [delay]="0">
    Main Headline
  </h1>
  <p appScrollReveal [animation]="'fade-up'" [delay]="100">
    Subheading text
  </p>
  <div appScrollReveal [animation]="'fade-up'" [delay]="200">
    <button>Call to Action</button>
  </div>
</section>
```

### Card Grid with Zoom Effect

```html
<div class="grid">
  @for (card of cards; track card.id; let i = $index) {
    <div appScrollReveal [animation]="'zoom-in'" [delay]="i * 80">
      <app-card [data]="card" />
    </div>
  }
</div>
```

### Timeline with Alternating Directions

```html
@for (item of timeline; track item.id; let i = $index) {
  <div appScrollReveal 
       [animation]="i % 2 === 0 ? 'fade-right' : 'fade-left'" 
       [delay]="100">
    {{ item.content }}
  </div>
}
```

## Accessibility

The directive automatically respects the user's motion preferences:
- When `prefers-reduced-motion: reduce` is set, animations are instantaneous
- Ensures accessible experience for users sensitive to motion

## Performance

- Uses Intersection Observer API for efficient scroll detection
- Only animates GPU-accelerated properties (transform, opacity)
- Automatic cleanup on component destroy
- No performance impact when elements are not in viewport

## Browser Support

Works in all modern browsers that support Intersection Observer:
- Chrome 51+
- Firefox 55+
- Safari 12.1+
- Edge 15+
