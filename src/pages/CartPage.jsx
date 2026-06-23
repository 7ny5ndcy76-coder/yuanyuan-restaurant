import React, { useMemo, useState } from 'react'
import { formatHearts } from '../utils/storage.js'

function CartPage({ cart, onNavigate, onSubmitOrder, onUpdateQuantity, onClearCart }) {
  const [remark, setRemark] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  )

  async function handleSubmit() {
    setIsSubmitting(true)
    setMessage('')
    const result = await onSubmitOrder(remark)
    setIsSubmitting(false)

    if (!result.ok) {
      setMessage(result.message || '送到厨房失败，请稍后再试。')
    }
  }

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow">确认一下</p>
          <h1>小篮子</h1>
        </div>
        <button className="ghost-button" onClick={() => onNavigate('/customer')}>
          继续点餐
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>小篮子空空的</h2>
          <p>去元元餐厅挑几道喜欢的菜吧。</p>
          <button className="primary-button" onClick={() => onNavigate('/customer')}>
            去点餐
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h2>{item.name}</h2>
                  <p>{formatHearts(item.price)} / 份</p>
                </div>
                <div className="quantity-control">
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="checkout-panel">
            <h2>给元元的小纸条</h2>
            <textarea
              value={remark}
              onChange={(event) => setRemark(event.target.value)}
              placeholder="例如：少辣、不要香菜、想多一点番茄汁"
            />
            <div className="total-row">
              <span>本次需要爱心</span>
              <strong>{formatHearts(totalPrice)}</strong>
            </div>
            {message ? <p className="notice">{message}</p> : null}
            <button className="ghost-button full" onClick={onClearCart}>
              清空小篮子
            </button>
            <button className="primary-button full" onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? '正在送到厨房...' : '送到厨房'}
            </button>
          </aside>
        </div>
      )}
    </section>
  )
}

export default CartPage
