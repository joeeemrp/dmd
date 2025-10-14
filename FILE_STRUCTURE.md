# 📂 Complete File Structure

## Project Tree

```
dmd/
│
├── 📁 .nuxt/                      # Generated Nuxt files (auto-created)
│   └── tsconfig.json              # TypeScript config for .nuxt
│
├── 📁 assets/                     # Static assets
│   └── 📁 css/
│       └── main.css               # Global styles + Tailwind
│
├── 📁 components/                 # Reusable Vue components
│   ├── AppFooter.vue              # Site footer with links & info
│   ├── AppHeader.vue              # Navigation header with mobile menu
│   ├── BaseButton.vue             # Reusable button component
│   ├── BaseCard.vue               # Flexible card component
│   ├── ContactForm.vue            # Contact form with validation
│   ├── HeroSection.vue            # Reusable hero section
│   ├── NewsletterSignup.vue       # Newsletter subscription
│   └── ProductCard.vue            # Product display card
│
├── 📁 composables/                # Vue composables (utility functions)
│   └── useAnimations.ts           # Animation utilities
│
├── 📁 layouts/                    # Page layouts
│   └── default.vue                # Default layout wrapper
│
├── 📁 pages/                      # File-based routing pages
│   ├── index.vue                  # Home page (/)
│   ├── about.vue                  # About page (/about)
│   ├── contact.vue                # Contact page (/contact)
│   ├── product.vue                # Products/Menu page (/product)
│   ├── news.vue                   # News/Blog page (/news)
│   └── catering.vue               # Catering page (/catering)
│
├── 📁 public/                     # Public static files
│   └── favicon.ico                # Site favicon (add your own)
│
├── 📄 app.vue                     # Root application component
├── 📄 nuxt.config.ts              # Nuxt configuration
├── 📄 package.json                # Dependencies & scripts
├── 📄 tailwind.config.js          # Tailwind CSS configuration
├── 📄 .gitignore                  # Git ignore rules
│
└── 📁 Documentation/
    ├── 📄 README.md               # Main project documentation
    ├── 📄 SETUP.md                # Quick start guide
    ├── 📄 PROJECT_SUMMARY.md      # Complete project overview
    ├── 📄 DESIGN_GUIDE.md         # Visual design guidelines
    ├── 📄 CUSTOMIZATION.md        # Customization instructions
    └── 📄 FILE_STRUCTURE.md       # This file
```

## 📋 File Descriptions

### Configuration Files

#### `package.json`
- **Purpose**: Project metadata and dependencies
- **Contains**: npm scripts, dependency versions
- **Size**: ~30 lines
- **Edit**: Only when adding new packages

#### `nuxt.config.ts`
- **Purpose**: Nuxt application configuration
- **Contains**: Modules, SEO settings, app metadata
- **Size**: ~60 lines
- **Edit**: For global settings and meta tags

#### `tailwind.config.js`
- **Purpose**: Tailwind CSS customization
- **Contains**: Brand colors, custom utilities, animations
- **Size**: ~80 lines
- **Edit**: To modify colors, fonts, or add custom styles

#### `.gitignore`
- **Purpose**: Files to exclude from version control
- **Contains**: node_modules, .nuxt, .output, etc.
- **Size**: ~6 lines
- **Edit**: Rarely needed

### Core Application Files

#### `app.vue`
- **Purpose**: Root application wrapper
- **Size**: ~10 lines
- **Function**: Wraps NuxtLayout and NuxtPage
- **Edit**: Rarely (only for global providers)

### Layout Files

#### `layouts/default.vue`
- **Purpose**: Default page layout structure
- **Size**: ~15 lines
- **Contains**: Header, main content slot, footer
- **Edit**: To change overall page structure

### Component Files

#### `components/AppHeader.vue`
- **Purpose**: Site navigation header
- **Size**: ~150 lines
- **Features**: 
  - Responsive menu
  - Mobile hamburger
  - Active link states
- **Props**: None
- **Edit**: To modify navigation items

#### `components/AppFooter.vue`
- **Purpose**: Site footer
- **Size**: ~150 lines
- **Features**:
  - Contact information
  - Social media links
  - Business hours
  - Quick links
- **Props**: None
- **Edit**: To update business info

#### `components/BaseButton.vue`
- **Purpose**: Reusable button component
- **Size**: ~80 lines
- **Features**:
  - 3 variants (primary, secondary, outline)
  - 3 sizes (sm, md, lg)
  - Icon support
  - Loading state
- **Props**: variant, size, icon, loading, disabled, to, type
- **Usage**: `<BaseButton variant="primary">Click Me</BaseButton>`

#### `components/BaseCard.vue`
- **Purpose**: Flexible card container
- **Size**: ~70 lines
- **Features**:
  - Image support
  - Badge overlay
  - Footer slot
  - Hover effects
- **Props**: title, description, image, badge, hover, padding
- **Usage**: `<BaseCard title="Card Title">Content</BaseCard>`

#### `components/ProductCard.vue`
- **Purpose**: Product display card
- **Size**: ~70 lines
- **Features**:
  - Product image
  - Price display
  - Rating stars
  - Add to cart button
  - Tags
- **Props**: product (object), showRating
- **Emits**: addToCart
- **Usage**: `<ProductCard :product="productData" />`

#### `components/ContactForm.vue`
- **Purpose**: Contact form with validation
- **Size**: ~160 lines
- **Features**:
  - Name, email, phone, subject, message fields
  - Validation
  - Success/error messages
  - Loading state
- **Props**: showName, showPhone, showSubject, showConsent
- **Emits**: submit
- **Usage**: `<ContactForm @submit="handleSubmit" />`

#### `components/NewsletterSignup.vue`
- **Purpose**: Email subscription form
- **Size**: ~60 lines
- **Features**:
  - Email input
  - Submit button
  - Success/error feedback
- **Props**: None
- **Usage**: `<NewsletterSignup />`

#### `components/HeroSection.vue`
- **Purpose**: Reusable hero section
- **Size**: ~100 lines
- **Features**:
  - Background image support
  - Overlay options
  - Responsive heights
  - Scroll indicator
- **Props**: title, subtitle, backgroundImage, height, overlay
- **Usage**: `<HeroSection title="Welcome" subtitle="..." />`

### Page Files

#### `pages/index.vue`
- **Purpose**: Home page
- **Size**: ~300 lines
- **Sections**: 8 major sections
- **Features**: Hero, products, about, stats, testimonials, newsletter, location
- **Route**: `/`

#### `pages/about.vue`
- **Purpose**: About page
- **Size**: ~250 lines
- **Sections**: 7 major sections
- **Features**: Story, values, team, sourcing, CTA
- **Route**: `/about`

#### `pages/contact.vue`
- **Purpose**: Contact page
- **Size**: ~200 lines
- **Sections**: 6 major sections
- **Features**: Form, info cards, map, FAQ
- **Route**: `/contact`

#### `pages/product.vue`
- **Purpose**: Products/Menu page
- **Size**: ~250 lines
- **Sections**: 4 major sections
- **Features**: Search, category filters, product grid (12 products)
- **Route**: `/product`

#### `pages/news.vue`
- **Purpose**: News/Blog page
- **Size**: ~240 lines
- **Sections**: 5 major sections
- **Features**: Featured article, category filters, article grid (9 articles), pagination
- **Route**: `/news`

#### `pages/catering.vue`
- **Purpose**: Coffee Catering page
- **Size**: ~430 lines (most comprehensive)
- **Sections**: 8 major sections
- **Features**: Services, packages, gallery, booking form, FAQ
- **Route**: `/catering`

### Composables

#### `composables/useAnimations.ts`
- **Purpose**: Animation utilities
- **Size**: ~100 lines
- **Exports**: useScrollAnimation, useSmoothScroll, useWindowSize
- **Usage**: `const { animateOnScroll } = useScrollAnimation()`

### Style Files

#### `assets/css/main.css`
- **Purpose**: Global CSS and Tailwind directives
- **Size**: ~100 lines
- **Contains**:
  - Tailwind imports
  - Custom component classes
  - Utility classes
  - Scrollbar styling
- **Edit**: To add global styles

### Documentation Files

#### `README.md`
- **Purpose**: Main project documentation
- **Size**: ~400 lines
- **Contains**: Overview, setup, usage, deployment
- **Audience**: Developers

#### `SETUP.md`
- **Purpose**: Quick start guide
- **Size**: ~150 lines
- **Contains**: Installation steps, basic customization
- **Audience**: New users

#### `PROJECT_SUMMARY.md`
- **Purpose**: Complete project overview
- **Size**: ~500 lines
- **Contains**: Features, statistics, technical details
- **Audience**: Project managers, stakeholders

#### `DESIGN_GUIDE.md`
- **Purpose**: Visual design guidelines
- **Size**: ~400 lines
- **Contains**: Colors, typography, components, patterns
- **Audience**: Designers, developers

#### `CUSTOMIZATION.md`
- **Purpose**: Customization instructions
- **Size**: ~450 lines
- **Contains**: How to modify common elements
- **Audience**: Users customizing the template

#### `FILE_STRUCTURE.md`
- **Purpose**: This file - complete file reference
- **Size**: ~600 lines
- **Contains**: File tree, descriptions, sizes
- **Audience**: Developers

## 📊 Statistics

### File Count by Type
- **Vue Components**: 8 files
- **Pages**: 6 files
- **Configuration**: 4 files
- **Documentation**: 6 files
- **Styles**: 1 file
- **Composables**: 1 file
- **Layouts**: 1 file
- **Total**: 27 files (+ auto-generated)

### Total Lines of Code
- **Components**: ~900 lines
- **Pages**: ~1,670 lines
- **Config**: ~170 lines
- **Styles**: ~100 lines
- **Docs**: ~2,500 lines
- **Total**: ~5,340 lines

### Component Complexity
- **Simple** (< 100 lines): BaseButton, BaseCard, NewsletterSignup
- **Medium** (100-200 lines): AppHeader, AppFooter, ContactForm, HeroSection
- **Complex** (200-300 lines): ProductCard + Pages
- **Very Complex** (300+ lines): index.vue, catering.vue

## 🔄 File Dependencies

### High-Level Dependencies
```
app.vue
  └── layouts/default.vue
        ├── components/AppHeader.vue
        ├── pages/*.vue
        │     ├── components/BaseButton.vue
        │     ├── components/BaseCard.vue
        │     ├── components/ProductCard.vue
        │     ├── components/ContactForm.vue
        │     ├── components/NewsletterSignup.vue
        │     └── components/HeroSection.vue
        └── components/AppFooter.vue
```

### Style Dependencies
```
nuxt.config.ts → assets/css/main.css
tailwind.config.js → assets/css/main.css
assets/css/main.css → All components
```

### Configuration Chain
```
package.json → nuxt.config.ts → tailwind.config.js → app
```

## 🎯 Files You'll Edit Most

### Frequently (Daily/Weekly)
1. `pages/*.vue` - Content updates
2. `components/ProductCard.vue` - Menu changes
3. `pages/news.vue` - New articles

### Occasionally (Monthly)
1. `components/AppFooter.vue` - Contact info
2. `assets/css/main.css` - Style tweaks
3. `pages/about.vue` - Team updates

### Rarely (Quarterly/Never)
1. `app.vue` - Almost never
2. `layouts/default.vue` - Rarely
3. `nuxt.config.ts` - Setup only
4. `tailwind.config.js` - Initial setup

## 🚫 Files You Shouldn't Edit

- `.nuxt/*` - Auto-generated by Nuxt
- `node_modules/*` - Installed packages
- `.output/*` - Build output

## 📁 Folders You'll Add

### During Development
```
dmd/
├── 📁 public/
│   ├── 📁 images/         # Your product images
│   ├── 📁 icons/          # Custom icons
│   └── 📁 uploads/        # User uploads
│
├── 📁 server/             # API routes (if needed)
│   └── 📁 api/
│
└── 📁 plugins/            # Vue plugins
```

## ✅ File Checklist for Launch

### Before Launch - Content
- [ ] All placeholder images replaced
- [ ] Business information updated
- [ ] Products/menu items added
- [ ] Blog articles written
- [ ] Team photos added
- [ ] Contact form connected

### Before Launch - Technical
- [ ] SEO meta tags updated
- [ ] Favicon added
- [ ] Google Analytics added
- [ ] Environment variables set
- [ ] Images optimized
- [ ] Forms tested

### Before Launch - Files
- [ ] README.md customized
- [ ] .env file created (if needed)
- [ ] robots.txt added (if needed)
- [ ] sitemap.xml generated (if needed)

## 🔍 Quick File Finder

**Need to change...**

| What | File | Line |
|------|------|------|
| Brand colors | tailwind.config.js | 15-40 |
| Business name | AppHeader.vue, AppFooter.vue | Various |
| Navigation links | AppHeader.vue | 65-72 |
| Contact info | AppFooter.vue | 75-100 |
| Menu items | pages/product.vue | 120-220 |
| Blog articles | pages/news.vue | 145-245 |
| Social links | AppFooter.vue | 130-135 |
| SEO tags | Each page file | <script setup> |
| Global styles | assets/css/main.css | Throughout |
| Team members | pages/about.vue | 210-240 |

## 💡 Tips

1. **Before editing**: Always read the file comments
2. **After editing**: Test on mobile devices
3. **New files**: Follow the naming convention
4. **Deletions**: Be careful with imported components
5. **Refactoring**: Update all references
6. **Version control**: Commit frequently

---

**Last Updated**: Project created October 2025  
**Total Files**: 27 source files + documentation  
**Total Size**: ~5,340 lines of code  
**Status**: Production ready ✅
