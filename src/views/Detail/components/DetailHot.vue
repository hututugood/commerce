<script setup>
import { getHotGoodsAPI } from '@/api/detail'
import { ref, computed, onMounted,watch } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const goodList = ref([])

// type适配不同类型热榜数据
const props = defineProps({
  type:{
    type:Number,
    default:1
  }
})

onMounted(() => getHot() )

// 修改 getHot 兼容传参
const getHot = async (id) => {
  const res = await getHotGoodsAPI({
    id: id || route.params.id, // 优先使用传入的新 id
    type: props.type
  })
  goodList.value = res.result
}

// 监听路由 id 变化
watch(() => route.params.id, (newId) => {
  if (newId) {
    getHot(newId) // 传入新的 ID 重新请求
  }
})
const TYPEI = {
  1: '24小时热榜',
  2: '周榜'
}
const title = computed(() => TYPEI[props.type])
</script>


<template>
  <div class="goods-hot">
    <h3>{{ title }}</h3>
      <!-- 添加 v-if 判断，确保有数据时再渲染列表，提高稳定性 -->
    <template v-if="goodList && goodList.length > 0">
      <RouterLink
        :to="`/detail/${item.id}`"
        class="goods-item"
        v-for="item in goodList"
        :key="item.id"
      >
        <img :src="item.picture" alt="" />
        <p class="name ellipsis">{{ item.name }}</p>
        <p class="desc ellipsis">{{ item.desc }}</p>
        <p class="price">&yen;{{ item.price }}</p>
      </RouterLink>
    </template>
    <!-- 数据加载中的占位（可选） -->
    <div v-else style="text-align: center; padding: 20px; color: #999;">
      暂无数据
    </div>
  </div>
</template>


<style scoped lang="scss">
.goods-hot {
  h3 {
    height: 70px;
    background: $helpColor;
    color: #fff;
    font-size: 18px;
    line-height: 70px;
    padding-left: 25px;
    margin-bottom: 10px;
    font-weight: normal;
  }

  .goods-item {
    display: block;
    padding: 20px 30px;
    text-align: center;
    background: #fff;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }
}
</style>
