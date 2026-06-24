import { supabase } from './supabaseClient.js'

function toAppOrder(row) {
  return {
    id: row.id,
    items: Array.isArray(row.items) ? row.items : [],
    remark: row.remark || '',
    status: row.status,
    createdAt: new Date(row.created_at).toLocaleString('zh-CN'),
    updatedAt: row.updated_at,
  }
}

export async function fetchOrders() {
  if (!supabase) {
    throw new Error('Supabase 尚未配置')
  }

  const { data, error } = await supabase
    .from('orders')
    .select('id, items, remark, status, created_at, updated_at')
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data.map(toAppOrder)
}

export async function createOrder(order) {
  if (!supabase) {
    throw new Error('Supabase 尚未配置')
  }

  const { data, error } = await supabase
    .from('orders')
    .insert({
      items: order.items,
      remark: order.remark,
      status: order.status,
    })
    .select('id, items, remark, status, created_at, updated_at')
    .single()

  if (error) {
    throw error
  }

  return toAppOrder(data)
}

export async function updateOrderStatus(orderId, status) {
  if (!supabase) {
    throw new Error('Supabase 尚未配置')
  }

  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
    .select('id, items, remark, status, created_at, updated_at')
    .single()

  if (error) {
    throw error
  }

  return toAppOrder(data)
}

export async function deleteOrder(orderId) {
  if (!supabase) {
    throw new Error('Supabase 尚未配置')
  }

  const { error } = await supabase.from('orders').delete().eq('id', orderId)

  if (error) {
    throw error
  }

  return orderId
}
