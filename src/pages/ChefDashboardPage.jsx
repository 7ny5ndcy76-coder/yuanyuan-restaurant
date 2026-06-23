import React from 'react'
import { normalizeOrderStatus, ORDER_STATUS } from '../utils/orderStatus.js'

function ChefDashboardPage({ orders, onNavigate }) {
  const waitingCount = orders.filter(
    (order) => normalizeOrderStatus(order.status) === ORDER_STATUS.waiting,
  ).length
  const cookingCount = orders.filter(
    (order) => normalizeOrderStatus(order.status) === ORDER_STATUS.cooking,
  ).length
  const completedCount = orders.filter(
    (order) =>
      normalizeOrderStatus(order.status) === ORDER_STATUS.completed ||
      normalizeOrderStatus(order.status) === ORDER_STATUS.reviewed,
  ).length

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow">元元厨房工作台</p>
          <h1>元元厨房</h1>
        </div>
        <button className="ghost-button" onClick={() => onNavigate('/chef/orders')}>
          查看点单
        </button>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <span>等待元元接单</span>
          <strong>{waitingCount}</strong>
        </article>
        <article className="stat-card">
          <span>元元制作中</span>
          <strong>{cookingCount}</strong>
        </article>
        <article className="stat-card">
          <span>可以开吃啦</span>
          <strong>{completedCount}</strong>
        </article>
      </div>

      <div className="empty-state dashboard-note">
        <h2>今日小纸条</h2>
        <p>进入点单管理可以处理状态，进入菜单编辑可以调整菜品显示。</p>
      </div>
    </section>
  )
}

export default ChefDashboardPage
