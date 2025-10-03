<template>
  <div class="relative flex items-center w-full">
    <input
      type="text"
      v-model="searchQuery"
      placeholder="Find blogs..."
      class="w-full py-2 pl-10 pr-4 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      @keyup.enter="handleSearch"
    />
    <svg
      class="w-5 h-5 absolute left-3 text-gray-400"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      ></path>
    </svg>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue'

const searchQuery = ref('')

// Define the custom event that this component can emit
const emit = defineEmits(['search'])

// Function to handle the search action
const handleSearch = () => {
  // Emit the search query to the parent component
  emit('search', searchQuery.value)
}
</script>
