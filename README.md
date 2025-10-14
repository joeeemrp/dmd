# Doma Dona Coffee - Nuxt 4 Website Template

A modern, minimalist website template for Doma Dona Coffee built with Nuxt 4, featuring clean design, responsive layouts, and strategic use of brand colors.

![Doma Dona Coffee](https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80)

## 🎨 Brand Colors

- **Primary Gold**: `#B27C56` - Used for emphasis, buttons, and highlights
- **Secondary Blue**: `#3D465C` - Used for text and secondary elements
- **Background**: White (`#FFFFFF`) - Dominant color for clean, minimalist look

## ✨ Features

- **Modern Tech Stack**: Built with Nuxt 4 and Vue 3
- **Tailwind CSS**: Utility-first CSS framework with custom brand colors
- **Responsive Design**: Mobile-first approach with perfect responsiveness
- **6 Complete Pages**:
  - Home - Hero section, featured products, testimonials
  - About - Company story, team, values, sourcing
  - Contact - Contact form, business info, FAQ
  - Product - Coffee menu with filtering and search
  - News - Blog-style articles with categories
  - Coffee Catering - Catering services, packages, booking form
- **Reusable Components**:
  - BaseButton - Customizable button with variants
  - BaseCard - Flexible card component
  - ProductCard - Product display with add-to-cart
  - ContactForm - Form with validation
  - NewsletterSignup - Email subscription
- **Professional UI/UX**:
  - Smooth animations and transitions
  - Hover effects with gold accents
  - Clean navigation with mobile menu
  - SEO-optimized meta tags

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
```powershell
npm install
```

2. **Start development server**:
```powershell
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```powershell
# Build the application
npm run build

# Preview production build
npm run preview
```

### Generate Static Site

```powershell
npm run generate
```

## 📁 Project Structure

```
dmd/
├── assets/
│   └── css/
│       └── main.css          # Global styles and Tailwind config
├── components/
│   ├── AppFooter.vue         # Site footer
│   ├── AppHeader.vue         # Navigation header
│   ├── BaseButton.vue        # Reusable button component
│   ├── BaseCard.vue          # Reusable card component
│   ├── ContactForm.vue       # Contact form with validation
│   ├── NewsletterSignup.vue  # Newsletter subscription
│   └── ProductCard.vue       # Product display card
├── layouts/
│   └── default.vue           # Default page layout
├── pages/
│   ├── index.vue             # Home page
│   ├── about.vue             # About page
│   ├── contact.vue           # Contact page
│   ├── product.vue           # Products/Menu page
│   ├── news.vue              # News/Blog page
│   └── catering.vue          # Coffee Catering page
├── public/
│   └── favicon.ico           # Site favicon
├── app.vue                   # Root application component
├── nuxt.config.ts            # Nuxt configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── package.json              # Project dependencies
└── README.md                 # This file
```

## 🎯 Component Usage

### BaseButton

```vue
<BaseButton 
  variant="primary"    <!-- primary | secondary | outline -->
  size="lg"            <!-- sm | md | lg -->
  icon="mdi:coffee"
  to="/product"        <!-- NuxtLink navigation -->
>
  Explore Menu
</BaseButton>
```

### ProductCard

```vue
<ProductCard
  :product="{
    id: 1,
    name: 'Espresso',
    description: 'Rich and bold',
    price: 4.50,
    image: '/coffee.jpg',
    badge: 'Popular',
    tags: ['Strong', 'Bold'],
    rating: 5
  }"
  @add-to-cart="handleAddToCart"
/>
```

### ContactForm

```vue
<ContactForm
  :show-name="true"
  :show-phone="true"
  :show-subject="true"
  @submit="handleFormSubmit"
/>
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize brand colors:

```javascript
colors: {
  primary: {
    DEFAULT: '#B27C56',  // Gold
    // Add more shades...
  },
  secondary: {
    DEFAULT: '#3D465C',  // Blue
    // Add more shades...
  }
}
```

### Fonts

Edit `nuxt.config.ts` to change fonts:

```typescript
link: [
  { 
    rel: 'stylesheet', 
    href: 'https://fonts.googleapis.com/css2?family=Your+Font&display=swap' 
  }
]
```

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🔧 Configuration

### Environment Variables

Create a `.env` file for environment-specific settings:

```env
# Add your environment variables here
NUXT_PUBLIC_API_BASE_URL=https://api.example.com
```

### SEO Configuration

Each page includes SEO meta tags. Customize in the page's `<script setup>`:

```typescript
useHead({
  title: 'Your Page Title',
  meta: [
    { name: 'description', content: 'Your page description' }
  ]
})
```

## 🌐 Deployment

### Vercel

```powershell
npm run build
# Deploy to Vercel
```

### Netlify

```powershell
npm run generate
# Deploy the .output/public directory
```

### Static Hosting

```powershell
npm run generate
# Upload .output/public to your hosting provider
```

## 📦 Dependencies

### Core
- **nuxt**: ^3.14.159 - Vue.js framework
- **vue**: latest - Progressive JavaScript framework
- **vue-router**: latest - Official router for Vue.js

### Modules
- **@nuxtjs/tailwindcss**: ^6.12.2 - Tailwind CSS integration
- **@nuxt/icon**: ^1.5.6 - Icon component with 100k+ icons
- **@vueuse/nuxt**: ^11.2.0 - Collection of Vue Composition utilities

### Development
- **typescript**: ^5.6.3 - TypeScript support

## 🎨 Icon Usage

Using Material Design Icons via `@nuxt/icon`:

```vue
<Icon name="mdi:coffee" class="text-2xl" />
<Icon name="mdi:heart" class="text-primary" />
```

Browse icons at: [Iconify](https://icon-sets.iconify.design/)

## 🐛 Troubleshooting

### TypeScript Errors

The TypeScript errors you see are expected before running `npm install`. They will be resolved once dependencies are installed.

### Port Already in Use

```powershell
# Change the port in nuxt.config.ts or use:
npm run dev -- --port 3001
```

### Build Errors

```powershell
# Clear Nuxt cache
rm -rf .nuxt
npm run dev
```

## 📄 License

This template is free to use for personal and commercial projects.

## 🤝 Support

For issues, questions, or contributions:
- Create an issue in the repository
- Contact: info@domadonacoffee.com

## 🎯 Future Enhancements

- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Online ordering system
- [ ] Blog CMS integration
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Google Maps integration
- [ ] Payment gateway integration
- [ ] Customer reviews system
- [ ] Email newsletter automation

## 🙏 Credits

- **Images**: [Unsplash](https://unsplash.com)
- **Icons**: [Iconify](https://iconify.design)
- **Fonts**: [Google Fonts](https://fonts.google.com)

---

Built with ❤️ using Nuxt 4 and Tailwind CSS

**Doma Dona Coffee** - Where Quality Meets Passion
