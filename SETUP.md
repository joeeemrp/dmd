# 🚀 Quick Setup Guide - Doma Dona Coffee

Follow these steps to get your Doma Dona Coffee website up and running.

## Step 1: Install Dependencies

Open PowerShell in the project directory and run:

```powershell
npm install
```

This will install all required packages including Nuxt 4, Vue, Tailwind CSS, and other dependencies.

**Expected time**: 2-3 minutes

## Step 2: Start Development Server

```powershell
npm run dev
```

The development server will start at `http://localhost:3000`

Open your browser and visit the URL to see your website!

## Step 3: Explore the Site

Navigate through all 6 pages:
- **Home** (`/`) - Hero, featured products, testimonials
- **About** (`/about`) - Company story, team, values
- **Contact** (`/contact`) - Contact form and information
- **Product** (`/product`) - Coffee menu with filtering
- **News** (`/news`) - Blog articles
- **Coffee Catering** (`/catering`) - Catering services and booking

## 🎨 Customization Tips

### Change Brand Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#YourColor',  // Change gold
  },
  secondary: {
    DEFAULT: '#YourColor',  // Change blue
  }
}
```

### Update Business Information

1. **Footer**: Edit `components/AppFooter.vue`
2. **Contact Info**: Edit `pages/contact.vue`
3. **Business Hours**: Update in Footer and Contact components

### Add Your Images

Replace Unsplash URLs with your own images:
- Product images in `pages/product.vue`
- Hero images in each page
- Team photos in `pages/about.vue`

### Modify Menu Items

Edit the `allProducts` array in `pages/product.vue`:
```typescript
const allProducts = [
  {
    id: 1,
    name: 'Your Coffee Name',
    description: 'Description',
    price: 4.50,
    image: '/path/to/image.jpg',
    // ... more properties
  }
]
```

## 📦 Build for Production

When ready to deploy:

```powershell
# Build the application
npm run build

# Preview the production build
npm run preview
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically

### Option 2: Netlify
```powershell
npm run generate
```
Then drag the `.output/public` folder to Netlify

### Option 3: Static Hosting
```powershell
npm run generate
```
Upload `.output/public` to any static host (AWS S3, GitHub Pages, etc.)

## 🛠️ Common Commands

```powershell
# Start development server
npm run dev

# Build for production
npm run build

# Generate static site
npm run generate

# Preview production build
npm run preview

# Install new package
npm install package-name
```

## 💡 Tips for Success

1. **Test Responsiveness**: Use browser dev tools to test on different screen sizes
2. **Optimize Images**: Compress images before adding them to the site
3. **Update SEO**: Edit meta tags in each page's `useHead()` function
4. **Check Performance**: Run Lighthouse in Chrome DevTools
5. **Browser Testing**: Test in Chrome, Firefox, Safari, and Edge

## 🔧 Troubleshooting

### Issue: Port 3000 already in use
```powershell
npm run dev -- --port 3001
```

### Issue: TypeScript errors
These will resolve after `npm install` completes

### Issue: Module not found
```powershell
rm -rf node_modules
rm package-lock.json
npm install
```

### Issue: Build errors
```powershell
rm -rf .nuxt .output
npm run dev
```

## 📚 Learn More

- **Nuxt 4 Docs**: https://nuxt.com
- **Tailwind CSS**: https://tailwindcss.com
- **Vue 3 Guide**: https://vuejs.org
- **Icon Search**: https://icon-sets.iconify.design

## ✅ Checklist Before Launch

- [ ] Update all business contact information
- [ ] Replace placeholder images with real photos
- [ ] Customize brand colors if needed
- [ ] Test all forms and interactions
- [ ] Update SEO meta tags on all pages
- [ ] Test on mobile devices
- [ ] Add Google Analytics (if needed)
- [ ] Set up contact form backend
- [ ] Configure domain and SSL
- [ ] Test performance with Lighthouse

## 🎉 You're Ready!

Your Doma Dona Coffee website is now set up and ready to customize. Happy coding!

For questions or support, refer to the main README.md file.
