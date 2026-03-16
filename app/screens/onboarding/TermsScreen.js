import React, { useEffect, useState } from 'react'
import { StyleSheet, SafeAreaView } from 'react-native'
import { WebView } from 'react-native-webview'
import Indicator from 'app/components/Indicator'
import Config from 'react-native-config'

const TermsScreen = props => {
  const [loading, setLoading] = useState(false)

  const render = () => {
    return (
      <SafeAreaView style={styles.baseView}>
        <WebView
          testID="terms-of-service-webview"
          source={{ uri: `${Config.WEBSITE_HOST}/terms-of-use?from=app` }}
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

export default TermsScreen
