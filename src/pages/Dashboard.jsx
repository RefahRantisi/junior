import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import { useUser } from '../contexts/UserContext'
import { useMeal } from '../contexts/MealContext'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import { 
  Calendar, 
  Clock, 
  Target, 
  TrendingUp, 
  Utensils,
  Bot,
  PlusCircle
} from 'lucide-react'
import { Link } from 'react-router-dom'

function Dashboard() {
  const { userProfile } = useUser()
  const { getTodaysMeals, getTotalCaloriesToday, loading } = useMeal()
  const [todaysMeals, setTodaysMeals] = useState([])
  const [totalCalories, setTotalCalories] = useState(0)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const meals = getTodaysMeals()
    setTodaysMeals(meals)
    setTotalCalories(getTotalCaloriesToday())
  }, [getTodaysMeals, getTotalCaloriesToday])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const getGreeting = () => {
    const hour = currentTime.getHours()
    if (hour < 12) return 'Selamat pagi'
    if (hour < 15) return 'Selamat siang'
    if (hour < 18) return 'Selamat sore'
    return 'Selamat malam'
  }

  const calculateBMR = () => {
    if (!userProfile?.height || !userProfile?.weight || !userProfile?.birthDate) return 0
    
    const age = new Date().getFullYear() - new Date(userProfile.birthDate).getFullYear()
    const height = parseFloat(userProfile.height)
    const weight = parseFloat(userProfile.weight)
    
    if (userProfile.gender === 'male') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
    }
  }

  const calculateTDEE = () => {
    const bmr = calculateBMR()
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    }
    
    return bmr * (activityMultipliers[userProfile?.activityLevel] || 1.2)
  }

  const getTargetCalories = () => {
    const tdee = calculateTDEE()
    if (!userProfile?.goal) return tdee
    
    switch (userProfile.goal) {
      case 'lose':
        return tdee - 500 // Deficit 500 calories
      case 'gain':
        return tdee + 500 // Surplus 500 calories
      default:
        return tdee
    }
  }

  const targetCalories = getTargetCalories()
  const caloriesRemaining = targetCalories - totalCalories
  const progressPercentage = Math.min((totalCalories / targetCalories) * 100, 100)

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              {getGreeting()}, {userProfile?.displayName || 'User'}!
            </h1>
            <p className="text-gray-600 mt-2">
              {format(currentTime, 'EEEE, d MMMM yyyy', { locale: id })}
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <Target className="h-6 w-6 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Target Kalori</p>
                  <p className="text-2xl font-bold text-gray-900">{Math.round(targetCalories)}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Kalori Hari Ini</p>
                  <p className="text-2xl font-bold text-gray-900">{totalCalories}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Sisa Kalori</p>
                  <p className={`text-2xl font-bold ${caloriesRemaining >= 0 ? 'text-gray-900' : 'text-red-600'}`}>
                    {Math.round(caloriesRemaining)}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Utensils className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Makanan Hari Ini</p>
                  <p className="text-2xl font-bold text-gray-900">{todaysMeals.length}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Progress Bar */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Kalori Hari Ini</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>0 kalori</span>
                  <span>{Math.round(targetCalories)} kalori</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <div className="text-center">
                  <span className="text-2xl font-bold text-gray-900">
                    {Math.round(progressPercentage)}%
                  </span>
                  <p className="text-sm text-gray-600">dari target harian</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Aksi Cepat</h3>
              <div className="space-y-3">
                <Link
                  to="/food-input"
                  className="flex items-center p-3 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                >
                  <PlusCircle className="h-5 w-5 text-primary-600 mr-3" />
                  <span className="text-primary-700 font-medium">Tambah Makanan</span>
                </Link>
                <Link
                  to="/chatbot"
                  className="flex items-center p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <Bot className="h-5 w-5 text-green-600 mr-3" />
                  <span className="text-green-700 font-medium">Tanya AI</span>
                </Link>
                <Link
                  to="/nutrition-target"
                  className="flex items-center p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                >
                  <Target className="h-5 w-5 text-purple-600 mr-3" />
                  <span className="text-purple-700 font-medium">Lihat Target Nutrisi</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Meals */}
          <div className="mt-8">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Makanan Hari Ini</h3>
                <Link
                  to="/food-history"
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Lihat Semua
                </Link>
              </div>
              
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
                </div>
              ) : todaysMeals.length > 0 ? (
                <div className="space-y-3">
                  {todaysMeals.slice(0, 5).map((meal, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <Utensils className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{meal.foodName}</p>
                          <p className="text-sm text-gray-600">
                            {meal.mealTime} • {format(new Date(meal.createdAt), 'HH:mm')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{meal.calories} kal</p>
                        <p className="text-sm text-gray-600">{meal.quantity} {meal.unit}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Utensils className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">Belum ada makanan yang dicatat hari ini</p>
                  <Link
                    to="/food-input"
                    className="btn-primary"
                  >
                    Tambah Makanan Pertama
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard



