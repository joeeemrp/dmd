<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-secondary to-secondary-700 opacity-90"></div>
      <img
        src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&q=80"
        alt="Coffee catering"
        class="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      
      <div class="container-custom relative z-10 text-center text-white">
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
          Coffee <span class="text-primary">Catering</span>
        </h1>
        <p class="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto animate-slide-up">
          Elevate your event with our professional coffee catering services
        </p>
        <BaseButton
          @click="scrollToBooking"
          variant="primary"
          size="lg"
          icon="mdi:calendar"
          class="animate-slide-up"
        >
          Book Your Event
        </BaseButton>
      </div>
    </section>

    <!-- Services Overview -->
    <section class="section bg-white">
      <div class="container-custom">
        <h2 class="section-title text-secondary">
          Our <span class="text-primary">Catering</span> Services
        </h2>
        <p class="section-subtitle">
          From intimate gatherings to large corporate events
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="service in services" :key="service.title" class="card p-8 text-center group">
            <div class="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 transform transition-transform duration-300 group-hover:scale-110">
              <Icon :name="service.icon" class="text-white text-4xl" />
            </div>
            <h3 class="text-2xl font-bold text-secondary mb-4">{{ service.title }}</h3>
            <p class="text-secondary-400 mb-4">{{ service.description }}</p>
            <ul class="text-sm text-secondary-400 space-y-2">
              <li v-for="feature in service.features" :key="feature" class="flex items-center gap-2">
                <Icon name="mdi:check-circle" class="text-primary flex-shrink-0" />
                <span>{{ feature }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Packages Section -->
    <section class="section bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title text-secondary">
          Catering <span class="text-primary">Packages</span>
        </h2>
        <p class="section-subtitle">
          Choose the perfect package for your event
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="pkg in packages"
            :key="pkg.name"
            :class="[
              'card p-8 relative',
              pkg.featured && 'ring-4 ring-primary transform scale-105'
            ]"
          >
            <div v-if="pkg.featured" class="absolute top-0 right-8 bg-primary text-white px-4 py-1 text-sm font-semibold transform -translate-y-1/2">
              POPULAR
            </div>
            
            <h3 class="text-2xl font-bold text-secondary mb-2">{{ pkg.name }}</h3>
            <div class="text-4xl font-bold text-primary mb-4">
              ${{ pkg.price }}
              <span class="text-lg text-secondary-400 font-normal">/person</span>
            </div>
            <p class="text-secondary-400 mb-6">{{ pkg.description }}</p>
            
            <ul class="space-y-3 mb-8">
              <li v-for="item in pkg.includes" :key="item" class="flex items-start gap-3">
                <Icon name="mdi:check-circle" class="text-primary flex-shrink-0 mt-1" />
                <span class="text-secondary-400">{{ item }}</span>
              </li>
            </ul>
            
            <BaseButton
              @click="selectPackage(pkg)"
              :variant="pkg.featured ? 'primary' : 'outline'"
              :full-width="true"
              icon="mdi:arrow-right"
            >
              Select Package
            </BaseButton>
          </div>
        </div>
        
        <p class="text-center text-secondary-400 mt-8">
          All packages include professional baristas and premium coffee beans. 
          <NuxtLink to="/contact" class="text-primary hover:underline">Contact us</NuxtLink> for custom quotes.
        </p>
      </div>
    </section>

    <!-- Event Gallery -->
    <section class="section bg-white">
      <div class="container-custom">
        <h2 class="section-title text-secondary">
          Past <span class="text-primary">Events</span>
        </h2>
        <p class="section-subtitle">
          See our coffee catering in action
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(event, index) in eventGallery"
            :key="index"
            class="relative overflow-hidden rounded-2xl h-80 group cursor-pointer"
          >
            <img
              :src="event.image"
              :alt="event.title"
              class="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent opacity-80"></div>
            <div class="absolute bottom-6 left-6 right-6 text-white">
              <h3 class="text-xl font-bold mb-1">{{ event.title }}</h3>
              <p class="text-sm text-gray-200">{{ event.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="section bg-primary text-white">
      <div class="container-custom">
        <h2 class="text-4xl font-bold text-center mb-12">
          Why Choose <span class="text-white">Our Catering</span>
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="reason in reasons" :key="reason.title" class="text-center">
            <Icon :name="reason.icon" class="text-5xl mb-4 mx-auto" />
            <h3 class="text-xl font-bold mb-2">{{ reason.title }}</h3>
            <p class="text-white text-opacity-90">{{ reason.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Booking Form Section -->
    <section id="booking" class="section bg-white">
      <div class="container-custom max-w-4xl">
        <h2 class="section-title text-secondary">
          Book Your <span class="text-primary">Event</span>
        </h2>
        <p class="section-subtitle">
          Fill out the form below and we'll get back to you within 24 hours
        </p>
        
        <div class="card p-8 lg:p-12">
          <form @submit.prevent="handleBookingSubmit" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="name" class="block text-sm font-medium text-secondary mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  v-model="bookingForm.name"
                  type="text"
                  required
                  class="input"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label for="email" class="block text-sm font-medium text-secondary mb-2">
                  Email Address *
                </label>
                <input
                  id="email"
                  v-model="bookingForm.email"
                  type="email"
                  required
                  class="input"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="phone" class="block text-sm font-medium text-secondary mb-2">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  v-model="bookingForm.phone"
                  type="tel"
                  required
                  class="input"
                  placeholder="+1 (234) 567-890"
                />
              </div>
              
              <div>
                <label for="eventDate" class="block text-sm font-medium text-secondary mb-2">
                  Event Date *
                </label>
                <input
                  id="eventDate"
                  v-model="bookingForm.eventDate"
                  type="date"
                  required
                  class="input"
                />
              </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="eventType" class="block text-sm font-medium text-secondary mb-2">
                  Event Type *
                </label>
                <select
                  id="eventType"
                  v-model="bookingForm.eventType"
                  required
                  class="input"
                >
                  <option value="">Select event type</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="wedding">Wedding</option>
                  <option value="private">Private Party</option>
                  <option value="conference">Conference</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label for="guests" class="block text-sm font-medium text-secondary mb-2">
                  Number of Guests *
                </label>
                <input
                  id="guests"
                  v-model.number="bookingForm.guests"
                  type="number"
                  required
                  min="10"
                  class="input"
                  placeholder="50"
                />
              </div>
            </div>
            
            <div>
              <label for="package" class="block text-sm font-medium text-secondary mb-2">
                Preferred Package
              </label>
              <select
                id="package"
                v-model="bookingForm.package"
                class="input"
              >
                <option value="">Select a package</option>
                <option value="basic">Basic - $8/person</option>
                <option value="premium">Premium - $15/person</option>
                <option value="deluxe">Deluxe - $25/person</option>
              </select>
            </div>
            
            <div>
              <label for="message" class="block text-sm font-medium text-secondary mb-2">
                Additional Details
              </label>
              <textarea
                id="message"
                v-model="bookingForm.message"
                rows="5"
                class="textarea"
                placeholder="Tell us more about your event, special requirements, or questions..."
              />
            </div>
            
            <div v-if="bookingMessage" :class="['p-4 rounded-lg', bookingSuccess ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600']">
              {{ bookingMessage }}
            </div>
            
            <BaseButton
              type="submit"
              variant="primary"
              size="lg"
              :full-width="true"
              :loading="isSubmitting"
              icon="mdi:send"
            >
              Submit Booking Request
            </BaseButton>
          </form>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="section bg-gray-50">
      <div class="container-custom max-w-4xl">
        <h2 class="section-title text-secondary">
          Frequently Asked <span class="text-primary">Questions</span>
        </h2>
        
        <div class="space-y-4">
          <div v-for="(faq, index) in faqs" :key="index" class="card">
            <button
              @click="toggleFaq(index)"
              class="w-full p-6 flex items-center justify-between text-left"
            >
              <h3 class="text-lg font-semibold text-secondary pr-4">{{ faq.question }}</h3>
              <Icon
                :name="activeFaq === index ? 'mdi:chevron-up' : 'mdi:chevron-down'"
                class="text-primary text-2xl flex-shrink-0 transition-transform"
              />
            </button>
            <div
              v-show="activeFaq === index"
              class="px-6 pb-6 text-secondary-400"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

useHead({
  title: 'Coffee Catering - Doma Dona Coffee',
  meta: [
    { name: 'description', content: 'Professional coffee catering services for corporate events, weddings, and private parties. Book Doma Dona Coffee today!' }
  ]
})

const activeFaq = ref<number | null>(null)
const isSubmitting = ref(false)
const bookingMessage = ref('')
const bookingSuccess = ref(false)

const bookingForm = reactive({
  name: '',
  email: '',
  phone: '',
  eventDate: '',
  eventType: '',
  guests: null as number | null,
  package: '',
  message: ''
})

const services = [
  {
    title: 'Corporate Events',
    icon: 'mdi:office-building',
    description: 'Professional coffee service for meetings, conferences, and company gatherings',
    features: ['On-site baristas', 'Custom branding', 'Flexible setup', 'Premium equipment']
  },
  {
    title: 'Weddings',
    icon: 'mdi:heart',
    description: 'Make your special day even more memorable with our elegant coffee bar',
    features: ['Beautiful setup', 'Specialty drinks', 'Dessert pairings', 'Personalized menu']
  },
  {
    title: 'Private Parties',
    icon: 'mdi:party-popper',
    description: 'Elevate any celebration with our mobile coffee catering',
    features: ['Custom packages', 'Interactive experience', 'All equipment provided', 'Flexible hours']
  }
]

const packages = [
  {
    name: 'Basic',
    price: 8,
    description: 'Perfect for smaller gatherings',
    includes: [
      '2 coffee varieties',
      'Basic milk options',
      'Sweeteners & condiments',
      'Cups, lids & stirrers',
      'Setup & cleanup'
    ],
    featured: false
  },
  {
    name: 'Premium',
    price: 15,
    description: 'Our most popular choice',
    includes: [
      '4 coffee varieties',
      'Multiple milk alternatives',
      'Specialty syrups',
      'Premium cups & accessories',
      'Professional barista',
      'Latte art available',
      'Setup & cleanup'
    ],
    featured: true
  },
  {
    name: 'Deluxe',
    price: 25,
    description: 'The ultimate coffee experience',
    includes: [
      'Unlimited coffee varieties',
      'Espresso bar setup',
      'All milk alternatives',
      'Full syrup selection',
      'Premium branded cups',
      '2 professional baristas',
      'Custom drink menu',
      'Pastry & snack options',
      'Extended service hours',
      'Setup & cleanup'
    ],
    featured: false
  }
]

const eventGallery = [
  {
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80',
    title: 'Corporate Conference',
    description: '500+ attendees • San Francisco'
  },
  {
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
    title: 'Elegant Wedding',
    description: 'Outdoor ceremony • Napa Valley'
  },
  {
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80',
    title: 'Birthday Celebration',
    description: 'Private party • 75 guests'
  },
  {
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80',
    title: 'Product Launch',
    description: 'Tech startup • 200 guests'
  },
  {
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80',
    title: 'Charity Gala',
    description: 'Fundraising event • 300 attendees'
  },
  {
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80',
    title: 'Morning Meeting',
    description: 'Weekly executive breakfast'
  }
]

const reasons = [
  {
    icon: 'mdi:star',
    title: 'Premium Quality',
    description: 'Only the finest beans and equipment'
  },
  {
    icon: 'mdi:account-star',
    title: 'Expert Baristas',
    description: 'Trained professionals with years of experience'
  },
  {
    icon: 'mdi:truck-fast',
    title: 'Reliable Service',
    description: 'On-time arrival and seamless execution'
  },
  {
    icon: 'mdi:cash-multiple',
    title: 'Competitive Pricing',
    description: 'Transparent rates with no hidden fees'
  }
]

const faqs = [
  {
    question: 'What is the minimum number of guests?',
    answer: 'We typically require a minimum of 25 guests for catering services. However, we can accommodate smaller events on a case-by-case basis. Please contact us to discuss your specific needs.'
  },
  {
    question: 'How far in advance should I book?',
    answer: 'We recommend booking at least 2-3 weeks in advance for most events. For large events (100+ guests) or during peak season, we suggest 4-6 weeks notice to ensure availability.'
  },
  {
    question: 'Do you provide equipment and supplies?',
    answer: 'Yes! All packages include professional espresso machines, grinders, serving equipment, cups, lids, stirrers, and all necessary supplies. We handle setup and cleanup.'
  },
  {
    question: 'Can you accommodate dietary restrictions?',
    answer: 'Absolutely! We offer various milk alternatives including oat, almond, soy, and coconut milk. We can also provide sugar-free syrups and accommodate other dietary needs.'
  },
  {
    question: 'What if I need to cancel or reschedule?',
    answer: 'We understand plans change. Cancellations made 14+ days before the event receive a full refund. Cancellations within 14 days are subject to a 50% cancellation fee. We\'re happy to help reschedule when possible.'
  },
  {
    question: 'Do you travel outside your area?',
    answer: 'Yes, we can travel to locations outside our immediate area. Additional travel fees may apply for events more than 50 miles from our location. Contact us for specific pricing.'
  }
]

const scrollToBooking = () => {
  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
}

const selectPackage = (pkg: any) => {
  bookingForm.package = pkg.name.toLowerCase()
  scrollToBooking()
}

const toggleFaq = (index: number) => {
  activeFaq.value = activeFaq.value === index ? null : index
}

const handleBookingSubmit = async () => {
  isSubmitting.value = true
  bookingMessage.value = ''
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    bookingSuccess.value = true
    bookingMessage.value = 'Thank you for your booking request! We will contact you within 24 hours to confirm the details.'
    
    // Reset form
    Object.keys(bookingForm).forEach(key => {
      bookingForm[key as keyof typeof bookingForm] = typeof bookingForm[key as keyof typeof bookingForm] === 'number' ? null : ''
    })
  } catch (error) {
    bookingSuccess.value = false
    bookingMessage.value = 'Something went wrong. Please try again or contact us directly.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
