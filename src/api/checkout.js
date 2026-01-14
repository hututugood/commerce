import request from '@/utils/request'
export const getCheckoutInfoAPI = () => {
  return request.get('/member/order/pre')
}
//订单接口
export const createOrderAPI = (data) => {
  return request.post('/member/order',data)
}
