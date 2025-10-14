<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-secondary to-secondary-700 opacity-95"></div>
      <img
        src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1920&q=80"
        alt="Coffee background"
        class="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      
      <div class="container-custom relative z-10 text-center text-white">
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
          Welcome to <span class="text-primary">Doma Dona</span>
        </h1>
        <p class="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto animate-slide-up">
          Experience the perfect blend of premium coffee and modern atmosphere
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <BaseButton to="/product" variant="primary" size="lg" icon="mdi:coffee">
            Explore Menu
          </BaseButton>
          <BaseButton to="/catering" variant="secondary" size="lg" icon="mdi:party-popper">
            Book Catering
          </BaseButton>
        </div>
      </div>
      
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Icon name="mdi:chevron-down" class="text-white text-4xl" />
      </div>
    </section>

    <!-- Featured Products Section -->
    <section class="section bg-white">
      <div class="container-custom">
        <h2 class="section-title text-secondary">
          Our <span class="text-primary">Signature</span> Blends
        </h2>
        <p class="section-subtitle">
          Discover our handcrafted coffee selections, roasted to perfection
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>
        
        <div class="text-center mt-12">
          <BaseButton to="/product" variant="outline" size="lg" icon="mdi:arrow-right">
            View Full Menu
          </BaseButton>
        </div>
      </div>
    </section>

    <!-- About Preview Section -->
    <section class="section bg-gray-50">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="order-2 lg:order-1">
            <h2 class="text-4xl font-bold text-secondary mb-6">
              Crafting Coffee <span class="text-primary">Excellence</span> Since 2020
            </h2>
            <p class="text-lg text-secondary-400 mb-6">
              At Doma Dona Coffee, we believe in the art of coffee making. Every bean is carefully selected 
              from sustainable farms, roasted with precision, and brewed with passion.
            </p>
            <div class="space-y-4 mb-8">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="mdi:leaf" class="text-white text-xl" />
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Sustainable Sourcing</h3>
                  <p class="text-secondary-400">Direct trade relationships with ethical coffee farms worldwide</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="mdi:fire" class="text-white text-xl" />
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Expert Roasting</h3>
                  <p class="text-secondary-400">Small-batch roasting to bring out unique flavor profiles</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="mdi:heart" class="text-white text-xl" />
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Passionate Baristas</h3>
                  <p class="text-secondary-400">Trained professionals dedicated to the perfect cup</p>
                </div>
              </div>
            </div>
            <BaseButton to="/about" variant="primary" size="lg" icon="mdi:information">
              Learn More About Us
            </BaseButton>
          </div>
          <div class="order-1 lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"
              alt="Coffee shop interior"
              class="rounded-2xl shadow-lg w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section bg-primary text-white">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div v-for="stat in stats" :key="stat.label" class="animate-fade-in">
            <Icon :name="stat.icon" class="text-5xl mb-4 mx-auto" />
            <div class="text-4xl font-bold mb-2">{{ stat.value }}</div>
            <div class="text-white text-opacity-90">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="section bg-white">
      <div class="container-custom">
        <h2 class="section-title text-secondary">
          What Our <span class="text-primary">Customers</span> Say
        </h2>
        <p class="section-subtitle">
          Don't just take our word for it
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="testimonial in testimonials" :key="testimonial.name" class="card p-8">
            <div class="flex gap-1 mb-4">
              <Icon v-for="i in 5" :key="i" name="mdi:star" class="text-primary text-xl" />
            </div>
            <p class="text-secondary-400 mb-6 italic">"{{ testimonial.text }}"</p>
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span class="text-white font-bold">{{ testimonial.name.charAt(0) }}</span>
              </div>
              <div>
                <div class="font-semibold text-secondary">{{ testimonial.name }}</div>
                <div class="text-sm text-secondary-400">{{ testimonial.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="section bg-gray-50">
      <div class="container-custom max-w-4xl">
        <NewsletterSignup />
      </div>
    </section>

    <!-- Location/Hours Section -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 class="text-3xl font-bold text-secondary mb-6">Visit Us</h2>
            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <Icon name="mdi:map-marker" class="text-primary text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Location</h3>
                  <p class="text-secondary-400">123 Coffee Street, Brew City, BC 12345</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <Icon name="mdi:clock" class="text-primary text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Hours</h3>
                  <div class="space-y-1 text-secondary-400">
                    <p>Monday - Friday: 7:00 AM - 8:00 PM</p>
                    <p>Saturday: 8:00 AM - 9:00 PM</p>
                    <p>Sunday: 8:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <Icon name="mdi:phone" class="text-primary text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Contact</h3>
                  <p class="text-secondary-400">+1 (234) 567-890</p>
                  <p class="text-secondary-400">info@domadonacoffee.com</p>
                </div>
              </div>
            </div>
            <BaseButton to="/contact" variant="primary" size="lg" icon="mdi:message" class="mt-8">
              Get In Touch
            </BaseButton>
          </div>
          <div class="bg-gray-200 rounded-2xl overflow-hidden h-[400px]">
            <!-- Placeholder for map -->
            <div class="w-full h-full flex items-center justify-center text-secondary-400">
              <div class="text-center">
                <Icon name="mdi:map" class="text-6xl mb-4 mx-auto" />
                <p>Map Integration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// SEO Meta
useHead({
  title: 'Home - Doma Dona Coffee',
  meta: [
    { name: 'description', content: 'Experience premium coffee at Doma Dona Coffee. Discover our signature blends, cozy atmosphere, and exceptional service.' }
  ]
})

const featuredProducts = [
  {
    id: 1,
    name: 'Classic Espresso',
    description: 'Rich and bold espresso with notes of dark chocolate and caramel',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80',
    badge: 'Popular',
    tags: ['Strong', 'Bold'],
    rating: 5
  },
  {
    id: 2,
    name: 'Caramel Latte',
    description: 'Smooth espresso with steamed milk and sweet caramel drizzle',
    price: 5.75,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
    tags: ['Sweet', 'Creamy'],
    rating: 5
  },
  {
    id: 3,
    name: 'Cold Brew',
    description: 'Smooth, refreshing cold brew steeped for 24 hours',
    price: 5.25,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&q=80',
    badge: 'New',
    tags: ['Refreshing', 'Smooth'],
    rating: 5
  }
]

const stats = [
  { icon: 'mdi:coffee', value: '50K+', label: 'Cups Served' },
  { icon: 'mdi:star', value: '4.9', label: 'Average Rating' },
  { icon: 'mdi:account-group', value: '10K+', label: 'Happy Customers' },
  { icon: 'mdi:earth', value: '15+', label: 'Coffee Origins' }
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Coffee Enthusiast',
    text: 'The best coffee shop in town! The atmosphere is perfect for work, and the coffee is absolutely divine.'
  },
  {
    name: 'Michael Chen',
    role: 'Regular Customer',
    text: 'I come here every morning. The baristas know my order by heart, and the quality is consistently excellent.'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Food Blogger',
    text: 'Doma Dona has become my go-to spot. Their specialty drinks are creative, and the pastries are amazing!'
  }
]

const handleAddToCart = (product: any) => {
  console.log('Added to cart:', product)
  // Implement cart functionality
}
</script>
