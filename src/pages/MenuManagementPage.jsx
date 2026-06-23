import React from 'react'
import { defaultDishes, formatHearts } from '../utils/storage.js'

function MenuManagementPage({ dishes, onResetDishes, onUpdateDish }) {
  return (
    <section className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow">菜单编辑</p>
          <h1>菜品设置</h1>
        </div>
        <button className="ghost-button" onClick={() => onResetDishes(defaultDishes)}>
          恢复默认菜单
        </button>
      </div>

      <div className="menu-editor-list">
        {dishes.map((dish) => (
          <article className="menu-editor-card" key={dish.id}>
            <img src={dish.image} alt={dish.name} />
            <div className="menu-editor-fields">
              <label>
                菜品名称
                <input
                  value={dish.name}
                  onChange={(event) => onUpdateDish(dish.id, { name: event.target.value })}
                />
              </label>
              <label>
                菜品爱心
                <input
                  type="number"
                  min="0"
                  value={dish.price}
                  onChange={(event) =>
                    onUpdateDish(dish.id, { price: Number(event.target.value) })
                  }
                />
              </label>
              <label>
                已售量
                <input
                  type="number"
                  min="0"
                  value={dish.soldCount}
                  onChange={(event) =>
                    onUpdateDish(dish.id, { soldCount: Number(event.target.value) })
                  }
                />
              </label>
              <label>
                菜品评分
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={dish.rating}
                  onChange={(event) =>
                    onUpdateDish(dish.id, { rating: Number(event.target.value) })
                  }
                />
              </label>
              <label>
                预计制作时间
                <input
                  type="number"
                  min="1"
                  value={dish.cookingTime}
                  onChange={(event) =>
                    onUpdateDish(dish.id, { cookingTime: Number(event.target.value) })
                  }
                />
              </label>
              <label>
                推荐标签
                <input
                  value={(dish.tags || []).join(',')}
                  placeholder="元元推荐,人气,今日限定"
                  onChange={(event) =>
                    onUpdateDish(dish.id, {
                      tags: event.target.value
                        .split(',')
                        .map((tag) => tag.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </label>
              <label>
                菜品描述
                <textarea
                  value={dish.description}
                  onChange={(event) =>
                    onUpdateDish(dish.id, { description: event.target.value })
                  }
                />
              </label>
              <label>
                图片地址
                <input
                  value={dish.image}
                  onChange={(event) => onUpdateDish(dish.id, { image: event.target.value })}
                />
              </label>
              <strong className="heart-preview">{formatHearts(dish.price)}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MenuManagementPage
