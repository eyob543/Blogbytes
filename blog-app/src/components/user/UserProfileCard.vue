<template>
  <div class="max-w-md mx-auto p-8 mt-20 bg-gray-800 rounded-lg shadow-xl text-white">
    <div class="flex flex-col items-center">
      <img
        :src="user.photoURL || 'https://i.pravatar.cc/150?u=' + user.uid"
        alt="User Avatar"
        class="w-28 h-28 rounded-full border-4 border-blue-500 mb-4"
      />

      <h2 class="text-3xl font-bold mb-2">{{ user.displayName || 'JaneDoe' }}</h2>

      <p class="text-lg text-gray-400 mb-6">Blogger</p>

      <div class="w-full space-y-4">
        <div class="flex items-center space-x-3 bg-gray-700 p-4 rounded-md">
          <svg
            class="w-6 h-6 text-blue-400"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
          </svg>
          <div>
            <p class="text-sm text-gray-400">Email</p>
            <p class="font-medium">{{ user.email }}</p>
          </div>
        </div>

        <div class="flex items-center space-x-3 bg-gray-700 p-4 rounded-md">
          <svg
            class="w-6 h-6 text-blue-400"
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
          <div>
            <p class="text-sm text-gray-400">Joined</p>
            <p class="font-medium">{{ formatDate(user.metadata.creationTime) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
const user = authStore.user

// Helper function to format the date
const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A'
  const date = new Date(timestamp)
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return date.toLocaleDateString('en-US', options)
}

// Define props if this component were to be used with a different user object
// defineProps({
//   user: {
//     type: Object,
//     required: true,
//   },
// });
</script>
