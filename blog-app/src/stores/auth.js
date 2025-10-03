import { defineStore } from 'pinia'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isLoggedIn: false,
    authInitialized: false,
  }),
  getters: {
    // A getter to easily check if the user is authenticated
    isAuthenticated: (state) => state.isLoggedIn,
    // A getter to get the user's display name or a default value
    userName: (state) => (state.user ? state.user.displayName : 'Guest'),
  },
  actions: {
    // This action initializes the Firebase Auth listener
    init() {
      return new Promise((resolve) => {
        // onAuthStateChanged is a Firebase listener that triggers whenever the user's sign-in state changes
        onAuthStateChanged(auth, (user) => {
          if (user) {
            this.user = user
            this.isLoggedIn = true
          } else {
            this.user = null
            this.isLoggedIn = false
          }
          this.authInitialized = true
          resolve(user)
        })
      })
    },
    // This action is useful for logging the user out and clearing the state
    clearUser() {
      this.user = null
      this.isLoggedIn = false
    },
  },
})
