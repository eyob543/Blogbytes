<template>
  <div class="py-8">
    <div v-if="blog && !blogsStore.loading" class="max-w-6xl mx-auto px-4">
      <div class="bg-gray-800 rounded-lg shadow-xl overflow-hidden p-8">
        <div class="relative mb-6 rounded-lg overflow-hidden">
          <img :src="blog.imageUrl" alt="Blog post image" class="w-full h-96 object-cover" />
          <span
            class="absolute bottom-3 right-3 bg-blue-600 text-white text-sm font-semibold px-3 py-1.5 rounded-full"
          >
            {{ blog.category }}
          </span>
        </div>

        <div class="flex items-center text-gray-400 text-sm mb-4">
          <svg
            class="w-4 h-4 mr-1"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 10-4 0 2 2 0 004 0zm-2 4a2 2 0 100 4 2 2 0 000-4z"
              clip-rule="evenodd"
            ></path>
          </svg>
          <p class="mr-4">{{ blog.author }}</p>
          <svg
            class="w-4 h-4 mr-1"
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
          <p>{{ formatDate(blog.createdAt) }}</p>
        </div>

        <h1 class="text-4xl font-extrabold text-white mb-6">{{ blog.title }}</h1>

        <div class="prose prose-invert max-w-none text-gray-300">
          <p>{{ blog.content }}</p>
        </div>
      </div>

      <div class="mt-12">
        <h2 class="text-3xl font-bold text-white mb-6">
          Comments ({{ commentsStore.comments.length }})
        </h2>

        <div v-if="commentsStore.getCommentsSorted.length">
          <Comment
            v-for="comment in commentsStore.getCommentsSorted"
            :key="comment.id"
            :comment="comment"
          />
        </div>
        <p v-else class="text-gray-400 text-center">No comments yet. Be the first to comment!</p>
        <p v-if="commentsStore.loading" class="text-center text-gray-400 mt-4">
          Loading comments...
        </p>
        <p v-if="commentsStore.error" class="text-center text-red-400 mt-4">
          {{ commentsStore.error }}
        </p>
      </div>

      <div class="mt-8">
        <h3 class="text-2xl font-bold text-white mb-4">Leave a Comment</h3>
        <form @submit.prevent="addComment" class="bg-gray-800 p-6 rounded-lg shadow-xl">
          <div class="mb-4">
            <label for="comment-content" class="block text-gray-300 text-lg font-medium mb-2"
              >Your Comment</label
            >
            <textarea
              id="comment-content"
              v-model="newCommentContent"
              rows="5"
              required
              class="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <button
            type="submit"
            :disabled="isSubmittingComment"
            class="w-full px-4 py-3 text-lg font-semibold rounded-md transition-colors duration-300"
            :class="{
              'bg-blue-600 text-white hover:bg-blue-700': !isSubmittingComment,
              'bg-gray-500 text-gray-300 cursor-not-allowed': isSubmittingComment,
            }"
          >
            {{ isSubmittingComment ? 'Submitting...' : 'Post Comment' }}
          </button>
          <p v-if="commentError" class="mt-4 text-center text-red-400">{{ commentError }}</p>
        </form>
      </div>
    </div>
    <div v-else-if="blogsStore.loading" class="text-center mt-20 text-gray-400 text-2xl">
      <p>Loading blog post...</p>
    </div>
    <div v-else class="text-center mt-20 text-gray-400 text-2xl">
      <p>Blog post not found or an error occurred.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogsStore } from '../stores/blogs'
import { useCommentsStore } from '../stores/comments'
import { useAuthStore } from '../stores/auth'
import Comment from '../components/blog/Comment.vue' // <-- FIX: Imported the Comment component
import { storeToRefs } from 'pinia'

const route = useRoute()
const blogsStore = useBlogsStore()
const commentsStore = useCommentsStore()
const authStore = useAuthStore()

const newCommentContent = ref('')
const isSubmittingComment = ref(false)
const commentError = ref(null)

// Destructure reactive state from the stores
const { blogs, loading } = storeToRefs(blogsStore)
const { isLoggedIn, user } = storeToRefs(authStore)

// FIX: A computed property to find the blog based on the route ID
const blog = computed(() => {
  return blogs.value.find((blog) => blog.id === route.params.id)
})

// Helper function to format the date
const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A'
  const date = new Date(timestamp)
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return date.toLocaleDateString('en-US', options)
}

// Function to handle adding a comment
const addComment = async () => {
  if (!isLoggedIn.value) {
    commentError.value = 'You must be logged in to post a comment.'
    return
  }
  isSubmittingComment.value = true
  commentError.value = null

  try {
    const commentData = {
      content: newCommentContent.value,
      author: user.value.displayName,
      authorId: user.value.uid,
      blogId: route.params.id,
      timestamp: Date.now(),
    }
    await commentsStore.addComment(commentData)
    newCommentContent.value = ''
  } catch (err) {
    console.error('Failed to add comment:', err)
    commentError.value = 'Failed to post comment. Please try again.'
  } finally {
    isSubmittingComment.value = false
  }
}

onMounted(async () => {
  // Make sure to fetch the blogs so the computed property can find the right one
  if (blogs.value.length === 0) {
    await blogsStore.fetchAllBlogs()
  }
  // Also fetch the comments for this specific blog post
  commentsStore.fetchCommentsByBlogId(route.params.id)
})
</script>
