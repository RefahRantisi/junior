import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import { useUser } from '../contexts/UserContext'
import { useMeal } from '../contexts/MealContext'
import { Search, Clock, Utensils, Plus } from 'lucide-react'
import toast from 'react-hot-toast'

function FoodInput() {
  const { userProfile } = useUser()
  const { addMeal } = useMeal()
  const [formData, setFormData] = useState({
    foodName: '',
    quantity: '',
    unit: 'porsi',
    mealTime: '',
    time: ''
  })
  const [searchResults, setSearchResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    // Set default time to current time
    const now = new Date()
    const timeString = now.toTimeString().slice(0, 5)
    setFormData(prev => ({ ...prev, time: timeString }))
  }, [])

  const units = [
    { value: 'porsi', label: 'Porsi' },
    { value: 'potong', label: 'Potong' },
    { value: 'buah', label: 'Buah' },
    { value: 'gr', label: 'Gram' },
    { value: 'ml', label: 'Mililiter' },
    { value: 'sdm', label: 'Sendok Makan' },
    { value: 'sdt', label: 'Sendok Teh' }
  ]

  const searchFood = async (query) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setSearching(true)
    try {
      // Simulasi API pencarian makanan
      // Dalam implementasi nyata, gunakan API seperti Edamam, Spoonacular, atau USDA
      const mockResults = [
        {
          id: 1,
          name: 'Nasi Putih',
          calories: 130,
          protein: 2.7,
          carbs: 28,
          fat: 0.3,
          serving: '100g'
        },
        {
          id: 2,
          name: 'Ayam Goreng',
          calories: 239,
          protein: 25.3,
          carbs: 0,
          fat: 14.4,
          serving: '100g'
        },
        {
          id: 3,
          name: 'Tempe',
          calories: 193,
          protein: 20.3,
          carbs: 7.6,
          fat: 10.8,
          serving: '100g'
        },
        {
          id: 4,
          name: 'Sayur Bayam',
          calories: 23,
          protein: 2.9,
          carbs: 3.6,
          fat: 0.4,
          serving: '100g'
        },
        {
          id: 5,
          name: 'Pisang',
          calories: 89,
          protein: 1.1,
          carbs: 22.8,
          fat: 0.3,
          serving: '100g'
        }
      ]

      const filteredResults = mockResults.filter(food =>
        food.name.toLowerCase().includes(query.toLowerCase())
      )
      
      setSearchResults(filteredResults)
    } catch (error) {
      console.error('Error searching food:', error)
      toast.error('Gagal mencari makanan')
    } finally {
      setSearching(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

    if (e.target.name === 'foodName') {
      searchFood(e.target.value)
    }
  }

  const selectFood = (food) => {
    setFormData({
      ...formData,
      foodName: food.name,
      quantity: '1',
      unit: 'porsi'
    })
    setSearchResults([])
  }

  const calculateCalories = (food, quantity, unit) => {
    // Perhitungan sederhana berdasarkan unit
    const baseCalories = food.calories
    let multiplier = 1

    switch (unit) {
      case 'porsi':
        multiplier = quantity * 1.2 // Asumsi 1 porsi = 120g
        break
      case 'potong':
        multiplier = quantity * 0.8 // Asumsi 1 potong = 80g
        break
      case 'buah':
        multiplier = quantity * 1.5 // Asumsi 1 buah = 150g
        break
      case 'gr':
        multiplier = quantity / 100 // Konversi gram ke 100g
        break
      case 'ml':
        multiplier = quantity / 100 // Asumsi 1ml = 1g
        break
      case 'sdm':
        multiplier = quantity * 0.15 // Asumsi 1 sdm = 15g
        break
      case 'sdt':
        multiplier = quantity * 0.05 // Asumsi 1 sdt = 5g
        break
      default:
        multiplier = quantity
    }

    return Math.round(baseCalories * multiplier)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.foodName || !formData.quantity || !formData.mealTime) {
      toast.error('Harap lengkapi semua field yang diperlukan')
      return
    }

    setLoading(true)
    
    try {
      // Cari data nutrisi makanan
      const foodData = searchResults.find(food => 
        food.name.toLowerCase() === formData.foodName.toLowerCase()
      )

      if (!foodData) {
        toast.error('Makanan tidak ditemukan dalam database')
        return
      }

      const calories = calculateCalories(foodData, parseFloat(formData.quantity), formData.unit)

      const mealData = {
        foodName: formData.foodName,
        quantity: parseFloat(formData.quantity),
        unit: formData.unit,
        mealTime: formData.mealTime,
        time: formData.time,
        calories: calories,
        protein: Math.round(foodData.protein * (parseFloat(formData.quantity) / 100)),
        carbs: Math.round(foodData.carbs * (parseFloat(formData.quantity) / 100)),
        fat: Math.round(foodData.fat * (parseFloat(formData.quantity) / 100))
      }

      await addMeal(mealData)
      toast.success('Makanan berhasil ditambahkan!')
      
      // Reset form
      setFormData({
        foodName: '',
        quantity: '',
        unit: 'porsi',
        mealTime: '',
        time: new Date().toTimeString().slice(0, 5)
      })
      setSearchResults([])
    } catch (error) {
      console.error('Error adding meal:', error)
      toast.error('Gagal menambahkan makanan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Input Makanan</h1>
            <p className="text-gray-600 mt-2">Catat makanan yang Anda konsumsi hari ini</p>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nama Makanan */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Makanan
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="foodName"
                    value={formData.foodName}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="Cari atau ketik nama makanan"
                    required
                  />
                </div>
                
                {/* Search Results */}
                {searchResults.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {searchResults.map((food) => (
                      <button
                        key={food.id}
                        type="button"
                        onClick={() => selectFood(food)}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-gray-900">{food.name}</p>
                            <p className="text-sm text-gray-600">
                              {food.calories} kal • {food.protein}g protein • {food.carbs}g karbohidrat • {food.fat}g lemak
                            </p>
                          </div>
                          <span className="text-xs text-gray-500">per {food.serving}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Quantity dan Unit */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jumlah
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="1"
                    min="0.1"
                    step="0.1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Satuan
                  </label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="input-field"
                  >
                    {units.map((unit) => (
                      <option key={unit.value} value={unit.value}>
                        {unit.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Waktu Makan */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Waktu Makan
                </label>
                <select
                  name="mealTime"
                  value={formData.mealTime}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Pilih waktu makan</option>
                  {userProfile?.mealTimes?.map((mealTime, index) => (
                    <option key={index} value={mealTime.name}>
                      {mealTime.name}
                    </option>
                  )) || (
                    <>
                      <option value="Sarapan">Sarapan</option>
                      <option value="Makan Siang">Makan Siang</option>
                      <option value="Makan Malam">Makan Malam</option>
                      <option value="Camilan">Camilan</option>
                    </>
                  )}
                </select>
              </div>

              {/* Jam Makan */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jam Makan
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Clock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading || searching}
                  className="btn-primary flex items-center space-x-2 px-6 py-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>Tambah Makanan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Tips */}
          <div className="mt-8 card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips Input Makanan</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Gunakan timbangan dapur untuk mengukur makanan dengan akurat</p>
              <p>• Pilih satuan yang paling sesuai dengan cara Anda mengukur makanan</p>
              <p>• Catat makanan segera setelah mengonsumsinya untuk akurasi yang lebih baik</p>
              <p>• Gunakan fitur pencarian untuk menemukan makanan yang sudah ada dalam database</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodInput



