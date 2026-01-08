import request from '@/utils/request'
// 获取首页banner数据
export const getHomeBannerAPI = () => {
  return request.get('/home/banner')
}
export const getHomeNewAPI = () => {
  return request.get('/home/new')
}
export const getHomeHotAPI = () => {
  return request.get('/home/hot')
}
export const getHomeProductAPI = () => {
  return request.get('/home/goods')
}
