import React, { useState, useContext, useEffect, useRef } from 'react'
import {
  FlatList,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Keyboard,
  AppState,
  Image,
  LogBox,
  Animated,
} from 'react-native'
import SafeAreaView from 'react-native-safe-area-view'
import algoliasearch from 'algoliasearch'
import {
  InstantSearch,
  connectRefinementList,
  connectStateResults,
  Configure,
} from 'react-instantsearch-native'
import { windowWidth, windowHeight, isAndroid } from 'app/constants/Layout'
import Config from 'react-native-config'
import DeviceInfo from 'react-native-device-info'
import NetInfo from '@react-native-community/netinfo'
import Modal from 'react-native-modal'
import { RESULTS } from 'react-native-permissions'
import { Context } from 'app/contexts/Context'
import FilterButton from 'app/components/FilterButton'
import { initialFilterState } from 'app/reducers/rootReducer'
import _ from 'lodash'
import { getSearchKeywords, setSearchKeywords, removeSearchKeywords } from '../utils/Storage'
import { MixpanelInstance } from '../../Analytics'
import InfiniteHits from 'app/components/algolia/InfiniteHits'
import SearchBox from 'app/components/algolia/SearchBox'
import SearchHistoryListCell from 'app/screens/search/SearchHistoryListCell'
import GoalTabView from 'app/components/GoalTabView'
import SortByGoalGuide from 'app/components/SortByGoalGuide'
import {
  setSortByGoalPromptShown,
  checkSortByGoalPromptShown,
  setKeywordRatingsModalShown,
  checkKeywordRatingsModalShown,
} from 'app/utils/Storage'
import EnableLocationModal from 'app/components/EnableLocationModal'
import { checkLocation } from 'app/utils/Location'
import FindCannabisIcon from 'app/assets/images/findCannabis.png'
import Indicator from 'app/components/Indicator'
import { cannabinoidsData } from 'app/constants/Data'
import ProductNotFoundLink from 'app/components/ProductNotFoundLink'
import { RatingsIcon, CloseModalIcon } from 'app/assets/Svg'
import { WifiOffIcon } from '../assets/Svg'
import { useIsFocused } from '@react-navigation/native'

const mixpanel = MixpanelInstance
const searchClient = algoliasearch('PA14RKSDRD', 'd75a02885ba6feb9961b877db774ac51')

const VirtualRefinementList = connectRefinementList(() => null)

const SearchScreen = props => {
  const [goalSelction, setGoalSelction] = useState(0)
  const [goalTab, setGoalTab] = useState([])
  const {
    util: { filterOnSearch, locationState },
    dispatch,
  } = useContext(Context)
  const [searchHistoryVisible, setSearchHistoryVisible] = useState(false)
  const [resultsHeaderVisible, setResultsHeaderVisible] = useState(true)
  const [searchState, setSearchState] = useState({})
  const [keywords, setKeywords] = useState([])
  const [currentKeyword, setCurrentKeyword] = useState('')
  const [searchKeyword, setSearchKeyword] = useState('')
  const [indicesName, setIndicesName] = useState(`${Config.PRODUCT_INDICES_PREFIX}_overall`)
  const [infiniteHitsType, setInfiniteHitsType] = useState('autoSuggestProduct')
  const [keyboardHeight, setKeyboardHeight] = useState(0)
  const [showKeyboard, setShowKeyboard] = useState(false)
  const [hasResults, setHasResults] = useState(false)
  const [facetFilters, setFacetFilters] = useState([])
  const [nbHits, setNbHits] = useState(0)
  const [sortByGoalGuideVisible, setSortByGoalGuideVisible] = useState(false)
  const [marginTopForSortByGoalPrompt, setMarginTopForSortByGoalPrompt] = useState(0)
  const [enableLocationModalVisible, setEnableLocationModalVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [ratingsModalVisible, setRatingsModalVisible] = useState(false)
  const [isInternetConnected, setisInternetConnected] = useState(true)

  const refKeyboardDidShowListener = useRef()
  const refKeyboardWillHideListener = useRef()
  const refKeyboardDidHideListener = useRef()
  const transformAnim = useRef(new Animated.Value(-500)).current

  const { navigation } = props
  const Focused = useIsFocused()

  const StateResults = ({ searchResults, isSearchStalled }) => {
    setHasResults(searchResults && searchResults.nbHits !== 0)
    setNbHits((searchResults && searchResults.nbHits) || 0)
    setLoading(isSearchStalled)

    return null
  }

  const CustomStateResults = connectStateResults(StateResults)

  useEffect(() => {
    LogBox.ignoreAllLogs()
    mixpanel.track('HomeSearch')

    refKeyboardDidShowListener.current = Keyboard.addListener('keyboardDidShow', e => {
      setShowKeyboard(true)
      setKeyboardHeight(e.endCoordinates.height)
    })
    refKeyboardWillHideListener.current = Keyboard.addListener('keyboardWillHide', () => {
      setShowKeyboard(false)
    })

    if (isAndroid) {
      refKeyboardDidHideListener.current = Keyboard.addListener('keyboardDidHide', () => {
        setShowKeyboard(false)
      })
    }

    const subscription = AppState.addEventListener('change', handleAppStateChange)

    checkPermssion()
    fetchHistoryKeyword()
    resetFilter()

    return () => {
      refKeyboardDidShowListener.current.remove()
      refKeyboardWillHideListener.current.remove()
      if (isAndroid) {
        refKeyboardDidHideListener.current.remove()
      }

      subscription.remove()
    }
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      checkPermssion()
    })

    return unsubscribe
  }, [navigation])

  useEffect(() => {
    updateIndicesName()
    setFilterConditions()
    setSearchKeyword(currentKeyword)
    updateInfiniteHitsType(false)
  }, [goalSelction])

  useEffect(() => {
    updateIndicesName()
    setFilterConditions()
    setGoalTab(
      _.map(filterOnSearch.goal, (item, index) => {
        return { value: index, name: item }
      }),
    )
    showSortByGoalView(filterOnSearch.goal.length > 1)
    setGoalSelction(0)
    if (filterOnSearch.goal.length > 0) {
      showRatingsModal()
    }
  }, [filterOnSearch])

  useEffect(() => {
    setFilterConditions()
  }, [locationState])

  useEffect(() => {
    setTimeout(() => {
      setisInternetConnected(true)
    }, 4000)
  }, [isInternetConnected])

  const showRatingsModal = async () => {
    const isRatingsModalShown = await checkKeywordRatingsModalShown()
    setRatingsModalVisible(!isRatingsModalShown)
  }

  const resetFilter = () => {
    dispatch({
      type: 'SET_FILTER',
      payload: {
        data: {
          ...initialFilterState,
          location_state: filterOnSearch.location_state,
        },
      },
    })
  }

  const handleAppStateChange = async nextAppState => {
    if (nextAppState == 'active') {
      await checkPermssion()
    }
  }

  const showSortByGoalView = async isMultiGoal => {
    const isSortByGoalPromptShown = await checkSortByGoalPromptShown()
    isMultiGoal && setSortByGoalGuideVisible(!isSortByGoalPromptShown)
  }

  const setFilterConditions = () => {
    const goal = filterOnSearch.goal || []
    const type =
      (filterOnSearch.product_type &&
        _.filter(filterOnSearch.product_type.type, item => {
          return item != 'dontknow'
        })) ||
      []
    const specific = (filterOnSearch.product_type && filterOnSearch.product_type.specific) || []
    const cannabinoid =
      _.filter(filterOnSearch.cannabinoid, item => {
        return item != 'dontknow'
      }) || []

    const location_state = locationState == 'ALL' ? '' : locationState

    var filter = [
      _.map(goal, item => {
        return `reported_goals:${item}`
      }),
      _.map(type, item => {
        return `category:${item}`
      }),
      _.map(specific, item => {
        return `specific_type:${item}`
      }),
      _.map(cannabinoid, item => {
        return `cannabinoid:${cannabinoidsData[item]}`
      }),
      ...(location_state ? [`legal_states:${location_state}`] : []),
    ]
    setFacetFilters(filter)
  }

  const updateIndicesName = async () => {
    if (filterOnSearch.goal && filterOnSearch.goal.length > 0) {
      if (goalTab.length > 1) {
        setIndicesName(`${Config.PRODUCT_INDICES_PREFIX}_${filterOnSearch.goal[goalSelction]}`)
      } else {
        const firstGoal = _.first(filterOnSearch.goal)
        setIndicesName(`${Config.PRODUCT_INDICES_PREFIX}_${firstGoal}`)
      }
    } else {
      setIndicesName(`${Config.PRODUCT_INDICES_PREFIX}_overall`)
    }
  }

  const goToSearchFilter = () => {
    navigation.navigate('SearchFilter')
  }

  const onSubmitEditing = text => {
    if (text && text.replace(/\s/g, '').length) {
      getSearchKeywords().then(keywords => {
        let temp = keywords ? keywords : []
        temp.push(text)
        setSearchKeywords([...new Set(temp)])
      })
      trackSearchEvent(text)
    }
    setSearchKeyword(text)
    setCurrentKeyword(text)
    setResultsHeaderVisible(true)
    setSearchHistoryVisible(false)
    updateInfiniteHitsType(false)
  }

  const trackSearchEvent = searchterm => {
    mixpanel.track('ProductSearch', {
      searchterm: searchterm,
      productsreturned: nbHits,
    })
  }

  const updateInfiniteHitsType = isTyping => {
    setInfiniteHitsType(isTyping ? 'autoSuggestProduct' : 'product')
  }

  const root = {
    Root: View,
    props: {
      style: {
        flex: 1,
      },
    },
  }

  const onSearchStateChange = searchState => {
    setSearchState(searchState)
  }

  const clearAll = () => {
    removeSearchKeywords()
    fetchHistoryKeyword()
  }

  const fetchHistoryKeyword = () => {
    getSearchKeywords().then(keywords => {
      setKeywords(keywords ? keywords : [])
    })
  }

  const removeKeyword = text => {
    getSearchKeywords().then(keywords => {
      var temp = keywords ? keywords : []
      temp = temp.filter(item => item !== text)
      setSearchKeywords([...new Set(temp)])
      setKeywords(temp)
    })
  }

  const onChangeText = text => {
    setSearchHistoryVisible(text.length > 0 ? false : true)
    if (text.length > 0) {
      netInfoStatus()
    }
  }
  const netInfoStatus = () => {
    // Subscribe
    const unsubscribe = NetInfo.addEventListener(state => {
      setisInternetConnected(state.isConnected)
    })

    // Unsubscribe
    unsubscribe()
  }

  const cancel = () => {
    setSearchHistoryVisible(false)
    setResultsHeaderVisible(true)
    setSearchKeyword(currentKeyword)
    updateInfiniteHitsType(false)
  }

  const onFocus = text => {
    setSearchHistoryVisible(true)
    setResultsHeaderVisible(false)
    fetchHistoryKeyword()
    setSearchHistoryVisible(text.length > 0 ? false : true)
    updateInfiniteHitsType(true)
  }

  const clickHistoryCell = value => {
    Keyboard.dismiss()
    setSearchKeyword(value)
    setCurrentKeyword(value)
    setResultsHeaderVisible(true)
    setSearchHistoryVisible(false)
    updateInfiniteHitsType(false)
  }

  const sortByGoalPromptDissmiss = async () => {
    setSortByGoalGuideVisible(false)
    setSortByGoalPromptShown()
  }

  const measureSortByGoalView = event => {
    const layout = event.nativeEvent.layout
    const { height, y } = layout
    // setMarginTopForSortByGoalPrompt(y + height + (() ? 98 : 76))
    setMarginTopForSortByGoalPrompt(y + height + (DeviceInfo.hasNotch() ? 98 : 76))
    setSearchKeyword(currentKeyword)
  }

  const checkPermssion = async index => {
    if (index == 0) return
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
    props.navigation.navigate('Home')
  }

  const toNext = () => {
    setEnableLocationModalVisible(false)
  }

  const NoInternetPopupInner = () => {
    Keyboard.dismiss()

    const duration = 500

    useEffect(() => {
      Animated.sequence([
        Animated.timing(transformAnim, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
        }),
        Animated.delay(3000),
        Animated.timing(transformAnim, {
          toValue: -500,
          duration: duration,
          useNativeDriver: true,
        }),
      ]).start()
    }, [])

    return (
      <Animated.View
        style={[styles.animationContainer, { transform: [{ translateY: transformAnim }] }]}
      >
        <WifiOffIcon />
        <Text style={styles.oops}>Ooops!</Text>
        <Text style={styles.message}>No internet connection. Please check your settings.</Text>
      </Animated.View>
    )
  }

  const submitButtonOnclick = () => {
    dispatch({
      type: 'SET_DATA',
      payload: {
        fromScreen: 'home',
      },
    })
    mixpanel.track('SubmitReport')
    navigation.navigate('ReportStart', { source: 'search' })
  }

  const onKeywordSearch = () => {
    dispatch({
      type: 'SET_DATA',
      payload: {
        fromScreen: 'search',
      },
    })
    mixpanel.track('HomeSearch')
    navigation.navigate('Search')
  }

  const renderSortBar = () => {
    return (
      <View style={styles.sortRow}>
        <FilterButton fromScreen="search" goToSearchFilter={goToSearchFilter} label={'Filters'} />
        {nbHits > 0 && (
          <Text style={styles.resultTitle}>
            {nbHits} {nbHits > 0 ? 'Products' : 'Product'}
          </Text>
        )}
      </View>
    )
  }

  const renderGoalSectionView = () => {
    return (
      <View
        style={styles.goalTabViewContainer}
        onLayout={event => {
          measureSortByGoalView(event)
        }}
      >
        <Text style={styles.sortBy}>Sort by</Text>
        <GoalTabView
          goalTab={goalTab}
          goalSelction={goalSelction}
          onSelect={index => setGoalSelction(index)}
        />
      </View>
    )
  }

  const renderResults = () => {
    return (
      <View style={styles.results}>
        {resultsHeaderVisible && (
          <View style={styles.resultsHeader}>
            {renderSortBar()}
            {goalTab.length > 1 && renderGoalSectionView()}
          </View>
        )}
        {hasResults ? (
          <InfiniteHits type={infiniteHitsType} screen="search" />
        ) : !resultsHeaderVisible ? (
          <InfiniteHits type={infiniteHitsType} screen="search" />
        ) : (
          renderEmptyStatusView()
        )}
      </View>
    )
  }

  const renderHistoryListHeader = () => (
    <View style={styles.historyHeader}>
      <Text style={styles.historyHeaderTitle}>Recent Searches</Text>
      <TouchableOpacity onPress={() => clearAll()}>
        <Text style={styles.clearAll}>Clear all</Text>
      </TouchableOpacity>
      <View style={styles.separator} />
    </View>
  )

  const renderEmptyStatusView = () => {
    return (
      <View style={styles.emptyStatusView}>
        <Image source={FindCannabisIcon} style={styles.findCannabis} />
        <Text style={styles.notFound}>{'No Products Found'}</Text>
        <Text style={styles.tryAgain}>
          {'No products found matching those criteria.\nPlease try again.'}
        </Text>
      </View>
    )
  }

  return (
    <SafeAreaView forceInset={{ top: 'always', bottom: 'never' }} style={[styles.container]}>
      <View style={[styles.container]}>
        <InstantSearch
          searchClient={searchClient}
          indexName={indicesName}
          root={root}
          searchState={searchState}
          onSearchStateChange={onSearchStateChange}
        >
          <VirtualRefinementList attribute="name" />
          <SearchBox
            showLoadingIndicator
            keyword={searchKeyword}
            onFocus={onFocus}
            cancel={cancel}
            onChangeText={onChangeText}
            onSubmitEditing={onSubmitEditing}
          />
          <View
            style={[
              styles.avoidKeyboardView,
              // showKeyboard && {
              //   bottom: DeviceInfo.hasNotch() ? keyboardHeight - 34 : keyboardHeight,
              //   minHeight: isAndroid ? windowHeight - 78 - keyboardHeight : undefined,
              // },
            ]}
          >
            {searchHistoryVisible ? (
              keywords.length > 0 ? (
                <FlatList
                  keyboardShouldPersistTaps="always"
                  data={_.reverse(_.map(keywords, _.clone))}
                  keyExtractor={(_, index) => 'key' + index}
                  renderItem={({ item, index }) => (
                    <SearchHistoryListCell
                      key={index}
                      onPress={() => clickHistoryCell(item)}
                      value={item}
                      remove={() => removeKeyword(item)}
                    />
                  )}
                  ListHeaderComponent={renderHistoryListHeader}
                />
              ) : (
                <>
                  <View style={styles.container}>
                    <Text style={styles.emptyPrompt}>
                      You can search for products, brands, strains, and flavors.
                    </Text>
                  </View>
                  <View style={styles.bottom}>
                    <ProductNotFoundLink {...props} screen="search" />
                  </View>
                </>
              )
            ) : (
              !loading && renderResults()
            )}
          </View>
          <CustomStateResults />
          <Configure facetFilters={facetFilters} />
        </InstantSearch>
        {sortByGoalGuideVisible && marginTopForSortByGoalPrompt > 0 && (
          <SortByGoalGuide
            top={marginTopForSortByGoalPrompt}
            onPress={() => sortByGoalPromptDissmiss()}
          />
        )}
        {/* {enableLocationModalVisible && (
          <EnableLocationModal toNext={() => toNext()} notNow={() => notNow()} />
        )} */}
        {Focused == true && locationState === undefined && (
          <EnableLocationModal toNext={() => toNext()} notNow={() => notNow()} />
        )}
        {loading && <Indicator style={{ marginTop: 100 }} />}
        <Modal isVisible={ratingsModalVisible} backdropOpacity={0.5}>
          <View style={[styles.modal, { width: windowWidth - 50 }]}>
            <RatingsIcon />
            <Text style={styles.modalTitle}>Our Ratings</Text>
            <Text style={styles.modalSubTitle}>
              {/*eslint-disable max-len*/}
              Jointly ratings are 100% generated by unbiased authentic user experiences, and are
              closely monitored and protected from manipulation.
            </Text>
            <TouchableOpacity
              style={styles.close}
              onPress={() => {
                setKeywordRatingsModalShown(), setRatingsModalVisible(false)
              }}
            >
              <CloseModalIcon />
            </TouchableOpacity>
          </View>
        </Modal>
      </View>
      {!isInternetConnected && <NoInternetPopupInner />}
    </SafeAreaView>
  )
}

export default SearchScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  results: {
    flex: 1,
    backgroundColor: '#F3F5F9',
    // marginBottom: DeviceInfo.hasNotch() ? 34 : 0,
  },
  resultsHeader: {
    paddingVertical: 14,
  },
  sortRow: {
    width: windowWidth,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterButton: {
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00000019',
    borderRadius: 5,
    paddingHorizontal: 8,
    marginRight: 8,
  },
  historyHeader: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  historyHeaderTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 14,
    lineHeight: 27,
    marginLeft: 0,
  },
  clearAll: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 14,
    lineHeight: 17,
    color: '#832EA1',
  },
  separator: {
    height: 1,
    backgroundColor: '#EDEDED',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  avoidKeyboardView: {
    backgroundColor: '#F3F5F9',
    position: 'absolute',
    top: isAndroid ? 64 : 54,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'stretch',
    flexDirection: 'column',
    minHeight: isAndroid ? windowHeight - 78 : undefined,
  },
  emptyPrompt: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 21,
    color: '#5E5F72',
    textAlign: 'center',
  },
  goalTabViewContainer: {
    flexDirection: 'row',
    marginTop: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  sortBy: {
    color: '#12162D',
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Quicksand-Medium',
    marginRight: 10,
  },
  emptyStatusView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFound: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    lineHeight: 28,
    color: '#12162D',
  },
  findCannabis: {
    resizeMode: 'contain',
    marginBottom: 30,
  },
  tryAgain: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 15,
    color: '#5E5F72',
    paddingHorizontal: 37,
    textAlign: 'center',
  },
  resultTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 14,
    color: '#12162D',
    marginLeft: 6,
  },
  bottom: {
    // marginBottom: 34
  },
  modal: {
    height: 400,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
    paddingTop: 80,
  },
  modalTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    lineHeight: 28,
    color: '#12162D',
    marginTop: 30,
  },
  modalSubTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    lineHeight: 20,
    color: '#5E5F72',
    marginTop: 10,
    paddingHorizontal: 16,
    textAlign: 'center',
  },
  close: {
    position: 'absolute',
    width: 28,
    height: 28,
    top: 10,
    right: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animationContainer: {
    position: 'absolute',
    height: DeviceInfo.hasNotch() ? 150 : 120,
    width: windowWidth,
    backgroundColor: 'red',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  oops: {
    textAlign: 'center',
    color: 'white',
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 16,
    paddingTop: 10,
    lineHeight: 20,
  },
  message: {
    textAlign: 'center',
    color: 'white',
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    paddingVertical: 8,
    lineHeight: 20,
  },
  submitButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#7E2B9C',
    marginBottom: isAndroid ? 24 : undefined,
    position: isAndroid ? undefined : 'absolute',
    top: isAndroid ? undefined : -48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  adExperience: { marginTop: 34, fontSize: 12, color: '#12162D' },
})
