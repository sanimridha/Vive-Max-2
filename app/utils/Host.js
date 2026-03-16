import Config from 'react-native-config'

export function getProductionHostURL() {
  const WEBSITE_HOST = Config.WEBSITE_HOST

  return WEBSITE_HOST.replace('staging.', '')
}

export function getWebHostURL(param) {
  const WEBSITE_HOST = ['post/335', 'cannabis-cbd-wellness-center'].includes(param)
    ? getProductionHostURL()
    : Config.WEBSITE_HOST
  const originalUrl =
    param.length > 0 ? `${WEBSITE_HOST}/${param}?from=app` : `${Config.WEBSITE_HOST}?from=app`

  return originalUrl
}
