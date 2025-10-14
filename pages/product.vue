<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-secondary to-secondary-700 opacity-90"></div>
      <img
        src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1920&q=80"
        alt="Coffee menu"
        class="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      
      <div class="container-custom relative z-10 text-center text-white">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          Our <span class="text-primary">Menu</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
          Discover our handcrafted coffee selections
        </p>
      </div>
    </section>

    <!-- Filter Section -->
    <section class="section bg-gray-50 py-12">
      <div class="container-custom">
        <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
          <!-- Search -->
          <div class="w-full md:w-96">
            <div class="relative">
              <Icon name="mdi:magnify" class="absolute left-4 top-1/2 transform -translate-y-1/2 text-secondary-400 text-xl" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search for coffee..."
                class="input pl-12"
              />
            </div>
          </div>
          
          <!-- Category Filter -->
          <div class="flex gap-2 flex-wrap">
            <button
              v-for="category in categories"
              :key="category"
              @click="selectedCategory = category"
              :class="[
                'px-6 py-2 rounded-lg font-medium transition-all duration-300',
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white text-secondary hover:bg-primary hover:text-white'
              ]"
            >
              {{ category }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="section bg-white">
      <div class="container-custom">
        <div v-if="filteredProducts.length === 0" class="text-center py-12">
          <Icon name="mdi:coffee-off" class="text-6xl text-secondary-300 mb-4 mx-auto" />
          <p class="text-xl text-secondary-400">No products found matching your criteria.</p>
        </div>
        
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>
      </div>
    </section>

    <!-- Info Section -->
    <section class="section bg-primary text-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <Icon name="mdi:leaf" class="text-5xl mb-4 mx-auto" />
            <h3 class="text-2xl font-bold mb-2">100% Organic</h3>
            <p class="text-white text-opacity-90">
              All our beans are certified organic and sustainably sourced
            </p>
          </div>
          <div>
            <Icon name="mdi:fire" class="text-5xl mb-4 mx-auto" />
            <h3 class="text-2xl font-bold mb-2">Fresh Roasted</h3>
            <p class="text-white text-opacity-90">
              We roast in small batches to ensure maximum freshness
            </p>
          </div>
          <div>
            <Icon name="mdi:truck-fast" class="text-5xl mb-4 mx-auto" />
            <h3 class="text-2xl font-bold mb-2">Quick Service</h3>
            <p class="text-white text-opacity-90">
              Your order is prepared with care and served quickly
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

useHead({
  title: 'Menu - Doma Dona Coffee',
  meta: [
    { name: 'description', content: 'Explore our menu of premium coffee drinks, specialty beverages, and delicious pastries at Doma Dona Coffee.' }
  ]
})

const searchQuery = ref('')
const selectedCategory = ref('All')

const categories = ['All', 'Espresso', 'Latte', 'Cold Brew', 'Specialty', 'Pastries']

const allProducts = [
  {
    id: 1,
    name: 'Classic Espresso',
    description: 'Rich and bold espresso with notes of dark chocolate and caramel',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80',
    category: 'Espresso',
    badge: 'Popular',
    tags: ['Strong', 'Bold'],
    rating: 5
  },
  {
    id: 2,
    name: 'Double Espresso',
    description: 'Double shot of our signature espresso blend',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80',
    category: 'Espresso',
    tags: ['Strong', 'Intense'],
    rating: 5
  },
  {
    id: 3,
    name: 'Caramel Latte',
    description: 'Smooth espresso with steamed milk and sweet caramel drizzle',
    price: 5.75,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
    category: 'Latte',
    tags: ['Sweet', 'Creamy'],
    rating: 5
  },
  {
    id: 4,
    name: 'Vanilla Latte',
    description: 'Classic latte with Madagascar vanilla and velvety foam',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&q=80',
    category: 'Latte',
    tags: ['Sweet', 'Classic'],
    rating: 4
  },
  {
    id: 5,
    name: 'Mocha Latte',
    description: 'Rich chocolate and espresso blend with steamed milk',
    price: 6.00,
    image: 'https://images.unsplash.com/photo-1542990253-a781e04c0082?w=400&q=80',
    category: 'Latte',
    tags: ['Chocolate', 'Sweet'],
    rating: 5
  },
  {
    id: 6,
    name: 'Cold Brew',
    description: 'Smooth, refreshing cold brew steeped for 24 hours',
    price: 5.25,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&q=80',
    category: 'Cold Brew',
    badge: 'New',
    tags: ['Refreshing', 'Smooth'],
    rating: 5
  },
  {
    id: 7,
    name: 'Nitro Cold Brew',
    description: 'Cold brew infused with nitrogen for a creamy texture',
    price: 6.00,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
    category: 'Cold Brew',
    badge: 'Popular',
    tags: ['Smooth', 'Creamy'],
    rating: 5
  },
  {
    id: 8,
    name: 'Iced Vanilla Cold Brew',
    description: 'Cold brew with vanilla syrup and cream',
    price: 5.75,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&q=80',
    category: 'Cold Brew',
    tags: ['Sweet', 'Refreshing'],
    rating: 4
  },
  {
    id: 9,
    name: 'Matcha Latte',
    description: 'Premium Japanese matcha with steamed milk',
    price: 6.25,
    image: 'https://images.unsplash.com/photo-1536013994310-e4d7a4f3f078?w=400&q=80',
    category: 'Specialty',
    tags: ['Healthy', 'Unique'],
    rating: 4
  },
  {
    id: 10,
    name: 'Chai Latte',
    description: 'Spiced chai tea with steamed milk and honey',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1578374173713-155f29c211c8?w=400&q=80',
    category: 'Specialty',
    tags: ['Spiced', 'Warm'],
    rating: 5
  },
  {
    id: 11,
    name: 'Croissant',
    description: 'Buttery, flaky French croissant baked fresh daily',
    price: 3.50,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
    category: 'Pastries',
    tags: ['Buttery', 'Fresh'],
    rating: 5
  },
  {
    id: 12,
    name: 'Blueberry Muffin',
    description: 'Moist muffin loaded with fresh blueberries',
    price: 4.00,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80',
    category: 'Pastries',
    tags: ['Sweet', 'Fruit'],
    rating: 4
  }
]

const filteredProducts = computed(() => {
  let filtered = allProducts

  // Filter by category
  if (selectedCategory.value !== 'All') {
    filtered = filtered.filter(p => p.category === selectedCategory.value)
  }

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some(tag => tag.toLowerCase().includes(query))
    )
  }

  return filtered
})

const handleAddToCart = (product: any) => {
  console.log('Added to cart:', product)
  // Implement cart functionality
}
</script>
