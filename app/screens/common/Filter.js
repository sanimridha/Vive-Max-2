import React, { useState, useContext, useEffect } from 'react'
import { ScrollView, StyleSheet, SafeAreaView, Text, View, TouchableOpacity } from 'react-native'
import BottomGradient from 'app/components/BottomGradient'
import Button from 'app/components/Button'
import { CommonStyles } from 'app/assets/Styles'
import MultipleCardChoice from 'app/components/MultipleCardChoice'
import _ from 'lodash'
import { Context } from 'app/contexts/Context'
import {
  goalData,
  productTypeData,
  cannabinoidsData,
  allStateAbbreviations,
} from 'app/constants/Data'
import ProductChoice from 'app/screens/product/ProductChoice'
import DropDownPicker from 'app/components/DropDownPicker'

const Filter = props => {
  const { fromScreen } = props
  const {
    dispatch,
    util: {
      productFilterOnBrand,
      productFilterOnStore,
      filterOnSearch,
      filterOnProduct,
      filterOnLearn,
      filterOnImpactDetail,
      filterOnRatingsDetail,
      filterOnFavoriteProduct,
      filterOnMonitor,
      locationState,
    },
  } = useContext(Context)

  let filter
  switch (fromScreen) {
    case 'storeDetail':
      filter = productFilterOnStore
      break
    case 'brandDetail':
      filter = productFilterOnBrand
      break
    case 'search':
      filter = filterOnSearch
      break
    case 'product':
      filter = filterOnProduct
      break
    case 'learn':
      filter = filterOnLearn
      break
    case 'impactDetail':
      filter = filterOnImpactDetail
      break
    case 'ratingsDetail':
      filter = filterOnRatingsDetail
      break
    case 'favoriteProduct':
      filter = filterOnFavoriteProduct
      break
    case 'monitor':
      filter = filterOnMonitor
      break
  }

  const isFromMonitor = fromScreen == 'monitor'

  const specificSelected = product => {
    for (const index in _.keys(product)) {
      _.keys(product[_.keys(product)[index]].specific).forEach(key => {
        const item = product[Object.keys(product)[index]].specific[key]
        if (_.includes(specific, key)) {
          item.isSelected = true
        } else {
          item.isSelected = false
        }
      })
    }

    return product
  }

  const initialGoal = _.pick(goalData, filter.goal)
  const [specific, setSpecific] = useState(filter.product_type.specific)
  const initialProductType = specificSelected(_.pick(productTypeData, filter.product_type.type))
  const initialCannabinoid = _.pick(cannabinoidsData, filter.cannabinoid)
  // const initialState = filter.location_state || locationState
  const initialState = locationState
  const lastIndexOfLocation = _.indexOf(allStateAbbreviations, initialState)

  const [goal, setGoal] = useState(initialGoal)
  const [productType, setProductType] = useState(initialProductType)
  const [cannabinoid, setCannabinoid] = useState(initialCannabinoid)
  const [numberOfFilters, setNumberOfFilters] = useState(0)
  const [state, setState] = useState(lastIndexOfLocation == -1 ? undefined : initialState)
  const [locationIndex, setLocationIndex] = useState(
    lastIndexOfLocation == -1 ? 0 : lastIndexOfLocation,
  )
  // const index = allStateAbbreviations.findIndex(location => location === locationState)

  useEffect(() => {
    calculateNumberOfFilters()
  }, [goal, productType, cannabinoid, state])

  const calculateNumberOfFilters = () => {
    if (fromScreen == 'monitor') {
      setNumberOfFilters(_.keys(goal).length)
    } else {
      var number = 0
      if (_.keys(goal).length > 0) {
        number += 1
      }
      if (_.keys(productType).length > 0) {
        number += 1
      }
      if (_.keys(cannabinoid).length > 0) {
        number += 1
      }
      if (!['learn', 'impactDetail'].includes(fromScreen) && state != undefined && state != 'ALL') {
        number += 1
      }
      setNumberOfFilters(number)
    }
  }

  const renderSectionHeader = title => (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
    </View>
  )

  const renderSectionSubHeader = title => <Text style={styles.subTitle}>{title}</Text>

  const onGoalChanged = data => {
    setGoal(data)
  }

  const renderGoals = () => {
    const subHeader = isFromMonitor
      ? 'Select up to 3 to compare goals. Tap "Select All Goals" to view all.'
      : `(Select up to ${props.goals || 3})`

    return (
      <View>
        {renderSectionHeader('Cannabis Experience Goals')}
        {renderSectionSubHeader(subHeader)}
        <MultipleCardChoice
          selectedData={goal}
          type={'goal'}
          style={styles.goalsContainer}
          data={goalData}
          onSelectedChanged={onGoalChanged}
          max={props?.max}
          isFromMonitor={isFromMonitor}
          allowToggle={['product'].includes(fromScreen)}
        />
        {isFromMonitor && (
          <TouchableOpacity
            style={styles.selectAllContainer}
            onPress={() => {
              setGoal(isSelectAllGoals() ? [] : goalData)
            }}
          >
            <Text style={styles.selectAllGoal}>
              {isSelectAllGoals() ? 'Deselect All Goals' : 'Select All Goals'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    )
  }

  const isSelectAllGoals = () => {
    return JSON.stringify(goal) == JSON.stringify(goalData)
  }

  const onProductSelected = data => {
    setProductType(data)
  }

  const onSpecificSelected = data => {
    setSpecific(data)
  }

  const renderProductType = () => {
    return (
      <View>
        {renderSectionHeader('Type of Product')}
        <ProductChoice
          onProductSelected={onProductSelected}
          product={productType}
          onSpecificSelected={onSpecificSelected}
          specific={specific}
          specificTitleStyle={{ fontSize: 14 }}
          max={props?.maxP}
          fromScreen={fromScreen}
        />
      </View>
    )
  }

  const onCanabinoidsSelected = selectedData => {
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
    setCannabinoid(cloneSelectedCanabinoids)
  }

  const renderCannabinoids = () => {
    return (
      <View>
        {renderSectionHeader('Cannabinoid')}
        <MultipleCardChoice
          selectedData={cannabinoid}
          style={styles.cannabinoidsContainer}
          type={'cannabinoids'}
          data={cannabinoidsData}
          onSelectedChanged={onCanabinoidsSelected}
        />
      </View>
    )
  }

  const renderLocation = () => {
    if (['learn', 'impactDetail'].includes(fromScreen)) return <View />
    return (
      <View>
        {renderSectionHeader('Location (State)')}
        <DropDownPicker
          style={styles.location}
          defaultIndex={locationIndex}
          showDefault={state == undefined}
          modalTitle={locationIndex ? allStateAbbreviations[locationIndex] : 'ALL'}
          withoutUnit={true}
          list={allStateAbbreviations}
          type="select"
          onClose={onClose}
        />
      </View>
    )
  }

  const onClose = index => {
    setLocationIndex(index)
    setState(allStateAbbreviations[index])
    dispatch({
      type: 'SET_CURRENT_LOCATION',
      payload: {
        coordinates: allStateAbbreviations[index],
        location_state: allStateAbbreviations[index],
      },
    })
  }

  const handleButtonClick = () => {
    props.onNext({
      goal: goal,
      product_type: {
        type: productType,
        specific: specific,
      },
      cannabinoid: cannabinoid,
      location_state: state,
    })
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {renderGoals()}
        {!isFromMonitor && (
          <>
            {renderProductType()}
            {renderCannabinoids()}
            {renderLocation()}
          </>
        )}
      </ScrollView>
      {/* <BottomGradient> */}
      <Button
        style={CommonStyles.button}
        onClick={handleButtonClick}
        disabled={
          (_.keys(goal).length == 0 &&
            _.keys(productType).length == 0 &&
            _.keys(cannabinoid).length == 0 &&
            state == undefined) ||
          (['product'].includes(fromScreen) &&
            (_.keys(goal).length == 0 ||
              _.keys(productType).length == 0 ||
              _.keys(cannabinoid).length == 0))
        }
      >
        SHOW RESULTS ({numberOfFilters})
      </Button>
      {/* </BottomGradient> */}
    </SafeAreaView>
  )
}

export default Filter

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  goalsContainer: {
    marginBottom: 24,
  },
  cannabinoidsContainer: {
    marginBottom: 24,
  },
  typesContainer: {
    marginTop: 0,
  },
  bottom: {
    backgroundColor: 'linear-gradient(180deg, rgba(242, 244, 248, 0) 0%, #F3F5F9 15.62%)',
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    marginTop: 6,
    marginBottom: 16,
  },
  section: {
    height: 27,
    marginTop: 15,
    marginBottom: 4,
    alignItems: 'center',
    flexDirection: 'row',
  },
  location: {
    marginTop: 4,
    marginBottom: 24,
  },
  selectAllContainer: {
    backgroundColor: 'white',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    marginTop: -15,
  },
  selectAllGoal: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F71',
  },
})
