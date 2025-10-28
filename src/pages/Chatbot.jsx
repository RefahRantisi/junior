import { useState, useRef, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import { useUser } from '../contexts/UserContext'
import { useMeal } from '../contexts/MealContext'
import { Bot, Send, User, Loader } from 'lucide-react'
import toast from 'react-hot-toast'

function Chatbot() {
  const { userProfile } = useUser()
  const { getTodaysMeals, getTotalCaloriesToday } = useMeal()
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Halo! Saya AI Assistant untuk membantu Anda dengan nutrisi dan diet. Ada yang bisa saya bantu?',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = async (userMessage) => {
    // Simulasi AI response - dalam implementasi nyata, gunakan OpenAI API
    const todaysMeals = getTodaysMeals()
    const totalCalories = getTotalCaloriesToday()
    const targetCalories = userProfile ? calculateTargetCalories() : 2000

    const responses = {
      greeting: [
        'Halo! Bagaimana kabar Anda hari ini?',
        'Hi! Ada yang bisa saya bantu dengan nutrisi Anda?',
        'Selamat datang! Saya siap membantu Anda dengan diet dan nutrisi.'
      ],
      calories: [
        `Hari ini Anda sudah mengonsumsi ${totalCalories} kalori dari target ${Math.round(targetCalories)} kalori.`,
        `Progress kalori Anda: ${totalCalories}/${Math.round(targetCalories)} kalori.`,
        `Anda masih perlu ${Math.max(0, Math.round(targetCalories - totalCalories))} kalori lagi untuk mencapai target harian.`
      ],
      meals: [
        `Hari ini Anda sudah makan ${todaysMeals.length} kali.`,
        `Makanan terakhir Anda: ${todaysMeals[0]?.foodName || 'Belum ada'}.`,
        `Total makanan hari ini: ${todaysMeals.length} item.`
      ],
      recommendation: [
        'Berdasarkan profil Anda, saya sarankan untuk mengonsumsi lebih banyak protein dan serat.',
        'Coba tambahkan sayuran hijau ke dalam menu harian Anda.',
        'Minum air putih yang cukup dan hindari makanan olahan.',
        'Makan dalam porsi kecil tapi sering untuk metabolisme yang lebih baik.'
      ],
      default: [
        'Saya bisa membantu Anda dengan informasi nutrisi, rekomendasi makanan, dan tips diet.',
        'Coba tanyakan tentang kalori, makronutrien, atau rekomendasi makanan sehat.',
        'Saya juga bisa memberikan tips untuk mencapai target nutrisi Anda.',
        'Ada pertanyaan spesifik tentang diet atau nutrisi?'
      ]
    }

    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('halo') || lowerMessage.includes('hi') || lowerMessage.includes('hai')) {
      return responses.greeting[Math.floor(Math.random() * responses.greeting.length)]
    }
    
    if (lowerMessage.includes('kalori') || lowerMessage.includes('calorie')) {
      return responses.calories[Math.floor(Math.random() * responses.calories.length)]
    }
    
    if (lowerMessage.includes('makan') || lowerMessage.includes('food') || lowerMessage.includes('makanan')) {
      return responses.meals[Math.floor(Math.random() * responses.meals.length)]
    }
    
    if (lowerMessage.includes('rekomendasi') || lowerMessage.includes('saran') || lowerMessage.includes('tips')) {
      return responses.recommendation[Math.floor(Math.random() * responses.recommendation.length)]
    }
    
    return responses.default[Math.floor(Math.random() * responses.default.length)]
  }

  const calculateTargetCalories = () => {
    if (!userProfile?.height || !userProfile?.weight || !userProfile?.birthDate) return 2000
    
    const age = new Date().getFullYear() - new Date(userProfile.birthDate).getFullYear()
    const height = parseFloat(userProfile.height)
    const weight = parseFloat(userProfile.weight)
    
    let bmr
    if (userProfile.gender === 'male') {
      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
    } else {
      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
    }
    
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    }
    
    const tdee = bmr * (activityMultipliers[userProfile?.activityLevel] || 1.2)
    
    switch (userProfile.goal) {
      case 'lose':
        return tdee - 500
      case 'gain':
        return tdee + 500
      default:
        return tdee
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      // Simulasi delay AI response
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const aiResponse = await generateAIResponse(inputMessage)
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: aiResponse,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('Error generating AI response:', error)
      toast.error('Gagal mendapatkan respons AI')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const quickQuestions = [
    'Berapa kalori saya hari ini?',
    'Rekomendasi makanan sehat',
    'Tips menurunkan berat badan',
    'Cara meningkatkan protein'
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Chatbot AI</h1>
            <p className="text-gray-600 mt-2">Tanya AI Assistant tentang nutrisi dan diet Anda</p>
          </div>

          <div className="card h-[600px] flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${
                      message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === 'user' 
                        ? 'bg-primary-600 text-white' 
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="h-4 w-4" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>
                    <div
                      className={`px-4 py-2 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.type === 'user' ? 'text-primary-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString('id-ID', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="bg-gray-100 px-4 py-2 rounded-lg">
                      <div className="flex items-center space-x-1">
                        <Loader className="h-4 w-4 animate-spin" />
                        <span className="text-sm text-gray-600">AI sedang mengetik...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="px-6 py-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-3">Pertanyaan cepat:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInputMessage(question)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm rounded-full transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tulis pesan Anda..."
                  className="flex-1 input-field"
                  disabled={isLoading}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  className="btn-primary flex items-center space-x-2 px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                  <span>Kirim</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="mt-8 card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips Menggunakan AI Assistant</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <p className="font-medium text-gray-900 mb-2">Pertanyaan yang bisa ditanyakan:</p>
                <ul className="space-y-1">
                  <li>• "Berapa kalori saya hari ini?"</li>
                  <li>• "Rekomendasi makanan sehat"</li>
                  <li>• "Tips menurunkan berat badan"</li>
                  <li>• "Cara meningkatkan protein"</li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-gray-900 mb-2">Fitur AI Assistant:</p>
                <ul className="space-y-1">
                  <li>• Analisis nutrisi harian</li>
                  <li>• Rekomendasi makanan</li>
                  <li>• Tips diet dan kesehatan</li>
                  <li>• Motivasi dan dukungan</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chatbot



