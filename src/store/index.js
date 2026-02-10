// 这里可以添加 store 的配置代码

const store = {
  // 状态
  state: {
    // 示例状态
    exampleState: '这是一个示例状态'
  },
  // 获取器
  getters: {
    // 示例获取器
    getExampleState: (state) => state.exampleState
  },
  // 突变
  mutations: {
    // 示例突变
    updateExampleState(state, newState) {
      state.exampleState = newState;
    }
  },
  // 动作
  actions: {
    // 示例动作
    updateExampleStateAction({ commit }, newState) {
      commit('updateExampleState', newState);
    }
  }
};

// 导出 store
export default store;