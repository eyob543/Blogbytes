// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'
import { getStorage } from 'firebase/storage'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCVjR2OjaOXMgfD0X-R0bzYV2sq9S4jFo0',
  authDomain: 'blogapp-f8f6f.firebaseapp.com',
  databaseURL: 'https://blogapp-f8f6f-default-rtdb.firebaseio.com',
  projectId: 'blogapp-f8f6f',
  storageBucket: 'blogapp-f8f6f.appspot.com',
  messagingSenderId: '413784176623',
  appId: '1:413784176623:web:b041b5af4d1cd1d927e81a',
  measurementId: 'G-1G9Q7JSFN7',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize and export services
export const auth = getAuth(app)
export const db = getDatabase(app)
export const storage = getStorage(app)
