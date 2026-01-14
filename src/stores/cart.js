import { defineStore } from "pinia"
import { ref,computed } from 'vue'
import { useUserStore } from "./user"
import { insertCartAPI,getCartAPI,delCartAPI} from '@/api/cart'
export const useCartStore = defineStore('cart',()=>{
  const userStore = useUserStore()
  const token = computed(() => userStore.userinfo.token)
  const cartList = ref([])
  const getcartList = async () => {
    const res = await getCartAPI()
    cartList.value = res.result
  }
  const addCart = async (goods) => {
    const { skuId, count } = goods
    // 添加购物车操作
    // 已添加过 - count + 1
    // 没有添加过 - 直接push
    // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过

    if(token.value){
      //如果用户登录了
      await insertCartAPI({skuId,count})
      getcartList()
    }
    else{
          const item = cartList.value.find((item) => item.skuId === goods.skuId)
          if(item){
            item.count++
          }else{
            cartList.value.push(goods)
          }
    }

  }
  const delCart = async (skuId) => {
        if(token.value){
            //如果用户登录了
            await delCartAPI([skuId])
            getcartList()
        }else{
            cartList.value = cartList.value.filter((item) => item.skuId !== skuId)
        }
  }
  const totalCount = computed(() => {
    return cartList.value.reduce((sum,item) => sum+=item.count,0)
  })
  const totalPrice = computed(() => {
    return cartList.value.reduce((sum,item) => sum+=item.count*item.price,0)
  })
  const selectedCount = computed(() => {return cartList.value.filter((item) => item.selected).reduce((sum,item) => sum += item.count,0)})
  const selectedPrice = computed(() => {return cartList.value.filter((item) => item.selected).reduce((sum,item) => sum+=item.count*item.price,0)})
  //单选功能
  const singleCheck = (skuId,selected) => {
     // 通过skuId找到要修改的那一项 然后把它的selected修改为传过来的selected
     const item = cartList.value.find((item) => item.skuId === skuId)
     item.selected = selected
  }
    // 把cartList中的每一项的selected都设置为当前的全选框状态
  const allCheck = (selected) => {
    cartList.value.forEach((item) => item.selected = selected)
  }
  // 是否全选计算属性
  const isAll = computed(() => {
    return cartList.value.every((item) => item.selected)
  })
  //清空购物车列表
  const delCartList = () => {
    cartList.value = []
  }
  return {
    cartList,
    totalCount,
    totalPrice,
    isAll,
    selectedCount,
    selectedPrice,
    addCart,
    delCart,
    singleCheck,
    allCheck,
    delCartList,
    getcartList
  }
},{
  persist:true
})
