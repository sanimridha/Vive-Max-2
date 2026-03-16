import React, { useState, useContext, useEffect } from 'react'
import { ScrollView, StyleSheet, Text, SafeAreaView, TouchableOpacity } from 'react-native'
import Button from 'app/components/Button'
import { ReportStyles, CommonStyles } from 'app/assets/Styles'
import MultipleCardChoice from 'app/components/MultipleCardChoice'
import { goalData } from 'app/constants/Data'
import { Context } from 'app/contexts/Context'
import BottomGradient from 'app/components/BottomGradient'
import _ from 'lodash'
import { WarningIcon } from 'app/assets/Svg'
import { NavigationContext } from '@react-navigation/native'
import { MixpanelInstance } from '../../../../Analytics'

const ProductGoal = props => {
  const {
    util: { filterOnProduct },
    dispatch,
  } = useContext(Context)
  const [data, setData] = useState({})
  const navigation = useContext(NavigationContext)
  const mixpanel = MixpanelInstance

  useEffect(() => {
    const listener = navigation.addListener('focus', () => {
      setData(_.pick(goalData, filterOnProduct.goal))
    })

    return listener
  }, [navigation])

  const handleButtonClick = () => {
    const savedData = {
      ...filterOnProduct,
      goal: _.keys(data),
      product_type: {
        type: [],
        specific: [],
      },
      cannabinoid: [],
    }

    mixpanel.track('ProductDiscovery_Goals', { goal: _.keys(data) })

    dispatch({
      type: 'SET_PRODUCT_FILTER',
      payload: {
        data: savedData,
      },
    })
    props.onNext()
  }

  const onSelectedChanged = data => {
    setData(data)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>
          {props.title}
          <TouchableOpacity
            style={styles.infoIcon}
            onPress={() => {
              navigation.navigate('CommonInfoDetail', { title: 'Goals' })
            }}
          >
            <WarningIcon scale={0.875} />
          </TouchableOpacity>
        </Text>
        <Text style={ReportStyles.subTitle}>{props.subTitle}</Text>
        <MultipleCardChoice
          type={'goal'}
          style={{ marginBottom: 24 }}
          data={goalData}
          onSelectedChanged={onSelectedChanged}
          selectedData={data}
          max={1}
          allowToggle
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <Button
        style={[CommonStyles.button, { marginVertical: 20 }]}
        onClick={handleButtonClick}
        disabled={Object.keys(data).length == 0}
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
  infoIcon: {
    justifyContent: 'center',
    width: 20,
    height: 20,
    paddingLeft: 5,
    paddingTop: 2,
  },
})

export default ProductGoal
