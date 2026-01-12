import { defineStore } from "pinia"
import { ref } from 'vue'
import { loginAPI } from "@/api/user"
export const useUserStore = defineStore('user', () => {
  const userinfo = ref({})
  const getUserInfo =  async ({account,password}) => {
    console.log(account)

    const res = await loginAPI({account,password})
    userinfo.value = res.result
  }
  const clearUserInfo = () => {
    userinfo.value = {}
  }
  return {
    userinfo,
    getUserInfo,
    clearUserInfo
  }
},{
  persist:true
})
