<script setup>
import  HomeBanner  from '@/views/Home/components/HomeBanner.vue'
import  HomeCategory  from '@/views/Home/components/HomeCategory.vue'
// import  HomeHot  from '@/views/Home/components/HomeHot.vue'
import  HomeNew  from '@/views/Home/components/HomeNew.vue'
import  HomeProduct  from '@/views/Home/components/HomeProduct.vue'
import { useSearchStore } from '@/stores/search.js'
import { ref,onMounted,computed} from 'vue'
const searchStore = useSearchStore()
const allGoods = ref([])

onMounted(() => {
  const cache = localStorage.getItem('my_goods_storage')
  if (cache) allGoods.value = JSON.parse(cache)
})

// 根据 Pinia 里的关键词过滤

// const filteredGoods = computed(() => {
//   const key = searchStore.keyword.trim().toLowerCase()

//   return allGoods.value.filter(item => {
//     const name = item.name?.toLowerCase() || ''
//     const desc = item.desc?.toLowerCase() || ''
//     return name.includes(key) || desc.includes(key)
//   })
// })
const filteredGoods = computed(() => {
  const key = searchStore.debounceKeyword.trim().toLowerCase()

  if (!key) return []

  return allGoods.value.filter(item => {
    const name = item.name?.toLowerCase() || ''
    const desc = item.desc?.toLowerCase() || ''
    return name.includes(key) || desc.includes(key)
  })
})



</script>
<template>
<!-- 搜索模式 -->
<div v-if="searchStore.isSearch" class="search-result-container">
  <div class="container">
    <h2 style="padding: 20px 0;">
      搜索结果 ({{ filteredGoods.length }})
    </h2>

    <div class="goods-list" v-if="filteredGoods.length">
      <RouterLink
        v-for="item in filteredGoods"
        :key="item.id"
        :to="`/detail/${item.id}`"
        class="item"
      >
        <img :src="item.picture" alt="" />
        <p>{{ item.name }}</p>
        <p class="price">&yen;{{ item.price }}</p>
      </RouterLink>
    </div>

    <div v-else class="empty">
      未找到商品
    </div>
  </div>
</div>
 <div v-else>
  <div class="container">
    <HomeCategory />
    <HomeBanner />
  </div>
  <HomeNew />
  <!-- <HomeHot /> -->
  <HomeProduct />
 </div>
</template>
<style scoped lang="scss">
.goods-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;

  .item {
    display: block;
    width: 280px;
    height: 406px;
    background: #f0f9f4;
    transition: all .5s;

    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }

    img {
      width: 280px;
      height: 306px;
      object-fit: cover;
      display: block;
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
      color: #e63946;
    }
  }
}
</style>
