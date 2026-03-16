import React, { useState, useEffect, useContext, useRef } from 'react'
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import TabView from '../../components/TabView'
import ProductListCell from 'app/components/cell/ProductListCell'
import FilterButton from 'app/components/FilterButton'
import { Context } from 'app/contexts/Context'
import _ from 'lodash'
import { initialFilterState } from 'app/reducers/rootReducer'
import Button from 'app/components/Button'
import { CommonStyles } from 'app/assets/Styles'
import {
  setMyRatingsPromptShown,
  checkMyRatingsPromptShown,
  setDefaultFilterShown,
  checkDefaultFilterShown,
} from 'app/utils/Storage'
import { MixpanelInstance } from '../../../Analytics'
import { limit } from 'app/constants/Data'
import LocationSelectButton from 'app/components/LocationSelectButton'
import { learningCenterRating } from 'app/services/LearningCenterApi'
import { getReportList } from 'app/services/ReportApi'
import { RESULTS } from 'react-native-permissions'
import { checkLocation } from '../../utils/Location'
import EnableLocationModal from '../../components/EnableLocationModal'
import { useIsFocused } from '@react-navigation/native'

const source = [
  {
    value: 0,
    name: 'My ratings',
  },
  {
    value: 1,
    name: 'People like me',
  },
  {
    value: 2,
    name: 'Everyone',
  },
]
let defaultGoals = []

const LearnRatingsDetailScreen = props => {
  const [dialogVisible, setDialogVisible] = useState(false)
  const [myRatings, setMyRatings] = useState([])
  const [peopleLikeMe, setPeopleLikeMe] = useState([])
  const [everyone, setEveryone] = useState([])
  const [myRatingsCount, setMyRatingsCount] = useState(0)
  const [peopleLikeMeCount, setPeopleLikeMeCount] = useState(0)
  const [everyoneCount, setEveryoneCount] = useState(0)
  const [enableLocationModalVisible, setEnableLocationModalVisible] = useState(null)

  const {
    user,
    util: { filterOnRatingsDetail, locationState },
    dispatch,
  } = useContext(Context)
  const isSignedInUser = !!user.id

  const mixpanel = MixpanelInstance
  const { navigation } = props
  const isFocused = useIsFocused()

  const [resultSelction, setResultSelection] = useState(isSignedInUser ? 0 : 2)
  const [loading, setLoading] = useState(false)
  const listView = useRef('listView')

  useEffect(() => {
    checkPermission()
  }, [])

  useEffect(() => {
    tabViewOnSelect(0)
    // setDefaultFilter()
  }, [])

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('focus', () => {
  // setDefaultFilter()
  // })
  // if (navigation.pop || navigation.goBack) {
  //   dispatch({
  //     type: 'SET_CURRENT_LOCATION',
  //     payload: {
  //       coordinates: undefined,
  //       location_state: undefined,
  //     },
  //   })
  //   resetAllFilter(defaultGoals)
  // }

  //   return unsubscribe
  // }, [navigation])

  useEffect(() => {
    fetchProducts()
  }, [filterOnRatingsDetail, locationState])

  useEffect(() => {
    fetchProducts()
    mixpanel.track('LC_ViewResult', {
      ratingtype: source[resultSelction].name,
    })
  }, [resultSelction])

  const checkPermission = async () => {
    try {
      const result = await checkLocation()
      const visible = result != RESULTS.GRANTED //returns true initially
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
  }

  const fetchProducts = async infinite => {
    try {
      setLoading(true)
      let filterData = {}
      if (!_.isEqual(filterOnRatingsDetail, initialFilterState)) {
        filterData = {
          ...filterOnRatingsDetail,
          cannabinoids_type: filterOnRatingsDetail.cannabinoid,
          cannabinoid: undefined,
        }
      }
      const params = {
        skip: infinite ? skipNumber() : 0,
        limit: limit,
        ...filterData,
        location_state: locationState == 'ALL' ? undefined : locationState,
        scope: currentScope(),
      }
      console.log('____learnRatingsDetailScreen.js', params)
      const response = await learningCenterRating(locationState ? params : null)

      if (infinite) {
        setMyRatings([...myRatings, ..._.get(response, 'data.my', [])])
        setPeopleLikeMe([...peopleLikeMe, ..._.get(response, 'data.people_like_me', [])])
        setEveryone([...everyone, ..._.get(response, 'data.everyone', [])])
      } else {
        setMyRatings(_.get(response, 'data.my', []))
        setPeopleLikeMe(_.get(response, 'data.people_like_me', []))
        setEveryone(_.get(response, 'data.everyone', []))
      }

      setMyRatingsCount(_.get(response, 'data.count.my', 0))
      setPeopleLikeMeCount(_.get(response, 'data.count.people_like_me', 0))
      setEveryoneCount(_.get(response, 'data.count.everyone', 0))

      setLoading(false)
      !infinite && listView.current.scrollToOffset({ x: 0, y: 0, animated: false })
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const currentScope = () => {
    switch (resultSelction) {
      case 0:
        return 'my'
      case 1:
        return 'people_like_me'
      case 2:
        return 'everyone'
      default:
        return 'all'
    }
  }

  const skipNumber = () => {
    switch (resultSelction) {
      case 0:
        return myRatings.length
      case 1:
        return peopleLikeMe.length
      case 2:
        return everyone.length
      default:
        return 0
    }
  }

  const renderTabView = () => {
    if (isSignedInUser) {
      return (
        <View style={styles.tabContainer}>
          <TabView
            testID="tab-view"
            source={source}
            value={resultSelction}
            onSelect={newValue => tabViewOnSelect(newValue)}
          />
        </View>
      )
    }

    return <View style={{ marginTop: 14 }} />
  }

  const renderResults = () => {
    const dataOptions = [myRatings, peopleLikeMe, everyone]

    return (
      <FlatList
        testID={`product-list-${resultSelction}`}
        ref={listView}
        style={styles.list}
        onEndReached={onEndReached}
        data={dataOptions[resultSelction]}
        keyExtractor={(_, index) => 'key' + index}
        renderItem={({ item, index }) => (
          <ProductListCell
            testID={`product-list-cell-${index}`}
            key={index}
            filter={filterOnRatingsDetail}
            onPress={() => props.navigation.push('ProductDetail', { productId: item.id })}
            {...item}
            displayFavorite={!!user.id}
          />
        )}
      />
    )
  }

  const onEndReached = () => {
    if (
      !loading &&
      ((myRatingsCount != myRatings.length && resultSelction == 0) ||
        (peopleLikeMeCount != peopleLikeMe.length && resultSelction == 1) ||
        (everyoneCount != everyone.length && resultSelction == 2))
    ) {
      fetchProducts(true)
    }
  }

  const renderPrompt = () => {
    return (
      <View style={styles.dialog}>
        <Text testID="matching-people" style={styles.dialogTitle}>
          {'See ratings for people matching your sex, age, and weight.'}
        </Text>
        <TouchableOpacity testID="remove-prompt" onPress={() => ratingsPromptDismissClicked()}>
          <Text style={styles.dismiss}>Dismiss</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const ratingsPromptDismissClicked = async () => {
    setDialogVisible(false)
    await setMyRatingsPromptShown()
  }

  const tabViewOnSelect = async newValue => {
    const isMyRatingsPromptShown = await checkMyRatingsPromptShown()
    setResultSelection(newValue)
    newValue == 1 && !isMyRatingsPromptShown ? setDialogVisible(true) : setDialogVisible(false)
  }

  const goToSearchFilter = () => {
    mixpanel.track('LC_Filters', { flowtype: 'view' })
    props.navigation.navigate('RatingsDetailFilter')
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
        <ActivityIndicator testID="activity-indicator" size="large" color="#000000" />
      </View>
    )
  }

  const renderNoResults = () => {
    const NoResults = () => (
      <View
        style={{
          position: 'absolute',
          top: 100,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text testID="nothing-to-see" style={styles.noResultTitle}>
          Nothing to see here
        </Text>
        <Text testID="products-not-rated" style={styles.noResultLabel}>
          {
            // eslint-disable-next-line max-len
            'It looks like you haven’t rated any products towards your selected goal(s).\n\nDon’t forget to create reports to optimize your cannabis wellness results.'
          }
        </Text>
      </View>
    )
    if (myRatings.length == 0 && resultSelction == 0) {
      if (!user.id || (user.id && (!user.jointly_rank || user.jointly_rank.report_count == 0))) {
        return <NoResults />
      } else {
        return <NoResults />
      }
    } else if (
      (peopleLikeMe.length == 0 && resultSelction == 1) ||
      (everyone.length == 0 && resultSelction == 2)
    ) {
      return <NoResults />
    }
  }

  const setDefaultFilter = async () => {
    if (
      resultSelction === 0 &&
      user.id &&
      user.jointly_rank &&
      user.jointly_rank.report_count > 0
    ) {
      const isDefaultFilterShown = await checkDefaultFilterShown()
      if (
        (isDefaultFilterShown && _.isEqual(filterOnRatingsDetail, initialFilterState)) ||
        !isDefaultFilterShown
      ) {
        await setDefaultFilterShown()

        const reportRes = await getReportList()

        const reportList = _.get(reportRes, 'data.report_list', [])
        const goalsCount = {}
        reportList.forEach(report => {
          const goals = _.get(report, 'goal.items', [])
          goals.forEach(goal => {
            if (goalsCount[goal]) {
              goalsCount[goal] += 1
            } else {
              goalsCount[goal] = 1
            }
          })
        })

        var sortableGoals = []
        for (var key in goalsCount) {
          sortableGoals.push([key, goalsCount[key]])
        }
        sortableGoals.sort((a, b) => {
          if (a[0] < b[0]) {
            return -1
          }
          if (a[0] > b[0]) {
            return 1
          }

          return 0
        })
        sortableGoals.sort((a, b) => {
          return b[1] - a[1]
        })

        defaultGoals = sortableGoals.slice(0, 3).map(goal => goal[0])

        resetAllFilter(defaultGoals)
      }
    }
  }
  const resetAllFilter = value => {
    dispatch({
      type: 'SET_RATINGS_DETAIL_FILTER',
      payload: {
        data: {
          ...initialFilterState,
          goal: value,
        },
      },
    })
  }

  return (
    <SafeAreaView style={styles.baseView}>
      {renderTabView()}
      {!loading && renderNoResults()}
      {dialogVisible ? renderPrompt() : <View />}
      <View style={styles.filterView}>
        {user.id && user.jointly_rank && user.jointly_rank.report_count > 0 && (
          <>
            <FilterButton
              testID="filter-button"
              style={styles.filterButton}
              fromScreen="ratingsDetail"
              goToSearchFilter={goToSearchFilter}
              label={'Filters'}
            />
            <LocationSelectButton
              testID="location-selection-button"
              fromScreen="ratingsDetail"
              markerPosition="left"
              hasBorder
            />
          </>
        )}
      </View>
      {renderResults()}
      {loading && renderIndicator()}
      {resultSelction == 0 &&
        (!user.id || (user.id && (!user.jointly_rank || user.jointly_rank.report_count == 0))) && (
          <Button
            testID="create-report-button"
            style={CommonStyles.button}
            onClick={() => {
              props.navigation.pop()
              props.navigation.navigate('ReportStart', {
                source: 'learningCenter',
              })
            }}
          >
            CREATE A REPORT
          </Button>
        )}
      {locationState == undefined && isFocused == true && (
        <EnableLocationModal
          testID="location-modal"
          toNext={() => toNext()}
          notNow={() => notNow()}
        />
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  baseView: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  prompt: {
    color: '#12162D',
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    lineHeight: 18,
    paddingHorizontal: 19,
    marginTop: 16,
  },
  tabContainer: {
    paddingVertical: 14,
  },
  list: {
    marginVertical: 12,
  },
  dismiss: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 13,
    lineHeight: 13,
    color: '#832EA1',
    marginTop: 8,
  },
  dialog: {
    flexDirection: 'column',
    backgroundColor: '#E8F1FF',
    borderWidth: 1,
    borderColor: '#C9DEFF',
    borderRadius: 5,
    padding: 16,
    marginHorizontal: 14,
    marginBottom: 14,
  },
  dialogTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 18,
    color: '#5E5F72',
  },
  filterButton: {
    marginTop: 0,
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
  filterView: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: 17,
  },
})

export default LearnRatingsDetailScreen
