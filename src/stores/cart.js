import { defineStore } from "pinia"
import { ref,computed } from 'vue'
export const useCartStore = defineStore('cart',()=>{
  const cartList = ref([])
  const addCart = (goods) => {
    // 添加购物车操作
    // 已添加过 - count + 1
    // 没有添加过 - 直接push
    // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
    const item = cartList.value.find((item) => item.skuId === goods.skuId)
    if(item){
      item.count++
    }else{
      cartList.value.push(goods)
    }
  }
  const delCart = (skuId) => {
    cartList.value = cartList.value.filter((item) => item.skuId !== skuId)
  }
  const totalCount = computed(() => {
    return cartList.value.reduce((sum,item) => sum+=item.count,0)
  })
  const totalPrice = computed(() => {
    return cartList.value.reduce((sum,item) => sum+=item.count*item.price,0)
  })
  return {
    cartList,
    totalCount,
    totalPrice,
    addCart,
    delCart
  }
},{
  persist:true
})
