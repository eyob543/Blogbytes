<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import NavBar from './components/common/NavBar.vue'

const authStore = useAuthStore()

// On component mount, initialize the Firebase auth listener
// This ensures that the user's login state is checked as soon as the app starts
onMounted(() => {
  authStore.init()
})
</script>
<template>
  <div id="app" class="min-h-screen bg-gray-900 font-sans antialiased text-gray-200">
    <NavBar />
    <main class="container mx-auto px-4 py-8">
      <router-view />
    </main>
  </div>
</template>

<style>
/* Global styles for the app */
body {
  margin: 0;
}

.nav-link {
  /* Default styles for nav links */
  color: #d1d5db; /* Tailwind gray-300 */
  text-decoration: none;
  transition: all 0.3s ease;
}

.nav-link.active {
  /* Styles for the active nav link */
  font-weight: 700;
  color: #ffffff; /* White */
  /* You can add an underline or border for active state */
  border-bottom: 2px solid #3b82f6; /* Tailwind blue-500 */
}

/* Base styles for the entire app */
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Utility classes from Tailwind for basic layout */
.bg-gray-900 {
  background-color: #111827;
}

.min-h-screen {
  min-height: 100vh;
}

.font-sans {
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    Arial,
    'Noto Sans',
    sans-serif,
    'Apple Color Emoji',
    'Segoe UI Emoji',
    'Segoe UI Symbol',
    'Noto Color Emoji';
}

.antialiased {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.text-gray-200 {
  color: #e5e7eb;
}

.container {
  width: 100%;
}

.mx-auto {
  margin-left: auto;
  margin-right: auto;
}

.px-4 {
  padding-left: 1rem;
  padding-right: 1rem;
}

.py-8 {
  padding-top: 2rem;
  padding-bottom: 2rem;
}
</style>
