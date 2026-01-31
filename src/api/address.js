import request from '@/utils/request'
//添加收货地址
export const addAddressAPI = (data) => {
  return request.post('/member/address',data)
}
//删除收货地址
export const deleteAddressAPI = (id) => {
  return request.delete(`/member/address/${id}`)
}
//修改收货地址
export const editAddressAPI = (id,data) => {
  return request.put(`/member/address/${id}`,data)
}
