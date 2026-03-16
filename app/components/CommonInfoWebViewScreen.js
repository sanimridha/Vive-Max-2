import React, { useEffect, useState, useRef } from 'react'
import {
  StyleSheet,
  View,
  Text,
  AppState,
  TouchableOpacity,
  BackHandler,
  Platform,
} from 'react-native'
import { WebView } from 'react-native-webview'
import SafeAreaView from 'react-native-safe-area-view'
import DeviceInfo from 'react-native-device-info'
import _ from 'lodash'
import Config from 'react-native-config'
import Indicator from 'app/components/Indicator'
import { getWebHostURL } from 'app/utils/Host'
import { redirectURLs } from 'app/constants/Data'
import { CommonInfoData } from 'app/constants/Data'
import { NavigatorBackIcon } from 'app/assets/Svg'
import { CloseIcon2 } from '../assets/Svg'

const CommonInfoWebViewScreen = props => {
  const { route, navigation } = props
  const { title, learnMoreLink } = route.params
  const param =
    redirectURLs[`${learnMoreLink}`] ??
    (learnMoreLink || redirectURLs[`${CommonInfoData(title)}`] || CommonInfoData(title))
  const originalUrl = getWebHostURL(param)
  const webView = useRef('webView')
  const paddingTop = DeviceInfo.hasNotch() ? 44 : 20

  const [loading, setLoading] = useState(false)
  const [currentUrl, setCurrentUrl] = useState(originalUrl)
  const [uri, setUri] = useState(originalUrl)
  const [touchX, setTouchX] = useState(0)

  useEffect(() => {
    const listener = AppState.addEventListener('change', handleAppStateChange)

    return function cleanup() {
      listener
    }
  })

  useEffect(() => {
    if (Platform.OS === 'android') {
      BackHandler.addEventListener('hardwareBackPress', HandleBackPressed)

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', HandleBackPressed)
      }
    }
  }, [currentUrl])

  const HandleBackPressed = () => {
    if (webView.current) {
      goBack()
      return true
    }
    return false
  }

  const handleAppStateChange = async nextAppState => {
    if (nextAppState == 'active') {
      setLoading(false)
    }
  }

  const webViewNavigationBar = () => {
    return (
      <View style={[styles.nav, { paddingTop: paddingTop }]}>
        <TouchableOpacity style={styles.backButton} onPress={goBack}>
          <NavigatorBackIcon />
        </TouchableOpacity>
        <Text style={[styles.title]}>
          {title == 'Jointly_Magazine' ? 'Jointly Magazine' : title}
        </Text>
        <TouchableOpacity style={styles.backButton} onPress={() => props.navigation.pop()}>
          <View style={{ transform: [{ scale: 1 }] }}>
            <CloseIcon2 />
          </View>
        </TouchableOpacity>
      </View>
    )
  }

  const goBack = () => {
    if (currentUrl != originalUrl) {
      webView.current.goBack()
    } else {
      props.navigation.pop()
    }
  }

  const onShouldStartLoadWithRequest = data => {
    const url = data.url
    if (_.includes(url, 'from=app')) {
      return true
    } else {
      if (!_.startsWith(url, Config.WEBSITE_HOST)) {
        return true
      } else {
        if (_.includes(url, '?')) {
          setUri(`${url}&from=app`)
        } else {
          setUri(`${url}?from=app`)
        }

        return true
      }
    }
  }

  return (
    <SafeAreaView style={styles.baseView} forceInset={{ top: 'never', bottom: 'always' }}>
      {webViewNavigationBar()}
      <View
        style={{ flex: 1 }}
        onTouchStart={e => setTouchX(e?.nativeEvent.pageX)}
        onTouchEnd={e => {
          // console.log(touchX - (e?.nativeEvent.pageX || 0))
          // for the < num, @num would be the range the user would need to swipe
          // for it to be consider a swipe
          if (Math.abs(touchX - (e?.nativeEvent.pageX || 0)) < 100) return
          if (touchX - (e?.nativeEvent.pageX || 0) > 0) {
            webView.current.goForward()
          } else {
            webView.current.goBack()
          }
        }}
      >
        <WebView
          ref={webView}
          source={{ uri: uri }}
          onShouldStartLoadWithRequest={onShouldStartLoadWithRequest}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          domStorageEnabled={true}
          onLoadProgress={e => {
            setCurrentUrl(e?.nativeEvent.url)
          }}
        />
        {loading && <Indicator style={{ top: paddingTop + 44 }} />}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  baseView: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    flex: 1,
    padding: 24,
  },
  label: {
    fontSize: 14,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
    lineHeight: 22,
  },
  nav: {
    borderBottomWidth: 1,
    borderBottomColor: '#EDEDED',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    alignItems: 'center',
  },
  backButton: {
    width: 60,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
    textAlign: 'center',
  },
})

export default CommonInfoWebViewScreen
