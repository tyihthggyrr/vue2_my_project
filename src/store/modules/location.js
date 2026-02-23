// 库位管理模块
const location = {
  // 命名空间，避免模块间冲突
  namespaced: true,
  state: {
    // 库位列表数据
    locationList: []
  },
  mutations: {
    // 设置库位列表
    SET_LOCATIONS(state, data) {
      state.locationList = data
    },
    // 更新库位状态
    UPDATE_LOCATION_STATUS(state, { id, status, goodsName = '' }) {
      const target = state.locationList.find(item => item.id == id)
      console.log('ew',id ,target);
      if (target) {
        target.status = status
        target.goodsName = goodsName
      }
    }
  },
  actions: {
    // 模拟获取库位列表的API请求
    fetchLocations({ commit ,state }) {
      // 模拟异步请求（延迟1秒）
      return new Promise(resolve => {
        setTimeout(() => {
          // 模拟返回的固定数据
          //0 空  1占用
          let mockData ;
            if(state.locationList.length==0){
             mockData=[
                { id: 1, code: 'A-001', status: '0', goodsName: '' },
                { id: 2, code: 'A-002', status: '1', goodsName: '商品A' },
                { id: 3, code: 'B-001', status: '0', goodsName: '' },
                { id: 4, code: 'B-002', status: '1', goodsName: '商品B' },
                { id: 5, code: 'C-001', status: '0', goodsName: '' }
                ];
            }else{
                mockData=state.locationList;
            }
          commit("SET_LOCATIONS",mockData);
          resolve(mockData)
        }, 1000)
      })
    },
    // 模拟更新库位状态的异步操作（加分项）
    updateLocationStatus({ commit}, payload) {
      return new Promise(resolve => {
        setTimeout(() => {
            commit("UPDATE_LOCATION_STATUS",payload);
          resolve(console.log(123,payload.id));
        }, 800)
      })
    }
  },
  getters: {
    // 辅助获取库位列表
    getLocationList: state => state.locationList
  }
}

export default location