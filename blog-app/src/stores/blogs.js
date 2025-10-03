// src/stores/blogs.js

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { db } from '../firebase'
import { ref as dbRef, onValue } from 'firebase/database'

export const useBlogsStore = defineStore('blogs', () => {
  const blogs = ref([])
  const loading = ref(false)
  const error = ref(null)

  const getSortedBlogs = computed(() => {
    if (!blogs.value) {
      return []
    }
    return blogs.value.sort((a, b) => {
      const dateA = a.createdAt ? a.createdAt : 0
      const dateB = b.createdAt ? b.createdAt : 0
      return dateB - dateA
    })
  })

  // NEW: Add a getter to find a blog by its ID
  const getBlogById = computed(() => {
    return (id) => {
      return blogs.value.find((blog) => blog.id === id)
    }
  })

  const fetchAllBlogs = () => {
    loading.value = true
    error.value = null
    const blogsRef = dbRef(db, 'blogs')
    onValue(
      blogsRef,
      (snapshot) => {
        const data = snapshot.val()
        if (data) {
          const loadedBlogs = Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
          }))
          blogs.value = loadedBlogs
        } else {
          blogs.value = []
        }
        loading.value = false
      },
      (err) => {
        console.error('Failed to fetch blogs:', err)
        error.value = 'Failed to load blog posts.'
        loading.value = false
      },
    )
  }

  return { blogs, loading, error, getSortedBlogs, getBlogById, fetchAllBlogs }
})
