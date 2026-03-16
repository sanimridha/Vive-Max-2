import React, { useEffect, useState, useContext } from 'react'
import { StyleSheet, Text, SafeAreaView, View, FlatList, ScrollView, Image } from 'react-native'
import { Context } from 'app/contexts/Context'
import { isBanned } from 'app/utils/Validation'
import FilterButton from 'app/components/FilterButton'
import Button from 'app/components/Button'
import LearnRankedCell from './LearnRankedCell'
import _ from 'lodash'
import { CommonStyles } from 'app/assets/Styles'
import { MixpanelInstance } from '../../../Analytics'
import { initialFilterState } from 'app/reducers/rootReducer'
import BottomGradient from 'app/components/BottomGradient'
import Report0 from 'app/assets/images/report_0.png'
import Report1 from 'app/assets/images/report_1.png'
import Report2 from 'app/assets/images/report_2.png'
import Report3 from 'app/assets/images/report_3.png'
import Report4 from 'app/assets/images/report_4.png'
import { windowWidth } from 'app/constants/Layout'
import { learningCenterImpact } from 'app/services/LearningCenterApi'
import { impactFormatter } from '../../utils/Formatters'

const mixpanel = MixpanelInstance
const ReportStatusList = [Report0, Report1, Report2, Report3, Report4]

const LearnDiscoverScreen = props => {
  const { navigation } = props

  const [impact, setImpact] = useState([])
  const {
    util: { filterOnLearn },
    user,
    dispatch,
  } = useContext(Context)

  useEffect(() => {
    mixpanel.track('LC_Discovery')
  }, [])

  useEffect(() => {
    fetchImpactResults()
  }, [filterOnLearn])

  const fetchImpactResults = async () => {
    try {
      let filterData = {}
      if (!_.isEqual(filterOnLearn, initialFilterState)) {
        filterData = {
          ...filterOnLearn,
          cannabinoids_type: filterOnLearn.cannabinoid,
          cannabinoid: undefined,
        }
      }
      const response = await learningCenterImpact(filterData)
      setImpact(impactFormatter(response.data.impact))
    } catch (error) {
      console.log('error', error)
      if (isBanned(error.response, props, dispatch)) return
    }
  }

  const renderSectionHeader = title => {
    return <Text style={styles.prompt}>{title}</Text>
  }

  const resetFilter = () => {
    dispatch({
      type: 'SET_IMPACT_DETAIL_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
  }

  const renderImpact = () => {
    return (
      <>
        <Text testID="renderImpact" style={styles.sectionTitle}>
          Ranked by: Highest Impact
        </Text>
        <FlatList
          style={styles.list}
          data={impact}
          showsVerticalScrollIndicator={false}
          keyExtractor={(_, index) => 'key' + index}
          renderItem={({ item, index }) => (
            <LearnRankedCell
              testID="learn-ranked-cell"
              key={index}
              itemKey={item?.key}
              index={index}
              total={impact.length}
              {...item}
              onPress={() => {
                resetFilter(),
                  props.navigation.navigate('LearnImpactDetailList', {
                    key: item.key,
                    title: item.name,
                  })
              }}
            />
          )}
        />
      </>
    )
  }

  const goToSearchFilter = () => {
    mixpanel.track('LC_Filters', { flowtype: 'discover' })
    navigation.navigate('LearnFilter')
  }

  const renderNoResults = () => {
    return (
      <>
        <ScrollView
          testID="renderNoResults"
          style={styles.noResultContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.noResultTitle}>Add 5 Experiences to Unlock</Text>
          <Text style={styles.noResultLabel}>
            Reports help you understand how cannabis affects you personally so you can optimize your
            cannabis experience results.
          </Text>
          {renderCurrentStatus()}
          <Text style={styles.tip}>
            Get your best results with Jointly when you reach Gold status and beyond.
          </Text>
        </ScrollView>
        {/* <BottomGradient> */}
        <Button testID="create-report-button" style={[CommonStyles.button]} onClick={submitReport}>
          ADD EXPERIENCE
        </Button>
        {/* </BottomGradient> */}
      </>
    )
  }

  const renderCurrentStatus = () => {
    let yourReportNum = (user.jointly_rank && user.jointly_rank.report_count) || 0

    return (
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={ReportStatusList[yourReportNum]} />
      </View>
    )
  }

  const submitReport = () => {
    dispatch({
      type: 'SET_DATA',
      payload: {
        fromScreen: 'discover',
      },
    })
    props.navigation.navigate('ReportStart', { source: 'learningCenter' })
  }

  const renderContent = () => {
    return user.jointly_rank && user.jointly_rank.report_count >= 1 ? (
      <>
        {renderSectionHeader('Discover ways to optimize and improve your cannabis experiences.')}
        <FilterButton
          testID="filter-button"
          style={{ marginLeft: 16, marginTop: 0 }}
          fromScreen="learn"
          goToSearchFilter={goToSearchFilter}
          label={'Filters'}
        />
        {renderImpact()}
      </>
    ) : (
      renderNoResults()
    )
  }

  return <SafeAreaView style={styles.container}>{renderContent()}</SafeAreaView>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  prompt: {
    color: '#12162D',
    fontFamily: 'Quicksand-Regular',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
    paddingHorizontal: 19,
    marginTop: 16,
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
    fontSize: 16,
    color: '#12162D',
    textAlign: 'center',
    marginTop: 30,
  },
  noResultLabel: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  noResultContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  tip: {
    fontFamily: 'Quicksand-Bold',
    color: '#12162D',
    fontSize: 13,
    lineHeight: 18,
    marginHorizontal: 20,
    textAlign: 'center',
    marginBottom: 20,
  },
  image: {
    width: windowWidth * 0.6,
    height: windowWidth * 0.6 * 1.69,
    resizeMode: 'contain',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
})

export default LearnDiscoverScreen
