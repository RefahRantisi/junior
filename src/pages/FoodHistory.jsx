import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import { useMeal } from '../contexts/MealContext'
import { format, parseISO, isToday, isYesterday, isThisWeek } from 'date-fns'
import { id } from 'date-fns/locale'
import { 
  Calendar, 
  Clock, 
  Utensils, 
  Trash2, 
  Edit,
  Filter,
  Search
} from 'lucide-react'
import toast from 'react-hot-toast'

function FoodHistory() {
  const { meals, loading, deleteMeal, fetchMeals } = useMeal()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredMeals, setFilteredMeals] = useState([])

  useEffect(() => {
    fetchMeals()
  }, [fetchMeals])

  useEffect(() => {
    let filtered = meals

    // Filter by date
    if (selectedDate) {
      filtered = filtered.filter(meal => meal.date === selectedDate)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(meal =>
        meal.foodName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        meal.mealTime.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredMeals(filtered)
  }, [meals, selectedDate, searchTerm])

  const handleDeleteMeal = async (mealId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus makanan ini?')) {
      try {
        await deleteMeal(mealId)
        toast.success('Makanan berhasil dihapus')
      } catch (error) {
        console.error('Error deleting meal:', error)
        toast.error('Gagal menghapus makanan')
      }
    }
  }

  const getDateLabel = (dateString) => {
    const date = parseISO(dateString)
    if (isToday(date)) return 'Hari Ini'
    if (isYesterday(date)) return 'Kemarin'
    if (isThisWeek(date)) return format(date, 'EEEE', { locale: id })
    return format(date, 'd MMMM yyyy', { locale: id })
  }

  const getTotalCalories = () => {
    return filteredMeals.reduce((total, meal) => total + (meal.calories || 0), 0)
  }

  const getMealsByTime = () => {
    const mealsByTime = {}
    filteredMeals.forEach(meal => {
      if (!mealsByTime[meal.mealTime]) {
        mealsByTime[meal.mealTime] = []
      }
      mealsByTime[meal.mealTime].push(meal)
    })
    return mealsByTime
  }

  const mealsByTime = getMealsByTime()

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Riwayat Makanan</h1>
            <p className="text-gray-600 mt-2">Lihat dan kelola riwayat makanan Anda</p>
          </div>

          {/* Filters */}
          <div className="card mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter Tanggal
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cari Makanan
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                    placeholder="Cari nama makanan atau waktu makan"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="card mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {getDateLabel(selectedDate)}
                </h3>
                <p className="text-gray-600">
                  {filteredMeals.length} makanan • {getTotalCalories()} kalori
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary-600">
                  {getTotalCalories()}
                </p>
                <p className="text-sm text-gray-600">Total Kalori</p>
              </div>
            </div>
          </div>

          {/* Meals List */}
          {loading ? (
            <div className="card text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Memuat riwayat makanan...</p>
            </div>
          ) : filteredMeals.length > 0 ? (
            <div className="space-y-6">
              {Object.entries(mealsByTime).map(([mealTime, meals]) => (
                <div key={mealTime} className="card">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Utensils className="h-5 w-5 mr-2 text-primary-600" />
                    {mealTime}
                    <span className="ml-2 text-sm font-normal text-gray-500">
                      ({meals.reduce((total, meal) => total + (meal.calories || 0), 0)} kal)
                    </span>
                  </h4>
                  
                  <div className="space-y-3">
                    {meals.map((meal) => (
                      <div key={meal.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                            <Utensils className="h-6 w-6 text-primary-600" />
                          </div>
                          <div>
                            <h5 className="font-medium text-gray-900">{meal.foodName}</h5>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {format(parseISO(meal.createdAt), 'HH:mm')}
                              </span>
                              <span>{meal.quantity} {meal.unit}</span>
                              {meal.protein && (
                                <span>Protein: {meal.protein}g</span>
                              )}
                              {meal.carbs && (
                                <span>Karbohidrat: {meal.carbs}g</span>
                              )}
                              {meal.fat && (
                                <span>Lemak: {meal.fat}g</span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-lg font-semibold text-gray-900">
                              {meal.calories} kal
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleDeleteMeal(meal.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              title="Hapus"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <Utensils className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm || selectedDate !== new Date().toISOString().split('T')[0] 
                  ? 'Tidak ada makanan yang ditemukan' 
                  : 'Belum ada makanan yang dicatat'
                }
              </h3>
              <p className="text-gray-600">
                {searchTerm || selectedDate !== new Date().toISOString().split('T')[0]
                  ? 'Coba ubah filter pencarian Anda'
                  : 'Mulai catat makanan Anda untuk melacak nutrisi harian'
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FoodHistory



