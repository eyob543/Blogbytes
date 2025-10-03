<template>
  <div class="max-w-md mx-auto p-8 mt-20 bg-gray-800 rounded-lg shadow-xl">
    <h2 class="text-3xl font-bold text-white mb-6 text-center">Login to Your Account</h2>

    <form @submit.prevent="handleLogin">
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
        {{ isSubmitting ? 'Logging in...' : 'Login' }}
      </button>

      <p v-if="error" class="mt-4 text-center text-red-400">{{ error }}</p>
    </form>

    <div class="mt-6 text-center text-gray-400">
      Don't have an account?
      <router-link to="/signup" class="text-blue-400 hover:underline">Sign up</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const isSubmitting = ref(false)
const error = ref('')
const router = useRouter()
const auth = getAuth()

const handleLogin = async () => {
  isSubmitting.value = true
  error.value = ''

  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)

    // On successful login, the onAuthStateChanged listener in your Pinia store will update the state.
    // So you just need to redirect the user.
    router.push('/')
  } catch (err) {
    isSubmitting.value = false
    switch (err.code) {
      case 'auth/user-not-found':
        error.value = 'User not found. Please check your email or sign up.'
        break
      case 'auth/wrong-password':
        error.value = 'Incorrect password. Please try again.'
        break
      case 'auth/invalid-email':
        error.value = 'Invalid email address.'
        break
      default:
        error.value = 'An unexpected error occurred. Please try again.'
        console.error('Login failed:', err)
        break
    }
  }
}
</script>
