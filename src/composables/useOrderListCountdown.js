import { onUnmounted } from 'vue'

export const useOrderListCountdown = (orderList) => {
  let timer = null

  const start = () => {
    timer && clearInterval(timer)

    timer = setInterval(() => {
      orderList.value.forEach(order => {
        // 只处理“待支付”的订单
        if (order.orderState === 1 && order.countdown > 0) {
          order.countdown--

          // 到 0：前端标记为已取消
          if (order.countdown === 0) {
            order.orderState = 6
          }
        }
      })
    }, 1000)
  }

  onUnmounted(() => {
    timer && clearInterval(timer)
  })

  return { start }
}
