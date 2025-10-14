<template>
  <section :class="['relative flex items-center justify-center overflow-hidden', heightClass]">
    <!-- Overlay -->
    <div :class="['absolute inset-0', overlayClass]"></div>
    
    <!-- Background Image -->
    <img
      v-if="backgroundImage"
      :src="backgroundImage"
      :alt="imageAlt"
      class="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
    />
    
    <!-- Content -->
    <div class="container-custom relative z-10 text-center" :class="textColorClass">
      <h1 v-if="title" :class="['font-bold mb-6', titleSizeClass]">
        <template v-if="highlightText">
          {{ title.replace(highlightText, '') }}
          <span class="text-primary">{{ highlightText }}</span>
        </template>
        <template v-else>
          {{ title }}
        </template>
      </h1>
      
      <p v-if="subtitle" :class="['mb-8 max-w-3xl mx-auto', subtitleSizeClass]">
        {{ subtitle }}
      </p>
      
      <slot name="actions" />
      
      <slot />
    </div>
    
    <!-- Scroll Indicator -->
    <div v-if="showScrollIndicator" class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <Icon name="mdi:chevron-down" :class="['text-4xl', textColorClass]" />
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  subtitle?: string
  highlightText?: string
  backgroundImage?: string
  imageAlt?: string
  height?: 'small' | 'medium' | 'large' | 'full'
  overlay?: 'light' | 'dark' | 'primary'
  textColor?: 'white' | 'dark'
  showScrollIndicator?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  height: 'medium',
  overlay: 'dark',
  textColor: 'white',
  imageAlt: 'Hero background',
  showScrollIndicator: false,
})

const heightClass = computed(() => {
  const heights = {
    small: 'h-[40vh] min-h-[300px]',
    medium: 'h-[60vh] min-h-[400px]',
    large: 'h-[80vh] min-h-[600px]',
    full: 'h-screen',
  }
  return heights[props.height]
})

const overlayClass = computed(() => {
  const overlays = {
    light: 'bg-white opacity-80',
    dark: 'bg-gradient-to-br from-secondary to-secondary-700 opacity-90',
    primary: 'bg-gradient-to-br from-primary to-primary-700 opacity-85',
  }
  return overlays[props.overlay]
})

const textColorClass = computed(() => {
  return props.textColor === 'white' ? 'text-white' : 'text-secondary'
})

const titleSizeClass = computed(() => {
  return props.height === 'full' 
    ? 'text-5xl md:text-6xl lg:text-7xl'
    : 'text-4xl md:text-5xl lg:text-6xl'
})

const subtitleSizeClass = computed(() => {
  return props.height === 'full'
    ? 'text-xl md:text-2xl'
    : 'text-lg md:text-xl'
})
</script>
