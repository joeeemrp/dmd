<template>
  <footer class="bg-secondary text-white pt-16 pb-8">
    <div class="container-custom">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <!-- Brand Section -->
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Icon name="mdi:coffee" class="text-white text-2xl" />
            </div>
            <span class="text-xl font-bold">
              Doma Dona <span class="text-primary">Coffee</span>
            </span>
          </div>
          <p class="text-gray-300 mb-6">
            Experience premium coffee in a modern, welcoming atmosphere. Quality in every cup.
          </p>
          <div class="flex gap-4">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full bg-white bg-opacity-10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
              :aria-label="social.name"
            >
              <Icon :name="social.icon" class="text-xl" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-lg font-semibold mb-4 text-primary">Quick Links</h3>
          <ul class="space-y-3">
            <li v-for="item in quickLinks" :key="item.path">
              <NuxtLink
                :to="item.path"
                class="text-gray-300 hover:text-primary transition-colors duration-300"
              >
                {{ item.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Business Hours -->
        <div>
          <h3 class="text-lg font-semibold mb-4 text-primary">Business Hours</h3>
          <ul class="space-y-3 text-gray-300">
            <li class="flex justify-between">
              <span>Monday - Friday:</span>
              <span class="font-medium">7AM - 8PM</span>
            </li>
            <li class="flex justify-between">
              <span>Saturday:</span>
              <span class="font-medium">8AM - 9PM</span>
            </li>
            <li class="flex justify-between">
              <span>Sunday:</span>
              <span class="font-medium">8AM - 7PM</span>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-lg font-semibold mb-4 text-primary">Contact Us</h3>
          <ul class="space-y-3 text-gray-300">
            <li class="flex items-start gap-3">
              <Icon name="mdi:map-marker" class="text-primary text-xl flex-shrink-0 mt-1" />
              <span>123 Coffee Street, Brew City, BC 12345</span>
            </li>
            <li class="flex items-center gap-3">
              <Icon name="mdi:phone" class="text-primary text-xl flex-shrink-0" />
              <a href="tel:+1234567890" class="hover:text-primary transition-colors">
                +1 (234) 567-890
              </a>
            </li>
            <li class="flex items-center gap-3">
              <Icon name="mdi:email" class="text-primary text-xl flex-shrink-0" />
              <a href="mailto:info@domadonacoffee.com" class="hover:text-primary transition-colors">
                info@domadonacoffee.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-gray-700 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-gray-400 text-sm">
            &copy; {{ currentYear }} Doma Dona Coffee. All rights reserved.
          </p>
          <div class="flex gap-6 text-sm">
            <a href="#" class="text-gray-400 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" class="text-gray-400 hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" class="text-gray-400 hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()

const socialLinks = [
  { name: 'Facebook', icon: 'mdi:facebook', url: 'https://facebook.com' },
  { name: 'Instagram', icon: 'mdi:instagram', url: 'https://instagram.com' },
  { name: 'Twitter', icon: 'mdi:twitter', url: 'https://twitter.com' },
  { name: 'LinkedIn', icon: 'mdi:linkedin', url: 'https://linkedin.com' },
]

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Menu', path: '/product' },
  { name: 'Catering', path: '/catering' },
  { name: 'News', path: '/news' },
  { name: 'Contact', path: '/contact' },
]
</script>
