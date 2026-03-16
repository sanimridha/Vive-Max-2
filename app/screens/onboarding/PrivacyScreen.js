import React, { useEffect, useState } from 'react'
import { SafeAreaView, StyleSheet } from 'react-native'
import { WebView } from 'react-native-webview'
import Indicator from 'app/components/Indicator'
import Config from 'react-native-config'

const PrivacyScreen = props => {
  const [loading, setLoading] = useState(false)

  const render = () => {
    return (
      <SafeAreaView style={styles.baseView}>
        <WebView
          testID="privacy-policy-web-view"
          source={{ uri: `${Config.WEBSITE_HOST}/privacy-policy?from=app` }}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          domStorageEnabled={true}
        />
        {loading && <Indicator testID="loading-indicator" />}
      </SafeAreaView>
    )
  }

  return render()
}

const styles = StyleSheet.create({
  baseView: {
    flex: 1,
    backgroundColor: 'white',
  },
})

export default PrivacyScreen
