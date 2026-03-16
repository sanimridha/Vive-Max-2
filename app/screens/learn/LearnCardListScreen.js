import React, { useState, useContext, useEffect } from 'react'
import { StyleSheet, View, ScrollView, TouchableOpacity, Text, Image, AppState } from 'react-native'
import ReadIcon from 'app/assets/images/read.png'
import ViewIcon from 'app/assets/images/view.png'
import DiscoverIcon from 'app/assets/images/discover.png'
import LightBulbIcon from 'app/assets/images/light_bulb.png'
import CardView from 'app/components/CardView'
import { NavigatorBackIcon } from 'app/assets/Svg'
import { Context } from 'app/contexts/Context'
import { initialFilterState } from 'app/reducers/rootReducer'
import { MixpanelInstance } from '../../../Analytics'
import EnableLocationModal from 'app/components/EnableLocationModal'
import { checkLocation } from 'app/utils/Location'
import { RESULTS } from 'react-native-permissions'

const data = [
  {
    title: 'Personal Insights',
    icon: DiscoverIcon,
  },
  {
    title: 'Your Best Products',
    icon: ViewIcon,
  },
  {
    title: 'Jointly Magazine',
    icon: ReadIcon,
  },
]

const LearnCardListScreen = props => {
  const { route, navigation } = props
  const { dispatch } = useContext(Context)
  const sourceScreen = route.params !== undefined ? route.params['source'] : 'home'
  const [enableLocationModalVisible, setEnableLocationModalVisible] = useState(false)
  const [selectedCardViewIndex, setSelectedCardViewIndex] = useState(0)

  const mixpanel = MixpanelInstance

  useEffect(() => {
    mixpanel.track('LC_Start', { source: sourceScreen })
  }, [])

  useEffect(() => {
    const listener = AppState.addEventListener('change', handleAppStateChange)

    return function cleanup() {
      listener.remove()
    }
  })

  const handleAppStateChange = async nextAppState => {
    if (nextAppState == 'active') {
      await checkPermssion()
    }
  }

  const renderLearnHeader = () => {
    return (
      <View style={styles.header}>
        <TouchableOpacity
          testID="back-button"
          style={styles.backButton}
          onPress={() => navigation.pop()}
        >
          <NavigatorBackIcon tintColor={'white'} />
        </TouchableOpacity>
        <View style={styles.textWrap}>
          <Text style={styles.title}>Insights Explorer</Text>
          <Text style={styles.subTitle}>Learn to optimize your cannabis wellness experience.</Text>
        </View>
        <Image style={styles.image} source={LightBulbIcon} />
      </View>
    )
  }

  const handleCardClick = async index => {
    setSelectedCardViewIndex(index)

    switch (index) {
      case 0:
        dispatch({
          type: 'SET_LEARN_FILTER',
          payload: {
            data: initialFilterState,
          },
        })
        navigation.navigate('LearnDiscover')
        break
      case 1:
        navigation.navigate('LearnRatingsDetail')
        break
      case 2:
        mixpanel.track('LC_Read')
        navigation.navigate('CommonInfoWebView', { title: 'Jointly Magazine' })
        break
    }
  }

  const checkPermssion = async index => {
    if (index == 2) return
    try {
      const result = await checkLocation()
      const visible = result != RESULTS.GRANTED
      setEnableLocationModalVisible(visible)

      return visible
    } catch (error) {
      console.log(error)
    }
  }

  const notNow = () => {
    setEnableLocationModalVisible(false)
  }

  const toNext = () => {
    setEnableLocationModalVisible(false)
    handleCardClick(selectedCardViewIndex)
  }

  return (
    <ScrollView style={styles.container}>
      {renderLearnHeader()}
      <View style={{ marginTop: 15 }}>
        {data.map((item, index) => {
          return (
            <CardView
              testID={`${item.title}-card`}
              key={index}
              {...item}
              onPress={handleCardClick}
              index={index}
              navigation={navigation}
              warningIconVisible={index == 0}
            />
          )
        })}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  header: {
    backgroundColor: '#7f2794',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingTop: 46,
    paddingBottom: 40,
  },
  backButton: {
    width: 40,
    height: 24,
    marginLeft: 18,
    justifyContent: 'center',
    paddingLeft: 6,
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 22,
    lineHeight: 27,
    color: 'white',
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: 'white',
    opacity: 0.6,
    marginTop: 7,
  },
  textWrap: {
    marginHorizontal: 30,
    marginTop: 88,
  },
  image: {
    position: 'absolute',
    top: 46,
    right: 19,
  },
})

export default LearnCardListScreen
