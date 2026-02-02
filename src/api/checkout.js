import request from '@/utils/request'
export const getCheckoutInfoAPI = () => {
  return request.get('/member/order/pre')
}


//订单接口
export const createOrderAPI = (data) => {
  return request.post('/member/order',data)
}
//单个选中商品/更新购物车商品数量
export const updateCartAPI = (id, data) => {
  return request.put(`/member/cart/${id}`, data)
}
//全选商品

export const updateCartSelectedByIdsAPI = (selected, ids) => {
  return request.put('/member/cart/selected', {
    selected,
    ids
  })
}


