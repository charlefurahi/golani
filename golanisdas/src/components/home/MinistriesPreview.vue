<template>
  <section class="section bg-gray-50">
    <div class="container-custom">
      <SectionTitle
        tag="Our Ministries"
        title="Serving Through Every Season"
        subtitle="Discover the diverse ways we grow, serve, and worship together as a church family."
      />
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="ministry in ministries" :key="ministry.id"
          class="card-light p-6 group cursor-pointer transition-all duration-300 hover:-translate-y-1"
        >
          <div :class="['w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110 bg-blue-100', ministry.color]">
            {{ ministry.icon }}
          </div>
          <h3 class="font-heading text-xl font-semibold text-navy-900 mb-2">{{ ministry.name }}</h3>
          <p class="text-sm text-gray-500 mb-4 leading-relaxed">{{ ministry.description }}</p>
          <div class="flex items-center justify-between text-xs text-gray-400">
            <span>Led by {{ ministry.leader }}</span>
            <span class="text-blue-600 font-semibold">{{ ministry.meetingTime }}</span>
          </div>
        </div>
      </div>
      <div class="text-center mt-10">
        <RouterLink to="/about" class="btn-primary">Explore All Ministries →</RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/common/SectionTitle.vue'
import { ministries } from '@/data/index.js'
</script>
