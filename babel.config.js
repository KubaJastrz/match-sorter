const config = require('kcd-scripts/dist/config/babelrc.js')()

// Remove the transform-runtime plugin since we don't want to use @babel/runtime
const filteredPlugins = config.plugins.filter(plugin => {
  if (Array.isArray(plugin)) {
    return !plugin[0].includes('@babel/plugin-transform-runtime')
  }
  return !plugin.includes('@babel/plugin-transform-runtime')
})

module.exports = {
  ...config,
  plugins: filteredPlugins
}