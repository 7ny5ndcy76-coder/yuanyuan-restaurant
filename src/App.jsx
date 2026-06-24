import React, { useEffect, useMemo, useState } from 'react'
import CustomerPage from './pages/CustomerPage.jsx'
import CartPage from './pages/CartPage.jsx'
import ChefPage from './pages/ChefPage.jsx'
import ReviewPage from './pages/ReviewPage.jsx'
import CustomerOrdersPage from './pages/CustomerOrdersPage.jsx'
import ChefDashboardPage from './pages/ChefDashboardPage.jsx'
import MenuManagementPage from './pages/MenuManagementPage.jsx'
import {
  STORAGE_KEYS,
  getCartCount,
  initDishes,
  readArrayStorage,
  writeStorage,
} from './utils/storage.js'
import { ORDER_STATUS } from './utils/orderStatus.js'
import {
  createOrder,
  deleteOrder as deleteOrderInSupabase,
  fetchOrders,
  updateOrderStatus as updateOrderStatusInSupabase,
} from './utils/ordersApi.js'

const customerNavItems = [
  { path: '/customer', label: '点餐' },
  { path: '/cart', label: '小篮子' },
  { path: '/orders', label: '我的点单' },
  { path: '/review', label: '评价打赏' },
]

const chefNavItems = [
  { path: '/chef', label: '元元厨房' },
  { path: '/chef/orders', label: '点单管理' },
  { path: '/chef/menu', label: '菜单编辑' },
]

function getCurrentPath() {
  if (window.location.pathname === '/') {
    return '/customer'
  }

  return window.location.pathname
}

function App() {
  const [path, setPath] = useState(getCurrentPath)
  const [dishes, setDishes] = useState(() => initDishes())
  const [cart, setCart] = useState(() => readArrayStorage(STORAGE_KEYS.cart))
  const [orders, setOrders] = useState([])
  const [ordersError, setOrdersError] = useState('')
  const [reviews, setReviews] = useState(() => readArrayStorage(STORAGE_KEYS.reviews))

  useEffect(() => {
    const handlePopState = () => setPath(getCurrentPath())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => writeStorage(STORAGE_KEYS.dishes, dishes), [dishes])
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart])
  useEffect(() => writeStorage(STORAGE_KEYS.reviews, reviews), [reviews])

  async function loadOrders() {
    try {
      const nextOrders = await fetchOrders()
      setOrders(nextOrders)
      setOrdersError('')
    } catch (error) {
      const message = error.message?.includes("public.orders")
        ? 'Supabase 里还没有 orders 表，请先运行项目里的 supabase-orders.sql。'
        : error.message || '点单同步失败，请检查 Supabase orders 表。'
      setOrdersError(message)
    }
  }

  useEffect(() => {
    loadOrders()
  }, [])

  useEffect(() => {
    if (path === '/orders' || path === '/chef' || path === '/chef/orders' || path === '/review') {
      loadOrders()
    }
  }, [path])

  const cartCount = useMemo(() => getCartCount(cart), [cart])

  function navigate(nextPath) {
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
  }

  function updateDish(dishId, updates) {
    setDishes((currentDishes) =>
      currentDishes.map((dish) => (dish.id === dishId ? { ...dish, ...updates } : dish)),
    )
  }

  function addToCart(dish) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === dish.id)

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...currentCart, { ...dish, quantity: 1 }]
    })
  }

  function updateCartQuantity(dishId, nextQuantity) {
    setCart((currentCart) => {
      if (nextQuantity <= 0) {
        return currentCart.filter((item) => item.id !== dishId)
      }

      return currentCart.map((item) =>
        item.id === dishId ? { ...item, quantity: nextQuantity } : item,
      )
    })
  }

  function clearCart() {
    setCart([])
  }

  async function submitOrder(remark) {
    if (cart.length === 0) {
      return {
        ok: false,
        message: '小篮子还是空的，先去挑几道喜欢的吧。',
      }
    }

    const order = {
      items: cart,
      remark,
      status: ORDER_STATUS.waiting,
    }

    let savedOrder = null

    try {
      savedOrder = await createOrder(order)
      setOrdersError('')
    } catch (error) {
      const message = error.message?.includes("public.orders")
        ? 'Supabase 里还没有 orders 表，请先运行项目里的 supabase-orders.sql。'
        : error.message || '送到厨房失败，请检查 Supabase orders 表。'
      setOrdersError(message)
      return {
        ok: false,
        message,
      }
    }

    setDishes((currentDishes) =>
      currentDishes.map((dish) => {
        const orderedItem = cart.find((item) => item.id === dish.id)

        if (!orderedItem) {
          return dish
        }

        return {
          ...dish,
          soldCount: Number(dish.soldCount || 0) + orderedItem.quantity,
        }
      }),
    )
    setOrders((currentOrders) => [savedOrder, ...currentOrders])
    setCart([])
    navigate('/orders')
    return { ok: true }
  }

  async function updateOrderStatus(orderId, status) {
    try {
      const updatedOrder = await updateOrderStatusInSupabase(orderId, status)
      setOrders((currentOrders) =>
        currentOrders.map((order) => (order.id === orderId ? updatedOrder : order)),
      )
      setOrdersError('')
    } catch (error) {
      const message = error.message?.includes("public.orders")
        ? 'Supabase 里还没有 orders 表，请先运行项目里的 supabase-orders.sql。'
        : error.message || '点单状态同步失败，请稍后再试。'
      setOrdersError(message)
    }
  }

  async function deleteOrder(orderId) {
    try {
      await deleteOrderInSupabase(orderId)
      setOrders((currentOrders) => currentOrders.filter((order) => order.id !== orderId))
      setOrdersError('')
    } catch (error) {
      const message = error.message?.includes("public.orders")
        ? 'Supabase 里还没有 orders 表，请先运行项目里的 supabase-orders.sql。'
        : error.message || '删除点单失败，请稍后再试。'
      setOrdersError(message)
    }
  }

  function submitReview(review) {
    setReviews((currentReviews) => {
      const otherReviews = currentReviews.filter((item) => item.orderId !== review.orderId)
      return [{ ...review, createdAt: new Date().toLocaleString('zh-CN') }, ...otherReviews]
    })
  }

  const isChefArea = path.startsWith('/chef')
  const navItems = isChefArea ? chefNavItems : customerNavItems
  const brandText = isChefArea ? '元元厨房' : '元元餐厅'

  let page = <CustomerPage dishes={dishes} cartCount={cartCount} onAddToCart={addToCart} />

  if (path === '/cart') {
    page = (
      <CartPage
        cart={cart}
        onNavigate={navigate}
        onSubmitOrder={submitOrder}
        onUpdateQuantity={updateCartQuantity}
        onClearCart={clearCart}
      />
    )
  }

  if (path === '/orders') {
    page = <CustomerOrdersPage orders={orders} onNavigate={navigate} />
  }

  if (path === '/chef') {
    page = <ChefDashboardPage orders={orders} onNavigate={navigate} />
  }

  if (path === '/chef/orders') {
    page = (
      <ChefPage
        orders={orders}
        title="点单管理"
        onDeleteOrder={deleteOrder}
        onUpdateOrderStatus={updateOrderStatus}
      />
    )
  }

  if (path === '/chef/menu') {
    page = (
      <MenuManagementPage
        dishes={dishes}
        onResetDishes={setDishes}
        onUpdateDish={updateDish}
      />
    )
  }

  if (path === '/review') {
    page = <ReviewPage orders={orders} reviews={reviews} onSubmitReview={submitReview} />
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigate(isChefArea ? '/chef' : '/customer')}>
          {brandText}
        </button>
        <nav className="nav">
          {navItems.map((item) => (
            <button
              key={item.path}
              className={path === item.path ? 'nav-link active' : 'nav-link'}
              onClick={() => navigate(item.path)}
            >
              {item.label}
              {item.path === '/cart' && cartCount > 0 ? (
                <span className="cart-badge">{cartCount}</span>
              ) : null}
            </button>
          ))}
        </nav>
        {isChefArea ? (
          <button className="small-link" onClick={() => navigate('/customer')}>
            顾客端
          </button>
        ) : null}
      </header>
      <main>
        {ordersError ? <p className="sync-notice">{ordersError}</p> : null}
        {page}
      </main>
    </div>
  )
}

export default App
