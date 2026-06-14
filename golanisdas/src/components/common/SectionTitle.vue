<template>
  <div class="mb-10 md:mb-14 text-center">
    <!-- Tag with decorative lines -->
    <div class="flex items-center justify-center gap-3 mb-3">
      <span :class="['flex-shrink-0 h-px w-8', dark ? 'bg-gradient-to-r from-transparent to-blue-400' : 'bg-gradient-to-r from-transparent to-blue-300']" />
      <p :class="['section-tag', dark ? '!text-blue-300' : '']">{{ tag }}</p>
      <span :class="['flex-shrink-0 h-px w-8', dark ? 'bg-gradient-to-l from-transparent to-blue-400' : 'bg-gradient-to-l from-transparent to-blue-300']" />
    </div>

    <!-- Title -->
    <h2 :class="['section-heading mb-4', dark ? '!text-white' : '']">{{ title }}</h2>

    <!-- Blue divider -->
    <div class="h-[3px] w-14 rounded-full mb-5 mx-auto"
      :style="dark ? 'background: linear-gradient(90deg, #60a5fa, #3b82f6)' : 'background: linear-gradient(90deg, #1d4ed8, #3b82f6)'" />

    <!-- Subtitle -->
    <p v-if="subtitle" :class="['section-subheading max-w-2xl mx-auto', dark ? '!text-blue-200' : '']">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  tag:      { type: String,  default: 'GolaniSDA' },
  title:    { type: String,  required: true },
  subtitle: { type: String,  default: '' },
  center:   { type: Boolean, default: true },
  dark:     { type: Boolean, default: false },
})
</script>
