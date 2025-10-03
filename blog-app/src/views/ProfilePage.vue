<template>
  <div class="py-8">
    <div class="max-w-6xl mx-auto px-4">
      <div v-if="authStore.isLoggedIn" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-1">
          <UserProfileCard />
        </div>

        <div class="lg:col-span-2">
          <h2 class="text-3xl font-bold text-white mb-6">Your Blogs</h2>

          <div v-if="blogsStore.loading" class="text-center mt-10">
            <p class="text-xl text-gray-400">Loading your blogs...</p>
          </div>

          <div v-else-if="blogsStore.error" class="text-center mt-10">
            <p class="text-xl text-red-400">{{ blogsStore.error }}</p>
          </div>

          <div
            v-else-if="blogsStore.userBlogs.length"
            class="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <BlogCard v-for="blog in blogsStore.userBlogs" :key="blog.id" :blog="blog" />
          </div>

          <div v-else class="text-center mt-10">
            <p class="text-xl text-gray-400">You haven't posted any blogs yet.</p>
            <router-link to="/add-blog" class="mt-4 inline-block text-blue-400 hover:underline">
              Start by creating your first blog!
            </router-link>
          </div>
        </div>
      </div>
      <div v-else class="text-center mt-20">
        <p class="text-2xl text-gray-400">Please log in to view your profile.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useBlogsStore } from '../stores/blogs'
import UserProfileCard from '../components/user/UserProfileCard.vue'
import BlogCard from '../components/blog/BlogCard.vue'

const authStore = useAuthStore()
const blogsStore = useBlogsStore()

onMounted(async () => {
  if (authStore.user) {
    await blogsStore.fetchUserBlogs(authStore.user.uid)
  }
})
</script>
