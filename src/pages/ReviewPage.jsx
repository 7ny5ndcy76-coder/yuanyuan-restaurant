import React, { useState } from 'react'
import { isCompletedStatus } from '../utils/orderStatus.js'

const tipOptions = [1, 3, 5, 10]

function ReviewPage({ orders, reviews, onSubmitReview }) {
  const completedOrders = orders.filter((order) => isCompletedStatus(order.status))
  const [form, setForm] = useState({
    orderId: '',
    tasteScore: 5,
    serviceScore: 5,
    platingScore: 5,
    content: '',
    tipCoins: 0,
  })
  const [tipMode, setTipMode] = useState('preset')
  const [message, setMessage] = useState('')

  function updateForm(field, value) {
    setForm((currentForm) => ({ ...currentForm, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.orderId) {
      setMessage('请选择一个可以开吃的点单。')
      return
    }

    onSubmitReview({
      ...form,
      orderId: form.orderId,
      tasteScore: Number(form.tasteScore),
      serviceScore: Number(form.serviceScore),
      platingScore: Number(form.platingScore),
      tipCoins: Number(form.tipCoins),
    })

    setMessage('评价已保存。')
  }

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow">吃完啦</p>
          <h1>评价打赏页</h1>
        </div>
        <div className="summary-pill">评价 {reviews.length} 条</div>
      </div>

      <div className="review-layout">
        <form className="review-form" onSubmit={handleSubmit}>
          <label>
            选择可以评价的点单
            <select
              value={form.orderId}
              onChange={(event) => updateForm('orderId', event.target.value)}
            >
              <option value="">请选择点单</option>
              {completedOrders.map((order) => (
                <option value={order.id} key={order.id}>
                  点单 #{order.id}
                </option>
              ))}
            </select>
          </label>

          <label>
            味道评分：{form.tasteScore}
            <input
              type="range"
              min="1"
              max="5"
              value={form.tasteScore}
              onChange={(event) => updateForm('tasteScore', event.target.value)}
            />
          </label>

          <label>
            服务评分：{form.serviceScore}
            <input
              type="range"
              min="1"
              max="5"
              value={form.serviceScore}
              onChange={(event) => updateForm('serviceScore', event.target.value)}
            />
          </label>

          <label>
            摆盘评分：{form.platingScore}
            <input
              type="range"
              min="1"
              max="5"
              value={form.platingScore}
              onChange={(event) => updateForm('platingScore', event.target.value)}
            />
          </label>

          <label>
            文字评价
            <textarea
              value={form.content}
              onChange={(event) => updateForm('content', event.target.value)}
              placeholder="写下今天最喜欢的一道菜"
            />
          </label>

          <div className="field-group">
            <span className="field-label">打赏爱心</span>
            <p className="field-help">只是虚拟爱心数量。</p>
            <div className="tip-buttons">
              {tipOptions.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  className={
                    tipMode === 'preset' && Number(form.tipCoins) === amount
                      ? 'tip-button active'
                      : 'tip-button'
                  }
                  onClick={() => {
                    setTipMode('preset')
                    updateForm('tipCoins', amount)
                  }}
                >
                  {amount}💗
                </button>
              ))}
              <button
                type="button"
                className={tipMode === 'custom' ? 'tip-button active' : 'tip-button'}
                onClick={() => setTipMode('custom')}
              >
                自定义
              </button>
            </div>
            <input
              type="number"
              min="0"
              value={form.tipCoins}
              onFocus={() => setTipMode('custom')}
              onChange={(event) => updateForm('tipCoins', event.target.value)}
            />
          </div>

          {completedOrders.length === 0 ? (
            <p className="notice">还没有可以评价的点单，请等元元做好饭。</p>
          ) : null}
          {message ? <p className="notice">{message}</p> : null}

          <button className="primary-button full" type="submit">
            保存评价
          </button>
        </form>

        <div className="review-list">
          {reviews.length === 0 ? (
            <div className="empty-state">
              <h2>暂无评价</h2>
              <p>点单可以开吃后，可以在这里留下评分和打赏。</p>
            </div>
          ) : (
            reviews.map((review) => (
              <article className="review-card" key={review.orderId}>
                <h2>点单 #{review.orderId}</h2>
                <p>
                  味道 {review.tasteScore} / 服务 {review.serviceScore} / 摆盘{' '}
                  {review.platingScore}
                </p>
                <p>{review.content || '没有填写文字评价'}</p>
                <strong>打赏爱心 {review.tipCoins} 💗</strong>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default ReviewPage
