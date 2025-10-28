import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import { useUser } from '../contexts/UserContext'
import { useAuth } from '../contexts/AuthContext'
import { 
  User, 
  Mail, 
  Calendar, 
  Ruler, 
  Weight, 
  Activity, 
  Target, 
  Clock,
  Edit,
  Save,
  X
} from 'lucide-react'
import toast from 'react-hot-toast'

function Profile() {
  const { userProfile, updateUserProfile } = useUser()
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({})
  const [loading, setLoading] = useState(false)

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

  const handleEdit = () => {
    setEditData({
      displayName: userProfile?.displayName || '',
      height: userProfile?.height || '',
      weight: userProfile?.weight || '',
      birthDate: userProfile?.birthDate || '',
      gender: userProfile?.gender || '',
      activityLevel: userProfile?.activityLevel || '',
      goal: userProfile?.goal || '',
      mealTimes: userProfile?.mealTimes || []
    })
    setIsEditing(true)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditData({})
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      await updateUserProfile(editData)
      toast.success('Profil berhasil diperbarui!')
      setIsEditing(false)
    } catch (error) {
      console.error('Error updating profile:', error)
      toast.error('Gagal memperbarui profil!')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    })
  }

  const handleMealTimeChange = (index, field, value) => {
    const newMealTimes = [...editData.mealTimes]
    newMealTimes[index] = {
      ...newMealTimes[index],
      [field]: value
    }
    setEditData({
      ...editData,
      mealTimes: newMealTimes
    })
  }

  const addMealTime = () => {
    setEditData({
      ...editData,
      mealTimes: [...editData.mealTimes, { name: '', time: '' }]
    })
  }

  const removeMealTime = (index) => {
    setEditData({
      ...editData,
      mealTimes: editData.mealTimes.filter((_, i) => i !== index)
    })
  }

  const getActivityLevelLabel = (level) => {
    const activity = activityLevels.find(a => a.value === level)
    return activity ? activity.label : 'Tidak ditentukan'
  }

  const getGoalLabel = (goal) => {
    const goalObj = goals.find(g => g.value === goal)
    return goalObj ? goalObj.label : 'Tidak ditentukan'
  }

  const formatDate = (dateString) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Profil Saya</h1>
            <p className="text-gray-600 mt-2">Kelola informasi profil dan preferensi Anda</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Informasi Profil</h3>
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit Profil</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={handleCancel}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <X className="h-4 w-4" />
                    <span>Batal</span>
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Save className="h-4 w-4" />
                    <span>{loading ? 'Menyimpan...' : 'Simpan'}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="displayName"
                      value={editData.displayName}
                      onChange={handleChange}
                      className="input-field"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <User className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-900">{userProfile?.displayName || '-'}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-900">{user?.email || '-'}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tanggal Lahir
                  </label>
                  {isEditing ? (
                    <input
                      type="date"
                      name="birthDate"
                      value={editData.birthDate}
                      onChange={handleChange}
                      className="input-field"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-900">{formatDate(userProfile?.birthDate)}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  {isEditing ? (
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="gender"
                          value="male"
                          checked={editData.gender === 'male'}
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
                          checked={editData.gender === 'female'}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        Perempuan
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <User className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-900">
                        {userProfile?.gender === 'male' ? 'Laki-laki' : 
                         userProfile?.gender === 'female' ? 'Perempuan' : '-'}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tinggi Badan (cm)
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Ruler className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="number"
                        name="height"
                        value={editData.height}
                        onChange={handleChange}
                        className="input-field pl-10"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Ruler className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-900">{userProfile?.height || '-'} cm</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Berat Badan (kg)
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Weight className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="number"
                        name="weight"
                        value={editData.weight}
                        onChange={handleChange}
                        className="input-field pl-10"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Weight className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-900">{userProfile?.weight || '-'} kg</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Activity & Goals */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Intensitas Kegiatan Fisik
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Activity className="h-5 w-5 text-gray-400" />
                      </div>
                      <select
                        name="activityLevel"
                        value={editData.activityLevel}
                        onChange={handleChange}
                        className="input-field pl-10"
                      >
                        <option value="">Pilih intensitas kegiatan fisik</option>
                        {activityLevels.map((level) => (
                          <option key={level.value} value={level.value}>
                            {level.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Activity className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-900 text-sm">
                        {getActivityLevelLabel(userProfile?.activityLevel)}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tujuan
                  </label>
                  {isEditing ? (
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Target className="h-5 w-5 text-gray-400" />
                      </div>
                      <select
                        name="goal"
                        value={editData.goal}
                        onChange={handleChange}
                        className="input-field pl-10"
                      >
                        <option value="">Pilih tujuan Anda</option>
                        {goals.map((goal) => (
                          <option key={goal.value} value={goal.value}>
                            {goal.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Target className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-900 text-sm">
                        {getGoalLabel(userProfile?.goal)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Meal Times */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Waktu Makan
                </label>
                {isEditing ? (
                  <div className="space-y-3">
                    {editData.mealTimes?.map((mealTime, index) => (
                      <div key={index} className="flex space-x-2">
                        <input
                          type="text"
                          value={mealTime.name}
                          onChange={(e) => handleMealTimeChange(index, 'name', e.target.value)}
                          className="flex-1 input-field"
                          placeholder="Nama waktu makan"
                        />
                        <input
                          type="time"
                          value={mealTime.time}
                          onChange={(e) => handleMealTimeChange(index, 'time', e.target.value)}
                          className="input-field"
                        />
                        <button
                          type="button"
                          onClick={() => removeMealTime(index)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addMealTime}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Clock className="h-4 w-4" />
                      <span>Tambah Waktu Makan</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {userProfile?.mealTimes?.length > 0 ? (
                      userProfile.mealTimes.map((mealTime, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <Clock className="h-5 w-5 text-gray-400" />
                          <span className="text-gray-900">{mealTime.name}</span>
                          <span className="text-gray-500">({mealTime.time})</span>
                        </div>
                      ))
                    ) : (
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <Clock className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-500">Belum ada waktu makan yang ditentukan</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Account Info */}
          <div className="mt-8 card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Akun</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                </div>
                <span className="text-xs text-gray-500">Tidak dapat diubah</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Tanggal Bergabung</p>
                  <p className="text-sm text-gray-600">
                    {user?.metadata?.creationTime ? 
                      new Date(user.metadata.creationTime).toLocaleDateString('id-ID') : 
                      '-'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile



