import { getTopCategoryAPI } from '@/api/category.js'
import { useRoute, onBeforeRouteUpdate } from 'vue-router'
import { ref } from 'vue'
export function useCategory (){
    const topCategory = ref({})
    const route = useRoute()
    const getCategory = async (id) => {
      const res = await getTopCategoryAPI(id)
      topCategory.value = res.result
    }
    getCategory(route.params.id)
    // 路由参数更新时调用
    onBeforeRouteUpdate((to) => {
      getCategory(to.params.id)
    })
    return {
      topCategory
    }
}
