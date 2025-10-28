import { createContext, useContext, useState, useEffect } from 'react'
import { collection, addDoc, getDocs, query, where, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import { useAuth } from './AuthContext'

const MealContext = createContext()

export function useMeal() {
  return useContext(MealContext)
}

export function MealProvider({ children }) {
  const { user } = useAuth()
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)

  const addMeal = async (mealData) => {
    try {
      const meal = {
        ...mealData,
        userId: user.uid,
        createdAt: new Date(),
        date: new Date().toISOString().split('T')[0] // YYYY-MM-DD format
      }
      
      const docRef = await addDoc(collection(db, 'meals'), meal)
      setMeals(prev => [...prev, { id: docRef.id, ...meal }])
      return { id: docRef.id, ...meal }
    } catch (error) {
      console.error('Error adding meal:', error)
      throw error
    }
  }

  const fetchMeals = async (date = null) => {
    if (!user) return
    
    setLoading(true)
    try {
      let q = query(
        collection(db, 'meals'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      )
      
      if (date) {
        q = query(
          collection(db, 'meals'),
          where('userId', '==', user.uid),
          where('date', '==', date),
          orderBy('createdAt', 'desc')
        )
      }
      
      const querySnapshot = await getDocs(q)
      const mealsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      
      setMeals(mealsData)
    } catch (error) {
      console.error('Error fetching meals:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateMeal = async (mealId, updates) => {
    try {
      await updateDoc(doc(db, 'meals', mealId), updates)
      setMeals(prev => 
        prev.map(meal => 
          meal.id === mealId ? { ...meal, ...updates } : meal
        )
      )
    } catch (error) {
      console.error('Error updating meal:', error)
      throw error
    }
  }

  const deleteMeal = async (mealId) => {
    try {
      await deleteDoc(doc(db, 'meals', mealId))
      setMeals(prev => prev.filter(meal => meal.id !== mealId))
    } catch (error) {
      console.error('Error deleting meal:', error)
      throw error
    }
  }

  const getTodaysMeals = () => {
    const today = new Date().toISOString().split('T')[0]
    return meals.filter(meal => meal.date === today)
  }

  const getTotalCaloriesToday = () => {
    const todaysMeals = getTodaysMeals()
    return todaysMeals.reduce((total, meal) => total + (meal.calories || 0), 0)
  }

  useEffect(() => {
    if (user) {
      fetchMeals()
    } else {
      setMeals([])
    }
  }, [user])

  const value = {
    meals,
    loading,
    addMeal,
    fetchMeals,
    updateMeal,
    deleteMeal,
    getTodaysMeals,
    getTotalCaloriesToday
  }

  return (
    <MealContext.Provider value={value}>
      {children}
    </MealContext.Provider>
  )
}



