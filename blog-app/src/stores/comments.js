import { defineStore } from 'pinia'
import { db } from '../firebase'
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'

export const useCommentsStore = defineStore('comments', {
  state: () => ({
    comments: [],
    loading: false,
    error: null,
  }),

  getters: {
    // A getter to retrieve comments sorted by date
    getCommentsSorted: (state) => {
      // Sort comments by date in ascending order (oldest first)
      return [...state.comments].sort((a, b) => a.date.seconds - b.date.seconds)
    },
  },

  actions: {
    // Fetches all comments for a specific blog post
    async fetchComments(blogId) {
      this.loading = true
      this.error = null
      try {
        const commentsCollection = collection(db, 'comments')
        // Query comments where the blogId matches the current blog post's ID
        const q = query(
          commentsCollection,
          where('blogId', '==', blogId),
          orderBy('date', 'asc'), // Order comments from oldest to newest
        )
        const commentSnapshot = await getDocs(q)
        const commentsList = commentSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        this.comments = commentsList
      } catch (err) {
        console.error('Error fetching comments:', err)
        this.error = 'Failed to load comments.'
      } finally {
        this.loading = false
      }
    },

    // Adds a new comment to Firestore
    async addComment(newComment) {
      this.loading = true
      this.error = null
      try {
        const commentsCollection = collection(db, 'comments')
        await addDoc(commentsCollection, {
          ...newComment,
          date: serverTimestamp(),
        })
        // You may want to refetch comments or add the new comment to the state
        // this.comments.push({ ...newComment, date: { seconds: new Date().getTime() / 1000 } });
        // The above is for an "optimistic update" but a re-fetch is safer for this project.
      } catch (err) {
        console.error('Error adding comment:', err)
        this.error = 'Failed to add comment.'
      } finally {
        this.loading = false
      }
    },
  },
})
