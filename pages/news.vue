<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-secondary to-secondary-700 opacity-90"></div>
      <img
        src="https://images.unsplash.com/photo-1504382103100-db7e92322d39?w=1920&q=80"
        alt="News and updates"
        class="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      
      <div class="container-custom relative z-10 text-center text-white">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          Coffee <span class="text-primary">News</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
          Stay updated with the latest from Doma Dona
        </p>
      </div>
    </section>

    <!-- Featured Article -->
    <section class="section bg-white">
      <div class="container-custom max-w-6xl">
        <div class="card overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <img
              :src="featuredArticle.image"
              :alt="featuredArticle.title"
              class="w-full h-full min-h-[400px] object-cover"
            />
            <div class="p-8 lg:p-12 flex flex-col justify-center">
              <span class="text-primary font-semibold mb-2">{{ featuredArticle.category }}</span>
              <h2 class="text-3xl font-bold text-secondary mb-4">{{ featuredArticle.title }}</h2>
              <p class="text-secondary-400 mb-6">{{ featuredArticle.excerpt }}</p>
              <div class="flex items-center gap-4 mb-6 text-sm text-secondary-400">
                <span>{{ featuredArticle.date }}</span>
                <span>•</span>
                <span>{{ featuredArticle.readTime }} min read</span>
              </div>
              <BaseButton to="#" variant="primary" icon="mdi:arrow-right">
                Read More
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Filter Section -->
    <section class="section bg-gray-50 py-12">
      <div class="container-custom">
        <div class="flex flex-wrap gap-2 justify-center">
          <button
            v-for="category in newsCategories"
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
    </section>

    <!-- Articles Grid -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article
            v-for="article in filteredArticles"
            :key="article.id"
            class="card group cursor-pointer"
          >
            <div class="relative overflow-hidden h-64">
              <img
                :src="article.image"
                :alt="article.title"
                class="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div class="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                {{ article.category }}
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-secondary mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                {{ article.title }}
              </h3>
              <p class="text-secondary-400 mb-4 line-clamp-3">{{ article.excerpt }}</p>
              <div class="flex items-center justify-between text-sm text-secondary-400">
                <span>{{ article.date }}</span>
                <span>{{ article.readTime }} min read</span>
              </div>
            </div>
          </article>
        </div>

        <!-- Pagination -->
        <div class="flex justify-center items-center gap-2 mt-12">
          <button
            v-for="page in totalPages"
            :key="page"
            @click="currentPage = page"
            :class="[
              'w-10 h-10 rounded-lg font-medium transition-all duration-300',
              currentPage === page
                ? 'bg-primary text-white'
                : 'bg-white text-secondary hover:bg-primary hover:text-white'
            ]"
          >
            {{ page }}
          </button>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="section bg-gray-50">
      <div class="container-custom max-w-4xl">
        <NewsletterSignup />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

useHead({
  title: 'News & Blog - Doma Dona Coffee',
  meta: [
    { name: 'description', content: 'Stay updated with the latest news, brewing tips, and coffee culture insights from Doma Dona Coffee.' }
  ]
})

const selectedCategory = ref('All')
const currentPage = ref(1)
const articlesPerPage = 6

const newsCategories = ['All', 'News', 'Brewing Tips', 'Origin Stories', 'Events', 'Recipes']

const featuredArticle = {
  id: 0,
  title: 'Introducing Our New Ethiopian Yirgacheffe Blend',
  excerpt: 'Discover the bright, floral notes of our latest single-origin offering from the Gedeo Zone of Ethiopia. This exceptional coffee showcases the unique terroir of one of the world\'s most celebrated coffee regions.',
  image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
  category: 'News',
  date: 'Oct 10, 2025',
  readTime: 5
}

const allArticles = [
  {
    id: 1,
    title: 'The Perfect Pour Over: A Step-by-Step Guide',
    excerpt: 'Master the art of pour over coffee with our comprehensive guide. Learn the techniques that will transform your morning brew.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
    category: 'Brewing Tips',
    date: 'Oct 8, 2025',
    readTime: 6
  },
  {
    id: 2,
    title: 'Journey to Colombian Coffee Farms',
    excerpt: 'Follow our head roaster\'s adventure through the mountains of Colombia, meeting the farmers who grow our exceptional beans.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80',
    category: 'Origin Stories',
    date: 'Oct 5, 2025',
    readTime: 8
  },
  {
    id: 3,
    title: 'Fall Menu Arrives: Pumpkin Spice & More',
    excerpt: 'Celebrate autumn with our seasonal menu featuring pumpkin spice lattes, apple cider, and cozy fall treats.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80',
    category: 'News',
    date: 'Oct 1, 2025',
    readTime: 3
  },
  {
    id: 4,
    title: 'Coffee Tasting Event This Saturday',
    excerpt: 'Join us for an exclusive coffee tasting event. Sample beans from around the world and learn from our expert baristas.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&q=80',
    category: 'Events',
    date: 'Sep 28, 2025',
    readTime: 2
  },
  {
    id: 5,
    title: 'Cold Brew at Home: Tips & Tricks',
    excerpt: 'Beat the heat with homemade cold brew. We share our secret recipe and brewing techniques.',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&q=80',
    category: 'Brewing Tips',
    date: 'Sep 25, 2025',
    readTime: 5
  },
  {
    id: 6,
    title: '5 Delicious Coffee Cocktail Recipes',
    excerpt: 'Elevate your next gathering with these creative coffee-based cocktails that will impress your guests.',
    image: 'https://images.unsplash.com/photo-1514066558159-fc8c737ef259?w=400&q=80',
    category: 'Recipes',
    date: 'Sep 22, 2025',
    readTime: 7
  },
  {
    id: 7,
    title: 'The Story Behind Our House Blend',
    excerpt: 'Learn about the careful selection and roasting process that creates our signature house blend.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80',
    category: 'Origin Stories',
    date: 'Sep 18, 2025',
    readTime: 6
  },
  {
    id: 8,
    title: 'Espresso Machine Maintenance 101',
    excerpt: 'Keep your espresso machine in top condition with these essential maintenance tips from our baristas.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
    category: 'Brewing Tips',
    date: 'Sep 15, 2025',
    readTime: 5
  },
  {
    id: 9,
    title: 'Community Giveback: Supporting Local Schools',
    excerpt: 'We\'re proud to announce our partnership with local schools to provide coffee education workshops.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&q=80',
    category: 'News',
    date: 'Sep 12, 2025',
    readTime: 4
  }
]

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'All') {
    return allArticles
  }
  return allArticles.filter(article => article.category === selectedCategory.value)
})

const totalPages = computed(() => {
  return Math.ceil(filteredArticles.value.length / articlesPerPage)
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
