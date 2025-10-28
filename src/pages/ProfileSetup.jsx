import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Ruler, Weight, Calendar, Activity, Target, Clock, Plus, X } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import toast from 'react-hot-toast'

function ProfileSetup() {
  const [formData, setFormData] = useState({
    name: '',
    height: '',
    weight: '',
    birthDate: '',
    gender: '',
    activityLevel: '',
    goal: '',
    mealTimes: []
  })
  const [newMealTime, setNewMealTime] = useState({ name: '', time: '' })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  
  const { createUserProfile } = useUser()
  const navigate = useNavigate()

  const activityLevels = [
    { value: 'sedentary', label: 'Sedentary (Tidak banyak bergerak)' },
    { value: 'light', label: 'Light (Olahraga ringan 1-3 hari/minggu)' },
    { value: 'moderate', label: 'Moderate (Olahraga sedang 3-5 hari/minggu)' },
    { value: 'active', label: 'Active (Olahraga berat 6-7 hari/minggu)' },
    { value: 'very_active', label: 'Very Active (Olahraga sangat berat, pekerjaan fisik)' }
  ]

  const goals = [
    { value: 'lose', label: 'Menurunkan Berat Badan' },
    { value: 'maintain', label: 'Mempertahankan Berat Badan' },
    { value: 'gain', label: 'Menaikkan Berat Badan' }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      })
    }
  }

  const handleMealTimeChange = (e) => {
    setNewMealTime({
      ...newMealTime,
      [e.target.name]: e.target.value
    })
  }

  const addMealTime = () => {
    if (newMealTime.name && newMealTime.time) {
      setFormData({
        ...formData,
        mealTimes: [...formData.mealTimes, newMealTime]
      })
      setNewMealTime({ name: '', time: '' })
    }
  }

  const removeMealTime = (index) => {
    setFormData({
      ...formData,
      mealTimes: formData.mealTimes.filter((_, i) => i !== index)
    })
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Nama harus diisi'
    }

    if (!formData.height) {
      newErrors.height = 'Tinggi badan harus diisi'
    } else if (isNaN(formData.height) || formData.height <= 0) {
      newErrors.height = 'Tinggi badan harus berupa angka positif'
    }

    if (!formData.weight) {
      newErrors.weight = 'Berat badan harus diisi'
    } else if (isNaN(formData.weight) || formData.weight <= 0) {
      newErrors.weight = 'Berat badan harus berupa angka positif'
    }

    if (!formData.birthDate) {
      newErrors.birthDate = 'Tanggal lahir harus diisi'
    }

    if (!formData.gender) {
      newErrors.gender = 'Gender harus dipilih'
    }

    if (!formData.activityLevel) {
      newErrors.activityLevel = 'Intensitas kegiatan fisik harus dipilih'
    }

    if (!formData.goal) {
      newErrors.goal = 'Tujuan harus dipilih'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    
    try {
      await createUserProfile(formData)
      toast.success('Profil berhasil dibuat!')
      navigate('/dashboard')
    } catch (error) {
      console.error('Profile setup error:', error)
      toast.error('Gagal membuat profil!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Setup Profil Anda</h1>
          <p className="mt-2 text-gray-600">Lengkapi informasi profil untuk pengalaman yang lebih personal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Informasi Dasar</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`input-field pl-10 ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tanggal Lahir
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleChange}
                    className={`input-field pl-10 ${errors.birthDate ? 'border-red-500' : ''}`}
                  />
                </div>
                {errors.birthDate && <p className="mt-1 text-sm text-red-600">{errors.birthDate}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tinggi Badan (cm)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Ruler className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    className={`input-field pl-10 ${errors.height ? 'border-red-500' : ''}`}
                    placeholder="170"
                  />
                </div>
                {errors.height && <p className="mt-1 text-sm text-red-600">{errors.height}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Berat Badan (kg)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Weight className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className={`input-field pl-10 ${errors.weight ? 'border-red-500' : ''}`}
                    placeholder="70"
                  />
                </div>
                {errors.weight && <p className="mt-1 text-sm text-red-600">{errors.weight}</p>}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={formData.gender === 'male'}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  Laki-laki
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={formData.gender === 'female'}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  Perempuan
                </label>
              </div>
              {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender}</p>}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Aktivitas & Tujuan</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Intensitas Kegiatan Fisik
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Activity className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    name="activityLevel"
                    value={formData.activityLevel}
                    onChange={handleChange}
                    className={`input-field pl-10 ${errors.activityLevel ? 'border-red-500' : ''}`}
                  >
                    <option value="">Pilih intensitas kegiatan fisik</option>
                    {activityLevels.map((level) => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.activityLevel && <p className="mt-1 text-sm text-red-600">{errors.activityLevel}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tujuan
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Target className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    className={`input-field pl-10 ${errors.goal ? 'border-red-500' : ''}`}
                  >
                    <option value="">Pilih tujuan Anda</option>
                    {goals.map((goal) => (
                      <option key={goal.value} value={goal.value}>
                        {goal.label}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.goal && <p className="mt-1 text-sm text-red-600">{errors.goal}</p>}
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Waktu Makan (Opsional)</h3>
            <p className="text-sm text-gray-600 mb-4">
              Tambahkan waktu makan untuk mendapatkan notifikasi pengingat
            </p>
            
            <div className="space-y-4">
              {formData.mealTimes.map((mealTime, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <span className="font-medium">{mealTime.name}</span>
                    <span className="text-gray-500 ml-2">({mealTime.time})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeMealTime(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}

              <div className="flex space-x-2">
                <div className="flex-1">
                  <input
                    type="text"
                    name="name"
                    value={newMealTime.name}
                    onChange={handleMealTimeChange}
                    className="input-field"
                    placeholder="Nama waktu makan (e.g., Sarapan)"
                  />
                </div>
                <div className="flex-1">
                  <input
                    type="time"
                    name="time"
                    value={newMealTime.time}
                    onChange={handleMealTimeChange}
                    className="input-field"
                  />
                </div>
                <button
                  type="button"
                  onClick={addMealTime}
                  className="btn-primary flex items-center space-x-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary px-8 py-2"
            >
              {loading ? 'Menyimpan...' : 'Simpan Profil'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProfileSetup



