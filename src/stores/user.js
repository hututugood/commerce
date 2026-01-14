import { defineStore } from "pinia"
import { ref } from 'vue'
import { loginAPI } from "@/api/user"
import { useCartStore } from './cart'
import { mergeCartAPI } from "@/api/cart"
export const useUserStore = defineStore('user', () => {
  const cartStore = useCartStore()
  const userinfo = ref({})
  //登录后获取用户数据的
  const getUserInfo =  async ({account,password}) => {
    console.log(account)

    const res = await loginAPI({account,password})
    userinfo.value = res.result
    //合并本地购物车
    await mergeCartAPI(cartStore.cartList.map((item) => {
      return{
        skuId:item.skuId,
        count:item.count,
        selected:item.selected
      }
    }))
    cartStore.getcartList()
  }
  const clearUserInfo = () => {
    userinfo.value = {}
    cartStore.delCartList()
  }
  return {
    userinfo,
    getUserInfo,
    clearUserInfo
  }
},{
  persist:true
})
