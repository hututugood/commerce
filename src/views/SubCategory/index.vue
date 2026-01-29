<script setup>
import { getCategoryFilterAPI } from '@/api/category'
import { ref } from 'vue'
import HomeGoodsItem from '../Home/components/HomeGoodsItem.vue'
import { useRoute, onBeforeRouteUpdate} from 'vue-router'
const route = useRoute()
const filterData = ref({})
const getCategoryFilter = async (id) => {
  const res = await getCategoryFilterAPI(id)
  filterData.value = res.result
}
    onBeforeRouteUpdate((to) => {
      onBeforeRouteUpdate(to.params.id)
    })
getCategoryFilter(route.params.id)
// 获取基础列表数据渲染
import { getSubCategoryAPI } from '@/api/category'
const reqdata = ref({
  page:1,
  pageSize:20,
  categoryId: route.params.id,
  sortField: 'publishTime'
})
const goodList = ref([])
const getSubCategoryList = async () => {
  const res = await getSubCategoryAPI(reqdata.value)
  goodList.value = res.result.items
}
getSubCategoryList()
const tabChange = () => {
    console.log('tab切换了', reqdata.value.sortField)
    reqdata.value.page = 1
    getSubCategoryList()
}
const disabled = ref(false)
const load = async() => {
  console.log('加载数据')
  reqdata.value.page++
  const res = await getSubCategoryAPI(reqdata.value)
  goodList.value = [...goodList.value, ...res.result.items]
  if (res.result.items.length === 0){
    disabled.value = true
  }
    //  本地存储逻辑：
  // 先取出旧的本地存储数据（如果没有则初始化为空数组）
  const localData = JSON.parse(localStorage.getItem('my_goods_storage') || '[]')
  //  合并并去重（通过商品唯一 ID 去重，防止重复存储）
  const combinedData = [...res.result.items,...localData]
  const uniqueData = Array.from(new Map(combinedData.map(item => [item.id, item])).values())

  // 5. 存回本地
  localStorage.setItem('my_goods_storage', JSON.stringify(uniqueData))
}

</script>

<template>
  <div class="container ">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/category/${filterData.parentId}` }">{{ filterData.parentName }}
        </el-breadcrumb-item>
        <el-breadcrumb-item>{{ filterData.name }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="sub-container" :infinite-scroll-disabled="disabled" v-infinite-scroll="load">
      <el-tabs v-model="reqdata.sortField" @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <div class="body">
         <!-- 商品列表-->
          <HomeGoodsItem  v-for="item in goodList" :goods="item" :key="item.id"/>
      </div>
    </div>
  </div>

</template>



<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }

  .goods-item {
    display: block;
    width: 220px;
    margin-right: 20px;
    padding: 20px 30px;
    text-align: center;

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

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }


}
</style>
