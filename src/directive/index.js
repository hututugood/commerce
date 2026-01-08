import { useIntersectionObserver } from '@vueuse/core'
export const lazyLoader = (app) => {
    //创建一个图片懒加载指令
    app.directive('img-lazy', {
      mounted(el, binding) {
        //el 指令绑定的元素
        //binding 指令相关的信息 包括图片地址
        //使用useIntersectionObserver 监听元素进入可视区

        const { stop } = useIntersectionObserver(
          el, //监听的元素
          ([{ isIntersecting }]) => {
            //isIntersecting 元素是否进入可视区
            if (isIntersecting) {
              //进入可视区 停止监听
              stop()
              //给元素添加src属性
              el.src = binding.value
            }
          })
      }
    })
}
