<template>
  <div class="py-8">
    <div class="max-w-6xl mx-auto px-4">
      <div
        class="flex flex-col md:flex-row items-center justify-between mb-8 space-y-4 md:space-y-0 md:space-x-4"
      >
        <h1 class="text-4xl font-bold text-white">All Blog Posts</h1>
        <div class="flex items-center w-full md:w-auto space-x-4">
          <SearchBar @search="handleSearch" class="flex-grow md:flex-grow-0" />
          <select
            v-model="selectedCategory"
            class="px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            <option>Technology</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Lifestyle</option>
          </select>
        </div>
      </div>

      <div v-if="loading" class="text-center mt-10">
        <p class="text-xl text-gray-400">Loading blogs...</p>
      </div>

      <div v-else-if="blogsStore.error" class="text-center mt-10">
        <p class="text-xl text-red-400">{{ blogsStore.error }}</p>
      </div>

      <div
        v-else-if="filteredBlogs.length"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <BlogCard v-for="blog in filteredBlogs" :key="blog.id" :blog="blog" />
      </div>

      <div v-else class="text-center mt-10">
        <p class="text-xl text-gray-400">No blog posts found.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useBlogsStore } from '../stores/blogs'
import BlogCard from '../components/blog/BlogCard.vue'
import SearchBar from '../components/common/SearchBar.vue'
import { storeToRefs } from 'pinia'

const blogsStore = useBlogsStore()
const searchQuery = ref('')
const selectedCategory = ref('')

// Correctly destructure the store's reactive state and getters
const { blogs, loading, getSortedBlogs } = storeToRefs(blogsStore)

const handleSearch = (query) => {
  searchQuery.value = query
}

// Computed property to filter and sort blogs
const filteredBlogs = computed(() => {
  // Use the getter to ensure blogs is an array
  let blogs = getSortedBlogs.value

  // Filter by category
  if (selectedCategory.value) {
    const filterCategory = selectedCategory.value.trim().toLowerCase()
    blogs = blogs.filter((blog) => blog.category.trim().toLowerCase() === filterCategory)
  }

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.trim().toLowerCase()
    blogs = blogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.content.toLowerCase().includes(query),
    )
  }

  return blogs
})

// Fetch blogs when the component is mounted
onMounted(() => {
  blogsStore.fetchAllBlogs()
})
</script>
