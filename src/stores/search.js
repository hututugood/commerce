
// import { ref, computed } from 'vue'
// import { defineStore } from 'pinia'

// export const useSearchStore = defineStore('search', () => {
//   const keyword = ref('')

//   const isSearch = computed(() => {
//     return keyword.value.trim() !== ''
//   })

//   const setKeyword = (val) => {
//     keyword.value = val
//   }

//   const clearSearch = () => {
//     keyword.value = ''
//   }

//   return { keyword, isSearch, setKeyword, clearSearch }
// })
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

let timer = null

export const useSearchStore = defineStore('search', () => {
  // 输入中的值（立刻变）
  const keyword = ref('')

  // 真正用于搜索的值（防抖后）
  const debounceKeyword = ref('')

  const isSearch = computed(() => {
    return debounceKeyword.value.trim() !== ''
  })

  const setKeyword = (val) => {
    keyword.value = val

    // 防抖
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounceKeyword.value = val
    }, 800)
  }

  const clearSearch = () => {
    keyword.value = ''
    debounceKeyword.value = ''
    clearTimeout(timer)
  }

  return {
    keyword,
    debounceKeyword,
    isSearch,
    setKeyword,
    clearSearch
  }
})
