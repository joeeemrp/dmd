<template>
  <div class="bg-primary py-12 px-6 rounded-2xl shadow-lg">
    <div class="max-w-2xl mx-auto text-center">
      <Icon name="mdi:email-newsletter" class="text-white text-5xl mb-4 mx-auto" />
      <h2 class="text-3xl font-bold text-white mb-3">
        Stay Connected
      </h2>
      <p class="text-white text-opacity-90 mb-8">
        Subscribe to our newsletter for exclusive offers, coffee tips, and updates on new products.
      </p>
      
      <form @submit.prevent="handleSubmit" class="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
        <input
          v-model="email"
          type="email"
          required
          placeholder="Enter your email address"
          class="flex-1 px-6 py-4 rounded-lg outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all"
          :disabled="isSubmitting"
        />
        <BaseButton
          type="submit"
          variant="secondary"
          size="lg"
          :loading="isSubmitting"
          icon="mdi:send"
          class="sm:w-auto"
        >
          Subscribe
        </BaseButton>
      </form>
      
      <p v-if="successMessage" class="mt-4 text-white bg-white bg-opacity-20 py-2 px-4 rounded-lg inline-block">
        {{ successMessage }}
      </p>
      
      <p v-if="errorMessage" class="mt-4 text-white bg-red-500 bg-opacity-30 py-2 px-4 rounded-lg inline-block">
        {{ errorMessage }}
      </p>
      
      <p class="text-white text-opacity-75 text-sm mt-6">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const handleSubmit = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  isSubmitting.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    successMessage.value = '🎉 Thank you for subscribing!'
    email.value = ''
  } catch (error) {
    errorMessage.value = 'Something went wrong. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
