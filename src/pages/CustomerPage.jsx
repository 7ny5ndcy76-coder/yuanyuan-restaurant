import React, { useMemo, useState } from 'react'
import { formatHearts } from '../utils/storage.js'

const categories = ['今日推荐', '主食', '小吃', '饮品', '甜品']

function CustomerPage({ dishes, cartCount, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('今日推荐')
  const visibleDishes = useMemo(() => {
    const filteredDishes = dishes.filter((dish) => dish.category === activeCategory)
    return filteredDishes.length > 0 ? filteredDishes : dishes
  }, [activeCategory, dishes])
  const popularDishes = useMemo(
    () =>
      [...dishes]
        .filter((dish) => dish.soldCount > 0)
        .sort((firstDish, secondDish) => secondDish.soldCount - firstDish.soldCount)
        .slice(0, 3),
    [dishes],
  )
  const getVisibleTags = (dish) =>
    (dish.tags || []).filter((tag) => dish.soldCount > 0 || tag !== '人气')

  return (
    <section className="page customer-page">
      <div className="store-hero">
        <div>
          <p className="eyebrow">欢迎光临元元餐厅</p>
          <h1>元元餐厅</h1>
          <p>今日营业中，只为你做饭</p>
        </div>
        <div className="store-meta">
          <span className="open-tag">营业中</span>
          <span className="summary-pill">小篮子 {cartCount} 件</span>
        </div>
      </div>

      <div className="popular-board">
        <div className="popular-title">
          <h2>今日人气榜</h2>
          <span>已售最多的 3 道</span>
        </div>
        {popularDishes.length === 0 ? (
          <p className="popular-empty">还没有点单记录，第一份人气由你开启 💗</p>
        ) : (
          <div className="popular-list">
            {popularDishes.map((dish, index) => (
              <article className="popular-item" key={dish.id}>
                <span className="popular-rank">#{index + 1}</span>
                <div>
                  <strong>{dish.name}</strong>
                  <p>已售 {dish.soldCount}</p>
                </div>
                <span>{dish.rating} 分</span>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="takeaway-layout">
        <aside className="category-rail">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? 'category-button active' : 'category-button'}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </aside>

        <div className="dish-list">
          <div className="category-heading">
            <h2>{activeCategory}</h2>
            <span>{visibleDishes.length} 道菜</span>
          </div>
          {visibleDishes.map((dish) => (
            <article className="dish-row" key={dish.id}>
              <img className="dish-thumb" src={dish.image} alt={dish.name} />
              <div className="dish-info">
                <div>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                </div>
                <div className="dish-tags">
                  {getVisibleTags(dish).map((tag) => (
                    <span className="recommend-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                  {dish.soldCount >= 20 ? (
                    <span className="recommend-tag hot">人气菜品</span>
                  ) : null}
                </div>
                <div className="dish-stats">
                  <span>{dish.rating} 分</span>
                  {dish.soldCount > 0 ? <span>已售 {dish.soldCount}</span> : null}
                  <span>约 {dish.cookingTime} 分钟</span>
                </div>
              </div>
              <div className="dish-action">
                <strong>{formatHearts(dish.price)}</strong>
                <button className="add-button" onClick={() => onAddToCart(dish)} aria-label="加入小篮子">
                  +
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CustomerPage
