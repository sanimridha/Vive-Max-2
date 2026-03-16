import React, { useState, useContext, useEffect, useRef } from 'react'
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Keyboard,
  AppState,
  LogBox,
} from 'react-native'
import DeviceInfo from 'react-native-device-info'
import { InstantSearch, connectRefinementList, Configure } from 'react-instantsearch-native'
import { RESULTS } from 'react-native-permissions'
import Config from 'react-native-config'
import SafeAreaView from 'react-native-safe-area-view'
import algoliasearch from 'algoliasearch'
import _ from 'lodash'
import ProductNotFoundLink from '../../components/ProductNotFoundLink'
import ProgressBar from '../../components/ProgressBar'
import BottomGradient from '../../components/BottomGradient'
import { SearchBarLeftIcon, NavigatorBackIcon } from 'app/assets/Svg'
import RecentlySubmitCell from 'app/components/cell/RecentlySubmitCell'
import { Context } from 'app/contexts/Context'
import { isBanned } from 'app/utils/Validation'
import InfiniteHits from 'app/components/algolia/InfiniteHits'
import SearchBox from 'app/components/algolia/SearchBox'
import SearchHistoryListCell from 'app/screens/search/SearchHistoryListCell'
import { getSearchKeywords, setSearchKeywords, removeSearchKeywords } from 'app/utils/Storage'
import EnableLocationModal from 'app/components/EnableLocationModal'
import { checkLocation } from 'app/utils/Location'
import { windowHeight, isAndroid } from 'app/constants/Layout'
import { getReportLatestProductApi, getUnratedProductApi } from '../../services/ReportApi'
import { StatusBarHeight } from '../../constants/Layout'
import { useIsFocused } from '@react-navigation/native'

const searchClient = algoliasearch('PA14RKSDRD', 'd75a02885ba6feb9961b877db774ac51')
const VirtualRefinementList = connectRefinementList(() => null)

const ReportSearchProductScreen = props => {
  const [products, setProducts] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [searchState, setSearchState] = useState({})
  const [keyboardHeight, setKeyboardHeight] = useState(0)
  const [showKeyboard, setShowKeyboard] = useState(false)
  const [searchHistoryVisible, setSearchHistoryVisible] = useState(false)
  const [keywords, setKeywords] = useState([])
  const [searchKeyword, setSearchKeyword] = useState('')
  const [facetFilters, setFacetFilters] = useState([])
  const [enableLocationModalVisible, setEnableLocationModalVisible] = useState(false)
  const [unratedProducts, setUnratedProducts] = useState([])

  const {
    util: { filterOnSearch, locationState },
    dispatch,
  } = useContext(Context)
  const paddingTop = DeviceInfo.hasNotch() ? 44 : 20
  const refKeyboardDidShowListener = useRef()
  const refKeyboardWillHideListener = useRef()
  const refKeyboardDidHideListener = useRef()

  const Focused = useIsFocused()

  useEffect(() => {
    checkPermssion()
    LogBox.ignoreAllLogs()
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

    return () => {
      refKeyboardDidShowListener.current.remove()
      refKeyboardWillHideListener.current.remove()
      if (isAndroid) {
        refKeyboardDidHideListener.current.remove()
      }
    }
  }, [])

  useEffect(() => {
    fetchHistoryKeyword()
    fetchRecentlySubmittedProducts()
    setFilterConditions()
    fetchUnratedProducts()
  }, [])

  useEffect(() => {
    setFilterConditions()
  }, [filterOnSearch])

  useEffect(() => {
    setFilterConditions()
  }, [locationState])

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

  const checkPermssion = async () => {
    try {
      const result = await checkLocation()
      const visible = result != RESULTS.GRANTED
      setEnableLocationModalVisible(visible)

      return visible
    } catch (error) {
      console.log(error)
    }
  }

  const setFilterConditions = () => {
    const location_state = filterOnSearch.location_state || locationState || ''
    const _location_state = location_state == 'ALL' ? '' : location_state
    setFacetFilters([`legal_states:${_location_state}`])
  }

  const fetchRecentlySubmittedProducts = async () => {
    try {
      const response = await getReportLatestProductApi()
      setProducts(response.data)
    } catch (error) {
      console.log(error)
      if (isBanned(error.response, props, dispatch)) return
    }
  }

  const fetchUnratedProducts = async () => {
    try {
      const response = await getUnratedProductApi()
      setUnratedProducts(response.data)
    } catch (error) {
      console.log(error)
      if (isBanned(error.response, props, dispatch)) return
    }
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
  }

  const cancel = () => {
    setIsSearching(false)
  }

  const onFocus = text => {
    setSearchHistoryVisible(true)
    fetchHistoryKeyword()
    setSearchHistoryVisible(text.length > 0 ? false : true)
  }

  const clickHistoryCell = value => {
    Keyboard.dismiss()
    setSearchKeyword(value)
    setSearchHistoryVisible(false)
  }

  const onSubmitEditing = text => {
    if (text && text.replace(/\s/g, '').length) {
      getSearchKeywords().then(keywords => {
        let temp = keywords ? keywords : []
        temp.push(text)
        setSearchKeywords([...new Set(temp)])
      })
    }
    setSearchKeyword(text)
    setSearchHistoryVisible(false)
  }

  const renderSearchButton = () => {
    return (
      <View>
        <Text style={styles.title}>Select your product:</Text>
        <TouchableOpacity style={styles.searchBar} onPress={() => onClickSearch()}>
          <SearchBarLeftIcon />
          <Text style={styles.search}>Search</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const renderUnratedProductListHeader = () => {
    return (
      <View style={styles.historyHeader}>
        <Text style={styles.historyHeaderTitle}>My Unrated Products</Text>
        <View style={styles.separator} />
      </View>
    )
  }

  const renderRecentSubmitListHeader = () => {
    return (
      <View style={styles.historyHeader}>
        <Text style={styles.historyHeaderTitle}>Recent</Text>
        <View style={styles.separator} />
      </View>
    )
  }

  const navigaionBar = () => {
    return (
      <View style={[styles.nav, { paddingTop: paddingTop }]}>
        <Text style={[styles.navTitle, { top: paddingTop }]}>{'Add an Experience'}</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => props.navigation.pop()}>
          <NavigatorBackIcon />
        </TouchableOpacity>
      </View>
    )
  }

  const onClickSearch = () => {
    setIsSearching(true)
    setSearchHistoryVisible(true)
  }

  const notNow = () => {
    setEnableLocationModalVisible(false)
    props.navigation.navigate('Home')
  }

  const toNext = () => {
    setEnableLocationModalVisible(false)
  }

  const renderRecentSubmit = () => (
    <>
      {navigaionBar()}
      <ProgressBar progress={2 / 13} />
      <View style={styles.container}>
        {renderSearchButton()}

        {unratedProducts.length > 0 && (
          <>
            {renderUnratedProductListHeader()}
            <FlatList
              data={unratedProducts}
              keyExtractor={(_, index) => 'key' + index}
              renderItem={({ item }) => <RecentlySubmitCell listType="unrated" {...item} />}
            />
          </>
        )}

        {products.length > 0 && (
          <>
            {renderRecentSubmitListHeader()}
            <FlatList
              data={products}
              keyExtractor={(_, index) => 'key' + index}
              renderItem={({ item }) => <RecentlySubmitCell {...item} />}
            />
          </>
        )}
      </View>
      {/* <BottomGradient> */}
      <ProductNotFoundLink screen="report" />
      {/* </BottomGradient> */}
      {Focused == true && locationState === undefined && (
        <EnableLocationModal toNext={() => toNext()} notNow={() => notNow()} />
      )}
    </>
  )

  const renderHistoryListHeader = () => (
    <View style={styles.historyHeader}>
      <Text style={styles.historyHeaderTitle}>Recent Searches</Text>
      <TouchableOpacity onPress={() => clearAll()}>
        <Text style={styles.clearAll}>Clear all</Text>
      </TouchableOpacity>
      <View style={styles.separator} />
    </View>
  )

  const renderResults = () => {
    return (
      <View style={styles.results}>
        <InfiniteHits type={'autoSuggestSubmitReportProduct'} screen="report" />
      </View>
    )
  }

  return (
    <SafeAreaView
      style={[styles.baseView, { backgroundColor: isSearching ? 'white' : '#F3F5F9' }]}
      forceInset={{
        top: isSearching ? 'always' : 'never',
        bottom: 'always',
      }}
    >
      {isSearching ? (
        <InstantSearch
          searchClient={searchClient}
          indexName={`${Config.PRODUCT_INDICES_PREFIX}_overall`}
          root={root}
          searchState={searchState}
          onSearchStateChange={onSearchStateChange}
        >
          <VirtualRefinementList attribute="name" />
          <SearchBox
            keyword={searchKeyword}
            onFocus={onFocus}
            cancel={cancel}
            onChangeText={onChangeText}
            onSubmitEditing={onSubmitEditing}
            hideCancelWhenSubmit={false}
          />
          <View
            style={[
              styles.avoidKeyboardView,
              showKeyboard && {
                bottom: DeviceInfo.hasNotch() ? keyboardHeight - 34 : keyboardHeight,
                minHeight: isAndroid ? windowHeight - 78 - keyboardHeight : undefined,
              },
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
                  {/* <BottomGradient> */}
                  <ProductNotFoundLink {...props} screen="report" />
                  {/* </BottomGradient> */}
                </>
              )
            ) : (
              renderResults()
            )}
          </View>
          <Configure facetFilters={facetFilters} />
        </InstantSearch>
      ) : (
        renderRecentSubmit()
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  baseView: {
    flex: 1,
  },
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  results: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  title: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#12162D',
    marginHorizontal: 14,
    marginTop: 30,
  },
  searchBar: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    height: 44,
    marginHorizontal: 14,
    paddingHorizontal: 14,
    marginTop: 8,
  },
  search: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    lineHeight: 16,
    color: '#12162D',
    opacity: 0.4,
    marginLeft: 8,
    marginTop: 3,
  },
  historyHeader: {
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
  separator: {
    height: 1,
    backgroundColor: '#EDEDED',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  nav: {
    backgroundColor: '#F3F5F9',
    borderBottomWidth: 1,
    borderBottomColor: '#EDEDED',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  backButton: {
    width: 60,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  navTitle: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    right: 0,
    lineHeight: 44,
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
    textAlign: 'center',
  },
  clearAll: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 14,
    lineHeight: 17,
    color: '#832EA1',
  },
  emptyPrompt: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 21,
    color: '#5E5F72',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  avoidKeyboardView: {
    backgroundColor: '#F3F5F9',
    position: 'absolute',
    top: DeviceInfo.hasNotch() ? StatusBarHeight + 54 : isAndroid ? 64 : 54,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'stretch',
    flexDirection: 'column',
    minHeight: isAndroid ? windowHeight - 78 : undefined,
  },
  searchFooter: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
})

export default ReportSearchProductScreen
