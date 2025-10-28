import { createContext, useContext, useState, useEffect } from 'react'
import { auth, googleProvider } from '../config/firebase'
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
      toast.success('Login berhasil!')
    } catch (error) {
      toast.error('Email atau password salah!')
      throw error
    }
  }

  const register = async (email, password) => {
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      toast.success('Registrasi berhasil!')
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        toast.error('Email sudah terdaftar!')
      } else {
        toast.error('Terjadi kesalahan saat registrasi!')
      }
      throw error
    }
  }

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider)
      toast.success('Login dengan Google berhasil!')
    } catch (error) {
      toast.error('Login dengan Google gagal!')
      throw error
    }
  }

  const registerWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider)
      toast.success('Registrasi dengan Google berhasil!')
    } catch (error) {
      toast.error('Registrasi dengan Google gagal!')
      throw error
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      toast.success('Logout berhasil!')
    } catch (error) {
      toast.error('Logout gagal!')
      throw error
    }
  }

  const value = {
    user,
    login,
    register,
    loginWithGoogle,
    registerWithGoogle,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}



