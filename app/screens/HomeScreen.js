import React, { useContext, useEffect, useState } from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Alert,
  Linking,
  Image,
  ImageBackground,
} from 'react-native'
import SubmitReportIcon from 'app/assets/images/submit_report.png'
import FindProductIcon from 'app/assets/images/find_product.png'
import LearnIcon from 'app/assets/images/home_learn.png'
import { Context } from 'app/contexts/Context'
import UserHeader from 'app/screens/common/UserHeader'
import { RightArrow, JointlyIcon } from 'app/assets/Svg'
import { checkLocation } from 'app/utils/Location'
import { RESULTS } from 'react-native-permissions'
import {
  getUser,
  saveUser,
  setInCompleteYourProfileFlow,
  checkInCompleteYourProfileFlow,
  setTimeStampOfLastGetProfile,
  getTimeStampOfLastGetProfile,
} from 'app/utils/Storage'
import { MixpanelInstance } from '../../Analytics'
import DeepLinking from 'react-native-deep-linking'
import { isBanned } from 'app/utils/Validation'
import { initialFilterState } from 'app/reducers/rootReducer'
import _ from 'lodash'
import { expiredTime } from 'app/constants/Data'
import SafeAreaView from 'react-native-safe-area-view'
import { SearchIcon, FavoritesIcon, AddReportIcon } from 'app/assets/Svg'
import { isAndroid, windowHeight, windowWidth } from '../constants/Layout'
import { Geolocation, LocationOption } from 'app/utils/Geolocation'
import DeviceInfo from 'react-native-device-info'
import { getUserProfileApi, userLocationApi } from '../services/UserApi'
import {
  submitReportApi,
  getFavoriteProducts,
  getReportMonitor,
  getHomeData,
} from '../services/ReportApi'
import { PieChart, ProgressCircle } from 'react-native-svg-charts'
import {
  HomeIcon,
  HomeIconActive,
  JointlyIconPurple2,
  RightArrow2,
  RightArrow3,
  SearchIcon2,
  StomatchMitter,
} from '../assets/Svg'
import * as Progress from 'react-native-progress'
import FastImage from 'react-native-fast-image'
import UnlockInsights from '../components/UnlockInsights'
import CompleteOneExperience from '../assets/images/CompleteOneExperience.png'
import CompleteTwoExperience from '../assets/images/CompleteTwoExperience.png'
import CompleteThreeExperience from '../assets/images/CompleteThreeExperience.png'
import {
  learningCenterImpact,
  learningCenterImpactDetail,
  learningCenterRating,
} from '../services/LearningCenterApi'
import { useIsFocused } from '@react-navigation/native'
import { SvgXml } from 'react-native-svg'
import {
  CompanionFoods,
  DeviceUsed,
  emptyChartSvg,
  ExerciseType,
  HydrationLevel,
  QualityOfDiet,
  Setting,
  SleepNightBefore,
  StomatchStatus,
  TimeBetweenSessions,
  TimeOfDay,
  WhomeAreYouWith,
} from '../assets/svgs/goals/factors'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'
import MobMatchesButton from '../components/MobMatchesButton'

const mixpanel = MixpanelInstance
const data = [
  {
    title: 'Results Tracker',
    subTitle: 'View the progress of your experiences over time.',
    icon: SubmitReportIcon,
  },
  {
    title: 'Insights Explorer',
    subTitle: 'Learn how to optimize your cannabis experiences.',
    icon: FindProductIcon,
  },
  {
    title: 'Product Discovery',
    subTitle: 'Get matched with your best products.',
    icon: LearnIcon,
  },
]

const options = [
  {
    title: 'My Products',
    subTitle: 'Product Type',
    fieldName: 'Reduce Stress',
    value: '10',
  },
  {
    title: 'My Factors',
    subTitle: 'The Factor',
    fieldName: 'Device used',
    value: '95%',
  },
]

const HomeScreen = props => {
  const {
    dispatch,
    user,
    util: { goingScene, goingSceneWithParams, filterOnProduct, filterOnLearn, locationState },
  } = useContext(Context)
  const { navigation } = props
  const Focused = useIsFocused()

  const [totalReport, setTotalReport] = useState(0)
  const [totalRatings, setTotalRatings] = useState(0)
  const [mostPopularGoal, setMostPopularGoal] = useState([])
  const [PieData, setPieData] = useState([])
  const [impact, setImpact] = useState([])
  const [subFactor, setsubFactor] = useState([])
  const [bestProduct, setBestProduct] = useState([])
  const [chartDataSum, setchartDataSum] = useState(null)

  const [experienceValue, setexperienceValue] = useState(null)

  useEffect(() => {
    // checkCompleteYourProfile()
    DeepLinking.addScheme('jointly://')

    const listener = Linking.addEventListener('url', handleOpenURL)

    DeepLinking.addRoute('/product/detail/:id', response => {
      navigation.navigate('ProductDetail', { productId: response.id })
    })

    DeepLinking.addRoute('/brand/detail/:id', response => {
      navigation.push('BrandDetail', { brandId: response.id })
    })

    Linking.getInitialURL()
      .then(url => {
        if (url) {
          DeepLinking.evaluateUrl(url)
        }
      })
      .catch(err => console.error('An error occurred', err))

    return () => {
      listener.remove()
    }
  }, [])

  useEffect(() => {
    setInCompleteYourProfileFlow('false')
    uploadCurrentLocation()
    // Load the user from cache.
    getUser()
      .then(user => {
        if (user) {
          mixpanel.identify(user.id)
          mixpanel.getPeople().set({ $email: user.email })
          dispatch({
            type: 'SET_PROFILE',
            payload: user,
          })
          fetchFavoriteProducts()
          if (goingScene) {
            if (goingScene == 'ReportSuccess') {
              submitReport(goingSceneWithParams, goingScene)
            } else if (goingScene == 'ReportInitialSubmit') {
              submitReport(goingSceneWithParams, goingScene)
            } else {
              navigation.navigate(goingScene)
            }
          }
        }
        dispatch({
          type: 'SET_GOING_SCENE',
          payload: {
            data: null,
          },
        })
      })
      .catch(error => {
        console.log(error)
      })

    // Force get profile if need due to avator link will expire after 24h in BE
    getTimeStampOfLastGetProfile().then(timestamp => {
      if (timestamp) {
        let lastTimeStamp = parseInt(timestamp)
        let currentTimeStamp = parseInt(Math.round(new Date() / 1000))
        if (currentTimeStamp - lastTimeStamp >= expiredTime) {
          getProfileAndRecordTimestamp()
        }
      } else {
        getProfileAndRecordTimestamp()
      }
    })
  }, [])

  useEffect(() => {
    if (Focused == true) {
      fetchHomeData(7)
      fetchReprotMonitorData(7)
    }
  }, [Focused, locationState])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setInCompleteYourProfileFlow('false')
    })

    return unsubscribe
  }, [navigation])

  const getProfileAndRecordTimestamp = () => {
    getUserProfileApi()
      .then(response => {
        if (response.data) {
          saveUser(response.data)
          dispatch({
            type: 'SET_PROFILE',
            payload: response.data,
          })
          setTimeStampOfLastGetProfile()
        }
      })
      .catch(err => {
        if (isBanned(err.response, props, dispatch)) return
        console.log(err)
      })
  }

  const checkCompleteYourProfile = () => {
    checkInCompleteYourProfileFlow().then(status => {
      if (status) {
        Alert.alert(
          'Do you want to complete your profile?',
          '',
          [
            {
              text: 'Yes',
              onPress: () => {
                setInCompleteYourProfileFlow('true').then(() => {
                  navigation.navigate('CreateProfileStepOne')
                })
              },
            },
            {
              text: 'No',
              onPress: () => {
                setInCompleteYourProfileFlow('false')
              },
            },
          ],
          { cancelable: false },
        )
      }
    })
  }
  const fetchReprotMonitorData = async days => {
    try {
      const response = await getReportMonitor({ params: { days: days } })
      const data = response.data
      {
        /* eslint-disable */
      }
      setTotalRatings((data?.avg_rates[0]?.avg_score).toFixed(1) || 0)
      {
        /* eslint-enable */
      }
    } catch (error) {
      if (isBanned(error.response, props, dispatch)) return
    }
  }

  const fetchHomeData = async days => {
    try {
      // setLoading(true)

      const response = await getHomeData({ params: { days: days } })
      const data = response?.data
      const chartData = response?.data.rating_percentage
      const chartArray = []
      setImpact(data.impact)
      findBestProduct(data?.your_best_product)
      setTotalReport(data?.total_reports || 0)
      setexperienceValue(data?.total_reports || 0)
      for (const key in chartData) {
        if (chartData[key] != null) {
          const value = parseInt(chartData[key].slice(0, -1))
          chartArray.push(value)
        }
      }
      setPieData(chartArray)
      const sum = chartArray?.reduce((partialSum, a) => partialSum + a, 0)
      setchartDataSum(sum)
      fetchImpactResultDetails(data?.impact[0]?.key)
    } catch (error) {
      console.log(error)
      if (isBanned(error.response, props, dispatch)) return
      // setLoading(false)
    }
  }

  const fetchImpactResultDetails = async value => {
    const params = {
      location_state: locationState,
      scope: 'myself',
      type: value,
    }
    const response = await learningCenterImpactDetail(params)
    setsubFactor(response?.data?.rating_graph[0])
  }

  const findBestProduct = async data => {
    try {
      const myProducts = data
      let largestSumOfGoal = 0
      let largestSumOfGoalIndex

      myProducts.filter((item, index) => {
        let score = item?.score
        let localArraySet = []
        for (const key in score) {
          if (score[key].avg == null) {
            localArraySet.push(0)
          } else {
            localArraySet.push(score[key].avg)
          }
        }
        const sum = localArraySet?.reduce((partialSum, a) => partialSum + a, 0)
        if (sum > largestSumOfGoal) {
          largestSumOfGoal = sum
          largestSumOfGoalIndex = index
        }
      })
      setBestProduct(myProducts[largestSumOfGoalIndex])
      findLargestGoalValue(myProducts[largestSumOfGoalIndex])
    } catch (error) {
      console.log(error)
    }
  }

  const findLargestGoalValue = data => {
    let score = data?.score
    let localLargestGoal = {}
    let largestNumberOfGoal = 0
    for (const key in score) {
      if (score[key].avg != null) {
        if (score[key].avg > largestNumberOfGoal) {
          largestNumberOfGoal = score[key].avg
          localLargestGoal = { name: key, value: score[key].avg }
        }
      }
    }
    setMostPopularGoal(localLargestGoal)
  }

  // const addDeeplinkRoute = () => {
  //   DeepLinking.addScheme('jointly://')
  //   Linking.addEventListener('url', handleOpenURL)

  //   DeepLinking.addRoute('/product/detail/:id', response => {
  //     navigation.navigate('ProductDetail', { productId: response.id })
  //   })

  //   DeepLinking.addRoute('/brand/detail/:id', response => {
  //     navigation.push('BrandDetail', { brandId: response.id })
  //   })

  //   Linking.getInitialURL()
  //     .then(url => {
  //       if (url) {
  //         DeepLinking.evaluateUrl(url)
  //       }
  //     })
  //     .catch(err => console.error('An error occurred', err))
  // }

  const handleOpenURL = obj => {
    const url = obj.url
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        DeepLinking.evaluateUrl(url)
      }
    })
  }

  const uploadCurrentLocation = async () => {
    const locationResult = await checkLocation()
    if (locationResult == RESULTS.GRANTED) {
      await Geolocation.getCurrentPosition(
        info => {
          if (info && info.coords) {
            userLocationApi({ coordinates: [info.coords.longitude, info.coords.latitude] })
              .then(response => {
                dispatch({
                  type: 'SET_CURRENT_LOCATION',
                  payload: {
                    coordinates: info.coords,
                    location_state: response.data.location_state,
                  },
                })
              })
              .catch(error => {
                if (isBanned(error.response, props, dispatch)) return
                console.log(error)
              })
          }
        },
        error => {
          console.log(error)
        },
        LocationOption,
      )
    }
  }

  const submitReport = async (report, goingScene) => {
    try {
      const response = await submitReportApi(report)

      dispatch({
        type: 'SET_DATA',
        payload: {
          id: response.data.id,
        },
      })

      await getUserProfileApi()
        .then(response => {
          if (response.data) {
            saveUser(response.data)
            dispatch({
              type: 'SET_PROFILE',
              payload: response.data,
            })
            setTimeStampOfLastGetProfile()
          }
        })
        .catch(err => {
          console.log(err)
        })
      navigation.navigate(goingScene, {
        reportData: response.data,
      })
    } catch (error) {
      console.log(error)
    }
  }

  const handleCardClick = index => {
    switch (index) {
      case 0:
        navigation.navigate('Monitor')
        break
      case 1:
        navigation.navigate('LearnCardList')
        break
      case 2:
        dispatch({
          type: 'SET_PRODUCT_FILTER',
          payload: {
            data: {
              ...initialFilterState,
              location_state: filterOnProduct.location_state,
            },
          },
        })
        mixpanel.track('HomeProductDiscovery')
        navigation.navigate('ProductGoal')
        break
    }
  }

  const submitButtonOnclick = () => {
    dispatch({
      type: 'SET_DATA',
      payload: {
        fromScreen: 'home',
      },
    })
    mixpanel.track('SubmitReport')
    navigation.navigate('ReportStart', { source: 'home' })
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

  const fetchFavoriteProducts = async () => {
    try {
      const response = await getFavoriteProducts({})
      const product = response.data.product

      dispatch({
        type: 'SET_FAVORITED_PRODUCTS',
        payload: {
          products: _.keyBy(
            _.filter(product, item => item.product.is_favourite),
            'product.id',
          ),
        },
      })
    } catch (error) {
      if (isBanned(error.response, props, dispatch)) return
      console.log(error)
    }
  }

  const pickColor = (value, index) => {
    if (index <= 4) {
      if (index <= 3) {
        if (index <= 2) {
          if (index <= 1) {
            if (index <= 0) {
              return '#3FBF68'
            } else {
              return '#71AD10'
            }
          } else {
            return '#A39000'
          }
        } else {
          return '#D16A02'
        }
      } else {
        return '#F21313'
      }
    } else {
      return 'gray'
    }
  }

  const pieData = PieData.map((value, index) => ({
    value,
    svg: {
      fill: pickColor(value, index),
      onPress: () => console.log('press', index),
    },
    key: `pie-${index}`,
    arc: { cornerRadius: 5 },
  }))

  const handleOptionCard = value => {
    if (value == 'My Factors') {
      if (experienceValue >= 3) {
        navigation.navigate('LearnDiscover')
      }
    }
    if (value == 'My Products') {
      if (experienceValue >= 2) {
        navigation.navigate('LearnRatingsDetail')
      }
    }
  }

  const impactIcon = value => {
    switch (value) {
      case 'quality_of_diet':
        return QualityOfDiet

      case 'last_time_use_cannabis':
        return TimeBetweenSessions

      case 'consume_things':
        return CompanionFoods

      case 'hours_of_sleep':
        return SleepNightBefore

      case 'setting_of_using_cannabis':
        return TimeOfDay //<----------------- we have to change this icon

      case 'exercise.category':
        return ExerciseType

      case 'level_of_hydration':
        return HydrationLevel

      case 'time_of_day':
        return TimeOfDay

      case 'use_cannabis_with_who':
        return WhomeAreYouWith

      case 'stomach_full_level':
        return StomatchStatus

      case 'device':
        return DeviceUsed

      case 'exercise.timepoint':
        return TimeOfDay //<----------------- we have to change this icon

      default:
        return DeviceUsed
    }
  }

  const renderHeader = () => {
    return user.id ? (
      <UserHeader type={'home'} avgRating={totalRatings} experiences={totalReport} {...props} />
    ) : (
      <View style={styles.withoutSignInHeader}>
        <Text style={styles.title}>Be more with cannabis.</Text>
        <Text style={styles.subTitle}>
          Discover your best products and unlock tools that allow you to track and optimize your
          cannabis experiences.
        </Text>
        <TouchableOpacity
          style={{ flexDirection: 'row', marginTop: 12 }}
          onPress={() => navigation.navigate('Onboard', { fromScreen: 'home' })}
        >
          <Text style={styles.createAccout}>Create an account</Text>
          <RightArrow tintColor={'white'} />
        </TouchableOpacity>
        <View style={styles.jointly}>
          <JointlyIcon />
        </View>
      </View>
    )
  }

  const ChartValues = ({ color, value, serial }) => {
    return (
      <View style={styles.chartValueContainer}>
        <Text style={[styles.percent, { width: 55 }]}>{value}%</Text>
        <View style={[styles.circle, { backgroundColor: color ? color : 'red' }]}></View>
        <Text style={[styles.percent, { color: color ? color : 'red' }]}>{serial}</Text>
      </View>
    )
  }

  const renderSkeletonLoader = () => {
    return (
      <>
        <View style={styles.placeholderHeaderContainer}>
          <SkeletonPlaceholder>
            <View style={{ flexDirection: 'row' }}>
              <View style={styles.P_Image} />
              <View style={styles.P_InfoWrapper}>
                <View style={styles.p_InfoName} />
                <View style={styles.P_infoEXP} />
              </View>
            </View>
          </SkeletonPlaceholder>
          <View style={{ top: 3 }}>
            <JointlyIconPurple2 />
          </View>
        </View>
        <SkeletonPlaceholder>
          <View style={styles.P_matchesButton} />
        </SkeletonPlaceholder>
        <Text style={styles.QuicstandRegular500}>My Experiences</Text>
        <SkeletonPlaceholder>
          <View style={styles.expImage}></View>
        </SkeletonPlaceholder>

        <View style={styles.optionsWrapper}>
          {options.map((item, index) => (
            <View key={index}>
              <Text style={styles.QuicstandRegular14}>{item?.title}</Text>
              <SkeletonPlaceholder>
                <View style={styles.P_tile}></View>
              </SkeletonPlaceholder>
            </View>
          ))}
        </View>
      </>
    )
  }

  const renderMyExperiences = () => {
    return (
      <>
        <Text style={styles.QuicstandRegular500}>My Experiences</Text>
        {experienceValue < 1 ? (
          <ImageBackground
            source={CompleteOneExperience}
            style={styles.expImage}
            imageStyle={{ borderRadius: 8 }}
          >
            <Text style={styles.MyExpBluredTxt}>Add 1 Experience to view insights</Text>
          </ImageBackground>
        ) : (
          <TouchableOpacity
            activeOpacity={0.5}
            style={styles.MyExperiencesCart}
            onPress={() => {
              navigation.navigate('Monitor')
            }}
          >
            <View style={styles.TopTitleStyle}>
              <Text style={styles.QuicstandRegular}>All time</Text>
              <RightArrow3 tintColor={'#D6D7DA'} />
            </View>
            <View style={styles.pieChartWrapper}>
              {chartDataSum == 0 ? (
                <View>
                  <SvgXml
                    xml={emptyChartSvg}
                    style={[styles.pie, { marginBottom: 28, marginTop: 25 }]}
                  />
                  <View style={[styles.pieValueWrapper, styles.pieValueWrapperAdditional]}>
                    <Text style={styles.barNumber}>{totalRatings}</Text>
                    <Text style={styles.barTitle}>avg rating</Text>
                  </View>
                </View>
              ) : (
                <PieChart
                  style={styles.pie}
                  data={pieData}
                  outerRadius={88}
                  innerRadius={82}
                  padAngle={0.015}
                  animate={true}
                  animationDuration={1000}
                >
                  <View style={styles.pieValueWrapper}>
                    <Text style={styles.barNumber}>{totalRatings}</Text>
                    <Text style={styles.barTitle}>avg rating</Text>
                  </View>
                </PieChart>
              )}
              <View>
                <ChartValues color={'#3FBF68'} value={PieData[0]} serial={'9-10'} />
                <ChartValues color={'#71AD10'} value={PieData[1]} serial={'7-8'} />
                <ChartValues color={'#A39000'} value={PieData[2]} serial={'5-6'} />
                <ChartValues color={'#D16A02'} value={PieData[3]} serial={'3-4'} />
                <ChartValues color={'#F21313'} value={PieData[4]} serial={'1-2'} />
              </View>
            </View>
          </TouchableOpacity>
        )}
      </>
    )
  }

  const OptionCard = ({ title, subTitle, value, fieldName }) => {
    return (
      <View>
        <Text style={styles.QuicstandRegular14}>{title}</Text>
        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.5}
          onPress={() => handleOptionCard(title)}
        >
          {title == 'My Factors' && (
            <>
              {experienceValue < 3 ? (
                <ImageBackground
                  source={CompleteThreeExperience}
                  style={styles.placeholderImage}
                  imageStyle={{ borderRadius: 8 }}
                >
                  <Text style={styles.MyItemTxt}>Add 3 Experiences to view insights</Text>
                </ImageBackground>
              ) : (
                <>
                  <View style={styles.optioncardSubtitleWrapper}>
                    <Text style={styles.optionSubTitle} numberOfLines={1}>
                      {impact[0]?.name}
                    </Text>
                    <View style={{ top: 4 }}>
                      <RightArrow3 tintColor={'#D6D7DA'} />
                    </View>
                  </View>
                  <View style={styles.stomachMitter}>
                    <Progress.Circle
                      size={97}
                      progress={impact[0]?.impact / 3}
                      thickness={5}
                      indeterminate={false}
                      color={'#3FBF68'}
                      unfilledColor={'#F5F6FA'}
                      borderWidth={0}
                    />
                    <View style={styles.StomatchMitterWrapper}>
                      <SvgXml xml={impactIcon(impact[0]?.key)} />
                    </View>
                  </View>
                  <View style={styles.optioncardfieldWrapper}>
                    <Text style={[styles.optionSubTitle, { width: '85%' }]} numberOfLines={1}>
                      {subFactor?.name}
                    </Text>
                    <Text style={styles.optionSubTitle}>{subFactor?.score?.toFixed(1)}</Text>
                  </View>
                </>
              )}
            </>
          )}
          {title == 'My Products' && (
            <>
              {experienceValue < 2 ? (
                <ImageBackground
                  source={CompleteTwoExperience}
                  style={styles.placeholderImage}
                  imageStyle={{ borderRadius: 8 }}
                >
                  <Text style={styles.MyItemTxt}>Add 2 Experiences to view insights</Text>
                </ImageBackground>
              ) : (
                <>
                  <View style={styles.optioncardSubtitleWrapper}>
                    <Text
                      style={[styles.optionSubTitle, { textTransform: 'capitalize' }]}
                      numberOfLines={1}
                    >
                      {bestProduct?.product_type?.specific}
                    </Text>
                    <View style={{ top: 4 }}>
                      <RightArrow3 tintColor={'#D6D7DA'} />
                    </View>
                  </View>
                  <View style={styles.bestProduct}>
                    <FastImage
                      style={styles.BestProductPhoto}
                      source={{
                        uri: bestProduct?.covers[0]?.link,
                      }}
                    />
                    <Text style={styles.bestProductName} numberOfLines={1}>
                      {bestProduct?.name}
                    </Text>
                  </View>
                  <View style={styles.optioncardfieldWrapper}>
                    <Text style={[styles.optionSubTitle, { textTransform: 'capitalize' }]}>
                      {mostPopularGoal?.name}
                    </Text>
                    <Text style={[styles.optionSubTitle, { right: 0 }]}>
                      {mostPopularGoal?.value?.toFixed(1)}
                    </Text>
                  </View>
                </>
              )}
            </>
          )}
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <SafeAreaView forceInset={{ bottom: 'never' }} style={styles.container}>
      {pieData.length ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ marginBottom: isAndroid ? -36 : undefined }}
          testID="Homescreen"
        >
          {renderHeader()}
          <View style={{ marginBottom: experienceValue < 3 ? 150 : 20 }}>
            {experienceValue < 3 && <UnlockInsights experienceCount={experienceValue} />}
            <MobMatchesButton
              onPress={() => {
                navigation.navigate('ProductGoal')
                mixpanel.track('HomeProductDiscovery')
              }}
            />
            {renderMyExperiences()}
            <View style={styles.optionsWrapper}>
              {options.map((item, index) => (
                <OptionCard
                  key={index}
                  title={item?.title}
                  subTitle={item?.subTitle}
                  value={item?.value}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      ) : (
        renderSkeletonLoader()
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  withoutSignInHeader: {
    backgroundColor: '#7f2794',
    paddingHorizontal: 30,
    paddingTop: 133,
    paddingBottom: 24,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  createAccout: {
    color: 'white',
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 13,
    marginRight: 8,
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 24,
    lineHeight: 29,
    color: 'white',
  },
  MyExpBluredTxt: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    lineHeight: 24,
    color: '#6D7585',
    textAlign: 'center',
    paddingHorizontal: 52,
    textShadowColor: '#6D7585',
    textShadowOffset: {
      width: 0,
      height: 0,
    },
    textShadowRadius: 1,
  },
  MyItemTxt: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 15,
    lineHeight: 20,
    color: '#6D7585',
    textAlign: 'center',
    paddingHorizontal: 8,
    textShadowColor: '#6D7585',
    textShadowOffset: {
      width: 0,
      height: 0,
    },
    textShadowRadius: 1,
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 20,
    color: 'white',
    marginTop: 16,
  },
  jointly: {
    position: 'absolute',
    top: 47,
    right: 31,
  },
  expImage: {
    minHeight: 247,
    height: windowHeight / 3.4,
    width: windowWidth - 32,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  adExperience: { marginTop: 34, fontSize: 12, color: '#12162D' },
  tabbar: {
    position: isAndroid ? 'absolute' : undefined,
    top: isAndroid ? 35 : undefined,
    left: isAndroid ? 0 : undefined,
    right: isAndroid ? 0 : undefined,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    height: DeviceInfo.hasNotch() ? 86 : 62,
    borderTopWidth: 0.5,
    borderTopColor: '#C8C9CB',
    paddingHorizontal: 50,
  },
  tabItem: {
    alignItems: 'center',
    marginTop: 11,
  },
  HomeIconText: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 11,
    color: '#822D9D',
    marginTop: 10,
  },
  ExploreIconText: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 11,
    color: '#6D707F',
    marginTop: 10,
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
  QuicstandRegular: {
    fontSize: 12,
    fontFamily: 'Quicksand-Regular',
    lineHeight: 20,
    color: '#6D707F',
  },
  QuicstandRegular500: {
    paddingTop: 24,
    fontSize: 16,
    fontFamily: 'Quicksand-Medium',
    lineHeight: 20,
    color: '#12162D',
    paddingLeft: 20,
    paddingBottom: 8,
  },
  QuicstandRegular14: {
    fontSize: 14,
    fontFamily: 'Quicksand-Medium',
    lineHeight: 20,
    color: '#12162D',
    paddingLeft: 4,
    paddingBottom: 8,
  },
  MyExperiencesCart: {
    backgroundColor: 'white',
    // height: 247,
    minHeight: 247,
    height: windowHeight / 3.4,
    marginHorizontal: 16,
    borderRadius: 8,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowRadius: 5,
    shadowColor: 'rgba(174, 192, 214, 0.25)',

    shadowOpacity: 0.4,
    justifyContent: 'center',
  },
  TopTitleStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    top: 5,
    position: 'absolute',
    paddingLeft: 8,
    paddingRight: 12,
    width: '100%',
  },
  pie: {
    height: 255,
    width: 224,
    left: -1,
    paddingTop: 25,
    paddingBottom: 28,
  },
  barNumber: {
    fontSize: 26,
    fontFamily: 'Quicksand-Bold',
    color: '#12162D',
    overflow: 'visible',
  },
  bestProductName: {
    fontSize: 14,
    fontFamily: 'Quicksand-Bold',
    color: '#6D707F',
    lineHeight: 21,
    paddingTop: 4,
    paddingHorizontal: 5,
  },
  barTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    paddingTop: 2,
    color: '#12162D',
  },
  optionSubTitle: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 20,
    paddingTop: 8,
    color: '#12162D',
  },
  percent: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 20,
    color: '#6D7585',
    width: 33,
    textAlign: 'right',
  },
  circle: {
    height: 12,
    width: 12,
    borderRadius: 8,
    marginLeft: 10,
    alignSelf: 'center',
    // position: 'absolute',
  },
  chartValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 18,
    paddingVertical: 4,
  },
  pieChartWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionsWrapper: {
    paddingTop: windowHeight > 850 ? 32 : 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  optionCard: {
    backgroundColor: '#FFFFFF',
    width: windowWidth / 2.28,
    minHeight: 200,
    height: windowHeight / 4.3,
    borderRadius: 8,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowRadius: 5,
    shadowColor: 'rgba(174, 192, 214, 0.25)',
    shadowOpacity: 0.4,
  },
  optioncardSubtitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  optioncardfieldWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    bottom: 11,
    position: 'absolute',
    width: '100%',
  },
  stomachMitter: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bestProduct: {
    paddingTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.6,
    shadowRadius: 10.84,
    elevation: 5,
    shadowColor: '#6D707F',
  },
  BestProductPhoto: {
    height: 72,
    width: 72,
    borderRadius: 3,
  },
  StomatchMitterWrapper: { position: 'absolute', paddingLeft: 5 },
  pieValueWrapper: { justifyContent: 'center', alignItems: 'center' },
  pieValueWrapperAdditional: { position: 'absolute', top: 0, bottom: 0, left: 0, right: -20 },
  placeholderImage: {
    width: windowWidth / 2.28,
    minHeight: 200,
    height: windowHeight / 4.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderHeaderContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 55,
    justifyContent: 'space-between',
  },
  P_Image: { width: 80, height: 80, borderRadius: 50 },
  P_InfoWrapper: { marginLeft: 8, paddingTop: 3 },
  p_InfoName: { width: 100, height: 13, borderRadius: 4 },
  P_infoEXP: { marginTop: 4, width: 80, height: 13, borderRadius: 4 },
  P_tileName: {
    marginLeft: 4,
    marginBottom: 8,
    borderRadius: 4,
    height: 15,
    width: 80,
  },
  P_tile: {
    width: windowWidth / 2.28,
    minHeight: 200,
    height: windowHeight / 4.3,
    borderRadius: 8,
  },
  P_matchesButton: {
    marginTop: 20,
    height: 100,
    width: windowWidth - 32,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
})

export default HomeScreen
