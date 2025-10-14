<template>
  <header class="sticky top-0 z-50 bg-white shadow-sm">
    <nav class="container-custom">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
            <Icon name="mdi:coffee" class="text-white text-2xl" />
          </div>
          <span class="text-2xl font-bold text-secondary">
            Doma Dona <span class="text-primary">Coffee</span>
          </span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-8">
          <NuxtLink
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="nav-link"
            :class="{ 'nav-link-active': isActive(item.path) }"
          >
            {{ item.name }}
          </NuxtLink>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="toggleMenu"
          class="lg:hidden p-2 text-secondary hover:text-primary transition-colors"
          aria-label="Toggle menu"
        >
          <Icon :name="isMenuOpen ? 'mdi:close' : 'mdi:menu'" class="text-3xl" />
        </button>
      </div>

      <!-- Mobile Navigation -->
      <transition name="slide-down">
        <div
          v-if="isMenuOpen"
          class="lg:hidden py-4 animate-slide-down"
        >
          <div class="flex flex-col gap-4">
            <NuxtLink
              v-for="item in menuItems"
              :key="item.path"
              :to="item.path"
              class="nav-link-mobile"
              :class="{ 'nav-link-mobile-active': isActive(item.path) }"
              @click="closeMenu"
            >
              {{ item.name }}
            </NuxtLink>
          </div>
        </div>
      </transition>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const route = useRoute()
const isMenuOpen = ref(false)

const menuItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Product', path: '/product' },
  { name: 'News', path: '/news' },
  { name: 'Coffee Catering', path: '/catering' },
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}
</script>

<style scoped>
.nav-link {
  @apply text-secondary-500 hover:text-primary font-medium transition-colors duration-300 relative;
}

.nav-link::after {
  content: '';
  @apply absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300;
}

.nav-link:hover::after {
  @apply w-full;
}

.nav-link-active {
  @apply text-primary;
}

.nav-link-active::after {
  @apply w-full;
}

.nav-link-mobile {
  @apply text-secondary-500 hover:text-primary font-medium transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-primary hover:bg-opacity-5;
}

.nav-link-mobile-active {
  @apply text-primary bg-primary bg-opacity-10;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
