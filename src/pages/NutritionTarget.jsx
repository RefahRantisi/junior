import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import { useUser } from '../contexts/UserContext'
import { useMeal } from '../contexts/MealContext'
import { Target, TrendingUp, Activity, Weight, Ruler, Calendar } from 'lucide-react'

function NutritionTarget() {
  const { userProfile } = useUser()
  const { getTodaysMeals, getTotalCaloriesToday } = useMeal()
  const [todaysMeals, setTodaysMeals] = useState([])
  const [totalCalories, setTotalCalories] = useState(0)

  useEffect(() => {
    const meals = getTodaysMeals()
    setTodaysMeals(meals)
    setTotalCalories(getTotalCaloriesToday())
  }, [getTodaysMeals, getTotalCaloriesToday])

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

  const getMacroTargets = () => {
    const targetCalories = getTargetCalories()
    const proteinCalories = targetCalories * 0.25 // 25% protein
    const carbCalories = targetCalories * 0.50 // 50% carbs
    const fatCalories = targetCalories * 0.25 // 25% fat

    return {
      protein: Math.round(proteinCalories / 4), // 4 cal/g protein
      carbs: Math.round(carbCalories / 4), // 4 cal/g carbs
      fat: Math.round(fatCalories / 9) // 9 cal/g fat
    }
  }

  const getTodaysMacros = () => {
    const totalProtein = todaysMeals.reduce((total, meal) => total + (meal.protein || 0), 0)
    const totalCarbs = todaysMeals.reduce((total, meal) => total + (meal.carbs || 0), 0)
    const totalFat = todaysMeals.reduce((total, meal) => total + (meal.fat || 0), 0)

    return { protein: totalProtein, carbs: totalCarbs, fat: totalFat }
  }

  const targetCalories = getTargetCalories()
  const macroTargets = getMacroTargets()
  const todaysMacros = getTodaysMacros()
  const caloriesRemaining = targetCalories - totalCalories
  const progressPercentage = Math.min((totalCalories / targetCalories) * 100, 100)

  const getActivityLevelLabel = (level) => {
    const labels = {
      sedentary: 'Sedentary (Tidak banyak bergerak)',
      light: 'Light (Olahraga ringan 1-3 hari/minggu)',
      moderate: 'Moderate (Olahraga sedang 3-5 hari/minggu)',
      active: 'Active (Olahraga berat 6-7 hari/minggu)',
      very_active: 'Very Active (Olahraga sangat berat, pekerjaan fisik)'
    }
    return labels[level] || 'Tidak ditentukan'
  }

  const getGoalLabel = (goal) => {
    const labels = {
      lose: 'Menurunkan Berat Badan',
      maintain: 'Mempertahankan Berat Badan',
      gain: 'Menaikkan Berat Badan'
    }
    return labels[goal] || 'Tidak ditentukan'
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Target Nutrisi</h1>
            <p className="text-gray-600 mt-2">Pantau target nutrisi harian Anda</p>
          </div>

          {/* Profile Summary */}
          <div className="card mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Profil</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <Ruler className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Tinggi Badan</p>
                  <p className="font-semibold text-gray-900">{userProfile?.height || '-'} cm</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Weight className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Berat Badan</p>
                  <p className="font-semibold text-gray-900">{userProfile?.weight || '-'} kg</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Activity className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Aktivitas</p>
                  <p className="font-semibold text-gray-900 text-xs">
                    {getActivityLevelLabel(userProfile?.activityLevel)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Target className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Tujuan</p>
                  <p className="font-semibold text-gray-900 text-xs">
                    {getGoalLabel(userProfile?.goal)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Calorie Progress */}
          <div className="card mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Kalori Hari Ini</h3>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {totalCalories} / {Math.round(targetCalories)}
                </div>
                <p className="text-gray-600">Kalori</p>
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-primary-600 h-4 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    {Math.round(progressPercentage)}% dari target harian
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600">Kalori Dikonsumsi</p>
                  <p className="text-2xl font-bold text-green-600">{totalCalories}</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600">Target Kalori</p>
                  <p className="text-2xl font-bold text-blue-600">{Math.round(targetCalories)}</p>
                </div>
                <div className={`text-center p-4 rounded-lg ${
                  caloriesRemaining >= 0 ? 'bg-yellow-50' : 'bg-red-50'
                }`}>
                  <p className="text-sm text-gray-600">Sisa Kalori</p>
                  <p className={`text-2xl font-bold ${
                    caloriesRemaining >= 0 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {Math.round(caloriesRemaining)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Macro Targets */}
          <div className="card mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Target Makronutrien</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Protein', target: macroTargets.protein, current: todaysMacros.protein, color: 'red', unit: 'g' },
                { name: 'Karbohidrat', target: macroTargets.carbs, current: todaysMacros.carbs, color: 'blue', unit: 'g' },
                { name: 'Lemak', target: macroTargets.fat, current: todaysMacros.fat, color: 'yellow', unit: 'g' }
              ].map((macro) => {
                const percentage = macro.target > 0 ? Math.min((macro.current / macro.target) * 100, 100) : 0
                const colorClasses = {
                  red: 'bg-red-500',
                  blue: 'bg-blue-500',
                  yellow: 'bg-yellow-500'
                }
                
                return (
                  <div key={macro.name} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium text-gray-900">{macro.name}</h4>
                      <span className="text-sm text-gray-600">
                        {macro.current} / {macro.target} {macro.unit}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`${colorClasses[macro.color]} h-3 rounded-full transition-all duration-300`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 text-center">
                      {Math.round(percentage)}% dari target
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* BMR & TDEE Info */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Metabolisme</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">BMR (Basal Metabolic Rate)</h4>
                <p className="text-2xl font-bold text-primary-600">
                  {Math.round(calculateBMR())} kal/hari
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Kalori yang dibakar tubuh saat istirahat
                </p>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">TDEE (Total Daily Energy Expenditure)</h4>
                <p className="text-2xl font-bold text-green-600">
                  {Math.round(calculateTDEE())} kal/hari
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Total kalori yang dibakar per hari termasuk aktivitas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NutritionTarget



