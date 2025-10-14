# ⚡ Quick Reference Card - Doma Dona Coffee

One-page quick reference for common tasks.

## 🚀 Getting Started (First Time)
```powershell
npm install          # Install dependencies
npm run dev          # Start dev server (localhost:3000)
```

## 📦 Common Commands
```powershell
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview production
npm run generate     # Static site generation
```

## 🎨 Brand Colors (Copy-Paste Ready)
```css
Primary Gold:   #B27C56
Secondary Blue: #3D465C
Background:     #FFFFFF
Text Dark:      #3D465C
Text Light:     #99A2B7
```

## 📞 Quick Edits

### Change Business Name
**File**: `components/AppHeader.vue` (line 13)
```vue
<span class="text-2xl font-bold text-secondary">
  Your Name <span class="text-primary">Here</span>
</span>
```

### Update Contact Info
**File**: `components/AppFooter.vue` (lines 75-100)
- Address
- Phone
- Email
- Hours

### Add Product
**File**: `pages/product.vue` (line 120)
```javascript
{
  id: 13,
  name: 'Product Name',
  description: 'Description',
  price: 5.50,
  image: '/path/to/image.jpg',
  category: 'Category',
  tags: ['Tag1', 'Tag2'],
  rating: 5
}
```

### Add Blog Post
**File**: `pages/news.vue` (line 145)
```javascript
{
  id: 10,
  title: 'Article Title',
  excerpt: 'Brief summary',
  image: '/image.jpg',
  category: 'News',
  date: 'Oct 14, 2025',
  readTime: 5
}
```

### Change SEO
**Each page file** (in `<script setup>`)
```javascript
useHead({
  title: 'Page Title - Business Name',
  meta: [{ name: 'description', content: 'Description here' }]
})
```

## 🧩 Component Usage

### Button
```vue
<BaseButton 
  variant="primary"    <!-- primary/secondary/outline -->
  size="lg"            <!-- sm/md/lg -->
  icon="mdi:coffee"
  to="/page"           <!-- Optional link -->
>
  Click Me
</BaseButton>
```

### Card
```vue
<BaseCard
  title="Card Title"
  description="Card description"
  image="/image.jpg"
  badge="New"
>
  <!-- Content -->
</BaseCard>
```

### Product Card
```vue
<ProductCard
  :product="productObject"
  @add-to-cart="handleCart"
/>
```

### Contact Form
```vue
<ContactForm
  :show-name="true"
  :show-phone="true"
  @submit="handleSubmit"
/>
```

### Newsletter
```vue
<NewsletterSignup />
```

## 🎯 File Locations Quick Map

| Need to Edit | Go To |
|--------------|-------|
| Colors | `tailwind.config.js` |
| Navigation | `components/AppHeader.vue` |
| Footer | `components/AppFooter.vue` |
| Home page | `pages/index.vue` |
| Menu/Products | `pages/product.vue` |
| Blog | `pages/news.vue` |
| Contact | `pages/contact.vue` |
| About | `pages/about.vue` |
| Catering | `pages/catering.vue` |
| Global styles | `assets/css/main.css` |
| Nuxt config | `nuxt.config.ts` |

## 🖼️ Image Sizes

| Type | Size | Location |
|------|------|----------|
| Hero | 1920x1080 | Page headers |
| Product | 600x600 | Product cards |
| Team | 400x500 | About page |
| Logo | 200x200 | Header |
| Favicon | 32x32 | public/ |

## 📱 Responsive Breakpoints

```css
Mobile:  < 768px   (default)
Tablet:  768px+    (md:)
Desktop: 1024px+   (lg:)
Wide:    1280px+   (xl:)
```

## 🔗 Important URLs

```
Homepage:        /
About:           /about
Contact:         /contact
Products/Menu:   /product
News/Blog:       /news
Catering:        /catering
```

## 🎨 Icon Usage

Browse: https://icon-sets.iconify.design/

```vue
<Icon name="mdi:coffee" />          <!-- Material Design -->
<Icon name="fa:heart" />            <!-- Font Awesome -->
<Icon name="heroicons:star" />      <!-- Heroicons -->
```

## 🐛 Quick Fixes

### Port in use
```powershell
npm run dev -- --port 3001
```

### Clear cache
```powershell
rm -rf .nuxt node_modules
npm install
npm run dev
```

### TypeScript errors
```powershell
# These resolve after npm install
```

## ✅ Pre-Deploy Checklist

```
□ npm run build (works)
□ Images optimized
□ Contact info updated
□ SEO tags updated
□ Forms tested
□ Mobile tested
□ Lighthouse score checked
```

## 📞 Need Help?

1. Check `README.md` - Full documentation
2. Check `SETUP.md` - Setup guide
3. Check `CUSTOMIZATION.md` - How-to guides
4. Check inline code comments

## 🎯 Most Common Tasks

### 1. Update Products (5 mins)
- Edit `pages/product.vue`
- Update `allProducts` array
- Add images to `public/images/`

### 2. Add Blog Post (3 mins)
- Edit `pages/news.vue`
- Add to `allArticles` array
- Include featured image

### 3. Change Colors (2 mins)
- Edit `tailwind.config.js`
- Update primary/secondary colors
- Restart dev server

### 4. Update Contact (2 mins)
- Edit `components/AppFooter.vue`
- Update address, phone, email
- Save and refresh

### 5. Modify Menu Items (1 min)
- Edit `components/AppHeader.vue`
- Update `menuItems` array
- Create corresponding page if new

## 💾 Save This Card!

Print or bookmark this page for quick reference while developing.

---

**Version**: 1.0  
**Last Updated**: October 2025  
**Framework**: Nuxt 4  
**Status**: Production Ready ✅
