<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getOrderDetailAPI } from '@/api/order'

const route = useRoute()
const order = ref(null)

const getOrderDetail = async () => {
  const id = route.params.id
  const res = await getOrderDetailAPI(id)
  order.value = res.result
}

onMounted(() => {
  getOrderDetail()
})

const formatState = (state) => {
  const map = {
    1: '待付款',
    2: '待发货',
    3: '待收货',
    4: '待评价',
    5: '已完成',
    6: '已取消'
  }
  return map[state]
}
</script>

<template>
  <div class="order-detail">
    <h2>订单详情</h2>

    <div v-if="order">
      <p>订单编号：{{ order.id }}</p>
      <p>下单时间：{{ order.createTime }}</p>
      <p>订单状态：{{ formatState(order.orderState) }}</p>

      <h3>商品信息</h3>
      <ul>
        <li v-for="sku in order.skus" :key="sku.id">
          <img :src="sku.image" width="80" />
          <div>
            <p>{{ sku.name }}</p>
            <p>{{ sku.attrsText }}</p>
            <p>x {{ sku.quantity }}</p>
            <p>¥{{ sku.realPay }}</p>
          </div>
        </li>
      </ul>

      <h3>收货信息</h3>
      <p>{{ order.receiverContact }} {{ order.receiverMobile }}</p>
      <p>{{ order.receiverAddress }}</p>

      <h3>金额信息</h3>
      <p>商品总额：¥{{ order.totalMoney }}</p>
      <p>运费：¥{{ order.postFee }}</p>
      <p>实付金额：¥{{ order.payMoney }}</p>
    </div>
  </div>
</template>
<style scoped>
.order-detail {
  padding: 16px;
  background: #f7f8fa;
  min-height: 100vh;
  box-sizing: border-box;
}

/* 标题 */
.order-detail h2 {
  margin-bottom: 16px;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

/* 通用卡片 */
.order-detail > div {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}

/* 段落文本 */
.order-detail p {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
  margin-bottom: 6px;
}

/* 小标题 */
.order-detail h3 {
  margin: 16px 0 10px;
  font-size: 15px;
  font-weight: 600;
  color: #333;
  border-left: 4px solid #27ba9b;
  padding-left: 8px;
}

/* 商品列表 */
.order-detail ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.order-detail li {
  display: flex;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.order-detail li:last-child {
  border-bottom: none;
}

.order-detail li img {
  width: 80px;
  height: 80px;
  border-radius: 4px;
  object-fit: cover;
  margin-right: 12px;
}

/* 商品信息 */
.order-detail li div {
  flex: 1;
}

.order-detail li p {
  margin-bottom: 4px;
}

/* 金额强调 */
.order-detail p:last-child {
  font-size: 16px;
  font-weight: 600;
  color: #cf4444;
}
</style>
