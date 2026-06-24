import React from 'react'
import { formatHearts } from '../utils/storage.js'
import { chefStatusOptions, normalizeOrderStatus } from '../utils/orderStatus.js'

function getOrderTotal(order) {
  return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

function ChefPage({ orders, onDeleteOrder, onUpdateOrderStatus, title = '点单管理' }) {
  function handleDeleteOrder(orderId) {
    const confirmed = window.confirm('确定要删除这条点单吗？删除后顾客端刷新也会消失。')

    if (confirmed) {
      onDeleteOrder(orderId)
    }
  }

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow">元元厨房看板</p>
          <h1>{title}</h1>
        </div>
        <div className="summary-pill">点单 {orders.length} 单</div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <h2>还没有点单</h2>
          <p>对象送到厨房的小篮子会显示在这里。</p>
        </div>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-header">
                <div>
                  <h2>点单 #{order.id}</h2>
                  <p>{order.createdAt}</p>
                </div>
                <select
                  value={normalizeOrderStatus(order.status)}
                  onChange={(event) => onUpdateOrderStatus(order.id, event.target.value)}
                >
                  {chefStatusOptions.map((status) => (
                    <option value={status} key={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <ul className="order-items">
                {order.items.map((item) => (
                  <li key={item.id}>
                    <span>{item.name}</span>
                    <span>x {item.quantity}</span>
                  </li>
                ))}
              </ul>

              {order.remark ? <p className="remark">小纸条：{order.remark}</p> : null}

              <div className="total-row">
                <span>点单爱心</span>
                <strong>{formatHearts(getOrderTotal(order))}</strong>
              </div>

              <div className="order-footer-action">
                <button
                  className="trash-button"
                  type="button"
                  onClick={() => handleDeleteOrder(order.id)}
                >
                  废纸篓
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default ChefPage
