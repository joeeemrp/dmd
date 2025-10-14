# 🔧 Customization Guide - Doma Dona Coffee

Quick reference for common customizations you'll want to make.

## 🎨 Changing Brand Colors

### Location: `tailwind.config.js`

```javascript
colors: {
  primary: {
    DEFAULT: '#YOUR_COLOR', // Change the gold color
    // The shades will auto-generate or you can define each
  },
  secondary: {
    DEFAULT: '#YOUR_COLOR', // Change the blue color
  }
}
```

**Pro Tip**: Use a color palette generator like [Tailwind Shades](https://www.tailwindshades.com/) to create all shades (50-900) from your base color.

## 📝 Updating Business Information

### Company Name & Logo

**Location**: `components/AppHeader.vue` and `components/AppFooter.vue`

```vue
<!-- Change "Doma Dona Coffee" to your business name -->
<span class="text-2xl font-bold text-secondary">
  Your Business <span class="text-primary">Name</span>
</span>
```

### Contact Information

**Location**: `components/AppFooter.vue` and `pages/contact.vue`

```typescript
// Update these values
const contactInfo = {
  address: '123 Your Street, Your City, YC 12345',
  phone: '+1 (234) 567-890',
  email: 'info@yourbusiness.com',
}
```

### Business Hours

**Location**: `components/AppFooter.vue`

```vue
<ul class="space-y-3 text-gray-300">
  <li>Monday - Friday: 7:00 AM - 8:00 PM</li>
  <li>Saturday: 8:00 AM - 9:00 PM</li>
  <li>Sunday: 8:00 AM - 7:00 PM</li>
</ul>
```

### Social Media Links

**Location**: `components/AppFooter.vue`

```typescript
const socialLinks = [
  { name: 'Facebook', icon: 'mdi:facebook', url: 'YOUR_FACEBOOK_URL' },
  { name: 'Instagram', icon: 'mdi:instagram', url: 'YOUR_INSTAGRAM_URL' },
  { name: 'Twitter', icon: 'mdi:twitter', url: 'YOUR_TWITTER_URL' },
  { name: 'LinkedIn', icon: 'mdi:linkedin', url: 'YOUR_LINKEDIN_URL' },
]
```

## 🖼️ Replacing Images

### Hero Images

**Locations**: All page files (index.vue, about.vue, etc.)

```vue
<!-- Find this in each page -->
<img
  src="YOUR_IMAGE_URL"
  alt="Descriptive alt text"
  class="..."
/>
```

**Where to get images**:
- Your own photos
- Stock sites: Unsplash, Pexels, Pixabay (free)
- Purchase: Shutterstock, Adobe Stock (premium)

**Image Requirements**:
- Hero images: 1920x1080px minimum
- Product images: 600x600px
- Team photos: 400x500px
- Optimize before uploading!

### Product Images

**Location**: `pages/product.vue`

```typescript
const allProducts = [
  {
    id: 1,
    name: 'Your Product',
    image: '/images/products/your-product.jpg', // Local image
    // OR
    image: 'https://your-cdn.com/image.jpg', // Remote image
  }
]
```

## ☕ Updating Menu/Products

**Location**: `pages/product.vue`

```typescript
const allProducts = [
  {
    id: 1, // Unique ID
    name: 'Product Name',
    description: 'Short description of your product',
    price: 4.50, // Number only
    image: '/path/to/image.jpg',
    category: 'Espresso', // Must match category filter
    badge: 'Popular', // Optional: 'Popular', 'New', or leave empty
    tags: ['Strong', 'Bold'], // For search filtering
    rating: 5 // 1-5 stars
  },
  // Add more products...
]
```

**Categories**:
Edit the categories array to match your products:
```typescript
const categories = ['All', 'Your', 'Categories', 'Here']
```

## 📰 Adding Blog Articles

**Location**: `pages/news.vue`

```typescript
const allArticles = [
  {
    id: 1,
    title: 'Your Article Title',
    excerpt: 'Brief summary of the article (2-3 sentences)',
    image: '/path/to/image.jpg',
    category: 'News', // Must match your categories
    date: 'Oct 14, 2025', // Display date
    readTime: 5 // Minutes to read
  },
  // Add more articles...
]
```

## 👥 Updating Team Members

**Location**: `pages/about.vue`

```typescript
const team = [
  {
    name: 'Team Member Name',
    role: 'Job Title',
    image: '/path/to/photo.jpg',
    bio: 'Short bio about the team member'
  },
  // Add more team members...
]
```

## 📦 Modifying Catering Packages

**Location**: `pages/catering.vue`

```typescript
const packages = [
  {
    name: 'Package Name',
    price: 15, // Price per person
    description: 'Short package description',
    includes: [
      'Feature 1',
      'Feature 2',
      'Feature 3',
    ],
    featured: false, // Set to true to highlight
  },
  // Add more packages...
]
```

## 🎯 Changing SEO Meta Tags

**Location**: Each page file (`pages/*.vue`)

```typescript
// In <script setup> section
useHead({
  title: 'Your Page Title - Your Business Name',
  meta: [
    { 
      name: 'description', 
      content: 'Your page description (150-160 characters)' 
    }
  ]
})
```

**Global SEO**:
**Location**: `nuxt.config.ts`

```typescript
app: {
  head: {
    title: 'Your Business Name',
    meta: [
      { name: 'description', content: 'Your business description' },
      { property: 'og:title', content: 'Your Business Name' },
      // Update other meta tags...
    ]
  }
}
```

## 🔗 Adding/Removing Navigation Links

**Location**: `components/AppHeader.vue`

```typescript
const menuItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Menu', path: '/product' },
  // Add or remove items here
]
```

**Important**: If you add a new menu item, create the corresponding page in `pages/` folder.

## 🎨 Customizing Fonts

**Location**: `nuxt.config.ts`

```typescript
link: [
  { 
    rel: 'stylesheet', 
    href: 'https://fonts.googleapis.com/css2?family=Your+Font:wght@300;400;600;700&display=swap' 
  }
]
```

Then update **Location**: `tailwind.config.js`

```javascript
fontFamily: {
  sans: ['Your Font', 'sans-serif'],
}
```

## 🔘 Creating Custom Button Variants

**Location**: `assets/css/main.css`

```css
.btn-custom {
  @apply px-6 py-3 rounded-lg bg-your-color text-white hover:bg-your-color-darker transition-all duration-300;
}
```

Then use it:
```vue
<button class="btn btn-custom">Your Button</button>
```

## 📱 Adjusting Responsive Breakpoints

**Location**: `tailwind.config.js`

```javascript
theme: {
  screens: {
    'sm': '640px',  // Small devices
    'md': '768px',  // Medium devices
    'lg': '1024px', // Large devices
    'xl': '1280px', // Extra large devices
    '2xl': '1536px', // 2X large devices
  }
}
```

## 🌐 Adding Google Maps

**Location**: `pages/contact.vue`

Replace the placeholder map div with:

```vue
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
  width="100%"
  height="500"
  style="border:0;"
  allowfullscreen=""
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"
></iframe>
```

Get your embed code from [Google Maps Embed](https://www.google.com/maps).

## 📧 Connecting Contact Forms

### Option 1: Formspree (Easiest)

**Location**: `components/ContactForm.vue`

```vue
<form 
  action="https://formspree.io/f/YOUR_FORM_ID" 
  method="POST"
>
  <!-- Your form fields -->
</form>
```

### Option 2: Custom API

```typescript
const handleSubmit = async () => {
  try {
    const response = await fetch('YOUR_API_ENDPOINT', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    // Handle response
  } catch (error) {
    // Handle error
  }
}
```

## 🎨 Icon Customization

### Changing Icons

Browse icons at [Iconify](https://icon-sets.iconify.design/)

```vue
<!-- Replace icon names -->
<Icon name="mdi:your-icon-name" />
<Icon name="fa:your-icon-name" />
<Icon name="heroicons:your-icon-name" />
```

### Icon Sets Available
- Material Design Icons: `mdi:`
- Font Awesome: `fa:` or `fa6-solid:`
- Heroicons: `heroicons:`
- Feather: `feather:`
- And 100+ more!

## 🎭 Adding Dark Mode (Advanced)

1. Install color mode module:
```powershell
npm install @nuxtjs/color-mode
```

2. Add to `nuxt.config.ts`:
```typescript
modules: [
  '@nuxtjs/color-mode',
]
```

3. Create dark variants in `tailwind.config.js`:
```javascript
darkMode: 'class',
```

4. Use dark variants:
```vue
<div class="bg-white dark:bg-gray-900">
  <!-- Content -->
</div>
```

## 🔍 Adding Search Functionality

**Location**: `pages/product.vue` (already implemented)

To enhance it:

```typescript
// Add more search fields
const filteredProducts = computed(() => {
  let filtered = allProducts
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    )
  }
  
  return filtered
})
```

## 🎬 Customizing Animations

**Location**: `tailwind.config.js`

Add custom animations:

```javascript
animation: {
  'fade-in': 'fadeIn 0.5s ease-in-out',
  'your-custom': 'yourAnimation 1s ease-in-out',
},
keyframes: {
  yourAnimation: {
    '0%': { /* start state */ },
    '100%': { /* end state */ },
  }
}
```

Use in components:
```vue
<div class="animate-your-custom">Content</div>
```

## 📊 Adding Analytics

### Google Analytics

**Location**: Create `plugins/gtag.client.ts`

```typescript
export default defineNuxtPlugin(() => {
  // Google Analytics code here
  window.dataLayer = window.dataLayer || []
  function gtag() { dataLayer.push(arguments) }
  gtag('js', new Date())
  gtag('config', 'YOUR_GA_ID')
})
```

## 🔒 Environment Variables

Create `.env` file:

```env
# API Keys
NUXT_PUBLIC_API_KEY=your_api_key
NUXT_PUBLIC_GOOGLE_MAPS_KEY=your_maps_key

# Site Config
NUXT_PUBLIC_SITE_URL=https://yoursite.com
```

Use in code:
```typescript
const config = useRuntimeConfig()
const apiKey = config.public.apiKey
```

## ✅ Pre-Launch Checklist

- [ ] Update all business information
- [ ] Replace all placeholder images
- [ ] Update product/menu items
- [ ] Test all forms
- [ ] Check responsive design on real devices
- [ ] Update SEO meta tags
- [ ] Add Google Analytics
- [ ] Test all navigation links
- [ ] Optimize images
- [ ] Run Lighthouse audit
- [ ] Check accessibility
- [ ] Set up contact form backend
- [ ] Add favicon
- [ ] Configure domain
- [ ] Set up SSL certificate

## 🆘 Common Issues

### Issue: Colors not updating
**Solution**: Clear cache and rebuild
```powershell
rm -rf .nuxt
npm run dev
```

### Issue: Images not loading
**Solution**: Check file paths and permissions

### Issue: Form not submitting
**Solution**: Check network tab for errors, verify API endpoint

### Issue: Site looks broken on mobile
**Solution**: Check responsive classes, test with real devices

## 📚 Additional Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Nuxt 3 Docs](https://nuxt.com/docs)
- [Vue 3 Guide](https://vuejs.org/guide/)
- [Icon Search](https://icon-sets.iconify.design/)
- [Image Optimization](https://tinypng.com/)

---

**Need Help?** Refer to README.md for more detailed information or check the inline code comments.
