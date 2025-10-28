import { createContext, useContext, useState, useEffect } from 'react'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import { useAuth } from './AuthContext'

const UserContext = createContext()

export function useUser() {
  return useContext(UserContext)
}

export function UserProvider({ children }) {
  const { user } = useAuth()
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchUserProfile()
    } else {
      setUserProfile(null)
      setLoading(false)
    }
  }, [user])

  const fetchUserProfile = async () => {
    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid))
      if (userDoc.exists()) {
        setUserProfile(userDoc.data())
      } else {
        setUserProfile(null)
      }
    } catch (error) {
      console.error('Error fetching user profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const createUserProfile = async (profileData) => {
    try {
      const userData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || profileData.name,
        ...profileData,
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      await setDoc(doc(db, 'users', user.uid), userData)
      setUserProfile(userData)
      return userData
    } catch (error) {
      console.error('Error creating user profile:', error)
      throw error
    }
  }

  const updateUserProfile = async (updates) => {
    try {
      const updatedData = {
        ...updates,
        updatedAt: new Date()
      }
      
      await updateDoc(doc(db, 'users', user.uid), updatedData)
      setUserProfile(prev => ({ ...prev, ...updatedData }))
      return updatedData
    } catch (error) {
      console.error('Error updating user profile:', error)
      throw error
    }
  }

  const value = {
    userProfile,
    loading,
    createUserProfile,
    updateUserProfile,
    fetchUserProfile
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}



