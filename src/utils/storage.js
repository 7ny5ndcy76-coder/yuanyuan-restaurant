export const STORAGE_KEYS = {
  dishes: 'couple_ordering_dishes',
  cart: 'couple_ordering_cart',
  orders: 'couple_ordering_orders',
  reviews: 'couple_ordering_reviews',
  soldCountReset: 'couple_ordering_sold_count_reset_v1',
}

export const defaultDishes = [
  {
    id: 1,
    category: '今日推荐',
    name: '番茄牛腩饭',
    price: 38,
    description: '慢炖牛腩配酸甜番茄汁，适合两个人分着尝一口。',
    soldCount: 0,
    rating: 4.9,
    tags: ['元元推荐', '今日限定'],
    cookingTime: 15,
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    category: '主食',
    name: '奶油蘑菇意面',
    price: 32,
    description: '浓郁奶油酱、香煎蘑菇和弹牙意面，温柔又顶饱。',
    soldCount: 0,
    rating: 4.8,
    tags: ['奶香浓郁', '主食'],
    cookingTime: 18,
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    category: '小吃',
    name: '蜜汁烤鸡翅',
    price: 29,
    description: '外皮微焦，甜咸平衡，看剧时一口一个很快乐。',
    soldCount: 0,
    rating: 4.9,
    tags: ['小吃', '适合分享'],
    cookingTime: 12,
    image:
      'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    category: '饮品',
    name: '草莓气泡饮',
    price: 18,
    description: '新鲜草莓加气泡水，清爽解腻，颜色也很上镜。',
    soldCount: 0,
    rating: 4.7,
    tags: ['清爽', '粉色爱心'],
    cookingTime: 5,
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80',
  },
]

export function readStorage(key, fallback) {
  let rawValue = null

  try {
    rawValue = localStorage.getItem(key)
  } catch {
    return fallback
  }

  if (!rawValue) {
    return fallback
  }

  try {
    return JSON.parse(rawValue)
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // 本地存储写入失败时，不影响页面继续显示。
  }
}

export function readArrayStorage(key) {
  const value = readStorage(key, [])
  return Array.isArray(value) ? value : []
}

export function initDishes() {
  const savedDishes = readStorage(STORAGE_KEYS.dishes, null)
  const hasResetOldSoldCount = readStorage(STORAGE_KEYS.soldCountReset, false)

  if (!Array.isArray(savedDishes) || savedDishes.length === 0) {
    writeStorage(STORAGE_KEYS.dishes, defaultDishes)
    writeStorage(STORAGE_KEYS.soldCountReset, true)
    return defaultDishes
  }

  const normalizedDishes = savedDishes.map((dish, index) => ({
    ...dish,
    category: dish.category || defaultDishes[index]?.category || '今日推荐',
    soldCount: hasResetOldSoldCount
      ? Number(dish.soldCount ?? defaultDishes[index]?.soldCount ?? 0)
      : 0,
    rating: Number(dish.rating ?? defaultDishes[index]?.rating ?? 4.8),
    tags: Array.isArray(dish.tags) ? dish.tags : defaultDishes[index]?.tags || [],
    cookingTime: Number(dish.cookingTime ?? defaultDishes[index]?.cookingTime ?? 15),
  }))

  if (!hasResetOldSoldCount) {
    writeStorage(STORAGE_KEYS.dishes, normalizedDishes)
    writeStorage(STORAGE_KEYS.soldCountReset, true)
  }

  return normalizedDishes
}

export function formatHearts(value) {
  return `${Number(value || 0).toLocaleString('zh-CN')} 💗`
}

export function getCartCount(cartItems) {
  if (!Array.isArray(cartItems)) {
    return 0
  }

  return cartItems.reduce((sum, item) => sum + item.quantity, 0)
}
