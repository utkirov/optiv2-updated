module.exports = {
  chainWebpack: config => {
    config.plugin('html').tap(args => {
      args[0].title = 'OPTIKOM — интернет, телевидение и телефония в Узбекистане'
      return args
    })
  }
}
