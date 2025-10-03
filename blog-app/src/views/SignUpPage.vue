<template>
  <div class="max-w-md mx-auto p-8 mt-20 bg-gray-800 rounded-lg shadow-xl">
    <h2 class="text-3xl font-bold text-white mb-6 text-center">Create a New Account</h2>

    <form @submit.prevent="handleSignUp">
      <div class="mb-5">
        <label for="displayName" class="block text-gray-300 text-lg font-medium mb-2"
          >Display Name</label
        >
        <input
          type="text"
          id="displayName"
          v-model="displayName"
          required
          class="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div class="mb-5">
        <label for="email" class="block text-gray-300 text-lg font-medium mb-2">Email</label>
        <input
          type="email"
          id="email"
          v-model="email"
          required
          class="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div class="mb-5">
        <label for="password" class="block text-gray-300 text-lg font-medium mb-2">Password</label>
        <input
          type="password"
          id="password"
          v-model="password"
          required
          class="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full px-4 py-3 text-lg font-semibold rounded-md transition-colors duration-300"
        :class="{
          'bg-blue-600 text-white hover:bg-blue-700': !isSubmitting,
          'bg-gray-500 text-gray-300 cursor-not-allowed': isSubmitting,
        }"
      >
        {{ isSubmitting ? 'Creating account...' : 'Sign Up' }}
      </button>

      <p v-if="error" class="mt-4 text-center text-red-400">{{ error }}</p>
    </form>

    <div class="mt-6 text-center text-gray-400">
      Already have an account?
      <router-link to="/login" class="text-blue-400 hover:underline">Log in</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const displayName = ref('')
const isSubmitting = ref(false)
const error = ref('')
const router = useRouter()
const auth = getAuth()

const handleSignUp = async () => {
  isSubmitting.value = true
  error.value = ''

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email.value, password.value)

    // Update the user's display name after creation
    await updateProfile(userCredential.user, {
      displayName: displayName.value,
    })

    // The onAuthStateChanged listener in Pinia will handle the state update and redirect
    router.push('/')
  } catch (err) {
    isSubmitting.value = false
    switch (err.code) {
      case 'auth/email-already-in-use':
        error.value = 'This email is already in use. Please log in or use a different email.'
        break
      case 'auth/weak-password':
        error.value = 'Password is too weak. It must be at least 6 characters long.'
        break
      case 'auth/invalid-email':
        error.value = 'Invalid email address.'
        break
      default:
        error.value = 'An unexpected error occurred. Please try again.'
        console.error('Sign up failed:', err)
        break
    }
  }
}
</script>
