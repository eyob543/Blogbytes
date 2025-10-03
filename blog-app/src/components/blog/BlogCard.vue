<template>
  <div
    class="max-w-sm mx-auto bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105"
  >
    <div class="relative">
      <img class="w-full h-48 object-cover" :src="blog.imageUrl" alt="Blog post image" />
      <div class="absolute inset-0 bg-black bg-opacity-40"></div>
      <span
        class="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full"
      >
        {{ blog.category }}
      </span>
    </div>

    <div class="p-6">
      <h2 class="text-xl font-bold text-white mb-2 line-clamp-2">
        {{ blog.title }}
      </h2>
      <div class="flex items-center text-gray-400 text-sm mb-4">
        <svg
          class="w-4 h-4 mr-1"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 10-4 0 2 2 0 004 0zm-2 4a2 2 0 100 4 2 2 0 000-4z"
            clip-rule="evenodd"
          ></path>
        </svg>
        <p class="mr-4">{{ blog.author }}</p>
        <svg
          class="w-4 h-4 mr-1"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
            clip-rule="evenodd"
          ></path>
        </svg>
        <p>{{ formatDate(blog.date) }}</p>
      </div>
      <p class="text-gray-300 text-sm mb-4 line-clamp-3">
        {{ blog.excerpt }}
      </p>

      <router-link
        :to="{ name: 'BlogDetail', params: { id: blog.id } }"
        class="inline-block text-blue-400 hover:text-blue-300 font-semibold"
      >
        Read More →
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

// Define the props that this component expects
const props = defineProps({
  blog: {
    type: Object,
    required: true,
    validator: (value) => {
      return (
        value.id &&
        value.title &&
        value.author &&
        value.date &&
        value.imageUrl &&
        value.excerpt &&
        value.category
      )
    },
  },
})

// Helper function to format the date
const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A'
  const date = new Date(timestamp.seconds * 1000) // Firebase timestamp conversion
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return date.toLocaleDateString('en-US', options)
}
</script>
