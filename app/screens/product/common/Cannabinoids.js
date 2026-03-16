import React, { useState, useContext, useEffect } from 'react'
import { ScrollView, StyleSheet, Text, SafeAreaView } from 'react-native'
import Button from '../../../components/Button'
import { ReportStyles, CommonStyles } from '../../../assets/Styles'
import MultipleCardChoice from '../../../components/MultipleCardChoice'
import { cannabinoidsData } from '../../../constants/Data'
import { Context } from '../../../contexts/Context'
import BottomGradient from '../../../components/BottomGradient'
import { windowHeight } from '../../../constants/Layout'
import _ from 'lodash'
import { MixpanelInstance } from '../../../../Analytics'

const Cannabinoids = props => {
  const [selectedCannabinoids, setSelectedCannabinoids] = useState({})
  const {
    util: { filterOnProduct },
    dispatch,
  } = useContext(Context)

  const { navigation } = props
  const mixpanel = MixpanelInstance

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setSelectedCannabinoids(_.pick(cannabinoidsData, filterOnProduct.cannabinoid))
    })

    return unsubscribe
  }, [navigation])

  const onSelectedChanged = selectedData => {
    var cloneSelectedCanabinoids = { ...selectedData }
    if (_.last(_.keys(selectedData)) == 'dontknow') {
      cloneSelectedCanabinoids = { dontknow: 'I don’t know' }
    } else {
      const newCanabinoid = _.keys(cloneSelectedCanabinoids).reduce((object, key) => {
        if (key !== 'dontknow') {
          object[key] = cloneSelectedCanabinoids[key]
        }

        return object
      }, {})
      cloneSelectedCanabinoids = newCanabinoid
    }
    setSelectedCannabinoids(cloneSelectedCanabinoids)
  }

  const handleButtonClick = () => {
    const savedData = {
      ...filterOnProduct,
      cannabinoid: _.keys(selectedCannabinoids),
    }

    mixpanel.track('ProductDiscovery_Cannabinoids', {
      cannabinoid: _.keys(selectedCannabinoids),
    })

    dispatch({
      type: 'SET_PRODUCT_FILTER',
      payload: {
        data: savedData,
      },
    })
    props.onNext()
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>{props.title}</Text>
        <MultipleCardChoice
          selectedData={selectedCannabinoids}
          style={{ marginTop: 0.025 * windowHeight }}
          type={'cannabinoids'}
          data={cannabinoidsData}
          onSelectedChanged={onSelectedChanged}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <Button
        style={[CommonStyles.button, { marginVertical: 20 }]}
        onClick={handleButtonClick}
        disabled={Object.keys(selectedCannabinoids).length == 0}
        testID="nextButtonCannabinoidScreen"
      >
        {props.action}
      </Button>
      {/* </BottomGradient> */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    marginBottom: -30,
  },
})

export default Cannabinoids
