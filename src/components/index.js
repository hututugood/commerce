import ImageView from './ImageView/index.vue'
import SKU from './SKU/index.vue'
export const componentsPlugin =  {
  install(app){
     // app.component('组件名字'，组件配置对象)
     app.component('ImageView', ImageView)
     app.component('sku',SKU)
  }
}
