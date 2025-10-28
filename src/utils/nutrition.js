// Utility untuk perhitungan nutrisi
export const calculateBMR = (height, weight, age, gender) => {
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
  } else {
    return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
  }
}

export const calculateTDEE = (bmr, activityLevel) => {
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  }
  
  return bmr * (activityMultipliers[activityLevel] || 1.2)
}

export const calculateTargetCalories = (tdee, goal) => {
  switch (goal) {
    case 'lose':
      return tdee - 500 // Deficit 500 calories
    case 'gain':
      return tdee + 500 // Surplus 500 calories
    default:
      return tdee
  }
}

export const calculateMacroTargets = (targetCalories) => {
  const proteinCalories = targetCalories * 0.25 // 25% protein
  const carbCalories = targetCalories * 0.50 // 50% carbs
  const fatCalories = targetCalories * 0.25 // 25% fat

  return {
    protein: Math.round(proteinCalories / 4), // 4 cal/g protein
    carbs: Math.round(carbCalories / 4), // 4 cal/g carbs
    fat: Math.round(fatCalories / 9) // 9 cal/g fat
  }
}

export const calculateMealCalories = (food, quantity, unit) => {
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

export const calculateMealMacros = (food, quantity, unit) => {
  const multiplier = calculateMealCalories(food, quantity, unit) / food.calories

  return {
    protein: Math.round(food.protein * multiplier),
    carbs: Math.round(food.carbs * multiplier),
    fat: Math.round(food.fat * multiplier)
  }
}

export const getBMI = (height, weight) => {
  const heightInMeters = height / 100
  return weight / (heightInMeters * heightInMeters)
}

export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return { category: 'Underweight', color: 'blue' }
  if (bmi < 25) return { category: 'Normal weight', color: 'green' }
  if (bmi < 30) return { category: 'Overweight', color: 'yellow' }
  return { category: 'Obese', color: 'red' }
}

export const getActivityLevelLabel = (level) => {
  const labels = {
    sedentary: 'Sedentary (Tidak banyak bergerak)',
    light: 'Light (Olahraga ringan 1-3 hari/minggu)',
    moderate: 'Moderate (Olahraga sedang 3-5 hari/minggu)',
    active: 'Active (Olahraga berat 6-7 hari/minggu)',
    very_active: 'Very Active (Olahraga sangat berat, pekerjaan fisik)'
  }
  return labels[level] || 'Tidak ditentukan'
}

export const getGoalLabel = (goal) => {
  const labels = {
    lose: 'Menurunkan Berat Badan',
    maintain: 'Mempertahankan Berat Badan',
    gain: 'Menaikkan Berat Badan'
  }
  return labels[goal] || 'Tidak ditentukan'
}



