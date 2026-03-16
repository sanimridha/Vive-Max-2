import React, { useContext } from 'react'
import { StyleSheet, View, Text, TouchableOpacity, Share } from 'react-native'
import { NavigatorBackIcon, ShareIcon } from 'app/assets/Svg'
import FavoriteButton from 'app/components/FavoriteButton'
import { Context } from 'app/contexts/Context'
import { appstoreLink } from 'app/constants/Data'

const CustomNavigationBar = props => {
  const { type, id } = props
  const { user } = useContext(Context)

  let title
  switch (type) {
    case 'product':
      title = 'Product Detail'
      break
    case 'brand':
      title = 'Brand Detail'
      break
    case 'store':
      title = 'Store Detail'
      break
  }

  const share = () => {
    Share.share({
      /*eslint-disable max-len*/
      message: `Check out this ${type} on Jointly!\njointly://${type}/detail/${id}\nGet the Jointly app to enhance your cannabis experience:\n${appstoreLink}`,
    })
  }

  const BackButton = props => {
    const { tintColor } = props

    return (
      <View style={styles.backButton}>
        <NavigatorBackIcon tintColor={tintColor} />
      </View>
    )
  }

  const ProductDetailRightButtons = () => {
    return (
      <View style={styles.rightButtons}>
        {!!user.id && <FavoriteButton id={id} type={type} style={{ marginRight: 16 }} />}
        <TouchableOpacity onPress={() => share()}>
          <ShareIcon strokeColor="#12162D" />
        </TouchableOpacity>
      </View>
    )
  }

  const renderNavigationBar = () => (
    <View style={styles.navigationBar}>
      <TouchableOpacity onPress={() => props.navigation.pop()}>
        <BackButton tintColor="#12162D" />
      </TouchableOpacity>
      <View style={styles.middle}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <ProductDetailRightButtons />
    </View>
  )

  return renderNavigationBar()
}

export default CustomNavigationBar

const styles = StyleSheet.create({
  navigationBar: {
    height: 54,
    backgroundColor: '#F3F5F9',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 27,
    textAlign: 'center',
    color: '#12162D',
  },
  middle: {
    position: 'absolute',
    left: 100,
    right: 100,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  backButton: {
    paddingLeft: 18,
    paddingRight: 36,
    paddingVertical: 10,
  },
})
