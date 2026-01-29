<script setup>
import { ref, computed, onMounted } from 'vue'

// 所有商品 & 搜索关键字
const allGoods = ref([])
const searchQuery = ref('')

// 读取本地缓存商品
onMounted(() => {
  const cache = localStorage.getItem('my_goods_storage')
  if (cache) {
    allGoods.value = JSON.parse(cache)
  }
})

// 搜索过滤
const filteredGoods = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()
  if (!keyword) return allGoods.value

  return allGoods.value.filter(item =>
    item.name.toLowerCase().includes(keyword)
  )
})
</script>

<template>
  <div class="search-page">
    <!-- 商品列表（样式与首页完全一致） -->
    <ul class="goods-list" v-if="filteredGoods.length">
      <li v-for="item in filteredGoods" :key="item.id">
        <RouterLink :to="`/detail/${item.id}`">
          <img v-img-lazy="item.picture" alt="" />
          <p class="name">{{ item.name }}</p>
          <p class="price">&yen;{{ item.price }}</p>
        </RouterLink>
      </li>
    </ul>

    <!-- 空状态 -->
    <el-empty v-else description="没有找到相关商品" />
  </div>
</template>

<style scoped lang="scss">
$priceColor: #e63946;

.goods-list {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap; // ⭐ 搜索页必须换行
  gap: 20px;

  li {
    width: 306px;
    height: 406px;
    background: #f0f9f4;
    transition: all .5s;

    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }

    img {
      width: 306px;
      height: 306px;
      object-fit: cover;
    }

    p {
      font-size: 22px;
      padding-top: 12px;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .price {
      color: $priceColor;
    }
  }
}

/* 空状态居中 */
.el-empty {
  margin-top: 100px;
}
</style>
