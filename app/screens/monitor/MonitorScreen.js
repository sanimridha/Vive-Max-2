import React, { useContext, useEffect, useState } from 'react'
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Image, AppState } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view'
import { NavigatorBackIcon, PreviousIcon, NextIcon } from 'app/assets/Svg'
import MonitorIcon from 'app/assets/images/monitor.png'
import FilterButton from 'app/components/FilterButton'
import { windowWidth } from 'app/constants/Layout'
import _ from 'lodash'
import { goalIcon, chartIntervals, goalData, days, months } from 'app/constants/Data'
import Button from 'app/components/Button'
import { Context } from 'app/contexts/Context'
import { MixpanelInstance } from '../../../Analytics'
import { initialFilterState } from 'app/reducers/rootReducer'
import { CommonStyles } from 'app/assets/Styles'
import BottomGradient from 'app/components/BottomGradient'
import Indicator from 'app/components/Indicator'
import { isBanned } from 'app/utils/Validation'
import MonitorYourAvgRatingCell from 'app/screens/monitor/MonitorYourAvgRatingCell'
import { checkLocation } from 'app/utils/Location'
import { RESULTS } from 'react-native-permissions'
import EnableLocationModal from 'app/components/EnableLocationModal'
import { LineChart, Grid, YAxis, XAxis } from 'react-native-svg-charts'
import { Circle } from 'react-native-svg'
import { getReportMonitor } from 'app/services/ReportApi'
import { useIsFocused } from '@react-navigation/native'

const MonitorScreen = props => {
  const {
    dispatch,
    user,
    util: { filterOnMonitor, locationState },
  } = useContext(Context)
  const { navigation } = props
  const Focused = useIsFocused()

  const yourReportNum = (user.jointly_rank && user.jointly_rank.report_count) || 0
  const [indexOfInterval, setIndexOfInterval] = useState(0)
  const lineChartColors = ['#8BD852', '#5298D8', '#E89943']
  const [selectedGoals, setSelectedGoals] = useState([])
  const [showAllGoals, setShowAllGoals] = useState(true)
  const [totalReport, setTotalReport] = useState(0)
  const [totalRatings, setTotalRatings] = useState(0)
  const [avgRates, setAvgRates] = useState([])
  const [mostPopularGoal, setMostPopularGoal] = useState({})
  const [loading, setLoading] = useState(false)
  const [chartLabels, setChartLabels] = useState([])
  const [chartDataSets, setChartDataSets] = useState([])
  const [showDots, setShowDots] = useState(true)
  const [chartData, setChartData] = useState([])
  const [showNoRatings, setShowNoRatings] = useState(false)
  const [enableLocationModalVisible, setEnableLocationModalVisible] = useState(false)
  const [chartLabelPaddingHorizon, setChartLabelPaddingHorizon] = useState(15)

  const mixpanel = MixpanelInstance

  useEffect(() => {
    resetFilter()
    fetchReprotMonitorData(7)
    mixpanel.track('HomeMonitor')
  }, [])

  useEffect(() => {
    setSelectedGoals(filterOnMonitor.goal)
    setShowAllGoals(
      filterOnMonitor.goal == 0 || filterOnMonitor.goal.length == _.keys(goalData).length,
    )
  }, [filterOnMonitor])

  useEffect(() => {
    updateCharts()
  }, [selectedGoals])

  useEffect(() => {
    updateCharts()
  }, [chartData])

  useEffect(() => {
    switch (indexOfInterval) {
      case 0:
        fetchReprotMonitorData(7)
        break
      case 1:
        fetchReprotMonitorData(30)
        break
      case 2:
        fetchReprotMonitorData(90)
        break
      case 3:
        fetchReprotMonitorData(365)
        break
    }
  }, [indexOfInterval])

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

  const notNow = () => {
    setEnableLocationModalVisible(false)
  }

  const toNext = () => {
    setEnableLocationModalVisible(false)
    improveYourResults()
  }

  const fetchReprotMonitorData = async days => {
    try {
      setLoading(true)

      const response = await getReportMonitor({ params: { days: days } })
      const data = response.data

      setTotalReport(data.total_reports || 0)
      setTotalRatings(data.total_ratings || 0)
      setAvgRates(data.avg_rates)
      setMostPopularGoal(
        _.pick(
          goalData,
          data.most_popular_goals.map(item => {
            return item.goal
          }),
        ),
      )
      updateXAxisLabelPadding()
      setChartData(data.chart)
      setLoading(false)
    } catch (error) {
      if (isBanned(error.response, props, dispatch)) return
      setLoading(false)
      console.log(error)
    }
  }

  const resetFilter = () => {
    dispatch({
      type: 'SET_MONITOR_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
  }

  const updateXAxisLabelPadding = () => {
    switch (indexOfInterval) {
      case 0:
        setChartLabelPaddingHorizon(15)
        break
      case 1:
        setChartLabelPaddingHorizon(25)
        break
      case 2:
        setChartLabelPaddingHorizon(25)
        break
      case 3:
        setChartLabelPaddingHorizon(40)
        break
    }
  }

  const updateCharts = () => {
    if (chartData.length == 0) {
      setShowNoRatings(true)

      return
    }
    if (showAllGoals) {
      const allGoalData = _.last(chartData).avg_score_by_date
      setShowNoRatings(allGoalData.filter(item => item.avg_score > 0).length == 0)
      const datasets = {
        data: allGoalData.map(item => {
          return item.avg_score == 0 ? null : item.avg_score
        }),
        svg: { stroke: '#832EA1', strokeWidth: 3 },
        isInserted: allGoalData.map(item => {
          return item.ratings == 0
        }),
      }
      setChartDataSets([datasets])
      generateChartLabels(allGoalData)
    } else {
      const selectedGoalData = _.filter(chartData, item => {
        return _.includes(selectedGoals, item.goal)
      })
      var hasRatings = false
      selectedGoalData.forEach(element => {
        let filterdElement = element.avg_score_by_date.filter(item => item.avg_score > 0)
        if (filterdElement.length > 0) {
          hasRatings = true

          return
        }
      })
      setShowNoRatings(!hasRatings)
      const datasets = selectedGoalData.map(item => {
        return {
          data: item.avg_score_by_date.map(item => {
            return item.avg_score == 0 ? null : item.avg_score
          }),
          svg: { stroke: lineChartColors[selectedGoals.indexOf(item.goal)], strokeWidth: 3 },
          isInserted: item.avg_score_by_date.map(item => {
            return item.ratings == 0
          }),
        }
      })
      setChartDataSets(datasets)
      const firstGoalData = (selectedGoalData[0] && selectedGoalData[0].avg_score_by_date) || []
      generateChartLabels(firstGoalData)
    }
    setShowDots(indexOfInterval == 0 || indexOfInterval == 1)
  }

  const generateChartLabels = data => {
    var labels = []
    switch (indexOfInterval) {
      case 0:
        labels = data.map(item => {
          const date = new Date(item.date)

          return days[date.getDay()]
        })
        break
      case 1:
      case 2:
        labels = data.map((item, index) => {
          const date = new Date(item.date)
          const month = months[date.getMonth()]
          const day = date.getDate()
          if (
            index == 0 ||
            index == data.length - 1 ||
            index == Math.round(data.length / 3) ||
            index == Math.round((data.length * 2) / 3)
          ) {
            return `${month} ${day}`
          } else {
            return ''
          }
        })
        break
      case 3:
        labels = data.map((item, index) => {
          const date = new Date(item.date)
          const month = months[date.getMonth()]
          const day = date.getDate()
          const year = date.getFullYear()
          if (index == 0 || index == parseInt(data.length / 2) || index == data.length - 1) {
            return `${month} ${day},${year}`
          } else {
            return ''
          }
        })
        break
    }
    setChartLabels(labels)
  }

  const renderMonitorHeader = () => {
    return (
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.pop()}>
          <NavigatorBackIcon tintColor={'white'} />
        </TouchableOpacity>
        <View style={styles.textWrap}>
          <Text style={styles.title}>My Experiences</Text>
          <Text style={styles.subTitle}>
            Improve your results by taking control of the 15 factors that impact your cannabis
            experiences.
          </Text>
        </View>
        <Image style={styles.image} source={MonitorIcon} />
      </View>
    )
  }

  const goToMonitorFilter = () => {
    mixpanel.track('Monitor_Filter', { flowtype: 'monitor' })
    navigation.navigate('MonitorFilter')
  }

  const renderSortBar = () => {
    return (
      <View style={styles.sortRow}>
        <FilterButton
          fromScreen="monitor"
          goToSearchFilter={goToMonitorFilter}
          label={'Filters'}
          disabled={yourReportNum < 5}
        />
      </View>
    )
  }

  const renderGoalCell = (icon, value) => {
    const Icon = icon

    return (
      <View key={String(value)} style={styles.cellContainer}>
        {icon && (
          <View style={styles.icon}>
            <Icon fill={'#12162d'} strokeWidth={2} />
          </View>
        )}
        <View style={styles.labelContainer}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={styles.label}>{value}</Text>
          </View>
        </View>
      </View>
    )
  }

  const submit = () => {
    dispatch({
      type: 'SET_DATA',
      payload: {
        fromScreen: 'monitor',
      },
    })
    mixpanel.track('SubmitReport')
    navigation.navigate('ReportStart', { source: 'monitor' })
  }

  const improveYourResults = async () => {
    // const visible = await checkPermssion()
    // if (visible == true) {
    dispatch({
      type: 'SET_LEARN_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
    mixpanel.track('Monitor_Discovery')
    navigation.navigate('LearnDiscover')
    // }
  }

  const renderDynamicSection = () => {
    if (yourReportNum < 3) {
      return (
        <View style={styles.goalContainer}>
          <Text style={styles.mostPopular}>
            {yourReportNum == 0 ? 'Most Popular Goals' : 'Your Journey Has Begun'}
          </Text>
          {yourReportNum == 0 ? (
            <View style={styles.cardView}>
              {_.keys(mostPopularGoal).map(item => {
                return renderGoalCell(goalIcon(item), mostPopularGoal[item])
              })}
            </View>
          ) : (
            <Text style={styles.content}>
              Return here after your{' '}
              <Text style={{ fontFamily: 'MaisonNeue-Bold' }}>3rd report</Text> to monitor your
              progress toward your goals.
            </Text>
          )}
          <Button style={styles.button} onClick={submit}>
            CREATE A REPORT
          </Button>
        </View>
      )
    } else {
      return renderYourAverageRatings()
    }
  }

  const renderYourAverageRatings = () => {
    return (
      <View style={styles.avgRatingsContainer}>
        <Text style={styles.sectionTitle}>Your Average Ratings</Text>
        <View style={styles.chart}>
          <View style={styles.chartHeader}>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() => {
                if (indexOfInterval == 0) {
                  setIndexOfInterval(chartIntervals.length - 1)
                } else {
                  setIndexOfInterval(indexOfInterval - 1)
                }
              }}
            >
              <PreviousIcon tintColor="#5E5F71" />
            </TouchableOpacity>
            <Text style={styles.chartTitle}>{chartIntervals[indexOfInterval]}</Text>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() => {
                if (indexOfInterval == chartIntervals.length - 1) {
                  setIndexOfInterval(0)
                } else {
                  setIndexOfInterval(indexOfInterval + 1)
                }
              }}
            >
              <NextIcon tintColor="#5E5F71" />
            </TouchableOpacity>
          </View>
          {showNoRatings ? (
            renderNoRatings()
          ) : (
            <>
              {renderChart()}
              <View style={styles.chartFooter}>
                {showAllGoals ? (
                  <View style={styles.legend}>
                    <View style={[styles.circle, { backgroundColor: '#832EA1' }]} />
                    <Text style={styles.goalText}>All Goals</Text>
                  </View>
                ) : (
                  <>
                    {selectedGoals.map((goal, index) => {
                      return (
                        <View key={`${index}`} style={styles.legend}>
                          <View
                            style={[styles.circle, { backgroundColor: lineChartColors[index] }]}
                          />
                          <Text style={styles.goalText}>{goalData[goal]}</Text>
                        </View>
                      )
                    })}
                  </>
                )}
              </View>
            </>
          )}
        </View>
      </View>
    )
  }

  const renderChart = () => {
    const axesSvg = { fontSize: 12, fill: 'black', opacity: 0.5 }
    const verticalContentInset = { top: 20, bottom: 20, right: 5, left: 5 }
    const xAxisHeight = 30

    const Decorator = ({ x, y, data }) => {
      return (
        <>
          {data.map(element => {
            return element.data.map((value, index) => {
              let isEmpty = value == null || !showDots || element.isInserted[index]

              return (
                <Circle
                  key={index}
                  cx={x(index)}
                  cy={y(value)}
                  r={4}
                  stroke={'black'}
                  strokeWidth={isEmpty ? 0 : 0.5}
                  strokeOpacity={0.5}
                  fill={isEmpty ? 'transparent' : 'white'}
                />
              )
            })
          })}
        </>
      )
    }

    return (
      <View style={{ height: 200, paddingHorizontal: 20, flexDirection: 'row' }}>
        <YAxis
          data={[0, 2, 4, 6, 8, 10]}
          style={{ marginBottom: xAxisHeight }}
          contentInset={verticalContentInset}
          numberOfTicks={5}
          svg={axesSvg}
        />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <LineChart
            style={{ flex: 1 }}
            data={chartDataSets}
            gridMin={0}
            gridMax={10}
            numberOfTicks={5}
            contentInset={verticalContentInset}
          >
            <Grid svg={{ stroke: 'black', strokeWidth: 0.5, opacity: 0.1 }} />
            <Decorator />
          </LineChart>
          {chartDataSets[0] && (
            <XAxis
              style={{ marginHorizontal: -10, height: xAxisHeight }}
              data={chartDataSets[0].data}
              formatLabel={(value, index) => chartLabels[index]}
              contentInset={{ left: chartLabelPaddingHorizon, right: chartLabelPaddingHorizon }}
              svg={axesSvg}
            />
          )}
        </View>
      </View>
    )
  }

  const renderYourDataSection = () => {
    return (
      <View style={styles.yourDataSection}>
        <Text style={styles.sectionTitle}>Your Data</Text>
        <View style={styles.yourDataCell}>
          <Text style={styles.cellKey}>Experiences Reported</Text>
          <Text style={styles.cellValue}>{totalReport}</Text>
        </View>
        <View style={styles.yourDataCell}>
          <Text style={styles.cellKey}>Ratings Submitted</Text>
          <Text style={styles.cellValue}>{totalRatings}</Text>
        </View>
        {renderYourAverageRatingCell()}
      </View>
    )
  }

  const renderYourAverageRatingCell = () => {
    if (avgRates.length == 0) {
      return (
        <View style={styles.yourDataCell}>
          <Text style={styles.cellKey}>Your Average Ratings</Text>
          <Text style={styles.cellValue}>0.0</Text>
        </View>
      )
    } else {
      var currentAvgRatings = []
      if (showAllGoals) {
        currentAvgRatings = avgRates
      } else {
        currentAvgRatings = _.filter(
          avgRates,
          item => _.includes(selectedGoals, item.goal) || item.goal == 'overall',
        )
      }

      return (
        <View style={styles.yourAvgContainer}>
          {currentAvgRatings.map((item, index) => {
            if (index == 0) {
              return (
                <View key={`${index}`} style={styles.yourAvgCell}>
                  <View style={[styles.yourDataCell, { marginBottom: 0, paddingHorizontal: 0 }]}>
                    <Text style={styles.cellKey}>Your Average Ratings</Text>
                    <Text style={styles.cellValue}>{item.avg_score.toFixed(1)}</Text>
                  </View>
                  <View style={styles.line} />
                </View>
              )
            } else {
              return <MonitorYourAvgRatingCell {...item} />
            }
          })}
        </View>
      )
    }
  }

  const renderNoRatings = () => {
    return (
      <View style={styles.noRatingsContainer}>
        {!loading && (
          <>
            <Text style={styles.noRatingsTitle}>
              No ratings in the {chartIntervals[indexOfInterval].toLowerCase()}
            </Text>
            <Text style={styles.noRatingsSubTitle}>
              Achieve your goals by continuing to submit reports.
            </Text>
          </>
        )}
      </View>
    )
  }

  const renderImproveResultsButton = () => {
    return (
      // <BottomGradient>
      <Button style={CommonStyles.button} onClick={improveYourResults}>
        IMPROVE YOUR RESULTS
      </Button>
      // </BottomGradient>
    )
  }

  return (
    <SafeAreaView forceInset={{ bottom: 'always' }} style={styles.container}>
      <ScrollView>
        {renderMonitorHeader()}
        {renderSortBar()}
        {renderDynamicSection()}
        {renderYourDataSection()}
      </ScrollView>
      {loading && <Indicator />}
      {yourReportNum > 4 && renderImproveResultsButton()}
      {Focused == true && locationState === undefined && (
        <EnableLocationModal toNext={() => toNext()} notNow={() => notNow()} />
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  header: {
    backgroundColor: '#7f2794',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingTop: 0,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 24,
    marginLeft: 18,
    justifyContent: 'center',
    paddingLeft: 6,
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 22,
    lineHeight: 27,
    color: 'white',
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: 'white',
    opacity: 0.6,
    marginTop: 7,
  },
  textWrap: {
    marginHorizontal: 30,
    marginTop: 55,
  },
  image: {
    position: 'absolute',
    top: 0,
    right: 18,
    opacity: 0.15,
  },
  sortRow: {
    width: windowWidth,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalContainer: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(94, 95, 114, 0.2)',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mostPopular: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 27,
    color: '#12162D',
    marginTop: 16,
    marginBottom: 14,
  },
  cellContainer: {
    width: (windowWidth - 88) / 3,
    height: (windowWidth - 88) / 3,
    borderRadius: 5,
    marginHorizontal: 7,
    backgroundColor: '#FFFFFF',
    shadowOpacity: 1,
    shadowColor: 'rgba(174, 192, 214, 0.0851)',
    shadowRadius: 19,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    borderWidth: 2,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    height: (windowWidth - 88) / 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
  },
  labelContainer: {
    height: (windowWidth - 88) / 6,
    justifyContent: 'center',
    flexDirection: 'column',
    paddingHorizontal: 5,
    alignItems: 'center',
  },
  label: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    color: '#5E5F71',
  },
  cardView: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    width: windowWidth - 96,
    marginVertical: 24,
  },
  content: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F72',
    textAlign: 'center',
    marginHorizontal: 38,
  },
  chart: {
    borderRadius: 10,
    backgroundColor: 'white',
    overflow: 'hidden',
  },
  avgRatingsContainer: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    lineHeight: 28,
    color: '#12162D',
    paddingBottom: 16,
  },
  yourDataSection: {
    marginHorizontal: 16,
  },
  chartHeader: {
    height: 52,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
    flexDirection: 'row',
  },
  buttonContainer: {
    padding: 14,
  },
  chartTitle: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 12,
    lineHeight: 20,
    color: '#5E5F71',
  },
  chartFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    alignItems: 'center',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
    marginHorizontal: 20,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  goalText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 12,
    lineHeight: 20,
    color: '#5E5F71',
    marginLeft: 7,
  },
  yourDataCell: {
    backgroundColor: 'white',
    borderRadius: 5,
    height: 52,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cellKey: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#12162D',
  },
  cellValue: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#12162D',
  },
  yourAvgContainer: {
    backgroundColor: 'white',
    borderRadius: 5,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  line: {
    backgroundColor: '#12162D',
    opacity: 0.1,
    height: 1,
  },
  noRatingsContainer: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noRatingsTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 27,
    color: '#12162D',
  },
  noRatingsSubTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F72',
    paddingHorizontal: 38,
    textAlign: 'center',
    marginTop: 16,
  },
})

export default MonitorScreen
