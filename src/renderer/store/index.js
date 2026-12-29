import Vue from 'vue'
import Vuex from 'vuex'

import modules from './modules'

// The electron-vue template enabled vuex-electron's createPersistedState and
// createSharedMutations plugins. createPersistedState loads electron-store,
// which reads `electron.remote.app`; `remote` was removed from the `electron`
// module in Electron 14, so the store threw on every renderer process under
// Electron 28 and left all windows blank. The store only holds the unused
// Counter demo module and no component reads it, so both plugins are dropped.

Vue.use(Vuex)

export default new Vuex.Store({
  modules,
  strict: process.env.NODE_ENV !== 'production'
})
