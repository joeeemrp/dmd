<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-secondary to-secondary-700 opacity-90"></div>
      <img
        src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80"
        alt="Coffee beans"
        class="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      
      <div class="container-custom relative z-10 text-center text-white">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          Our <span class="text-primary">Story</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
          A passion for coffee, a commitment to excellence
        </p>
      </div>
    </section>

    <!-- Story Section -->
    <section class="section bg-white">
      <div class="container-custom max-w-4xl">
        <h2 class="text-4xl font-bold text-center text-secondary mb-12">
          The Doma Dona <span class="text-primary">Journey</span>
        </h2>
        
        <div class="prose prose-lg mx-auto text-secondary-400">
          <p class="text-xl leading-relaxed mb-6">
            Founded in 2020, Doma Dona Coffee began with a simple vision: to create a space where 
            premium coffee meets modern hospitality. What started as a small neighborhood café has 
            grown into a beloved community hub, serving thousands of coffee lovers daily.
          </p>
          
          <p class="text-lg leading-relaxed mb-6">
            Our name, "Doma Dona," reflects our philosophy of bringing together ("Dona") the comfort 
            of home ("Doma") with the finest coffee experience. Every cup we serve is crafted with 
            care, using beans sourced directly from sustainable farms around the world.
          </p>
          
          <p class="text-lg leading-relaxed">
            We believe coffee is more than just a beverage—it's a ritual, a moment of pause in a 
            busy day, and a way to connect with others. That's why we've created a welcoming 
            atmosphere where everyone feels at home.
          </p>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="section bg-gray-50">
      <div class="container-custom">
        <h2 class="section-title text-secondary">
          Our <span class="text-primary">Values</span>
        </h2>
        <p class="section-subtitle">
          What drives us every day
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="value in values" :key="value.title" class="card p-8 text-center">
            <div class="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon :name="value.icon" class="text-white text-4xl" />
            </div>
            <h3 class="text-2xl font-bold text-secondary mb-4">{{ value.title }}</h3>
            <p class="text-secondary-400">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="section bg-white">
      <div class="container-custom">
        <h2 class="section-title text-secondary">
          Meet Our <span class="text-primary">Team</span>
        </h2>
        <p class="section-subtitle">
          The passionate people behind your perfect cup
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="member in team" :key="member.name" class="group">
            <div class="relative overflow-hidden rounded-2xl mb-4">
              <img
                :src="member.image"
                :alt="member.name"
                class="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-secondary to-transparent opacity-60"></div>
              <div class="absolute bottom-4 left-4 right-4 text-white">
                <h3 class="text-xl font-bold">{{ member.name }}</h3>
                <p class="text-sm text-gray-200">{{ member.role }}</p>
              </div>
            </div>
            <p class="text-secondary-400 text-center">{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Sourcing Section -->
    <section class="section bg-primary text-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-4xl font-bold mb-6">
              Sustainable <span class="text-white">Sourcing</span>
            </h2>
            <p class="text-lg mb-6 text-white text-opacity-90">
              We partner directly with coffee farmers who share our commitment to quality and 
              sustainability. Our beans come from carefully selected farms in Ethiopia, Colombia, 
              Guatemala, and Brazil.
            </p>
            
            <div class="space-y-4">
              <div class="flex items-start gap-4">
                <Icon name="mdi:check-circle" class="text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 class="text-xl font-semibold mb-2">Fair Trade Certified</h3>
                  <p class="text-white text-opacity-80">Ensuring fair wages and working conditions for farmers</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <Icon name="mdi:check-circle" class="text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 class="text-xl font-semibold mb-2">Organic Practices</h3>
                  <p class="text-white text-opacity-80">Supporting environmentally friendly farming methods</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <Icon name="mdi:check-circle" class="text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 class="text-xl font-semibold mb-2">Direct Relationships</h3>
                  <p class="text-white text-opacity-80">Building long-term partnerships with farming communities</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&q=80"
              alt="Coffee farm"
              class="rounded-2xl h-64 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80"
              alt="Coffee beans"
              class="rounded-2xl h-64 object-cover mt-8"
            />
            <img
              src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80"
              alt="Coffee plant"
              class="rounded-2xl h-64 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80"
              alt="Roasting"
              class="rounded-2xl h-64 object-cover mt-8"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="section bg-white">
      <div class="container-custom max-w-4xl text-center">
        <h2 class="text-4xl font-bold text-secondary mb-6">
          Join Our <span class="text-primary">Coffee Community</span>
        </h2>
        <p class="text-xl text-secondary-400 mb-8">
          Visit us today and experience the Doma Dona difference
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <BaseButton to="/contact" variant="primary" size="lg" icon="mdi:map-marker">
            Find Us
          </BaseButton>
          <BaseButton to="/product" variant="outline" size="lg" icon="mdi:coffee">
            View Menu
          </BaseButton>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'About Us - Doma Dona Coffee',
  meta: [
    { name: 'description', content: 'Learn about Doma Dona Coffee\'s story, values, and commitment to sustainable, premium coffee.' }
  ]
})

const values = [
  {
    title: 'Quality',
    icon: 'mdi:star',
    description: 'We never compromise on the quality of our beans, equipment, or service. Excellence is our standard.'
  },
  {
    title: 'Sustainability',
    icon: 'mdi:leaf',
    description: 'From farm to cup, we prioritize environmental responsibility and ethical sourcing practices.'
  },
  {
    title: 'Community',
    icon: 'mdi:account-group',
    description: 'We\'re more than a coffee shop—we\'re a gathering place where connections are made and memories are created.'
  }
]

const team = [
  {
    name: 'Alex Thompson',
    role: 'Founder & Head Roaster',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    bio: 'Coffee expert with 15 years of experience in specialty roasting'
  },
  {
    name: 'Maria Garcia',
    role: 'Lead Barista',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    bio: 'Award-winning barista passionate about latte art and customer service'
  },
  {
    name: 'James Chen',
    role: 'Operations Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    bio: 'Ensuring smooth operations and exceptional customer experiences'
  },
  {
    name: 'Sophie Williams',
    role: 'Pastry Chef',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    bio: 'Creating delicious pastries that perfectly complement our coffee'
  }
]
</script>
