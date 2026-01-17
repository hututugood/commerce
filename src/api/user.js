import request from '@/utils/request'
export const loginAPI = ({account, password}) => {
  return request.post('/login',{account,password})

}
export const getLikeListAPI = () => {
  return request.get('/goods/relevant',{
    params:{
      limit:4
    }
  })
}
