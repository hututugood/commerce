import request from '@/utils/request'
export const getUserOrder = (params) => {
  return request.get('/member/order', {
    params  // 自动转换为查询参数，如：/member/order?page=1&limit=10
  })
}
