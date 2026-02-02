import request from '@/utils/request'
// export const getUserOrder = (params) => {
//   return request.get('/member/order', {
//     params  // 自动转换为查询参数，如：/member/order?page=1&limit=10
//   })
// }
// order.js
export const getUserOrder = (params) => {
  console.log('调用 getUserOrder，参数:', params)

  return request.get('/member/order', {
    params,
    timeout: 10000 // 10秒超时
  }).then(response => {
    console.log('getUserOrder 成功:', response)
    return response
  }).catch(error => {
    console.error('getUserOrder 失败:', error.message)
    throw error // 重新抛出错误，让调用方处理
  })
}
export const getOrderDetailAPI = (id) => {
  return request.get(`/member/order/${id}`)
}
