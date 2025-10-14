<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-secondary to-secondary-700 opacity-90"></div>
      <img
        src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1920&q=80"
        alt="Contact us"
        class="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      
      <div class="container-custom relative z-10 text-center text-white">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          Get in <span class="text-primary">Touch</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
          We'd love to hear from you
        </p>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div>
            <h2 class="text-3xl font-bold text-secondary mb-6">Send Us a Message</h2>
            <p class="text-secondary-400 mb-8">
              Have a question, comment, or special request? Fill out the form below and 
              we'll get back to you as soon as possible.
            </p>
            <ContactForm @submit="handleFormSubmit" />
          </div>

          <!-- Contact Information -->
          <div>
            <h2 class="text-3xl font-bold text-secondary mb-6">Contact Information</h2>
            
            <div class="space-y-6 mb-8">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="mdi:map-marker" class="text-white text-xl" />
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Visit Us</h3>
                  <p class="text-secondary-400">123 Coffee Street</p>
                  <p class="text-secondary-400">Brew City, BC 12345</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="mdi:phone" class="text-white text-xl" />
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Call Us</h3>
                  <a href="tel:+1234567890" class="text-secondary-400 hover:text-primary transition-colors">
                    +1 (234) 567-890
                  </a>
                  <p class="text-secondary-400 text-sm mt-1">Mon-Fri: 7AM - 8PM</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="mdi:email" class="text-white text-xl" />
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Email Us</h3>
                  <a href="mailto:info@domadonacoffee.com" class="text-secondary-400 hover:text-primary transition-colors">
                    info@domadonacoffee.com
                  </a>
                  <p class="text-secondary-400 text-sm mt-1">We'll respond within 24 hours</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="mdi:clock" class="text-white text-xl" />
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-secondary mb-2">Business Hours</h3>
                  <div class="text-secondary-400 space-y-1">
                    <p>Monday - Friday: 7:00 AM - 8:00 PM</p>
                    <p>Saturday: 8:00 AM - 9:00 PM</p>
                    <p>Sunday: 8:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Social Media -->
            <div class="card p-6">
              <h3 class="text-xl font-semibold text-secondary mb-4">Follow Us</h3>
              <div class="flex gap-4">
                <a
                  v-for="social in socialLinks"
                  :key="social.name"
                  :href="social.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-12 h-12 rounded-full bg-primary hover:bg-primary-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  :aria-label="social.name"
                >
                  <Icon :name="social.icon" class="text-white text-xl" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="section bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title text-secondary">
          Find <span class="text-primary">Our Location</span>
        </h2>
        <div class="bg-gray-200 rounded-2xl overflow-hidden h-[500px] shadow-lg">
          <!-- Placeholder for map integration -->
          <div class="w-full h-full flex items-center justify-center text-secondary-400">
            <div class="text-center">
              <Icon name="mdi:map-marker-radius" class="text-8xl mb-4 mx-auto text-primary" />
              <p class="text-xl font-semibold mb-2">Map Integration</p>
              <p>123 Coffee Street, Brew City, BC 12345</p>
              <a 
                href="https://maps.google.com" 
                target="_blank"
                rel="noopener noreferrer"
                class="inline-block mt-4"
              >
                <BaseButton variant="primary" icon="mdi:directions">
                  Get Directions
                </BaseButton>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="section bg-white">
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
import { ref } from 'vue'

useHead({
  title: 'Contact Us - Doma Dona Coffee',
  meta: [
    { name: 'description', content: 'Get in touch with Doma Dona Coffee. Visit us, call us, or send us a message. We\'re here to help!' }
  ]
})

const activeFaq = ref<number | null>(null)

const socialLinks = [
  { name: 'Facebook', icon: 'mdi:facebook', url: 'https://facebook.com' },
  { name: 'Instagram', icon: 'mdi:instagram', url: 'https://instagram.com' },
  { name: 'Twitter', icon: 'mdi:twitter', url: 'https://twitter.com' },
  { name: 'LinkedIn', icon: 'mdi:linkedin', url: 'https://linkedin.com' }
]

const faqs = [
  {
    question: 'Do you offer Wi-Fi?',
    answer: 'Yes! We offer free high-speed Wi-Fi to all our customers. Perfect for remote work or studying.'
  },
  {
    question: 'Can I make reservations for large groups?',
    answer: 'Absolutely! For groups of 10 or more, please contact us at least 48 hours in advance to ensure we can accommodate your party.'
  },
  {
    question: 'Do you have dairy-free and vegan options?',
    answer: 'Yes, we offer oat milk, almond milk, and soy milk alternatives. We also have a selection of vegan pastries and snacks.'
  },
  {
    question: 'Is parking available?',
    answer: 'We have a small parking lot with 15 spaces on a first-come, first-served basis. Street parking is also available nearby.'
  },
  {
    question: 'Do you sell coffee beans?',
    answer: 'Yes! All our coffee beans are available for purchase. Ask our baristas about our current selection and brewing recommendations.'
  }
]

const toggleFaq = (index: number) => {
  activeFaq.value = activeFaq.value === index ? null : index
}

const handleFormSubmit = (data: any) => {
  console.log('Form submitted:', data)
  // Handle form submission
}
</script>
