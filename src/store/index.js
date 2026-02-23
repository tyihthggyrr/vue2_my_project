import Vue from 'vue'
import Vuex from 'vuex'
// 引入库位模块
import location from './modules/location'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    location // 注册库位模块
  }
})