import { getHomeBannerAPI } from '@/api/home.js'
import { ref, onMounted } from 'vue'

export function useBanner (){
const bannerList = ref([])
onMounted(async () => {
  const res = await getHomeBannerAPI({
    distributionSite: '2'
  })
  bannerList.value = res.result
})
return {
  bannerList
}
}
