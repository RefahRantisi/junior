// Database makanan mock untuk demo
export const foodDatabase = [
  {
    id: 1,
    name: 'Nasi Putih',
    calories: 130,
    protein: 2.7,
    carbs: 28,
    fat: 0.3,
    serving: '100g',
    category: 'karbohidrat'
  },
  {
    id: 2,
    name: 'Ayam Goreng',
    calories: 239,
    protein: 25.3,
    carbs: 0,
    fat: 14.4,
    serving: '100g',
    category: 'protein'
  },
  {
    id: 3,
    name: 'Tempe',
    calories: 193,
    protein: 20.3,
    carbs: 7.6,
    fat: 10.8,
    serving: '100g',
    category: 'protein'
  },
  {
    id: 4,
    name: 'Sayur Bayam',
    calories: 23,
    protein: 2.9,
    carbs: 3.6,
    fat: 0.4,
    serving: '100g',
    category: 'sayuran'
  },
  {
    id: 5,
    name: 'Pisang',
    calories: 89,
    protein: 1.1,
    carbs: 22.8,
    fat: 0.3,
    serving: '100g',
    category: 'buah'
  },
  {
    id: 6,
    name: 'Telur Rebus',
    calories: 155,
    protein: 13,
    carbs: 1.1,
    fat: 11,
    serving: '100g',
    category: 'protein'
  },
  {
    id: 7,
    name: 'Roti Tawar',
    calories: 265,
    protein: 9,
    carbs: 49,
    fat: 3.2,
    serving: '100g',
    category: 'karbohidrat'
  },
  {
    id: 8,
    name: 'Susu Sapi',
    calories: 42,
    protein: 3.4,
    carbs: 5,
    fat: 1,
    serving: '100ml',
    category: 'minuman'
  },
  {
    id: 9,
    name: 'Alpukat',
    calories: 160,
    protein: 2,
    carbs: 8.5,
    fat: 14.7,
    serving: '100g',
    category: 'buah'
  },
  {
    id: 10,
    name: 'Brokoli',
    calories: 34,
    protein: 2.8,
    carbs: 6.6,
    fat: 0.4,
    serving: '100g',
    category: 'sayuran'
  },
  {
    id: 11,
    name: 'Salmon',
    calories: 208,
    protein: 25.4,
    carbs: 0,
    fat: 12.4,
    serving: '100g',
    category: 'protein'
  },
  {
    id: 12,
    name: 'Kentang Rebus',
    calories: 87,
    protein: 1.9,
    carbs: 20.1,
    fat: 0.1,
    serving: '100g',
    category: 'karbohidrat'
  },
  {
    id: 13,
    name: 'Tahu',
    calories: 76,
    protein: 8,
    carbs: 1.9,
    fat: 4.8,
    serving: '100g',
    category: 'protein'
  },
  {
    id: 14,
    name: 'Wortel',
    calories: 41,
    protein: 0.9,
    carbs: 9.6,
    fat: 0.2,
    serving: '100g',
    category: 'sayuran'
  },
  {
    id: 15,
    name: 'Apel',
    calories: 52,
    protein: 0.3,
    carbs: 13.8,
    fat: 0.2,
    serving: '100g',
    category: 'buah'
  },
  {
    id: 16,
    name: 'Daging Sapi',
    calories: 250,
    protein: 26,
    carbs: 0,
    fat: 15,
    serving: '100g',
    category: 'protein'
  },
  {
    id: 17,
    name: 'Mie Instan',
    calories: 380,
    protein: 8,
    carbs: 56,
    fat: 12,
    serving: '100g',
    category: 'karbohidrat'
  },
  {
    id: 18,
    name: 'Yogurt',
    calories: 59,
    protein: 10,
    carbs: 3.6,
    fat: 0.4,
    serving: '100g',
    category: 'minuman'
  },
  {
    id: 19,
    name: 'Kacang Almond',
    calories: 579,
    protein: 21,
    carbs: 22,
    fat: 50,
    serving: '100g',
    category: 'kacang'
  },
  {
    id: 20,
    name: 'Tomat',
    calories: 18,
    protein: 0.9,
    carbs: 3.9,
    fat: 0.2,
    serving: '100g',
    category: 'sayuran'
  }
]

export const searchFood = (query) => {
  if (!query.trim()) return []
  
  return foodDatabase.filter(food =>
    food.name.toLowerCase().includes(query.toLowerCase()) ||
    food.category.toLowerCase().includes(query.toLowerCase())
  )
}

export const getFoodById = (id) => {
  return foodDatabase.find(food => food.id === id)
}

export const getFoodByCategory = (category) => {
  return foodDatabase.filter(food => food.category === category)
}

export const getCategories = () => {
  const categories = [...new Set(foodDatabase.map(food => food.category))]
  return categories
}



