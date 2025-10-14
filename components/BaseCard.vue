<template>
  <div :class="cardClasses">
    <div v-if="image" class="relative overflow-hidden" :class="imageContainerClasses">
      <img
        :src="image"
        :alt="imageAlt"
        class="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
      />
      <div v-if="badge" class="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
        {{ badge }}
      </div>
    </div>
    
    <div :class="contentClasses">
      <h3 v-if="title" class="text-xl font-semibold text-secondary mb-2">
        {{ title }}
      </h3>
      <p v-if="description" class="text-secondary-400 mb-4">
        {{ description }}
      </p>
      <slot />
    </div>
    
    <div v-if="$slots.footer" class="px-6 pb-6 pt-4 border-t border-gray-100">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title?: string
  description?: string
  image?: string
  imageAlt?: string
  badge?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  imageHeight?: string
}

const props = withDefaults(defineProps<Props>(), {
  hover: true,
  padding: 'md',
  imageHeight: 'h-48',
})

const cardClasses = computed(() => [
  'card overflow-hidden',
  props.hover && 'group cursor-pointer transform transition-all duration-300 hover:-translate-y-1',
])

const imageContainerClasses = computed(() => [
  props.imageHeight,
  'bg-gray-100',
])

const contentClasses = computed(() => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }
  return paddingClasses[props.padding]
})
</script>
