<template>
  <BaseCard
    :image="product.image"
    :image-alt="product.name"
    :badge="product.badge"
    :hover="true"
    class="product-card"
  >
    <template #default>
      <div class="flex items-start justify-between mb-2">
        <h3 class="text-xl font-semibold text-secondary">{{ product.name }}</h3>
        <span class="text-primary font-bold text-lg">${{ product.price }}</span>
      </div>
      
      <p class="text-secondary-400 text-sm mb-4">{{ product.description }}</p>
      
      <div v-if="product.tags && product.tags.length > 0" class="flex flex-wrap gap-2 mb-4">
        <span
          v-for="tag in product.tags"
          :key="tag"
          class="text-xs px-2 py-1 bg-gray-100 text-secondary-500 rounded-full"
        >
          {{ tag }}
        </span>
      </div>
      
      <div v-if="showRating && product.rating" class="flex items-center gap-2 mb-4">
        <div class="flex gap-1">
          <Icon
            v-for="i in 5"
            :key="i"
            name="mdi:star"
            :class="i <= product.rating ? 'text-primary' : 'text-gray-300'"
          />
        </div>
        <span class="text-sm text-secondary-400">({{ product.rating }})</span>
      </div>
    </template>
    
    <template #footer>
      <BaseButton
        variant="primary"
        :full-width="true"
        icon="mdi:cart-plus"
        @click="handleAddToCart"
      >
        Add to Cart
      </BaseButton>
    </template>
  </BaseCard>
</template>

<script setup lang="ts">
interface Product {
  id: number | string
  name: string
  description: string
  price: number
  image: string
  badge?: string
  tags?: string[]
  rating?: number
}

interface Props {
  product: Product
  showRating?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showRating: true,
})

const emit = defineEmits<{
  addToCart: [product: Product]
}>()

const handleAddToCart = () => {
  emit('addToCart', props.product)
}
</script>

<style scoped>
.product-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}
</style>
