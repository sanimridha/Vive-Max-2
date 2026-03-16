import React, { useState, useEffect, useContext } from 'react'
import { ScrollView, StyleSheet, SafeAreaView, Text, TouchableOpacity } from 'react-native'
import { goalData } from 'app/constants/Data'
import MultipleCardChoice from 'app/components/MultipleCardChoice'
import { Context } from 'app/contexts/Context'
import { initialFilterState } from 'app/reducers/rootReducer'
import _ from 'lodash'
import { CommonStyles } from 'app/assets/Styles'
import Button from 'app/components/Button'
import BottomGradient from 'app/components/BottomGradient'
import { MixpanelInstance } from '../../../Analytics'
import { WarningIcon } from 'app/assets/Svg'
import { NavigationContext } from '@react-navigation/native'

const LearnScreen = props => {
  const [goal, setGoal] = useState({})
  const { dispatch } = useContext(Context)
  const [nextVisible, setNextVisible] = useState(false)
  const navigation = useContext(NavigationContext)

  const mixpanel = MixpanelInstance

  useEffect(() => {
    mixpanel.track('LC_View')
  }, [])

  useEffect(() => {
    setNextVisible(_.keys(goal).length > 0)
  }, [goal])

  const renderSectionHeader = (title, withIcon) => {
    return (
      <Text style={styles.prompt}>
        {title}
        {withIcon && (
          <TouchableOpacity
            style={styles.infoIcon}
            testID="info-icon"
            onPress={() => {
              navigation.navigate('CommonInfoDetail', { title: 'Goals' })
            }}
          >
            <WarningIcon scale={0.875} />
          </TouchableOpacity>
        )}
      </Text>
    )
  }

  const renderGoals = () => (
    <MultipleCardChoice
      testID="goal-cards"
      type={'goal'}
      style={styles.goalsContainer}
      data={goalData}
      onSelectedChanged={onSelectedChanged}
      selectedData={goal}
      max={3}
    />
  )

  const renderRatings = () => {
    return (
      <>
        <ScrollView
          style={[styles.contentContainer, nextVisible && { marginBottom: -24 }]}
          showsVerticalScrollIndicator={false}
        >
          {renderGoals()}
        </ScrollView>
        {nextVisible && (
          // <BottomGradient>
          <Button
            testID="next-button"
            style={[CommonStyles.button, { marginHorizontal: 24 }]}
            onClick={handleNextClick}
            disabled={Object.keys(goal).length == 0}
          >
            NEXT
          </Button>
          // </BottomGradient>
        )}
      </>
    )
  }

  const handleNextClick = async () => {
    const savedData = {
      ...initialFilterState,
      goal: _.keys(goal),
    }
    dispatch({
      type: 'SET_RATINGS_DETAIL_FILTER',
      payload: {
        data: savedData,
      },
    })
    mixpanel.track('LC_ViewStart', { goal: _.keys(goal) })
    props.navigation.navigate('LearnRatingsDetail')
  }

  const onSelectedChanged = data => {
    setGoal(data)
  }

  const renderContent = () => {
    return (
      <>
        {renderSectionHeader(
          'View products you’ve rated in the past, sorted by goal. Select up to 3 goals to view at a time.',
          true,
        )}
        {renderRatings()}
      </>
    )
  }

  return <SafeAreaView style={styles.container}>{renderContent()}</SafeAreaView>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  tabContainer: {
    paddingVertical: 14,
  },
  prompt: {
    color: '#12162D',
    fontFamily: 'Quicksand-Regular',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 12,
    paddingHorizontal: 19,
    marginTop: 14,
  },
  goalsContainer: {
    marginBottom: 24,
  },
  sortRow: {
    position: 'absolute',
    right: 3,
    top: 0,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 14,
  },
  goalPicker: {
    marginRight: 12,
  },
  sectionTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 13,
    lineHeight: 18,
    color: '#12162D',
    paddingHorizontal: 24,
    marginTop: 10,
  },
  list: {
    marginTop: 10,
    marginHorizontal: 16,
  },
  infoIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 25,
    paddingTop: 27,
  },
  noResultTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
    textAlign: 'center',
    marginTop: -100,
  },
  noResultLabel: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
    paddingHorizontal: 38,
  },
})

export default LearnScreen
