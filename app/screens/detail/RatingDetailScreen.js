import React, { useState, useEffect, useContext } from 'react'
import { StyleSheet, View, Text, SectionList, TouchableOpacity } from 'react-native'
import TabView from 'app/components/TabView'
import { windowWidth } from 'app/constants/Layout'
import { scoreColor } from 'app/constants/Data'
import * as Progress from 'react-native-progress'
import { Context } from 'app/contexts/Context'
import { setMyRatingsPromptShown, checkMyRatingsPromptShown } from 'app/utils/Storage'
import _ from 'lodash'
import { cannabinoidsData } from 'app/constants/Data'
import { getDosageRatingApi } from 'app/services/ProductApi'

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

const RatingDetailScreen = props => {
  const { user } = useContext(Context)
  const isSignedInUser = !!user.id
  const [selectedIndex, setSelectedIndex] = useState(isSignedInUser ? 0 : 2)
  const [data, setData] = useState({})
  const [rating, setRating] = useState([])
  const [dialogVisible, setDialogVisible] = useState(false)

  const { route } = props
  const { productId, goal } = route.params

  useEffect(() => {
    fetchDosageRating(productId, goal)
  }, [])

  const fetchDosageRating = async (productId, goal) => {
    try {
      const response = await getDosageRatingApi(productId, goal)
      setData(response.data)
      setRatingData(response.data, selectedIndex)
    } catch (error) {
      console.log(error)
    }
  }

  const renderTabView = () => {
    if (isSignedInUser) {
      return (
        <View style={styles.tabContainer}>
          <TabView
            source={source}
            value={selectedIndex}
            onSelect={newValue => {
              setSelectedIndex(newValue)
              setRatingData(data, newValue)
            }}
          />
        </View>
      )
    }

    return <View style={styles.tabContainer} />
  }

  const renderPrompt = () => {
    return (
      <View style={styles.dialog}>
        <Text style={styles.dialogTitle}>
          {'See ratings for people matching your sex, age, and weight.'}
        </Text>
        <TouchableOpacity onPress={() => ratingsPromptDismissClicked()}>
          <Text style={styles.dismiss}>Dismiss</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const ratingsPromptDismissClicked = async () => {
    setDialogVisible(false)
    await setMyRatingsPromptShown()
  }

  const setRatingData = async (data, selectedIndex) => {
    switch (selectedIndex) {
      case 0:
        setRating(data.my || [])
        break
      case 1:
        setRating(filteredRatings(data.people_like_me) || [])
        break
      case 2:
        setRating(filteredRatings(data.everyone) || [])
        break
    }
    const isMyRatingsPromptShown = await checkMyRatingsPromptShown()
    selectedIndex == 1 && !isMyRatingsPromptShown ? setDialogVisible(true) : setDialogVisible(false)
  }

  const filteredRatings = ratings => {
    var filtered = []
    const servingType =
      ratings && ratings.length > 0 && ratings[0].product_type.serving_size_config.servingType
    switch (servingType) {
      case 'Puff':
        filtered = _.filter(ratings, item => {
          if (item.serving_size.integer <= 25) return item
        })
        break
      case 'Piece':
      case 'Pill':
      case 'Bottle':
      case 'Patch':
      case 'Dab':
        filtered = _.filter(ratings, item => {
          if (item.serving_size.integer <= 10) return item
        })
        break
      case 'mg':
        filtered = _.filter(ratings, item => {
          if (isRatingVisibleForMG(item)) return item
        })
        break
    }

    return filtered
  }

  const isRatingVisibleForMG = item => {
    var visible = true
    const cannabinoidsKeys = _.keys(item.serving_size)
    for (const key of cannabinoidsKeys) {
      if (item.serving_size[key] > 200) {
        visible = false
      }
    }

    return visible
  }

  const renderMeasurement = item => {
    var suffix = `${
      item.product_type.serving_size_config.servingTypePlural ||
      item.product_type.serving_size_config.servingType
    } (${item.count})`.toLowerCase()
    if (item.serving_size.fraction) {
      // eslint-disable-next-line max-len
      return `${item.serving_size.integer} ${item.serving_size.fraction.numerator}/${item.serving_size.fraction.denominator} ${suffix}`
    } else {
      if (item.product_type.serving_size_config.servingType == 'mg') {
        const cannabinoids = getCannabinoids(item)
        var value = ''
        if (cannabinoids.length >= 2) {
          value = `${_.values(cannabinoids[0])[0]} / ${_.values(cannabinoids[1])[0]} ${suffix}`
        } else {
          value = `${_.values(cannabinoids[0])[0]} ${suffix}`
        }

        return value
      } else {
        return `${item.serving_size.integer} ${suffix}`
      }
    }
  }

  const getCannabinoids = item => {
    const allCannabinoids = _.keys(cannabinoidsData)
    const serving_size = item.serving_size
    const exsitCannabinoids = _.intersection(allCannabinoids, _.keys(serving_size))
    const cannabinoids = _.sortBy(
      exsitCannabinoids
        .map(item => {
          return { [item]: serving_size[item] }
        })
        .sort((a, b) => {
          return _.values(b)[0] - _.values(a)[0]
        })
        .slice(0, 2),
      allCannabinoids,
    )

    return cannabinoids
  }

  const getDynamicTitleForMgServingType = item => {
    const cannabinoids = getCannabinoids(item)
    var unit = ''
    if (cannabinoids.length >= 2) {
      unit = `${_.keys(cannabinoids[0])[0]} / ${_.keys(cannabinoids[1])[0]}`
    } else {
      unit = `${_.keys(cannabinoids[0])[0]}`
    }

    return unit
  }

  const renderCell = (item, index) => {
    return (
      <View
        key={index}
        style={[
          styles.cell,
          index == rating.length - 1 && {
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
          },
        ]}
      >
        {item.product_type.serving_size_config.servingType == 'mg' && (
          <Text style={styles.cannabinoidsTitle}>{getDynamicTitleForMgServingType(item)}</Text>
        )}
        <View style={styles.cellRow}>
          <Text style={[styles.title, index == 0 && { fontFamily: 'MaisonNeue-Bold' }]}>
            {renderMeasurement(item)}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={[
                styles.rating,
                index == 0 && {
                  fontFamily: 'MaisonNeue-Bold',
                  color: '#12162D',
                },
              ]}
            >
              {item.score.toFixed(1)}
            </Text>
          </View>
        </View>
        <Progress.Bar
          progress={item.score / 10}
          width={windowWidth - 40 * 2}
          height={8}
          color={scoreColor[Math.ceil(item.score) - 1]}
          borderWidth={0}
          borderRadius={4}
        />
      </View>
    )
  }

  const renderSectionHeader = ({ section: { title } }) => {
    if (rating.length > 0) {
      return (
        <View style={[styles.row, { marginHorizontal: 0 }]}>
          <Text style={styles.info}>{title}</Text>
        </View>
      )
    }

    return null
  }

  return (
    <View style={styles.container}>
      {renderTabView()}
      {dialogVisible ? renderPrompt() : <View />}
      <SectionList
        style={styles.list}
        stickySectionHeadersEnabled={false}
        sections={[{ title: 'Dose', data: rating }]}
        keyExtractor={(item, index) => item + index}
        renderSectionHeader={renderSectionHeader}
        renderItem={({ item, index }) => renderCell(item, index)}
      />
    </View>
  )
}

export default RatingDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  tabContainer: {
    paddingTop: 16,
  },
  list: {
    marginHorizontal: 16,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  row: {
    marginHorizontal: 16,
    backgroundColor: 'white',
    height: 47,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    marginTop: 18,
  },
  cell: {
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  cellRow: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  info: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
    color: '#12162D',
  },
  title: {
    color: '#5E5F71',
    fontFamily: 'MaisonNeue-Medium',
  },
  rating: {
    color: '#5E5F71',
    marginLeft: 5,
    fontFamily: 'MaisonNeue-Medium',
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
    marginTop: 12,
  },
  dialogTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 18,
    color: '#5E5F72',
  },
  cannabinoidsTitle: {
    color: '#5E5F71',
    fontFamily: 'MaisonNeue-Medium',
    marginBottom: 5,
    fontSize: 12,
  },
})
