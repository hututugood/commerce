import request from '@/utils/request'
//插入购物物品
export const insertCartAPI = ({skuId,count}) => {
  return request.post('/member/cart',{skuId,count})
}
//获取购物车数据
export const getCartAPI = () => {
  return request.get('/member/cart')
}
//删除购物车数据
export const delCartAPI = (ids) => {
  return request.delete('/member/cart',
    {
      data:{
        ids
      }
    })
}
//合并本地购物车
export const mergeCartAPI = (data) => {
  return request.post('/member/cart/merge',data)
}
