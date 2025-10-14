# 🔧 Troubleshooting Guide - Doma Dona Coffee

Common issues and their solutions.

## 🚨 Installation Issues

### Issue: `npm install` fails

**Symptoms**: Error messages during installation

**Solutions**:

1. **Check Node version**
```powershell
node --version  # Should be 18.0.0 or higher
```
If too old, download from [nodejs.org](https://nodejs.org)

2. **Clear npm cache**
```powershell
npm cache clean --force
npm install
```

3. **Delete lock file and try again**
```powershell
rm package-lock.json
rm -rf node_modules
npm install
```

4. **Use different registry** (if behind firewall)
```powershell
npm install --registry=https://registry.npmjs.org/
```

### Issue: Port 3000 already in use

**Symptoms**: "EADDRINUSE: address already in use :::3000"

**Solutions**:

1. **Use different port**
```powershell
npm run dev -- --port 3001
```

2. **Kill process on port 3000**
```powershell
# Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

3. **Close other applications** using port 3000

## 💻 Development Issues

### Issue: TypeScript errors everywhere

**Symptoms**: Red squiggly lines, "Cannot find module 'vue'"

**Solutions**:

1. **Install dependencies first**
```powershell
npm install
```

2. **Restart VS Code**
   - Close VS Code completely
   - Reopen the project

3. **Check TypeScript server**
   - VS Code: Press `Ctrl+Shift+P`
   - Type "TypeScript: Restart TS Server"
   - Press Enter

4. **Verify .nuxt folder exists**
```powershell
# If missing, generate it
npm run dev
# Wait for it to start, then can close
```

**Note**: These errors are EXPECTED before `npm install`. They will disappear after installation.

### Issue: Changes not reflecting

**Symptoms**: Edit files but browser doesn't update

**Solutions**:

1. **Hard refresh browser**
   - Chrome/Edge: `Ctrl + Shift + R`
   - Firefox: `Ctrl + F5`

2. **Check dev server is running**
```powershell
# Should see "Nuxt is listening on http://localhost:3000"
```

3. **Restart dev server**
```powershell
# Stop server (Ctrl+C)
npm run dev
```

4. **Clear Nuxt cache**
```powershell
rm -rf .nuxt
npm run dev
```

### Issue: Styles not working

**Symptoms**: Site looks broken, no colors

**Solutions**:

1. **Check Tailwind config**
   - Ensure `tailwind.config.js` exists
   - Verify paths in `content` array

2. **Check CSS import**
   - Open `nuxt.config.ts`
   - Verify `css: ['~/assets/css/main.css']` exists

3. **Restart server**
```powershell
npm run dev
```

4. **Clear browser cache**
   - Chrome: Settings → Privacy → Clear browsing data

## 🖼️ Image Issues

### Issue: Images not displaying

**Symptoms**: Broken image icons, 404 errors

**Solutions**:

1. **Check file path**
```vue
<!-- Correct paths -->
<img src="/images/photo.jpg" />        <!-- In public/ folder -->
<img src="https://site.com/img.jpg" /> <!-- External URL -->
```

2. **Verify file exists**
   - Check `public/images/` folder
   - Ensure filename matches exactly (case-sensitive)

3. **Check file permissions**
   - Ensure images are readable
   - On Windows: Right-click → Properties → Security

4. **Use external URLs temporarily**
```vue
<img src="https://images.unsplash.com/photo-xxx?w=400" />
```

### Issue: Images load slowly

**Solutions**:

1. **Optimize images**
   - Use [TinyPNG](https://tinypng.com/)
   - Recommended: < 200KB per image

2. **Use correct sizes**
   - Hero: Max 1920x1080
   - Products: Max 600x600
   - Thumbnails: Max 400x400

3. **Use WebP format**
```vue
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="...">
</picture>
```

## 🎨 Styling Issues

### Issue: Tailwind classes not working

**Symptoms**: Classes in template but no effect

**Solutions**:

1. **Check class name**
```vue
<!-- Correct -->
<div class="bg-primary">

<!-- Incorrect -->
<div class="background-primary">
```

2. **Restart dev server**
```powershell
# Tailwind needs restart to detect new classes
npm run dev
```

3. **Check purge/content config**
   - Open `tailwind.config.js`
   - Verify `content` array includes your files

4. **Use safelist for dynamic classes**
```javascript
// tailwind.config.js
safelist: [
  'bg-primary',
  'text-secondary',
]
```

### Issue: Custom colors not showing

**Symptoms**: `text-primary` doesn't use gold color

**Solutions**:

1. **Verify color in config**
```javascript
// tailwind.config.js
colors: {
  primary: {
    DEFAULT: '#B27C56', // Must have this
  }
}
```

2. **Restart dev server**
```powershell
npm run dev
```

3. **Clear cache**
```powershell
rm -rf .nuxt
npm run dev
```

## 🧩 Component Issues

### Issue: Component not found

**Symptoms**: "Cannot resolve component"

**Solutions**:

1. **Check component name**
```vue
<!-- File: BaseButton.vue -->
<!-- Use: -->
<BaseButton />  <!-- Correct -->
<base-button />  <!-- Also works -->
<Button />       <!-- Wrong -->
```

2. **Check file location**
   - Must be in `components/` folder
   - Can be in subfolders: `components/ui/Button.vue` → `<UiButton />`

3. **Restart dev server**
```powershell
npm run dev
```

### Issue: Props not working

**Symptoms**: Props not passing to component

**Solutions**:

1. **Check prop binding**
```vue
<!-- Correct -->
<BaseButton :variant="'primary'" />
<BaseButton variant="primary" />

<!-- Wrong -->
<BaseButton variant=primary />
```

2. **Check prop definition**
```typescript
// In component
interface Props {
  variant?: string  // ? means optional
}
```

3. **Check console for warnings**
   - Open browser console (F12)
   - Look for Vue warnings

## 📱 Responsive Issues

### Issue: Site broken on mobile

**Symptoms**: Layout messed up on small screens

**Solutions**:

1. **Check responsive classes**
```vue
<!-- Mobile first approach -->
<div class="text-sm md:text-base lg:text-lg">
  <!-- sm by default, md at 768px+, lg at 1024px+ -->
</div>
```

2. **Test in dev tools**
   - Chrome: F12 → Toggle device toolbar
   - Test at 375px, 768px, 1024px

3. **Check container classes**
```vue
<!-- Use container-custom for proper padding -->
<div class="container-custom">
```

4. **Verify viewport meta tag**
   - Already in `nuxt.config.ts`
   - Should have: `width=device-width, initial-scale=1`

### Issue: Horizontal scroll on mobile

**Solutions**:

1. **Find wide element**
   - In browser, open dev tools
   - Use "Select element" tool
   - Find element wider than screen

2. **Fix width**
```vue
<!-- Add max-width -->
<div class="w-full max-w-full overflow-hidden">
```

3. **Check for fixed widths**
```vue
<!-- Bad -->
<div style="width: 1200px">

<!-- Good -->
<div class="w-full max-w-7xl">
```

## 🔍 Navigation Issues

### Issue: Routes not working

**Symptoms**: 404 errors, pages not found

**Solutions**:

1. **Check file names**
```
pages/about.vue  → /about  ✓
pages/About.vue  → /About  (case-sensitive)
```

2. **Restart dev server**
```powershell
# After adding new pages
npm run dev
```

3. **Check NuxtLink syntax**
```vue
<!-- Correct -->
<NuxtLink to="/about">About</NuxtLink>

<!-- Wrong -->
<NuxtLink href="/about">About</NuxtLink>
```

### Issue: Active link not highlighting

**Solutions**:

1. **Check route path**
```typescript
// In AppHeader.vue
const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/'  // Exact match for home
  }
  return route.path.startsWith(path)
}
```

2. **Verify CSS classes**
```vue
<NuxtLink
  :class="{ 'nav-link-active': isActive(item.path) }"
>
```

## 📝 Form Issues

### Issue: Form not submitting

**Symptoms**: Button clicks but nothing happens

**Solutions**:

1. **Check form handler**
```vue
<form @submit.prevent="handleSubmit">
  <!-- .prevent is important! -->
</form>
```

2. **Check validation**
```vue
<!-- Ensure required fields are filled -->
<input required type="email" />
```

3. **Check browser console**
   - Look for JavaScript errors
   - Check network tab for failed requests

4. **Add console.log**
```typescript
const handleSubmit = () => {
  console.log('Form submitted!', formData)
  // Rest of code...
}
```

### Issue: Form validation not working

**Solutions**:

1. **Use HTML5 validation**
```vue
<input
  type="email"    <!-- Validates email format -->
  required        <!-- Field is required -->
  minlength="5"   <!-- Minimum length -->
/>
```

2. **Check input types**
```vue
<input type="email" />  <!-- For email -->
<input type="tel" />    <!-- For phone -->
<input type="number" /> <!-- For numbers -->
```

## 🚀 Build Issues

### Issue: Build fails

**Symptoms**: `npm run build` exits with error

**Solutions**:

1. **Check for syntax errors**
   - Review error message
   - Fix any TypeScript errors

2. **Clear cache and rebuild**
```powershell
rm -rf .nuxt .output node_modules
npm install
npm run build
```

3. **Check for missing dependencies**
```powershell
npm install
```

4. **Try generate instead**
```powershell
npm run generate
```

### Issue: Production site looks different

**Solutions**:

1. **Check for console errors**
   - Open browser dev tools
   - Look for errors in production

2. **Verify environment variables**
   - Ensure `.env` is properly configured
   - Check for missing API keys

3. **Test production build locally**
```powershell
npm run build
npm run preview
```

## 🔌 Plugin/Module Issues

### Issue: Icon not showing

**Symptoms**: Icon component not displaying

**Solutions**:

1. **Check icon name**
```vue
<!-- Correct -->
<Icon name="mdi:coffee" />

<!-- Wrong -->
<Icon name="coffee" />
```

2. **Browse icons**
   - Visit: https://icon-sets.iconify.design/
   - Copy exact name

3. **Check internet connection**
   - Icons load from CDN
   - May need internet connection

## 📊 Performance Issues

### Issue: Site loading slowly

**Solutions**:

1. **Optimize images**
   - Compress before upload
   - Use WebP format
   - Lazy load below-fold images

2. **Check bundle size**
```powershell
npm run build
# Check .output folder size
```

3. **Use Lighthouse**
   - Chrome: F12 → Lighthouse tab
   - Run audit
   - Follow recommendations

4. **Enable Gzip**
   - Most hosting providers enable by default
   - Check with your host

## 🆘 Still Stuck?

### Debug Checklist

```
□ Checked browser console for errors
□ Restarted dev server
□ Cleared cache (both browser and Nuxt)
□ Tested in different browser
□ Checked file paths are correct
□ Verified all dependencies installed
□ Read error message completely
□ Searched error message online
□ Checked this guide
□ Read relevant documentation
```

### Getting Help

1. **Check Console**
   - Browser console (F12)
   - Terminal where dev server runs

2. **Read Error Messages**
   - Don't skip them!
   - Google the exact error

3. **Search Online**
   - Google: "nuxt 3 [your error]"
   - Stack Overflow
   - Nuxt GitHub issues

4. **Documentation**
   - [Nuxt Docs](https://nuxt.com/docs)
   - [Vue Docs](https://vuejs.org)
   - [Tailwind Docs](https://tailwindcss.com)

5. **Community**
   - Nuxt Discord
   - Vue Forum
   - Reddit r/vuejs

## 💡 Prevention Tips

1. **Commit Often**
   - Use Git to track changes
   - Easy to revert if something breaks

2. **Test Changes**
   - Check both desktop and mobile
   - Test in multiple browsers

3. **Read Docs**
   - When using new features
   - Before asking for help

4. **Keep Dependencies Updated**
```powershell
npm outdated       # Check for updates
npm update         # Update packages
```

5. **Use TypeScript**
   - Catches errors before runtime
   - Already enabled in this project

---

**Can't find your issue?** Check the other documentation files:
- `README.md` - General information
- `CUSTOMIZATION.md` - How to modify things
- `SETUP.md` - Initial setup
- `QUICK_REFERENCE.md` - Common tasks
