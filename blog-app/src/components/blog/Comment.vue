<template>
  <div class="bg-gray-700 p-4 rounded-lg shadow-md mb-4">
    <div class="flex items-center mb-2">
      <img
        :src="comment.userAvatar || 'https://i.pravatar.cc/150?u=' + comment.userId"
        alt="User Avatar"
        class="w-8 h-8 rounded-full border-2 border-blue-500 mr-3"
      />
      <div>
        <p class="text-white font-semibold">{{ comment.userName }}</p>
        <p class="text-gray-400 text-sm">{{ formatDate(comment.date) }}</p>
      </div>
    </div>
    <p class="text-gray-300">
      {{ comment.content }}
    </p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

// Define the props that this component expects
const props = defineProps({
  comment: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.userId && value.userName && value.date && value.content
    },
  },
})

// Helper function to format the date
const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A'
  // Check if timestamp is a Firestore Timestamp object
  if (timestamp.toDate) {
    return timestamp.toDate().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }
  // Fallback for non-Firestore timestamps
  const date = new Date(timestamp)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>
