import Vue from 'vue'
import VueRouter from 'vue-router' // 1. 引入 Vue Router 核心库
import LocationList from '../views/LocationList.vue' // 2. 引入要路由的页面组件

Vue.use(VueRouter) // 3. 全局注册 Vue Router

// 4. 定义路由规则：路径 '/' 对应 LocationList 页面
const routes = [
  {
    path: '/',
    name: 'LocationList',
    component: LocationList
  }
]

// 5. 创建路由实例
const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router // 6. 导出路由实例，供 main.js 使用