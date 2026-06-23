import React from 'react'
import { formatHearts } from '../utils/storage.js'
import { isCompletedStatus, normalizeOrderStatus } from '../utils/orderStatus.js'

function getOrderTotal(order) {
  return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

function CustomerOrdersPage({ orders, onNavigate }) {
  return (
    <section className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow">慢慢等开饭</p>
          <h1>我的点单</h1>
        </div>
        <div className="summary-pill">点单 {orders.length} 单</div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <h2>还没有点单</h2>
          <p>先去点餐页选择喜欢的菜品。</p>
          <button className="primary-button" onClick={() => onNavigate('/customer')}>
            去点餐
          </button>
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
                <span className="status-pill">{normalizeOrderStatus(order.status)}</span>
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

              {isCompletedStatus(order.status) ? (
                <button className="ghost-button order-action" onClick={() => onNavigate('/review')}>
                  去评价打赏
                </button>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default CustomerOrdersPage
