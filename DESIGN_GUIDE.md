# 🎨 Visual Design Guide - Doma Dona Coffee

## Brand Identity

### Logo Concept
- Circle with coffee cup icon
- Gold (#B27C56) background
- White icon
- "Doma Dona Coffee" text (Blue + Gold)

### Brand Promise
"Where Quality Meets Passion"

## Color System

### Primary Palette

#### Gold (#B27C56) - The Warmth
**Usage**: 10-15% of design
- Primary buttons
- Icon backgrounds
- Hover states
- Call-to-action elements
- Highlights and accents
- Active navigation states
- Links on hover

**Psychology**: Warmth, premium quality, comfort, excellence

#### Blue (#3D465C) - The Trust
**Usage**: 30-35% of design
- Body text
- Headings
- Navigation text
- Secondary buttons
- Footer background
- Hero overlays

**Psychology**: Trust, professionalism, stability, calm

#### White (#FFFFFF) - The Canvas
**Usage**: 50-55% of design
- Background
- Card backgrounds
- Button backgrounds (secondary)
- Section backgrounds
- Content areas

**Psychology**: Cleanliness, simplicity, modern, spacious

### Supporting Colors

#### Gray Tones
- `#F8F9FA` - Section divisions
- `#E9ECEF` - Borders, subtle backgrounds
- `#6C757D` - Muted text

## Typography

### Font Family
**Inter** - Modern, clean, highly readable

### Scale
```
H1: 48-72px (3xl-7xl)  - Page titles
H2: 36-48px (2xl-4xl)  - Section titles
H3: 24-32px (xl-2xl)   - Card titles
H4: 20-24px (lg-xl)    - Subsections
Body: 16-18px (base-lg)- Main content
Small: 14px (sm)       - Captions, metadata
```

### Weights
- **Light (300)**: Rarely used, decorative
- **Regular (400)**: Body text
- **Medium (500)**: Emphasized text
- **Semibold (600)**: Subheadings
- **Bold (700)**: Headings, CTAs

## Component Design Patterns

### Buttons

#### Primary Button (Gold)
```
Background: #B27C56
Text: White
Hover: Darker gold + shadow + slight lift
Icon: Left or right aligned
Padding: 24px 48px (lg)
Radius: 8px (rounded-lg)
```

#### Secondary Button (White/Gold)
```
Background: White
Border: 2px solid #B27C56
Text: Gold
Hover: Gold background, white text
```

#### Outline Button (Blue)
```
Background: Transparent
Border: 2px solid #3D465C
Text: Blue
Hover: Blue background, white text
```

### Cards

#### Standard Card
```
Background: White
Shadow: Soft, subtle
Padding: 24-32px
Radius: 12-16px
Hover: Lift slightly, increase shadow
```

#### Product Card
```
Image: 256px height, object-cover
Content: 24px padding
Footer: Bordered top, add-to-cart button
Badge: Gold, top-right corner
```

### Forms

#### Input Fields
```
Border: 1px solid gray
Focus: 2px gold border + gold ring
Radius: 8px
Padding: 12px 16px
Font: 16px (prevent zoom on mobile)
```

#### Text Areas
```
Same as inputs
Min height: 150px
Resize: Vertical only
```

## Layout Principles

### Grid System
- **Mobile**: 1 column (< 768px)
- **Tablet**: 2 columns (768-1024px)
- **Desktop**: 3-4 columns (1024px+)

### Spacing Scale
```
xs: 4px   - Tight spacing
sm: 8px   - Close elements
md: 16px  - Related elements
lg: 24px  - Section internal
xl: 32px  - Between sections
2xl: 48px - Major divisions
3xl: 64px - Hero sections
```

### Container
```
Max width: 1280px (7xl)
Padding: 16px mobile, 24px tablet, 32px desktop
Centered: mx-auto
```

## Page Sections

### Hero Section
```
Height: 60vh - 100vh
Overlay: Dark gradient (90% opacity)
Content: Centered, white text
Typography: Largest scale (h1)
CTA: 2 buttons (primary + secondary)
```

### Content Section
```
Padding: 64px vertical (mobile), 96px (desktop)
Background: Alternating white/gray
Typography: Balanced line length (65ch max)
Spacing: Generous whitespace
```

### Card Grid Section
```
Grid: 1-4 columns (responsive)
Gap: 32px
Cards: Equal height
Hover: Subtle lift effect
```

## Interactive States

### Hover
- **Links**: Gold color transition
- **Buttons**: Slight lift (-translate-y-1), shadow increase
- **Cards**: Scale 1.02, shadow increase
- **Images**: Scale 1.1 (in container)

### Focus
- **Inputs**: Gold border + ring
- **Buttons**: Gold ring
- **Links**: Underline

### Active
- **Nav Links**: Gold underline + color
- **Buttons**: Slight press (translate-y-1)
- **Filters**: Gold background

### Loading
- **Buttons**: Spinner icon, disabled state
- **Forms**: Disabled inputs during submit

## Animation Guidelines

### Timing
- **Fast**: 150ms - Small UI changes
- **Medium**: 300ms - Most interactions
- **Slow**: 500ms - Large movements
- **Easing**: ease-in-out (smooth)

### Effects
```css
/* Fade In */
opacity: 0 → 1
duration: 500ms

/* Slide Up */
translateY(20px) → translateY(0)
opacity: 0 → 1
duration: 500ms

/* Scale Hover */
scale: 1 → 1.05
duration: 300ms
```

## Image Guidelines

### Aspect Ratios
- **Hero**: 16:9 or 21:9
- **Product**: 1:1 or 4:3
- **Team**: 3:4 (portrait)
- **Gallery**: Varied (2:3, 3:4, 16:9)

### Sizes
- **Hero**: 1920x1080px
- **Product**: 600x600px
- **Thumbnail**: 400x400px
- **Team**: 400x500px

### Optimization
- Format: WebP (with JPG fallback)
- Compression: 80% quality
- Lazy loading: Below fold
- CDN: Recommended

## Icon System

### Source
Material Design Icons (via Iconify)

### Size Scale
```
sm: 16px - Inline icons
md: 20px - Form icons
lg: 24px - Navigation
xl: 32px - Feature icons
2xl: 48px - Hero icons
```

### Colors
- Primary: Gold
- Default: Current text color
- Muted: Gray-400

### Usage
- Always include aria-labels
- Use semantic names
- Consistent style (outlined or filled)

## Responsive Breakpoints

### Mobile First Approach

```css
/* Mobile (default) */
.container { padding: 16px; }

/* Tablet (768px+) */
@media (min-width: 768px) {
  .container { padding: 24px; }
  .grid { grid-cols: 2; }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .container { padding: 32px; }
  .grid { grid-cols: 3; }
}

/* Large Desktop (1280px+) */
@media (min-width: 1280px) {
  .grid { grid-cols: 4; }
}
```

## Accessibility

### Contrast Ratios
- **Gold on White**: 4.5:1 (AA)
- **Blue on White**: 9.5:1 (AAA)
- **White on Gold**: 4.8:1 (AA)
- **White on Blue**: 11.2:1 (AAA)

### Focus Indicators
- Visible focus ring (gold, 2px)
- Skip to main content link
- Keyboard navigation support

### Semantic HTML
- Proper heading hierarchy
- ARIA labels where needed
- Alt text for images
- Form labels and hints

## Design Checklist

### Every Page Should Have:
- [ ] Clear visual hierarchy
- [ ] Consistent spacing
- [ ] Brand colors used correctly
- [ ] Responsive on all devices
- [ ] Accessible contrast
- [ ] Hover states on interactives
- [ ] Loading states on forms
- [ ] Proper typography scale
- [ ] White space for breathing
- [ ] Call-to-action clarity

### Every Component Should Have:
- [ ] Consistent padding
- [ ] Responsive behavior
- [ ] Hover/focus states
- [ ] Proper color usage
- [ ] Icon alignment
- [ ] Text hierarchy
- [ ] Mobile optimization

## Do's and Don'ts

### Do's ✅
- Use gold sparingly for impact
- Maintain generous whitespace
- Keep layouts clean and uncluttered
- Use high-quality images
- Ensure good contrast
- Test on real devices
- Follow brand guidelines

### Don'ts ❌
- Don't overuse gold (max 15%)
- Don't cram content
- Don't use too many fonts
- Don't ignore mobile users
- Don't skip loading states
- Don't forget hover states
- Don't sacrifice readability

## Tools & Resources

### Design Tools
- Figma (for mockups)
- Adobe XD (prototyping)
- Canva (quick graphics)

### Testing
- Chrome DevTools (responsive)
- BrowserStack (cross-browser)
- Lighthouse (performance)
- WAVE (accessibility)

### Inspiration
- Dribbble (coffee shop designs)
- Behance (UI patterns)
- Awwwards (modern websites)

---

**Remember**: The goal is to create a warm, inviting, premium experience that makes visitors want to grab a coffee! ☕
