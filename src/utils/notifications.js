// Utility untuk notifikasi waktu makan
export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.log('Browser tidak mendukung notifikasi')
    return false
  }

  if (Notification.permission === 'granted') {
    return true
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission()
    return permission === 'granted'
  }

  return false
}

export const showMealTimeNotification = (mealTime) => {
  if (Notification.permission === 'granted') {
    new Notification('Waktu Makan!', {
      body: `Sudah waktunya ${mealTime.name}! Jangan lupa catat makanan Anda.`,
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: `meal-time-${mealTime.name}`,
      requireInteraction: true
    })
  }
}

export const checkMealTimeNotifications = (mealTimes) => {
  if (!mealTimes || mealTimes.length === 0) return

  const now = new Date()
  const currentTime = now.toTimeString().slice(0, 5) // HH:MM format

  mealTimes.forEach(mealTime => {
    if (mealTime.time === currentTime) {
      showMealTimeNotification(mealTime)
    }
  })
}

export const scheduleMealTimeNotifications = (mealTimes) => {
  if (!mealTimes || mealTimes.length === 0) return

  // Clear existing intervals
  if (window.mealTimeInterval) {
    clearInterval(window.mealTimeInterval)
  }

  // Check every minute
  window.mealTimeInterval = setInterval(() => {
    checkMealTimeNotifications(mealTimes)
  }, 60000) // 60 seconds

  // Check immediately
  checkMealTimeNotifications(mealTimes)
}

export const stopMealTimeNotifications = () => {
  if (window.mealTimeInterval) {
    clearInterval(window.mealTimeInterval)
    window.mealTimeInterval = null
  }
}



