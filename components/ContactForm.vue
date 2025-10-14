<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div v-if="showName" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label for="firstName" class="block text-sm font-medium text-secondary mb-2">
          First Name *
        </label>
        <input
          id="firstName"
          v-model="formData.firstName"
          type="text"
          required
          class="input"
          placeholder="John"
        />
      </div>
      <div>
        <label for="lastName" class="block text-sm font-medium text-secondary mb-2">
          Last Name *
        </label>
        <input
          id="lastName"
          v-model="formData.lastName"
          type="text"
          required
          class="input"
          placeholder="Doe"
        />
      </div>
    </div>
    
    <div>
      <label for="email" class="block text-sm font-medium text-secondary mb-2">
        Email Address *
      </label>
      <input
        id="email"
        v-model="formData.email"
        type="email"
        required
        class="input"
        placeholder="john.doe@example.com"
      />
    </div>
    
    <div v-if="showPhone">
      <label for="phone" class="block text-sm font-medium text-secondary mb-2">
        Phone Number {{ phoneRequired ? '*' : '(Optional)' }}
      </label>
      <input
        id="phone"
        v-model="formData.phone"
        type="tel"
        :required="phoneRequired"
        class="input"
        placeholder="+1 (234) 567-890"
      />
    </div>
    
    <div v-if="showSubject">
      <label for="subject" class="block text-sm font-medium text-secondary mb-2">
        Subject *
      </label>
      <input
        id="subject"
        v-model="formData.subject"
        type="text"
        required
        class="input"
        placeholder="How can we help you?"
      />
    </div>
    
    <div>
      <label for="message" class="block text-sm font-medium text-secondary mb-2">
        Message *
      </label>
      <textarea
        id="message"
        v-model="formData.message"
        :rows="messageRows"
        required
        class="textarea"
        placeholder="Tell us more about your inquiry..."
      />
    </div>
    
    <div v-if="showConsent" class="flex items-start gap-3">
      <input
        id="consent"
        v-model="formData.consent"
        type="checkbox"
        required
        class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
      />
      <label for="consent" class="text-sm text-secondary-400">
        I agree to the privacy policy and consent to receiving communications from Doma Dona Coffee. *
      </label>
    </div>
    
    <div v-if="errorMessage" class="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
      {{ errorMessage }}
    </div>
    
    <div v-if="successMessage" class="p-4 bg-green-50 border border-green-200 rounded-lg text-green-600 text-sm">
      {{ successMessage }}
    </div>
    
    <BaseButton
      type="submit"
      variant="primary"
      size="lg"
      :full-width="true"
      :loading="isSubmitting"
      icon="mdi:send"
    >
      {{ submitButtonText }}
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

interface Props {
  showName?: boolean
  showPhone?: boolean
  phoneRequired?: boolean
  showSubject?: boolean
  showConsent?: boolean
  messageRows?: number
  submitButtonText?: string
}

const props = withDefaults(defineProps<Props>(), {
  showName: true,
  showPhone: true,
  phoneRequired: false,
  showSubject: true,
  showConsent: true,
  messageRows: 6,
  submitButtonText: 'Send Message',
})

const emit = defineEmits<{
  submit: [data: typeof formData]
}>()

const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  consent: false,
})

const isSubmitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const handleSubmit = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  isSubmitting.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    emit('submit', { ...formData })
    
    successMessage.value = 'Thank you for your message! We will get back to you soon.'
    
    // Reset form
    Object.keys(formData).forEach(key => {
      formData[key as keyof typeof formData] = typeof formData[key as keyof typeof formData] === 'boolean' ? false : ''
    })
  } catch (error) {
    errorMessage.value = 'Something went wrong. Please try again later.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
