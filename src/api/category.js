import request from '@/utils/request'
export const getCategoryAPI = () => {
  return request.get('/home/category/head')
}
export const getTopCategoryAPI = (id) => {
  return request.get('/category',{
    params:{
      id
    }
  })
}
