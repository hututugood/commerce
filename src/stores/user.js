import { defineStore } from "pinia"
import { ref } from 'vue'
import { loginAPI } from "@/api/user"
import { useCartStore } from './cart'
export const useUserStore = defineStore('user', () => {
  const cartStore = useCartStore()
  const userinfo = ref({})
  const getUserInfo =  async ({account,password}) => {
    console.log(account)

    const res = await loginAPI({account,password})
    userinfo.value = res.result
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
