<template>
  <nav class="bg-gray-800 shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <div class="flex items-center space-x-4">
          <router-link to="/" class="flex-shrink-0 flex items-center">
            <span class="text-white text-3xl font-bold font-['Roboto']">BLOGBYTE</span>
          </router-link>
        </div>

        <div class="flex items-center space-x-4">
          <div class="flex space-x-4">
            <router-link
              to="/"
              class="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md font-medium"
              :class="{ 'bg-gray-900 text-white': $route.path === '/' }"
              >Home</router-link
            >
            <router-link
              to="/about"
              class="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md font-medium"
              :class="{ 'bg-gray-900 text-white': $route.path === '/about' }"
              >About Us</router-link
            >
          </div>
        </div>

        <div class="flex items-center">
          <div
            v-if="authStore.isLoggedIn"
            class="flex items-center space-x-2 relative"
            ref="userMenu"
          >
            <div class="flex flex-col text-right pr-2 hidden sm:block">
              <span class="text-sm font-medium text-white">{{
                authStore.user?.displayName || 'JaneDoe'
              }}</span>
            </div>
            <button @click="toggleUserMenu" class="flex items-center focus:outline-none">
              <img
                :src="
                  authStore.user?.photoURL || 'https://i.pravatar.cc/150?u=' + authStore.user?.uid
                "
                alt="User Avatar"
                class="w-10 h-10 rounded-full border-4 border-blue-500"
              />
            </button>
            <div
              v-if="userMenuOpen"
              class="absolute right-0 mt-8 w-48 bg-gray-700 rounded-md shadow-lg py-1 z-20"
            >
              <router-link
                to="/profile"
                class="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 hover:text-white"
                @click="userMenuOpen = false"
                >My Profile</router-link
              >

              <router-link
                to="/add-blog"
                class="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 hover:text-white"
                @click="userMenuOpen = false"
                >Post New Blog</router-link
              >
              <button
                @click="logout"
                class="w-full text-left block px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 hover:text-white"
              >
                Logout
              </button>
            </div>
          </div>

          <div v-else class="flex items-center space-x-2">
            <router-link
              to="/login"
              class="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md font-medium"
              >Login</router-link
            >
            <router-link
              to="/signup"
              class="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md font-medium"
              >Sign Up</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { useRouter } from 'vue-router'
import { getAuth, signOut } from 'firebase/auth'

const authStore = useAuthStore()
const router = useRouter()
const auth = getAuth()

// State for dropdown menus
const categoriesOpen = ref(false)
const userMenuOpen = ref(false)

const userMenu = ref(null)
const categoriesMenu = ref(null)

const categories = ref(['Technology', 'Food', 'Travel', 'Lifestyle'])

const toggleCategories = () => {
  categoriesOpen.value = !categoriesOpen.value
  userMenuOpen.value = false
}

const toggleUserMenu = () => {
  userMenuOpen.value = !userMenuOpen.value
  categoriesOpen.value = false
}

// Logout function
const logout = async () => {
  try {
    await signOut(auth)
    router.push('/login')
    userMenuOpen.value = false
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

// Outside click handler
const handleClickOutside = (event) => {
  if (userMenu.value && !userMenu.value.contains(event.target)) {
    userMenuOpen.value = false
  }
  if (categoriesMenu.value && !categoriesMenu.value.contains(event.target)) {
    categoriesOpen.value = false
  }
}

// Add/remove event listener
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
