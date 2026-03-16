import React, { useState, useRef } from 'react'
import { ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native'
import { windowWidth } from 'app/constants/Layout'
import PageControl from 'react-native-page-control'
import FastImage from 'react-native-fast-image'
import LinearGradient from 'react-native-linear-gradient'
import Lightbox from 'react-native-lightbox-v2'
import { CloseIcon } from 'app/assets/Svg'
import DeviceInfo from 'react-native-device-info'

const CoversHeader = props => {
  const { covers, navigator } = props
  const [pageIndex, setPageIndex] = useState(0)

  const checkPage = event => {
    const pageWidth = event.nativeEvent.layoutMeasurement.width
    const currentX = event.nativeEvent.contentOffset.x
    setPageIndex(currentX / pageWidth)
  }

  const renderPageControl = () => (
    <PageControl
      style={styles.pageControl}
      numberOfPages={covers.length}
      currentPage={pageIndex}
      pageIndicatorTintColor="rgba(255, 255, 255, 0.5)"
      currentPageIndicatorTintColor="white"
      indicatorStyle={{ borderRadius: 4 }}
      currentIndicatorStyle={{ borderRadius: 4 }}
      indicatorSize={{ width: 8, height: 8 }}
    />
  )

  const onClose = close => {
    close()
  }

  const renderCloseButton = close => {
    return (
      <TouchableOpacity
        style={[styles.close, { top: DeviceInfo.hasNotch() ? 50 : 36 }]}
        onPress={() => onClose(close)}
      >
        <CloseIcon />
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.header}>
      <ScrollView
        style={styles.swiper}
        horizontal={true}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={checkPage}
      >
        {covers.map((item, index) => {
          return (
            <Lightbox
              key={`${index}`}
              navigator={navigator}
              backgroundColor={'white'}
              renderHeader={renderCloseButton}
              swipeToDismiss={false}
            >
              <ScrollView
                contentContainerStyle={styles.scrollView}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                maximumZoomScale={2}
              >
                <FastImage
                  style={styles.productCard}
                  resizeMode={FastImage.resizeMode.contain}
                  source={{ uri: item }}
                  key={index}
                />
              </ScrollView>
            </Lightbox>
          )
        })}
      </ScrollView>
      <LinearGradient
        style={styles.topGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        colors={['rgba(21, 22, 31, 0)', 'rgba(21, 22, 31, 0.81)']}
        pointerEvents={'none'}
      />
      {covers.length > 1 && renderPageControl()}
    </View>
  )
}

export default CoversHeader

const styles = StyleSheet.create({
  header: {
    height: 270,
    width: windowWidth,
    backgroundColor: 'white',
    alignItems: 'stretch',
  },
  swiper: {
    backgroundColor: 'transparent',
  },
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  productCard: {
    flex: 1,
    width: windowWidth,
    height: 270,
    backgroundColor: 'white',
  },
  pageControl: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 15,
  },
  topGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 88,
    width: windowWidth,
    opacity: 0.1,
  },
  close: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    right: 15,
  },
})
