export const ORDER_STATUS = {
  waiting: '等待元元接单',
  cooking: '元元制作中',
  completed: '可以开吃啦',
  reviewed: '已收到爱心评价',
}

export const chefStatusOptions = [
  ORDER_STATUS.waiting,
  ORDER_STATUS.cooking,
  ORDER_STATUS.completed,
]

const legacyStatusMap = {
  待接单: ORDER_STATUS.waiting,
  制作中: ORDER_STATUS.cooking,
  已完成: ORDER_STATUS.completed,
  已评价: ORDER_STATUS.reviewed,
}

export function normalizeOrderStatus(status) {
  return legacyStatusMap[status] || status || ORDER_STATUS.waiting
}

export function isCompletedStatus(status) {
  return normalizeOrderStatus(status) === ORDER_STATUS.completed
}

export function isReviewedStatus(status) {
  return normalizeOrderStatus(status) === ORDER_STATUS.reviewed
}
