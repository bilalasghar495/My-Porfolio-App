# Design System Documentation

## Overview

This is a **dark-first design system** built with Tailwind CSS v4 for an Angular 17+ portfolio application. The system provides a comprehensive set of design tokens and utilities to ensure visual consistency across the entire application.

---

## 🎨 Color System

### Primary (Angular Red)
The main brand color used for CTAs, links, and primary actions.

```css
--color-primary: #DD0031
--color-primary-50 to --color-primary-900 (full scale)
```

**Usage:**
```css
background-color: var(--color-primary);
color: var(--color-primary-400);
```

### Background (Near-black / Charcoal)
Dark backgrounds for the main application surfaces.

```css
--color-background: #0A0A0A           /* Main background */
--color-background-elevated: #121212  /* Cards, elevated surfaces */
--color-background-overlay: #1A1A1A   /* Modals, dropdowns */
```

### Surface (Cards & Containers)
Used for cards, panels, and container backgrounds.

```css
--color-surface: #1E1E1E
--color-surface-light: #2A2A2A
--color-surface-lighter: #363636
```

### Text Hierarchy
Clear text hierarchy for readability.

```css
--color-text-primary: #FFFFFF     /* Headings, important text */
--color-text-secondary: #B3B3B3   /* Body text */
--color-text-tertiary: #808080    /* Helper text */
--color-text-disabled: #4D4D4D    /* Disabled state */
```

### Accent (Highlights & CTAs)
Used sparingly for highlights and special emphasis.

```css
--color-accent: #00D4FF
--color-accent-light: #33DDFF
--color-accent-dark: #00A8CC
```

### Semantic Colors
Standard semantic colors for feedback.

```css
--color-success: #10B981
--color-warning: #F59E0B
--color-error: #EF4444
--color-info: #3B82F6
```

---

## 📝 Typography

### Font Family
The system uses **Inter** as the primary font with system fallbacks.

```css
--font-sans: 'Inter', system-ui, -apple-system, sans-serif
--font-mono: 'Fira Code', 'Courier New', monospace
```

### Font Sizes

#### Display Sizes (Hero sections, landing pages)
```css
--font-size-display-lg: 4rem      /* 64px */
--font-size-display-md: 3rem      /* 48px */
--font-size-display-sm: 2.5rem    /* 40px */
```

#### Heading Sizes
```css
--font-size-h1: 2rem              /* 32px */
--font-size-h2: 1.5rem            /* 24px */
--font-size-h3: 1.25rem           /* 20px */
--font-size-h4: 1.125rem          /* 18px */
```

#### Body Sizes
```css
--font-size-body-lg: 1.125rem     /* 18px */
--font-size-body: 1rem            /* 16px */
--font-size-body-sm: 0.875rem    /* 14px */
--font-size-caption: 0.75rem      /* 12px */
```

**Usage:**
```html
<h1>This uses display-md automatically</h1>
<p>This uses body size automatically</p>

<!-- Or use variables -->
<div style="font-size: var(--font-size-h2)">Custom heading</div>
```

---

## 📏 Spacing Scale

Consistent spacing system based on a 4px base unit.

```css
--spacing-0_5: 0.125rem   /* 2px */
--spacing-1: 0.25rem      /* 4px */
--spacing-1_5: 0.375rem   /* 6px */
--spacing-2: 0.5rem       /* 8px */
--spacing-3: 0.75rem      /* 12px */
--spacing-4: 1rem         /* 16px */
--spacing-5: 1.25rem      /* 20px */
--spacing-6: 1.5rem       /* 24px */
--spacing-8: 2rem         /* 32px */
--spacing-10: 2.5rem      /* 40px */
--spacing-12: 3rem        /* 48px */
--spacing-16: 4rem        /* 64px */
--spacing-20: 5rem        /* 80px */
--spacing-24: 6rem        /* 96px */
--spacing-32: 8rem        /* 128px */
```

**Usage:**
```css
padding: var(--spacing-4);
margin-bottom: var(--spacing-6);
gap: var(--spacing-3);
```

---

## 🔲 Border Radius

Soft, modern rounded corners.

```css
--radius-sm: 0.25rem       /* 4px */
--radius-DEFAULT: 0.5rem   /* 8px */
--radius-md: 0.75rem       /* 12px */
--radius-lg: 1rem          /* 16px */
--radius-xl: 1.5rem        /* 24px */
--radius-2xl: 2rem         /* 32px */

/* Aliases for common use cases */
--radius-card: 0.75rem     /* 12px - for cards/containers */
--radius-button: 0.5rem    /* 8px - for buttons */
```

**Usage:**
```css
border-radius: var(--radius-card);
```

---

## 🌑 Box Shadows

Soft, subtle shadows that work well with dark backgrounds.

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.3)
--shadow-DEFAULT: 0 2px 4px 0 rgba(0, 0, 0, 0.4)
--shadow-md: 0 4px 8px 0 rgba(0, 0, 0, 0.5)
--shadow-lg: 0 8px 16px 0 rgba(0, 0, 0, 0.6)
--shadow-xl: 0 12px 24px 0 rgba(0, 0, 0, 0.7)
--shadow-2xl: 0 24px 48px 0 rgba(0, 0, 0, 0.8)

/* Aliases for common use cases */
--shadow-card: 0 4px 12px 0 rgba(0, 0, 0, 0.5)
--shadow-elevated: 0 8px 24px 0 rgba(0, 0, 0, 0.6)
```

**Usage:**
```css
box-shadow: var(--shadow-card);
```

---

## ⚡ Animations & Transitions

Subtle, fast, modern animations that respect `prefers-reduced-motion`.

### Transition Durations
```css
--transition-quick: 150ms
--transition-normal: 250ms
--transition-slow: 350ms
```

### Animation Presets
```css
--animate-fade-in: fadeIn 0.3s ease-in-out
--animate-slide-up: slideUp 0.3s ease-out
--animate-slide-down: slideDown 0.3s ease-out
--animate-scale-in: scaleIn 0.2s ease-out
```

**Usage:**
```css
/* Transitions */
transition: all var(--transition-quick) ease;

/* Animations */
animation: var(--animate-fade-in);
```

---

## 🛠️ Utility Classes

Pre-built utility classes for common patterns.

### Card Patterns
```css
.card              /* Standard card with shadow and padding */
.card-elevated     /* Elevated card with stronger shadow */
```

### Effects
```css
.glass             /* Glass morphism effect */
```

### Gradients
```css
.text-gradient-primary    /* Primary color gradient text */
.text-gradient-accent     /* Accent color gradient text */
```

### Container
```css
.container-custom  /* Responsive container with max-width */
```

**Usage Example:**
```html
<div class="card">
  <h3>Card Title</h3>
  <p>Card content here.</p>
</div>

<h1 class="text-gradient-primary">Gradient Heading</h1>

<div class="glass">Glass panel content</div>
```

---

## 📱 Responsive Design

The design system is mobile-first. Use standard Tailwind breakpoints if needed (though not heavily configured in this base setup):

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## ♿ Accessibility

### Focus States
All interactive elements have visible focus rings:
```css
*:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

### Reduced Motion
Animations are automatically reduced for users who prefer less motion:
```css
@media (prefers-reduced-motion: reduce) {
  /* All animations and transitions are minimized */
}
```

### Color Contrast
All text colors meet WCAG AA standards for contrast against their backgrounds.

---

## 🎯 Best Practices

### DO ✅
- **Always use CSS variables** for colors, spacing, and design tokens
- **Use semantic color names** (e.g., `--color-text-secondary` instead of hex codes)
- **Keep components simple** and single-purpose
- **Respect the spacing scale** - never use arbitrary values
- **Use the provided utility classes** when available

### DON'T ❌
- **Never hardcode colors, spacing, or other values**
- **Don't create new arbitrary values** outside the design system
- **Don't override focus styles** without ensuring accessibility
- **Don't add animations without respecting prefers-reduced-motion**
- **Don't create inline styles** when utility classes exist

---

## 🚀 Quick Start

### Using in Angular Components

```typescript
@Component({
  selector: 'app-example',
  template: `
    <div class="card">
      <h2>Example Component</h2>
      <p>This uses the design system automatically.</p>
    </div>
  `,
  styles: [`
    .custom-element {
      background-color: var(--color-surface);
      padding: var(--spacing-4);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-card);
      transition: all var(--transition-quick) ease;
    }

    .custom-element:hover {
      box-shadow: var(--shadow-elevated);
    }
  `]
})
export class ExampleComponent {}
```

### Using in Templates

```html
<!-- Using utility classes -->
<div class="card">Content</div>

<!-- Using inline styles with CSS variables -->
<div [style.color]="'var(--color-text-secondary)'">
  Secondary text
</div>

<!-- Gradient text -->
<h1 class="text-gradient-primary">Gradient Heading</h1>
```

---

## 📦 Files Modified

1. **`src/styles.css`** - Global styles and design system configuration
2. **`src/index.html`** - Dark mode class and font loading
3. **`postcss.config.js`** - PostCSS configuration for Tailwind v4
4. **`package.json`** - Tailwind CSS and dependencies

---

## 🔄 Future Components

When creating new components:
1. Use the design tokens from this system
2. Keep components consistent with the dark theme
3. Ensure accessibility (focus states, contrast, reduced motion)
4. Document any new patterns or variations

---

## 📚 Resources

- **Tailwind CSS v4 Docs**: https://tailwindcss.com/docs
- **Inter Font**: https://fonts.google.com/specimen/Inter
- **Angular Styling**: https://angular.dev/guide/components/styling

---

**Version**: 1.0.0  
**Last Updated**: January 2026
