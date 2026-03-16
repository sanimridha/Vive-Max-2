import React, { useState, useEffect, useContext, useLayoutEffect } from 'react'
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native'
import _ from 'lodash'
import LearnImpactDetailListCell from '../../screens/learn/LearnImpactDetailListCell'
import LearnImpactSideEffectCell from '../../screens/learn/LearnImpactSideEffectCell'
import FilterButton from 'app/components/FilterButton'
import { Context } from 'app/contexts/Context'
import { initialFilterState } from 'app/reducers/rootReducer'
import { sideEffectIcon, detailCopyForImpactItem } from 'app/constants/Data'
import { ArrowDownIcon, ArrowUpIcon, WarningIcon } from 'app/assets/Svg'
import Line from 'app/components/Line'
import { learningCenterImpactDetail } from 'app/services/LearningCenterApi'

const LearnImpactDetailListScreen = props => {
  const { navigation, route } = props

  const [loading, setLoading] = useState(false)
  const [impactDetail, setImpactDetail] = useState([])
  const {
    util: { filterOnImpactDetail },
  } = useContext(Context)

  const { key, title } = route.params
  const type = key
  const lowerCaseTitle = title.charAt(0).toLowerCase() + title.substring(1)
  const detailCopy = detailCopyForImpactItem(title)

  useEffect(() => {
    fetchImpactResults()
  }, [filterOnImpactDetail])

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: title,
      headerRight: () => <InfoButton {...props} />,
    })
  }, [navigation])

  const fetchImpactResults = async () => {
    try {
      setLoading(true)
      let filterData = {}
      if (!_.isEqual(filterOnImpactDetail, initialFilterState)) {
        filterData = {
          ...filterOnImpactDetail,
          cannabinoids_type: filterOnImpactDetail.cannabinoid,
          cannabinoid: undefined,
        }
      } else {
        filterData = {
          ...initialFilterState,
          cannabinoid: undefined,
        }
      }
      const params = {
        ...filterData,
        scope: 'myself',
        type: type,
      }
      const response = await learningCenterImpactDetail(params)
      setImpactDetail(response.data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const renderSectionHeader = title => {
    return <Text style={styles.prompt}>{title}</Text>
  }

  const renderResults = () => {
    return (
      impactDetail.rating_graph && (
        <View style={styles.rating}>
          {/* <Text style={styles.title} testID="your-average-rating">
            Your average rating {impactDetail.avg_ratings.toFixed(1) || 0}
          </Text> */}
          <Text style={styles.question} testID="impact-experience">
            How {lowerCaseTitle} impacts your experience:
          </Text>
          {impactDetail.rating_graph
            .filter(rating => rating.score > 0 && rating.name != 'No Answer')
            .map((rating, index) => {
              return (
                <LearnImpactDetailListCell
                  key={`${index}`}
                  testID="impact-details-cell"
                  index={index}
                  {...rating}
                />
              )
            })}
        </View>
      )
    )
  }

  const renderSideEffects = () => {
    const side_effect_graph =
      impactDetail.side_effect_graph &&
      impactDetail.side_effect_graph.filter(
        sideEffect => sideEffect.key != undefined && sideEffect.ratio > 0,
      )

    return (
      side_effect_graph && (
        <View style={{ marginBottom: 20 }}>
          <Text style={[styles.title, { marginLeft: 35, marginTop: 16 }]}>Your side effects</Text>
          {side_effect_graph.length ? (
            side_effect_graph.map((sideEffect, index) => {
              const Icon = sideEffectIcon(sideEffect.key)

              return (
                <View key={`${index}`} style={styles.sideEffect}>
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      height: 50,
                    }}
                    testID="side-effect-card"
                    onPress={() => {
                      sideEffect.expand = !sideEffect.expand
                      setImpactDetail({ ...impactDetail })
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={styles.icon}>
                        <Icon scale={0.67} fill={'#12162d'} />
                      </View>
                      <Text style={{ marginLeft: 12 }}>
                        <Text style={styles.title}>
                          {sideEffect.name == 'No' ? 'No Side Effects' : sideEffect.name}
                        </Text>
                        {/* <Text style={{ color: '#5E5F71' }}> reported </Text>
                        <Text style={styles.title}>{(sideEffect.ratio * 100).toFixed(1)}%</Text> */}
                      </Text>
                    </View>
                    {sideEffect.expand ? <ArrowUpIcon /> : <ArrowDownIcon />}
                  </TouchableOpacity>
                  {sideEffect.expand && (
                    <View style={{ marginBottom: 20 }}>
                      <Text
                        style={[styles.question, { marginBottom: 12, marginTop: -10 }]}
                        testID="impact-side-effect"
                      >
                        How {lowerCaseTitle} impacts your{' '}
                        {sideEffect.name == 'No' ? 'No Side Effects' : sideEffect.name}:
                      </Text>
                      <Line />
                      {sideEffect.items
                        .filter(
                          item =>
                            item.ratio > 0 && item.key != 'noAnswer' && item.total_reports > 0,
                        )
                        .map((item, index) => {
                          return <LearnImpactSideEffectCell key={index} index={index} {...item} />
                        })}
                    </View>
                  )}
                </View>
              )
            })
          ) : (
            <Text style={styles.noSideEffect} testID="no-side-effects">
              No side effects reported
            </Text>
          )}
        </View>
      )
    )
  }

  const goToSearchFilter = () => {
    props.navigation.navigate('ImpactDetailFilter')
  }

  const renderIndicator = () => {
    return (
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color="#000000" />
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      {detailCopy && renderSectionHeader(detailCopy)}
      <FilterButton
        testID="filter-button"
        style={styles.filter}
        fromScreen="impactDetail"
        goToSearchFilter={goToSearchFilter}
        label={'Filters'}
      />
      <ScrollView>
        {renderResults()}
        {renderSideEffects()}
      </ScrollView>
      {loading && renderIndicator()}
    </SafeAreaView>
  )
}

const InfoButton = props => {
  const { navigation, route } = props
  const { navigate } = navigation
  const { params } = route

  return (
    <TouchableOpacity
      style={{ marginRight: 16 }}
      onPress={() => {
        navigate('WhyAreYouAsking', { title: params ? params['title'] : '' })
      }}
    >
      <WarningIcon />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  prompt: {
    color: '#5E5F72',
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 16,
    paddingHorizontal: 16,
  },
  list: {
    flexGrow: 0,
    marginTop: 10,
    marginHorizontal: 16,
    borderRadius: 5,
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingBottom: 22,
  },
  sideEffect: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    borderRadius: 5,
    paddingHorizontal: 24,
    marginTop: 14,
  },
  rating: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    borderRadius: 5,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 20,
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 14,
    color: '#12162D',
  },
  filter: {
    marginLeft: 16,
    marginTop: 14,
    marginBottom: 12,
  },
  icon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  question: {
    color: '#5E5F72',
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 6,
    marginBottom: -5,
  },
  noSideEffect: {
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 11,
    marginLeft: 35,
  },
})

export default LearnImpactDetailListScreen
