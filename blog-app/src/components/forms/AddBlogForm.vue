<template>
  <div class="max-w-4xl mx-auto p-8 mt-10 bg-gray-800 rounded-lg shadow-xl">
    <h2 class="text-3xl font-bold text-white mb-6 text-center">Create a New Blog Post</h2>

    <form @submit.prevent="handleSubmit">
      <div class="mb-5">
        <label for="title" class="block text-gray-300 text-lg font-medium mb-2">Title</label>
        <input
          type="text"
          id="title"
          v-model="blog.title"
          required
          class="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div class="mb-5">
        <label for="category" class="block text-gray-300 text-lg font-medium mb-2">Category</label>
        <select
          id="category"
          v-model="blog.category"
          required
          class="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option disabled value="">Please select a category</option>
          <option>Technology</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Lifestyle</option>
        </select>
      </div>

      <div class="mb-5">
        <label for="excerpt" class="block text-gray-300 text-lg font-medium mb-2"
          >Excerpt (Short Summary)</label
        >
        <textarea
          id="excerpt"
          v-model="blog.excerpt"
          rows="3"
          required
          class="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>

      <div class="mb-5">
        <label for="content" class="block text-gray-300 text-lg font-medium mb-2"
          >Blog Content</label
        >
        <textarea
          id="content"
          v-model="blog.content"
          rows="10"
          required
          class="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>

      <div class="mb-5">
        <label for="image" class="block text-gray-300 text-lg font-medium mb-2"
          >Featured Image</label
        >
        <input
          type="file"
          id="image"
          @change="handleImageUpload"
          required
          class="w-full text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
        />
        <p v-if="uploadStatus" class="mt-2 text-sm text-gray-400">{{ uploadStatus }}</p>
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
        {{ isSubmitting ? 'Submitting...' : 'Publish Blog' }}
      </button>
      <p v-if="error" class="mt-4 text-center text-red-400">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { db, storage } from '../../firebase.js'
import { ref as dbRef, push, serverTimestamp } from 'firebase/database'
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const blog = ref({
  title: '',
  category: '',
  excerpt: '',
  content: '',
  imageUrl: '',
})

const imageFile = ref(null)
const isSubmitting = ref(false)
const uploadStatus = ref('')
const error = ref('')

const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    imageFile.value = file
    uploadStatus.value = `Selected: ${file.name}`
  }
}

const handleSubmit = async () => {
  isSubmitting.value = true
  error.value = ''

  if (!authStore.user) {
    error.value = 'You must be logged in to post a blog.'
    isSubmitting.value = false
    return
  }

  try {
    // 1. Upload the image to Firebase Storage
    const imagePath = `blog-images/${imageFile.value.name}`
    const fileRef = storageRef(storage, imagePath)
    await uploadBytes(fileRef, imageFile.value)
    blog.value.imageUrl = await getDownloadURL(fileRef)

    // 2. Add the blog post to Realtime Database
    const blogsRef = dbRef(db, 'blogs')
    await push(blogsRef, {
      title: blog.value.title,
      category: blog.value.category,
      excerpt: blog.value.excerpt,
      content: blog.value.content,
      imageUrl: blog.value.imageUrl,
      author: authStore.user.displayName || authStore.user.email,
      authorId: authStore.user.uid,
      createdAt: serverTimestamp(),
    })

    // 3. Reset form and redirect
    alert('Blog post submitted successfully!')
    router.push('/')
    resetForm()
  } catch (err) {
    console.error('Error adding blog post:', err)
    error.value = 'Failed to publish blog post. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}

const resetForm = () => {
  blog.value = {
    title: '',
    category: '',
    excerpt: '',
    content: '',
    imageUrl: '',
  }
  imageFile.value = null
  uploadStatus.value = ''
}
</script>
